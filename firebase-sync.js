/**
 * शाळा निकाल सॉफ्टवेअर - सुरक्षित मल्टी-स्कूल Firebase Auth & Real-Time Sync Engine
 * निर्माता: श्री. गणेश विलास पष्टे (Ganesh Pashte)
 *
 * Uses official Firebase Auth REST API + Realtime Database REST API + SSE (EventSource)
 * Zero external CDN dependencies — works 100% on GitHub Pages and offline-first via localStorage.
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC0_8vUVnE-C5NUqQImMGKRbxOD-cuMzvI",
  authDomain: "gvprrsults.firebaseapp.com",
  databaseURL: "https://gvprrsults-default-rtdb.firebaseio.com",
  projectId: "gvprrsults",
  storageBucket: "gvprrsults.firebasestorage.app",
  messagingSenderId: "250953839794",
  appId: "1:250953839794:web:af5e3715060fda1cdf85ab",
  measurementId: "G-F438DFHHW0"
};

const FirebaseSync = (function () {
  const SESSION_KEY = 'GVPR_RESULT_AUTH_SESSION_V1';
  const OFFLINE_AUTH_PREFIX = 'GVPR_RESULT_OFFLINE_AUTH_';
  const DEVICE_ID_KEY = 'GVPR_RESULT_DEVICE_ID_V1';
  const PENDING_SYNC_PREFIX = 'GVPR_RESULT_PENDING_SYNC_';
  const LAST_SYNC_PREFIX = 'GVPR_RESULT_LAST_SYNC_';
  const ETAG_PREFIX = 'GVPR_RESULT_ETAG_';
  const VERSION_PREFIX = 'GVPR_RESULT_VERSION_';
  const QUEUE_PREFIX = 'GVPR_RESULT_SYNC_QUEUE_';
  const SAFETY_BACKUP_PREFIX = 'GVPR_RESULT_SAFETY_BACKUP_';
  const EMAIL_DOMAIN = 'gvprresult.app';
  const MASTER_ID = '9226979531';
  const MASTER_EMAIL = `${MASTER_ID}@${EMAIL_DOMAIN}`;
  const DB_BASE = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, '');
  const API_KEY = FIREBASE_CONFIG.apiKey;

  let session = null;          // { udise, uid, email, idToken, refreshToken, expiresAt, remember, offlineMode }
  let eventSource = null;
  let pushTimer = null;
  let refreshTimer = null;
  let retryTimer = null;
  let isPushing = false;
  let pendingPushAfterCurrent = null;
  let lastSyncedAt = 0;
  let lastEtag = '';
  let lastServerVersion = 0;
  let lastLocalSnapshot = null;
  let lastError = '';
  let lastPushBlockedForDataLoss = false;
  let pulledOnceMap = {};
  let syncStatus = 'offline';  // 'live' | 'syncing' | 'pending' | 'offline' | 'error'
  let onRemoteUpdateCb = null;
  let onStatusChangeCb = null;
  let pendingRemoteData = null;

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */

  function getDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_ID_KEY);
      if (!id) {
        id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(DEVICE_ID_KEY, id);
      }
      return id;
    } catch (e) {
      return 'dev_temp_' + Math.random().toString(36).slice(2, 10);
    }
  }

  function isValidUdise(udise) {
    return /^[0-9]{11}$/.test(String(udise || '').trim());
  }

  function udiseToEmail(udise) {
    return `${String(udise || '').trim()}@${EMAIL_DOMAIN}`;
  }

  function randomSaltHex(byteLen = 16) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const arr = new Uint8Array(byteLen);
      crypto.getRandomValues(arr);
      return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  async function sha256Hex(text) {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const data = new TextEncoder().encode(text);
      const hashBuf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Minimal deterministic fallback (only if Web Crypto unavailable in insecure context)
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
  }

  function setStatus(status, detail = '') {
    syncStatus = status;
    if (typeof onStatusChangeCb === 'function') {
      onStatusChangeCb(status, detail, lastSyncedAt);
    }
  }

  function mapFirebaseAuthError(code) {
    const clean = String(code || '').split(' ')[0];
    switch (clean) {
      case 'EMAIL_NOT_FOUND':
      case 'INVALID_LOGIN_CREDENTIALS':
      case 'INVALID_PASSWORD':
        return 'UDISE कोड किंवा पासवर्ड चुकीचा आहे!';
      case 'EMAIL_EXISTS':
        return 'हा UDISE कोड आधीच नोंदणीकृत आहे! कृपया "लॉगिन" टॅब वापरा.';
      case 'WEAK_PASSWORD':
        return 'पासवर्ड किमान ६ अक्षरांचा असावा!';
      case 'TOO_MANY_ATTEMPTS_TRY_LATER':
        return 'बऱ्याच वेळा चुकीचा प्रयत्न झाला. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.';
      case 'OPERATION_NOT_ALLOWED':
        return 'Firebase Console मध्ये Email/Password Authentication अजून चालू (Enable) केलेले नाही!';
      case 'USER_DISABLED':
        return 'हा शाळा खाते प्रशासकाने तात्पुरते बंद केले आहे.';
      case 'INVALID_EMAIL':
        return 'अवैध UDISE कोड स्वरूप! अचूक ११-अंकी क्रमांक टाका.';
      case 'NETWORK_REQUEST_FAILED':
        return 'इंटरनेट कनेक्शन उपलब्ध नाही!';
      default:
        return `प्रवेश त्रुटी: ${clean || 'कृपया पुन्हा प्रयत्न करा.'}`;
    }
  }

  /* --------------------------------------------------------------------------
     Session & Offline Verifier Storage
     -------------------------------------------------------------------------- */

  function saveSession(sessObj) {
    session = sessObj;
    try {
      const serialized = JSON.stringify(sessObj);
      if (sessObj && sessObj.remember) {
        localStorage.setItem(SESSION_KEY, serialized);
        if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(SESSION_KEY);
      } else if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(SESSION_KEY, serialized);
        localStorage.removeItem(SESSION_KEY);
      } else {
        localStorage.setItem(SESSION_KEY, serialized);
      }
    } catch (e) {
      console.warn('Could not persist session:', e);
    }
  }

  function loadSession() {
    try {
      let raw = null;
      if (typeof sessionStorage !== 'undefined') {
        raw = sessionStorage.getItem(SESSION_KEY);
      }
      if (!raw) raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        session = JSON.parse(raw);
        return session;
      }
    } catch (e) {
      console.warn('Could not load session:', e);
    }
    return null;
  }

  function clearSession() {
    session = null;
    try {
      localStorage.removeItem(SESSION_KEY);
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(SESSION_KEY);
    } catch (e) { /* ignore */ }
  }

  async function saveOfflineVerifier(udise, password, uid) {
    try {
      const salt = randomSaltHex(16);
      const hash = await sha256Hex(salt + ':' + password);
      localStorage.setItem(OFFLINE_AUTH_PREFIX + udise, JSON.stringify({
        udise,
        uid: uid || '',
        salt,
        hash,
        savedAt: Date.now()
      }));
    } catch (e) { /* ignore */ }
  }

  async function verifyOfflineCredentials(udise, password) {
    try {
      const raw = localStorage.getItem(OFFLINE_AUTH_PREFIX + udise);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !obj.salt || !obj.hash) return null;
      const testHash = await sha256Hex(obj.salt + ':' + password);
      if (testHash === obj.hash) return obj;
    } catch (e) { /* ignore */ }
    return null;
  }

  function markPendingSync(udise, isPending) {
    try {
      if (isPending) {
        localStorage.setItem(PENDING_SYNC_PREFIX + udise, '1');
      } else {
        localStorage.removeItem(PENDING_SYNC_PREFIX + udise);
      }
    } catch (e) { /* ignore */ }
  }

  function hasPendingSync(udise) {
    try {
      return localStorage.getItem(PENDING_SYNC_PREFIX + udise) === '1';
    } catch (e) {
      return false;
    }
  }

  function saveLastSyncedAt(udise, ts) {
    lastSyncedAt = Number(ts) || 0;
    try {
      if (udise && lastSyncedAt > 0) {
        localStorage.setItem(LAST_SYNC_PREFIX + udise, String(lastSyncedAt));
      }
    } catch (e) { /* ignore */ }
  }

  function loadLastSyncedAt(udise) {
    try {
      const raw = udise ? localStorage.getItem(LAST_SYNC_PREFIX + udise) : null;
      if (raw && !isNaN(raw)) {
        lastSyncedAt = Number(raw);
      }
    } catch (e) { /* ignore */ }
    return lastSyncedAt;
  }

  function saveEtag(udise, etag) {
    lastEtag = etag ? String(etag) : '';
    try {
      if (udise) {
        if (lastEtag) localStorage.setItem(ETAG_PREFIX + udise, lastEtag);
        else localStorage.removeItem(ETAG_PREFIX + udise);
      }
    } catch (e) { /* ignore */ }
  }

  function loadEtag(udise) {
    try {
      const raw = udise ? localStorage.getItem(ETAG_PREFIX + udise) : null;
      if (raw) lastEtag = raw;
    } catch (e) { /* ignore */ }
    return lastEtag;
  }

  function saveServerVersion(udise, ver) {
    lastServerVersion = Number(ver) || 0;
    try {
      if (udise && lastServerVersion > 0) {
        localStorage.setItem(VERSION_PREFIX + udise, String(lastServerVersion));
      }
    } catch (e) { /* ignore */ }
  }

  function loadServerVersion(udise) {
    try {
      const raw = udise ? localStorage.getItem(VERSION_PREFIX + udise) : null;
      if (raw && !isNaN(raw)) lastServerVersion = Number(raw);
    } catch (e) { /* ignore */ }
    return lastServerVersion;
  }

  /* --------------------------------------------------------------------------
     Data-Loss Guard & Automatic Pre-Sync Safety Backups
     -------------------------------------------------------------------------- */

  function getDataRichness(dataObj) {
    const out = { students: 0, dobs: 0, marks: 0, descriptive: 0, score: 0 };
    if (!dataObj || typeof dataObj !== 'object' || !dataObj.classesData) return out;
    for (let c = 1; c <= 8; c++) {
      const cls = dataObj.classesData[c];
      if (!cls) continue;
      const list = toArray(cls.students);
      out.students += list.length;
      list.forEach(st => {
        if (!st || typeof st !== 'object') return;
        if (st.dob && String(st.dob).trim()) out.dobs++;
        ['sem1Marks', 'sem2Marks'].forEach(mk => {
          if (st[mk] && typeof st[mk] === 'object') {
            Object.keys(st[mk]).forEach(subj => {
              const v = st[mk][subj];
              if (v !== null && v !== undefined && String(v).trim() !== '') out.marks++;
            });
          }
        });
        if (st.descriptiveRecords && typeof st.descriptiveRecords === 'object') {
          Object.keys(st.descriptiveRecords).forEach(rk => {
            const rec = st.descriptiveRecords[rk];
            if (rec && typeof rec === 'object') {
              Object.keys(rec).forEach(fk => {
                if (rec[fk] !== null && rec[fk] !== undefined && String(rec[fk]).trim() !== '') out.descriptive++;
              });
            } else if (rec !== null && rec !== undefined && String(rec).trim() !== '') {
              out.descriptive++;
            }
          });
        }
      });
    }
    out.score = out.students * 10 + out.dobs * 2 + out.marks + out.descriptive;
    return out;
  }

  function isDataLossRisk(currentObj, incomingObj) {
    const cur = getDataRichness(currentObj);
    const inc = getDataRichness(incomingObj);
    if (cur.score === 0) return false;
    if (cur.students > 0 && inc.students === 0) return true;
    if (cur.students >= 2 && inc.students < cur.students * 0.5) return true;
    if (cur.score >= 20 && inc.score < cur.score * 0.5) return true;
    return false;
  }

  function saveSafetyBackup(udise, dataObj) {
    const keyUdise = udise || (session && session.udise) || '';
    if (!keyUdise || !dataObj || typeof dataObj !== 'object') return false;
    const richness = getDataRichness(dataObj);
    // Only overwrite safety backup when snapshot actually holds real student data
    if (richness.students === 0 && richness.score === 0) return false;
    try {
      const payload = {
        savedAt: Date.now(),
        udise: keyUdise,
        richness,
        data: dataObj
      };
      localStorage.setItem(SAFETY_BACKUP_PREFIX + keyUdise, JSON.stringify(payload));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSafetyBackup(udise) {
    const keyUdise = udise || (session && session.udise) || '';
    if (!keyUdise) return null;
    try {
      const raw = localStorage.getItem(SAFETY_BACKUP_PREFIX + keyUdise);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function hasSafetyBackup(udise) {
    const b = getSafetyBackup(udise);
    return !!(b && b.data && b.richness && b.richness.students > 0);
  }

  function clearSyncQueue(udise) {
    const keyUdise = udise || (session && session.udise) || '';
    if (!keyUdise) return;
    saveSyncQueue(keyUdise, []);
    markPendingSync(keyUdise, false);
    lastPushBlockedForDataLoss = false;
  }

  /* --------------------------------------------------------------------------
     Persistent FIFO Sync Queue (Per-Class / Per-Section Non-Destructive Merge)
     -------------------------------------------------------------------------- */

  function getSyncQueue(udise) {
    const keyUdise = udise || (session && session.udise) || '';
    if (!keyUdise) return [];
    try {
      const raw = localStorage.getItem(QUEUE_PREFIX + keyUdise);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveSyncQueue(udise, queue) {
    if (!udise) return;
    try {
      if (!queue || queue.length === 0) {
        localStorage.removeItem(QUEUE_PREFIX + udise);
      } else {
        localStorage.setItem(QUEUE_PREFIX + udise, JSON.stringify(queue));
      }
    } catch (e) { /* ignore */ }
  }

  function getQueueCount(udise) {
    return getSyncQueue(udise).length;
  }

  function setBaselineSnapshot(dataObj) {
    if (!dataObj || typeof dataObj !== 'object') return;
    try {
      lastLocalSnapshot = JSON.parse(JSON.stringify(dataObj));
    } catch (e) { /* ignore */ }
  }

  function enqueueOps(udise, ops) {
    if (!udise || !Array.isArray(ops) || ops.length === 0) return;
    let queue = getSyncQueue(udise);
    ops.forEach(op => {
      if (!op || !op.type) return;
      if (op.type === 'full_replace') {
        queue = [op];
        return;
      }
      // Replace older queued patch for the exact same logical target to stay compact while preserving FIFO order
      const matchIdx = queue.findIndex(existing =>
        existing.type === op.type &&
        String(existing.targetKey || '') === String(op.targetKey || '')
      );
      if (matchIdx >= 0) {
        queue.splice(matchIdx, 1);
      }
      queue.push(op);
    });
    saveSyncQueue(udise, queue);
    markPendingSync(udise, queue.length > 0);
  }

  function enqueueDiffFromSnapshot(udise, nextData, meta = null) {
    if (!udise || !nextData || typeof nextData !== 'object') return [];
    const now = Date.now();
    const baseVersion = lastServerVersion || Number(nextData.version) || 0;
    const ops = [];

    if (meta && meta.fullReplace) {
      ops.push({
        id: 'op_' + now + '_' + Math.random().toString(36).slice(2, 7),
        type: 'full_replace',
        targetKey: 'root',
        value: JSON.parse(JSON.stringify(nextData)),
        ts: now,
        baseVersion
      });
      enqueueOps(udise, ops);
      setBaselineSnapshot(nextData);
      return ops;
    }

    const prev = lastLocalSnapshot;
    if (!prev || !prev.classesData) {
      // No baseline yet — enqueue changed full snapshot only safely if needed
      ops.push({
        id: 'op_' + now + '_' + Math.random().toString(36).slice(2, 7),
        type: 'full_replace',
        targetKey: 'root',
        value: JSON.parse(JSON.stringify(nextData)),
        ts: now,
        baseVersion
      });
      enqueueOps(udise, ops);
      setBaselineSnapshot(nextData);
      return ops;
    }

    // Compare schoolInfo
    if (JSON.stringify(prev.schoolInfo || {}) !== JSON.stringify(nextData.schoolInfo || {})) {
      ops.push({
        id: 'op_sch_' + now,
        type: 'school_patch',
        targetKey: 'schoolInfo',
        value: JSON.parse(JSON.stringify(nextData.schoolInfo || {})),
        ts: now,
        baseVersion
      });
    }

    // Compare config & yearly archive buckets
    ['classSubjectConfigs', 'cceToolConfigs', 'cceSubjectConfigs', 'yearlyArchives'].forEach(cfgKey => {
      if (JSON.stringify(prev[cfgKey] || {}) !== JSON.stringify(nextData[cfgKey] || {})) {
        ops.push({
          id: `op_${cfgKey}_${now}`,
          type: 'config_patch',
          targetKey: cfgKey,
          value: JSON.parse(JSON.stringify(nextData[cfgKey] || {})),
          ts: now,
          baseVersion
        });
      }
    });

    // Compare each class 1..8 independently (so Device A editing Class 4 never touches Device B's Class 5!)
    for (let c = 1; c <= 8; c++) {
      const pCls = prev.classesData && prev.classesData[c];
      const nCls = nextData.classesData && nextData.classesData[c];
      if (JSON.stringify(pCls || null) !== JSON.stringify(nCls || null)) {
        ops.push({
          id: `op_cls_${c}_${now}`,
          type: 'class_patch',
          targetKey: String(c),
          classNum: c,
          value: JSON.parse(JSON.stringify(nCls || {})),
          ts: now,
          baseVersion
        });
      }
    }

    if (ops.length > 0) {
      enqueueOps(udise, ops);
    }
    setBaselineSnapshot(nextData);
    return ops;
  }

  function applyQueueOpsToSnapshot(baseObj, queue, fallbackUdise) {
    const merged = JSON.parse(JSON.stringify(baseObj || {}));
    if (!merged.schoolInfo) merged.schoolInfo = { udise: fallbackUdise };
    if (!merged.classesData) merged.classesData = {};
    for (const op of queue) {
      if (op.type === 'full_replace' && op.value) {
        const preservedCreatedAt = Number(merged.createdAt) || 0;
        const fresh = JSON.parse(JSON.stringify(op.value));
        if (preservedCreatedAt > 0) fresh.createdAt = preservedCreatedAt;
        Object.keys(merged).forEach(k => delete merged[k]);
        Object.assign(merged, fresh);
      } else if (op.type === 'school_patch' && op.value) {
        merged.schoolInfo = JSON.parse(JSON.stringify(op.value));
      } else if (op.type === 'config_patch' && op.targetKey) {
        merged[op.targetKey] = JSON.parse(JSON.stringify(op.value || {}));
      } else if (op.type === 'class_patch' && op.classNum) {
        merged.classesData[op.classNum] = JSON.parse(JSON.stringify(op.value || {}));
      }
    }
    merged.schoolInfo.udise = fallbackUdise;
    return merged;
  }

  /* --------------------------------------------------------------------------
     Firebase Realtime Database Forbidden-Key Safe Encoding/Decoding
     RTDB strictly forbids '.', '$', '#', '[', ']', '/' in ANY object key.
     (e.g., Marathi subjects 'प.अ-1व2' and 'सा.शास्त्र' contain '.'!)
     -------------------------------------------------------------------------- */

  function encodeFirebaseKey(key) {
    return String(key)
      .replace(/%/g, '__PCT__')
      .replace(/\./g, '__DOT__')
      .replace(/\$/g, '__DOL__')
      .replace(/#/g, '__HASH__')
      .replace(/\[/g, '__LBR__')
      .replace(/\]/g, '__RBR__')
      .replace(/\//g, '__SL__');
  }

  function decodeFirebaseKey(key) {
    return String(key)
      .replace(/__SL__/g, '/')
      .replace(/__RBR__/g, ']')
      .replace(/__LBR__/g, '[')
      .replace(/__HASH__/g, '#')
      .replace(/__DOL__/g, '$')
      .replace(/__DOT__/g, '.')
      .replace(/__PCT__/g, '%');
  }

  function encodeFirebaseKeysDeep(val) {
    if (val === undefined) return null;
    if (val === null) return null;
    if (typeof val === 'number') {
      return isFinite(val) ? val : null;
    }
    if (typeof val !== 'object') return val;
    if (Array.isArray(val)) {
      return val.map(item => encodeFirebaseKeysDeep(item));
    }
    const out = {};
    Object.keys(val).forEach(k => {
      if (k === '') return; // RTDB also forbids empty string keys
      const v = val[k];
      if (v === undefined) return;
      out[encodeFirebaseKey(k)] = encodeFirebaseKeysDeep(v);
    });
    return out;
  }

  function decodeFirebaseKeysDeep(val) {
    if (val === null || val === undefined || typeof val !== 'object') return val;
    if (Array.isArray(val)) {
      return val.map(item => decodeFirebaseKeysDeep(item));
    }
    const out = {};
    Object.keys(val).forEach(k => {
      out[decodeFirebaseKey(k)] = decodeFirebaseKeysDeep(val[k]);
    });
    return out;
  }

  function classifySyncError(err) {
    if (!err) return 'अज्ञात सिंक त्रुटी.';
    const status = Number(err.status) || 0;
    const msg = String(err.message || '');
    if (err.code === 'OFFLINE_LOGIN_MODE' || msg.includes('ऑफलाइन मोड चालू')) {
      return 'ऑफलाइन मोडमध्ये लॉगिन झाले आहे — क्लाउड सिंकसाठी एकदा लॉगआउट करून पुन्हा ऑनलाइन लॉगिन करा.';
    }
    if (status === 412) {
      return 'सिंक कॉन्फ्लिक्ट (412) — दुसऱ्या डिव्हाइसवरून नवीन बदल आले आहेत, पुन्हा मर्ज करत आहे.';
    }
    if (status === 403 || /permission[_\s-]?denied/i.test(msg)) {
      return 'Firebase Database Rules त्रुटी (403) — Console मध्ये नवीन database.rules.json Publish केले आहे का किंवा तुमचा डेटा जुन्या आवृत्तीचा आहे का ते तपासा.';
    }
    if (status === 401 || err.code === 'TOKEN_REFRESH_FAILED') {
      return 'सत्र कालबाह्य झाले आहे (401) — कृपया पुन्हा लॉगिन करा.';
    }
    if (status === 400) {
      let detail = msg.replace(/^Database error \(400\):\s*/i, '').trim();
      try {
        const parsed = JSON.parse(detail);
        if (parsed && parsed.error) detail = String(parsed.error);
      } catch (e) { /* keep raw text */ }
      if (detail.length > 140) detail = detail.slice(0, 140) + '...';
      return detail
        ? `डेटा स्वरूप त्रुटी (400): ${detail}`
        : 'डेटा स्वरूप त्रुटी (400) — Firebase validation नियम जुळले नाहीत.';
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return 'इंटरनेट कनेक्शन बंद आहे — बदल रांगेत (Queue) सुरक्षित आहेत.';
    }
    return msg || 'क्लाउडशी संपर्क होऊ शकला नाही — इंटरनेट तपासा.';
  }

  /* --------------------------------------------------------------------------
     Firebase Empty-Value & Array Normalization
     -------------------------------------------------------------------------- */

  function toArray(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val.filter(x => x !== null && x !== undefined);
    if (typeof val === 'object') {
      return Object.keys(val)
        .sort((a, b) => Number(a) - Number(b))
        .map(k => val[k])
        .filter(x => x !== null && x !== undefined);
    }
    return [];
  }

  function normalizeFirebaseAppData(raw, fallbackUdise = '', defaultFactory = null) {
    const base = typeof defaultFactory === 'function' ? defaultFactory() : {
      schoolInfo: {
        schoolName: '',
        officeName: '',
        taluka: '',
        district: '',
        udise: fallbackUdise,
        session: '2026-27',
        creatorName: 'श्री. गणेश विलास पष्टे',
        creatorRole: 'सॉफ्टवेअर निर्माता / शिक्षक',
        creatorContact: 'Ganesh Pashte',
        headmasterName: 'मुख्याध्यापक',
        officerName: 'प्रकल्प अधिकारी / गटशिक्षणाधिकारी',
        teachers: { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '' },
        workingDays: { 1: 220, 2: 220, 3: 220, 4: 220, 5: 220, 6: 220, 7: 220, 8: 220 },
        activeClasses: [1, 2, 3, 4, 5, 6, 7, 8]
      },
      classSubjectConfigs: {},
      classesData: {}
    };

    if (!raw || typeof raw !== 'object') return base;

    const merged = JSON.parse(JSON.stringify(raw));
    merged.createdAt = Number(raw.createdAt) || 0;
    merged.updatedAt = Number(raw.updatedAt) || 0;
    merged.version = Number(raw.version) || 0;
    merged.updatedBy = String(raw.updatedBy || '');
    if (!merged.schoolInfo) merged.schoolInfo = JSON.parse(JSON.stringify(base.schoolInfo));
    if (fallbackUdise) merged.schoolInfo.udise = fallbackUdise;

    merged.schoolInfo.teachers = Object.assign(
      { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '' },
      merged.schoolInfo.teachers || {}
    );
    merged.schoolInfo.workingDays = Object.assign(
      { 1: 220, 2: 220, 3: 220, 4: 220, 5: 220, 6: 220, 7: 220, 8: 220 },
      merged.schoolInfo.workingDays || {}
    );

    const activeRaw = toArray(merged.schoolInfo.activeClasses).map(Number).filter(n => n >= 1 && n <= 8);
    merged.schoolInfo.activeClasses = activeRaw.length > 0 ? activeRaw.sort((a, b) => a - b) : [1, 2, 3, 4, 5, 6, 7, 8];

    if (!merged.classSubjectConfigs) {
      merged.classSubjectConfigs = JSON.parse(JSON.stringify(base.classSubjectConfigs || {}));
    }
    if (!merged.cceToolConfigs || typeof merged.cceToolConfigs !== 'object') {
      merged.cceToolConfigs = {};
    }
    if (!merged.cceSubjectConfigs || typeof merged.cceSubjectConfigs !== 'object') {
      merged.cceSubjectConfigs = {};
    }
    if (!merged.yearlyArchives || typeof merged.yearlyArchives !== 'object' || Array.isArray(merged.yearlyArchives)) {
      merged.yearlyArchives = {};
    }

    if (!merged.classesData) merged.classesData = {};
    for (let c = 1; c <= 8; c++) {
      const defCls = base.classesData && base.classesData[c] ? base.classesData[c] : null;
      if (!merged.classesData[c]) {
        if (defCls) {
          merged.classesData[c] = JSON.parse(JSON.stringify(defCls));
          merged.classesData[c].students = [];
        }
        continue;
      }
      const cls = merged.classesData[c];
      if (!cls.subjects || toArray(cls.subjects).length === 0) {
        cls.subjects = defCls ? defCls.subjects.slice() : ['मराठी', 'इंग्रजी', 'गणित'];
      } else {
        cls.subjects = toArray(cls.subjects);
      }
      if (!cls.monthlyWorkingDays || typeof cls.monthlyWorkingDays !== 'object' || Array.isArray(cls.monthlyWorkingDays)) {
        cls.monthlyWorkingDays = {};
      }
      cls.students = toArray(cls.students).map((s, idx) => ({
        roll: Number(s.roll) || (idx + 1),
        name: s.name || '',
        gender: s.gender || 'मुलगा',
        pen: s.pen || '',
        section: s.section || '',
        fatherName: s.fatherName || '',
        motherName: s.motherName || '',
        fatherOccupation: s.fatherOccupation || '',
        motherOccupation: s.motherOccupation || '',
        motherTongue: s.motherTongue || '',
        medium: s.medium || '',
        address: s.address || '',
        phone: s.phone || '',
        bloodGroup: s.bloodGroup || '',
        socialCategory: s.socialCategory || '',
        stateCode: s.stateCode || '',
        apaarId: s.apaarId || '',
        grNo: s.grNo || '',
        dob: s.dob || '',
        presentDays: Number(s.presentDays) || 0,
        monthlyAttendance: (s.monthlyAttendance && typeof s.monthlyAttendance === 'object' && !Array.isArray(s.monthlyAttendance)) ? s.monthlyAttendance : {},
        health: (s.health && typeof s.health === 'object' && !Array.isArray(s.health)) ? s.health : {},
        sem1Marks: (s.sem1Marks && typeof s.sem1Marks === 'object' && !Array.isArray(s.sem1Marks)) ? s.sem1Marks : {},
        sem2Marks: (s.sem2Marks && typeof s.sem2Marks === 'object' && !Array.isArray(s.sem2Marks)) ? s.sem2Marks : {},
        cceMarks: (s.cceMarks && typeof s.cceMarks === 'object' && !Array.isArray(s.cceMarks)) ? s.cceMarks : {},
        descriptiveRecords: (s.descriptiveRecords && typeof s.descriptiveRecords === 'object' && !Array.isArray(s.descriptiveRecords)) ? s.descriptiveRecords : {}
      }));
      cls.students.sort((a, b) => a.roll - b.roll);
      cls.students.forEach((s, idx) => { s.roll = idx + 1; });
    }

    merged.totalStudents = getDataRichness(merged).students;
    return merged;
  }

  /* --------------------------------------------------------------------------
     Firebase Authentication REST API Calls
     -------------------------------------------------------------------------- */

  async function authPost(endpoint, body) {
    if (!API_KEY) {
      throw new Error('Firebase Web API Key सेट केलेली नाही!');
    }
    const url = `https://identitytoolkit.googleapis.com/v1/${endpoint}?key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const errCode = data && data.error && data.error.message ? data.error.message : `HTTP_${res.status}`;
      const err = new Error(mapFirebaseAuthError(errCode));
      err.code = errCode;
      throw err;
    }
    return data;
  }

  async function refreshIdToken() {
    if (!session || !session.refreshToken) {
      throw new Error('सत्र कालबाह्य झाले आहे. कृपया पुन्हा लॉगिन करा.');
    }
    const url = `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(session.refreshToken)}`
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error('सत्र कालबाह्य झाले आहे. कृपया पुन्हा लॉगिन करा.');
      err.code = 'TOKEN_REFRESH_FAILED';
      throw err;
    }
    session.idToken = data.id_token;
    session.refreshToken = data.refresh_token || session.refreshToken;
    session.expiresAt = Date.now() + (Number(data.expires_in) || 3600) * 1000;
    session.offlineMode = false;
    saveSession(session);
    scheduleTokenRefresh();
    return session.idToken;
  }

  async function ensureValidToken() {
    if (!session) throw new Error('लॉगिन आवश्यक आहे.');
    if (session.offlineMode || !session.idToken) {
      const err = new Error('ऑफलाइन मोडमध्ये लॉगिन झाले आहे — क्लाउड सिंकसाठी एकदा लॉगआउट करून पुन्हा ऑनलाइन लॉगिन करा.');
      err.code = 'OFFLINE_LOGIN_MODE';
      throw err;
    }
    // Refresh 2 minutes before expiration
    if (!session.expiresAt || Date.now() > session.expiresAt - 120000) {
      return refreshIdToken();
    }
    return session.idToken;
  }

  function scheduleTokenRefresh() {
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
    if (!session || !session.expiresAt || session.offlineMode) return;
    const msUntilRefresh = Math.max(60000, session.expiresAt - Date.now() - 300000); // ~5 mins early
    refreshTimer = setTimeout(async () => {
      try {
        await refreshIdToken();
        startRealtimeListener(); // reconnect SSE with fresh token
      } catch (e) {
        console.warn('Background token refresh failed:', e);
        setStatus('offline', 'पुन्हा लॉगिन किंवा इंटरनेट आवश्यक');
      }
    }, Math.min(msUntilRefresh, 50 * 60 * 1000));
  }

  async function registerSchool({ udise, password, schoolName, taluka, district, remember = true, initialData = null }) {
    udise = String(udise || '').trim();
    if (!isValidUdise(udise)) {
      throw new Error('कृपया अचूक ११-अंकी UDISE कोड टाका!');
    }
    if (!password || password.length < 6) {
      throw new Error('पासवर्ड किमान ६ अक्षरांचा असावा!');
    }
    schoolName = String(schoolName || '').trim();
    if (schoolName.length < 2) {
      throw new Error('कृपया शाळेचे पूर्ण नाव टाका!');
    }

    const email = udiseToEmail(udise);
    const authRes = await authPost('accounts:signUp', {
      email,
      password,
      returnSecureToken: true
    });

    const now = Date.now();
    const newSession = {
      udise,
      uid: authRes.localId,
      email,
      idToken: authRes.idToken,
      refreshToken: authRes.refreshToken,
      expiresAt: now + (Number(authRes.expiresIn) || 3600) * 1000,
      remember: !!remember,
      offlineMode: false
    };
    saveSession(newSession);
    await saveOfflineVerifier(udise, password, authRes.localId);

    // Save immutable meta ownership record
    const cfg = await masterGetConfig();
    const metaPayload = {
      udise,
      ownerUid: authRes.localId,
      schoolName,
      taluka: String(taluka || '').trim(),
      district: String(district || '').trim(),
      createdAt: now,
      updatedAt: now
    };
    await rtdbRequest(`/schools/${udise}/meta.json`, 'PUT', metaPayload);

    // In Option B ('approval') mode, notify school to wait until Master enables access
    if (cfg.registrationMode === 'approval') {
      clearSession();
      const err = new Error('✅ शाळेची नोंदणी प्राप्त झाली आहे! प्रशासकांनी मंजुरी दिल्यानंतर तुम्ही लॉगिन करू शकाल.');
      err.code = 'APPROVAL_PENDING';
      throw err;
    }

    // Push initial school data if provided
    if (initialData) {
      const normalized = normalizeFirebaseAppData(initialData, udise);
      normalized.schoolInfo.udise = udise;
      normalized.schoolInfo.schoolName = schoolName;
      if (taluka) normalized.schoolInfo.taluka = String(taluka).trim();
      if (district) normalized.schoolInfo.district = String(district).trim();
      await pushDataNow(normalized, { allowBlankInitialPush: true });
      lastSyncedAt = now;
    }

    scheduleTokenRefresh();
    return { session: newSession, meta: metaPayload };
  }

  function isMasterSession(sess = session) {
    return !!(sess && (sess.role === 'master' || sess.email === MASTER_EMAIL));
  }

  function normalizeMasterEmail(idOrEmail) {
    const clean = String(idOrEmail || '').trim().toLowerCase();
    if (!clean) return '';
    return clean.includes('@') ? clean : `${clean}@${EMAIL_DOMAIN}`;
  }

  async function checkSchoolAccess(udise) {
    try {
      const access = await rtdbRequest(`/schools/${udise}/access.json`, 'GET');
      if (!access || typeof access !== 'object') {
        return { allowed: true, reason: '', expiresAt: 0, expired: false };
      }
      const expiresAt = Number(access.expiresAt) || 0;
      const expired = expiresAt > 0 && Date.now() > expiresAt;
      const enabled = access.enabled !== false;
      if (!enabled) {
        return {
          allowed: false,
          reason: access.reason || 'प्रशासकांनी या शाळेचा अ‍ॅक्सेस तात्पुरता बंद केला आहे.',
          expiresAt,
          expired: false
        };
      }
      if (expired) {
        return {
          allowed: false,
          reason: access.reason || 'या शाळेची अ‍ॅक्सेस वैधता समाप्त झाली आहे.',
          expiresAt,
          expired: true
        };
      }
      return { allowed: true, reason: access.reason || '', expiresAt, expired: false };
    } catch (e) {
      // If access node cannot be read (e.g. rules not published yet or offline), allow normal flow
      return { allowed: true, reason: '', expiresAt: 0, expired: false };
    }
  }

  async function loginMaster({ adminId, password, remember = true }) {
    const email = normalizeMasterEmail(adminId);
    if (email !== MASTER_EMAIL) {
      throw new Error('हा अधिकृत मास्टर अॅडमिन ID नाही!');
    }
    if (!password) {
      throw new Error('कृपया मास्टर पासवर्ड टाका!');
    }
    const authRes = await authPost('accounts:signInWithPassword', {
      email,
      password,
      returnSecureToken: true
    });
    const now = Date.now();
    const newSession = {
      role: 'master',
      udise: '',
      adminId: MASTER_ID,
      uid: authRes.localId,
      email,
      idToken: authRes.idToken,
      refreshToken: authRes.refreshToken,
      expiresAt: now + (Number(authRes.expiresIn) || 3600) * 1000,
      remember: !!remember,
      offlineMode: false
    };
    saveSession(newSession);
    scheduleTokenRefresh();
    return { session: newSession };
  }

  async function masterGetConfig() {
    try {
      const cfg = await rtdbRequest('/config.json', 'GET');
      return {
        registrationMode: (cfg && cfg.registrationMode === 'approval') ? 'approval' : 'open'
      };
    } catch (e) {
      return { registrationMode: 'open' };
    }
  }

  async function masterSetRegistrationMode(mode) {
    if (!isMasterSession()) throw new Error('फक्त मास्टर अॅडमिनलाच हा अधिकार आहे!');
    const clean = mode === 'approval' ? 'approval' : 'open';
    await rtdbRequest('/config/registrationMode.json', 'PUT', clean);
    return clean;
  }

  async function masterFetchAllSchools() {
    if (!isMasterSession()) throw new Error('फक्त मास्टर अॅडमिनलाच हा अधिकार आहे!');
    const all = await rtdbRequest('/schools.json', 'GET');
    if (!all || typeof all !== 'object') return [];
    const list = [];
    Object.keys(all).sort().forEach(udise => {
      const node = all[udise] || {};
      const meta = node.meta || {};
      const data = node.data || {};
      const sInfo = data.schoolInfo || {};
      const access = node.access || {};
      let studentCount = 0;
      if (data.classesData && typeof data.classesData === 'object') {
        for (let c = 1; c <= 8; c++) {
          const cls = data.classesData[c];
          if (cls && cls.students) {
            studentCount += toArray(cls.students).length;
          }
        }
      }
      const expiresAt = Number(access.expiresAt) || 0;
      const expired = expiresAt > 0 && Date.now() > expiresAt;
      const enabled = access.enabled !== false;
      list.push({
        udise,
        schoolName: meta.schoolName || sInfo.schoolName || udise,
        taluka: meta.taluka || sInfo.taluka || '',
        district: meta.district || sInfo.district || '',
        session: sInfo.session || '',
        studentCount,
        version: Number(data.version) || 0,
        createdAt: Number(meta.createdAt || data.createdAt) || 0,
        updatedAt: Number(data.updatedAt || meta.updatedAt) || 0,
        enabled,
        expired,
        expiresAt,
        reason: access.reason || ''
      });
    });
    return list;
  }

  async function masterSetSchoolAccess(udise, { enabled, reason = '', expiresAt = 0 }) {
    if (!isMasterSession()) throw new Error('फक्त मास्टर अॅडमिनलाच हा अधिकार आहे!');
    if (!isValidUdise(udise)) throw new Error('अवैध ११-अंकी UDISE कोड!');
    const payload = {
      enabled: !!enabled,
      reason: String(reason || '').trim().slice(0, 300),
      expiresAt: Number(expiresAt) || 0,
      updatedAt: Date.now()
    };
    await rtdbRequest(`/schools/${udise}/access.json`, 'PUT', payload);
    return payload;
  }

  async function loginSchool({ udise, password, remember = true }) {
    udise = String(udise || '').trim();
    if (!isValidUdise(udise)) {
      throw new Error('कृपया अचूक ११-अंकी UDISE कोड टाका!');
    }
    if (!password) {
      throw new Error('कृपया पासवर्ड टाका!');
    }

    const email = udiseToEmail(udise);
    try {
      const authRes = await authPost('accounts:signInWithPassword', {
        email,
        password,
        returnSecureToken: true
      });

      const now = Date.now();
      const newSession = {
        udise,
        uid: authRes.localId,
        email,
        idToken: authRes.idToken,
        refreshToken: authRes.refreshToken,
        expiresAt: now + (Number(authRes.expiresIn) || 3600) * 1000,
        remember: !!remember,
        offlineMode: false
      };
      saveSession(newSession);
      // Enforce server-side Master access control right after login
      const accessCheck = await checkSchoolAccess(udise);
      if (!accessCheck.allowed) {
        clearSession();
        const err = new Error(`⛔ या शाळेचा अ‍ॅक्सेस सध्या बंद आहे. कारण: ${accessCheck.reason} कृपया श्री. गणेश विलास पष्टे यांच्याशी संपर्क साधा.`);
        err.code = 'SCHOOL_ACCESS_BLOCKED';
        throw err;
      }
      await saveOfflineVerifier(udise, password, authRes.localId);
      scheduleTokenRefresh();
      return { session: newSession, offline: false };
    } catch (err) {
      // Allow offline login ONLY if this exact UDISE previously logged in online on this device
      const isNetworkErr = !err.code || err.code === 'NETWORK_REQUEST_FAILED' || err.name === 'TypeError';
      if (isNetworkErr) {
        const offlineOk = await verifyOfflineCredentials(udise, password);
        if (offlineOk) {
          const offSess = {
            udise,
            uid: offlineOk.uid || '',
            email,
            idToken: '',
            refreshToken: '',
            expiresAt: 0,
            remember: !!remember,
            offlineMode: true
          };
          saveSession(offSess);
          setStatus('offline', 'ऑफलाइन मोडमध्ये उघडले');
          return { session: offSess, offline: true };
        }
      }
      throw err;
    }
  }

  async function changePassword(currentPassword, newPassword) {
    if (!session || !session.udise) {
      throw new Error('लॉगिन आवश्यक आहे.');
    }
    if (!newPassword || newPassword.length < 6) {
      throw new Error('नवीन पासवर्ड किमान ६ अक्षरांचा असावा!');
    }

    // Verify current password first by signing in again
    const verifyRes = await authPost('accounts:signInWithPassword', {
      email: udiseToEmail(session.udise),
      password: currentPassword,
      returnSecureToken: true
    });

    const updRes = await authPost('accounts:update', {
      idToken: verifyRes.idToken,
      password: newPassword,
      returnSecureToken: true
    });

    session.idToken = updRes.idToken;
    session.refreshToken = updRes.refreshToken || session.refreshToken;
    session.expiresAt = Date.now() + (Number(updRes.expiresIn) || 3600) * 1000;
    session.offlineMode = false;
    saveSession(session);
    await saveOfflineVerifier(session.udise, newPassword, session.uid);
    scheduleTokenRefresh();
    startRealtimeListener();
    return true;
  }

  function logout() {
    stopRealtimeListener();
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
    pendingRemoteData = null;
    lastSyncedAt = 0;
    lastPushBlockedForDataLoss = false;
    pulledOnceMap = {};
    clearSession();
    setStatus('offline', '');
  }

  /* --------------------------------------------------------------------------
     Firebase Realtime Database REST & SSE Operations
     -------------------------------------------------------------------------- */

  async function rtdbRequestWithMeta(path, method = 'GET', body = null, extraHeaders = {}, retried = false) {
    const token = await ensureValidToken();
    const sep = path.includes('?') ? '&' : '?';
    const url = `${DB_BASE}${path}${sep}auth=${encodeURIComponent(token)}`;
    const headers = Object.assign({}, extraHeaders || {});
    const opts = {
      method,
      headers
    };
    if (body !== null && method !== 'GET') {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(encodeFirebaseKeysDeep(body));
    }

    const res = await fetch(url, opts);
    if (res.status === 401 && !retried) {
      await refreshIdToken();
      return rtdbRequestWithMeta(path, method, body, extraHeaders, true);
    }
    const etag = (res.headers && typeof res.headers.get === 'function') ? (res.headers.get('ETag') || res.headers.get('etag') || '') : '';
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const err = new Error(`Database error (${res.status}): ${errText || res.statusText}`);
      err.status = res.status;
      err.etag = etag;
      throw err;
    }
    if (method === 'DELETE') return { data: null, etag };
    const rawData = await res.json();
    return { data: decodeFirebaseKeysDeep(rawData), etag };
  }

  async function rtdbRequest(path, method = 'GET', body = null, retried = false) {
    const out = await rtdbRequestWithMeta(path, method, body, {}, retried);
    return out.data;
  }

  async function pullData(defaultFactory = null, preservePending = true) {
    if (!session || !session.udise) return null;
    loadLastSyncedAt(session.udise);
    loadServerVersion(session.udise);
    loadEtag(session.udise);
    setStatus('syncing', 'क्लाउडवरून डेटा आणत आहे...');
    try {
      const { data: remote, etag } = await rtdbRequestWithMeta(`/schools/${session.udise}/data.json`, 'GET', null, { 'X-Firebase-ETag': 'true' });
      pulledOnceMap[session.udise] = true;
      lastError = '';
      if (etag) saveEtag(session.udise, etag);
      if (remote && typeof remote === 'object') {
        const remoteTs = Number(remote.updatedAt) || Date.now();
        const remoteVer = Number(remote.version) || 0;
        if (remoteVer > 0) saveServerVersion(session.udise, remoteVer);
        const normalized = normalizeFirebaseAppData(remote, session.udise, defaultFactory);
        if (!preservePending || (!hasPendingSync(session.udise) && getQueueCount(session.udise) === 0)) {
          saveLastSyncedAt(session.udise, remoteTs);
          markPendingSync(session.udise, false);
          setBaselineSnapshot(normalized);
          setStatus('live', 'लाइव्ह सिंक चालू');
        } else {
          setStatus('pending', `स्थानिक बदल सिंक बाकी (${getQueueCount(session.udise) || 1})`);
        }
        return normalized;
      }
      if (!hasPendingSync(session.udise) && getQueueCount(session.udise) === 0) {
        setStatus('live', 'लाइव्ह सिंक चालू');
      }
      return null;
    } catch (e) {
      console.warn('Pull data failed:', e);
      lastError = classifySyncError(e);
      const isAuthErr = e && (e.status === 401 || e.status === 403 || e.code === 'TOKEN_REFRESH_FAILED' || e.code === 'OFFLINE_LOGIN_MODE');
      setStatus(isAuthErr ? 'error' : 'offline', lastError);
      throw e;
    }
  }

  async function pushDataNow(dataObj, options = {}) {
    if (!session || !session.udise || !dataObj) return false;
    const udise = session.udise;

    // Ensure any pending diff is recorded in FIFO queue (or explicit full replace)
    if (options && options.fullReplace) {
      enqueueDiffFromSnapshot(udise, dataObj, { fullReplace: true });
    } else if (getQueueCount(udise) === 0) {
      enqueueDiffFromSnapshot(udise, dataObj, null);
    }

    if (session.offlineMode) {
      lastError = 'ऑफलाइन मोडमध्ये लॉगिन झाले आहे — क्लाउड सिंकसाठी एकदा लॉगआउट करून पुन्हा ऑनलाइन लॉगिन करा.';
      markPendingSync(udise, true);
      setStatus('error', lastError);
      return false;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      lastError = 'इंटरनेट कनेक्शन बंद आहे — बदल रांगेत (Queue) सुरक्षित आहेत.';
      markPendingSync(udise, true);
      setStatus('pending', `ऑफलाइन — रांगेत (${getQueueCount(udise) || 1})`);
      return false;
    }

    if (isPushing) {
      pendingPushAfterCurrent = { dataObj, options };
      return false;
    }

    isPushing = true;
    setStatus('syncing', 'सिंक होत आहे (Optimistic Lock)...');

    try {
      const maxAttempts = 3;
      let mergedRemoteChanged = false;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const queue = getSyncQueue(udise);
        const hasOnlyPatches = queue.length > 0 && queue.every(op => op.type !== 'full_replace');

        // Always fetch latest server state + ETag before merging patches, after 412 conflict, if ETag unknown, or for Data-Loss Guard safety
        let remoteData = null;
        let currentEtag = loadEtag(udise);
        const allowDestructive = !!(options && options.allowDestructive);
        const localRich = getDataRichness(dataObj);
        const needFetch = hasOnlyPatches || attempt > 1 || !currentEtag || !lastServerVersion || !allowDestructive || localRich.students === 0 || !pulledOnceMap[udise];

        if (needFetch) {
          const fetched = await rtdbRequestWithMeta(`/schools/${udise}/data.json`, 'GET', null, { 'X-Firebase-ETag': 'true' });
          remoteData = (fetched.data && typeof fetched.data === 'object') ? fetched.data : null;
          pulledOnceMap[udise] = true;
          currentEtag = fetched.etag || '';
          if (currentEtag) saveEtag(udise, currentEtag);
          if (remoteData && Number(remoteData.version) > 0) {
            saveServerVersion(udise, Number(remoteData.version));
          }
          if (remoteData && remoteData.updatedBy && remoteData.updatedBy !== getDeviceId()) {
            mergedRemoteChanged = true;
          }
        }

        const now = Date.now();
        let payload;
        if (queue.length > 0 && remoteData) {
          // Non-destructive FIFO merge onto fresh server snapshot!
          payload = applyQueueOpsToSnapshot(remoteData, queue, udise);
        } else if (queue.length > 0) {
          payload = applyQueueOpsToSnapshot(dataObj, queue, udise);
        } else {
          payload = JSON.parse(JSON.stringify(dataObj));
        }

        // Data-Loss Guard #1: NEVER push a completely blank school snapshot automatically to an empty cloud node
        if (!remoteData && getDataRichness(payload).students === 0 && !(options && options.allowBlankInitialPush)) {
          lastPushBlockedForDataLoss = false;
          setStatus('live', 'नवीन शाळा तयार (विद्यार्थी जोडल्यावर सिंक होईल)');
          return false;
        }

        // Data-Loss Guard #2: NEVER allow empty/drastically-shrunk payload to wipe out richer cloud data silently!
        if (remoteData && !allowDestructive && isDataLossRisk(remoteData, payload)) {
          const rRich = getDataRichness(remoteData);
          const pRich = getDataRichness(payload);
          lastPushBlockedForDataLoss = true;
          lastError = `🛡️ डेटा संरक्षण अलर्ट: क्लाउडवर ${rRich.students} विद्यार्थी (${rRich.marks} गुण, ${rRich.dobs} जन्मदिनांक) आहेत, पण स्थानिक डेटा फक्त ${pRich.students} विद्यार्थी (${pRich.marks} गुण) आहे — स्वयंचलित ओव्हरराइट थांबवले!`;
          // Save a safety copy of whatever cloud has right now for emergency restore
          saveSafetyBackup(udise, normalizeFirebaseAppData(remoteData, udise));
          setStatus('error', lastError);
          console.error('[DataLossGuard] Blocked destructive PUT:', { remote: rRich, payload: pRich });
          return false;
        }
        lastPushBlockedForDataLoss = false;

        // Strict Server-Side Validation compliance: immutable createdAt + strictly increasing version + non-decreasing updatedAt
        const prevCreatedAt = Number((remoteData && remoteData.createdAt) || dataObj.createdAt || payload.createdAt || now);
        const prevServerVer = Math.max(Number((remoteData && remoteData.version) || 0), loadServerVersion(udise) || 0);
        const prevServerTs = Number((remoteData && remoteData.updatedAt) || 0);

        if (!payload.schoolInfo) payload.schoolInfo = {};
        payload.schoolInfo.udise = udise;
        payload.createdAt = prevCreatedAt;
        payload.version = prevServerVer + 1;
        payload.updatedAt = Math.max(now, prevServerTs + 1, Number(payload.updatedAt) || 0);
        payload.updatedBy = getDeviceId();
        payload.totalStudents = getDataRichness(payload).students;

        const headers = { 'X-Firebase-ETag': 'true' };
        if (currentEtag) {
          headers['If-Match'] = currentEtag;
        }

        try {
          const putRes = await rtdbRequestWithMeta(`/schools/${udise}/data.json`, 'PUT', payload, headers);
          if (putRes.etag) saveEtag(udise, putRes.etag);
          saveServerVersion(udise, payload.version);
          saveLastSyncedAt(udise, payload.updatedAt);

          // Update in-memory dataObj metadata & merged snapshot
          const normalizedMerged = normalizeFirebaseAppData(payload, udise);
          if (mergedRemoteChanged && hasOnlyPatches) {
            Object.keys(dataObj).forEach(k => delete dataObj[k]);
            Object.assign(dataObj, normalizedMerged);
          } else {
            dataObj.createdAt = payload.createdAt;
            dataObj.updatedAt = payload.updatedAt;
            dataObj.version = payload.version;
            dataObj.updatedBy = payload.updatedBy;
            dataObj.totalStudents = payload.totalStudents;
          }

          setBaselineSnapshot(dataObj);
          saveSyncQueue(udise, []);
          markPendingSync(udise, false);
          lastError = '';
          setStatus('live', `सर्व बदल क्लाउडवर सेव्ह (v${payload.version})`);

          if (mergedRemoteChanged && hasOnlyPatches && typeof onRemoteUpdateCb === 'function') {
            onRemoteUpdateCb(normalizedMerged, { mergedAfterConflict: true });
          }
          return true;
        } catch (putErr) {
          if (putErr && putErr.status === 412 && attempt < maxAttempts) {
            console.warn(`ETag conflict (412) on attempt ${attempt} — re-fetching & merging FIFO queue...`);
            saveEtag(udise, '');
            continue;
          }
          throw putErr;
        }
      }
      return false;
    } catch (e) {
      console.error('Push failed:', e);
      lastError = classifySyncError(e);
      markPendingSync(udise, true);
      const isAuthErr = e && (e.status === 401 || e.status === 403 || e.status === 400 || e.code === 'TOKEN_REFRESH_FAILED' || e.code === 'OFFLINE_LOGIN_MODE');
      const qCount = getQueueCount(udise);
      setStatus(isAuthErr ? 'error' : 'pending', isAuthErr ? lastError : `${lastError}${qCount > 0 ? ` (${qCount})` : ''}`);
      return false;
    } finally {
      isPushing = false;
      if (pendingPushAfterCurrent) {
        const nextReq = pendingPushAfterCurrent;
        pendingPushAfterCurrent = null;
        pushDataNow(nextReq.dataObj, nextReq.options);
      }
    }
  }

  function schedulePush(dataObj, delayMs = 800, meta = null) {
    if (!session || !session.udise) return;
    enqueueDiffFromSnapshot(session.udise, dataObj, meta);
    markPendingSync(session.udise, true);
    if (pushTimer) clearTimeout(pushTimer);

    const qCount = getQueueCount(session.udise);
    if (session.offlineMode || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setStatus('pending', `ऑफलाइन — रांगेत (${qCount || 1})`);
      return;
    }

    setStatus('syncing', `बदल सेव्ह होत आहेत (${qCount || 1})...`);
    pushTimer = setTimeout(() => {
      pushTimer = null;
      pushDataNow(dataObj);
    }, delayMs);
  }

  function stopRealtimeListener() {
    if (eventSource) {
      try { eventSource.close(); } catch (e) { /* ignore */ }
      eventSource = null;
    }
  }

  function startRealtimeListener() {
    stopRealtimeListener();
    if (!session || !session.udise || !session.idToken || session.offlineMode) return;
    if (typeof EventSource === 'undefined') return;

    const url = `${DB_BASE}/schools/${session.udise}/data.json?auth=${encodeURIComponent(session.idToken)}`;
    try {
      const es = new EventSource(url);
      eventSource = es;

      es.addEventListener('put', (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (!msg || !msg.data) return;
          // Only handle root put or meaningful updates
          if (msg.path === '/') {
            handleIncomingRemoteSnapshot(decodeFirebaseKeysDeep(msg.data));
          }
        } catch (e) { /* ignore malformed SSE */ }
      });

      es.addEventListener('auth_revoked', async () => {
        try {
          await refreshIdToken();
          startRealtimeListener();
        } catch (e) {
          setStatus('error', 'सत्र संपले — पुन्हा लॉगिन करा');
        }
      });

      es.addEventListener('cancel', () => {
        setStatus('error', 'डेटाबेस Rules किंवा प्रवेश त्रुटी');
      });

      es.onopen = () => {
        if (!hasPendingSync(session.udise)) {
          setStatus('live', 'लाइव्ह सिंक चालू');
        }
      };

      es.onerror = () => {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          setStatus('offline', 'ऑफलाइन मोड');
        }
      };
    } catch (e) {
      console.warn('Could not start SSE listener:', e);
    }
  }

  function handleIncomingRemoteSnapshot(remote) {
    if (!remote || typeof remote !== 'object') return;
    const myDev = getDeviceId();
    // Echo-loop prevention
    if (remote.updatedBy && remote.updatedBy === myDev) return;
    // Ignore stale snapshots by version OR timestamp
    const remoteVer = Number(remote.version) || 0;
    const remoteTs = Number(remote.updatedAt) || 0;
    const curVer = session ? loadServerVersion(session.udise) : lastServerVersion;
    if (remoteVer > 0 && curVer > 0 && remoteVer <= curVer) return;
    if (!remoteVer && remoteTs && remoteTs <= lastSyncedAt) return;

    // If local device has queued offline patches, merge them onto the fresh remote snapshot instead of overwriting!
    if (session && getQueueCount(session.udise) > 0) {
      retryPendingIfNeeded();
      return;
    }

    lastSyncedAt = remoteTs || Date.now();
    if (session && session.udise) {
      saveLastSyncedAt(session.udise, lastSyncedAt);
      if (remoteVer > 0) saveServerVersion(session.udise, remoteVer);
    }
    if (typeof onRemoteUpdateCb === 'function') {
      const normalized = normalizeFirebaseAppData(remote, session ? session.udise : '');
      setBaselineSnapshot(normalized);
      onRemoteUpdateCb(normalized);
    }
  }

  function setPendingRemoteData(data) {
    pendingRemoteData = data;
  }

  function consumePendingRemoteData() {
    const d = pendingRemoteData;
    pendingRemoteData = null;
    return d;
  }

  function initCallbacks({ onRemoteUpdate, onStatusChange }) {
    onRemoteUpdateCb = onRemoteUpdate || null;
    onStatusChangeCb = onStatusChange || null;
  }

  async function retryPendingIfNeeded() {
    if (!session || session.offlineMode || isPushing || lastPushBlockedForDataLoss) return false;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    if (hasPendingSync(session.udise) && typeof window !== 'undefined' && typeof window.__getCurrentAppData === 'function') {
      return pushDataNow(window.__getCurrentAppData());
    }
    return false;
  }

  // Auto-sync when browser regains connectivity, tab regains focus, or every 30s if pending
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('online', async () => {
      if (!session || session.offlineMode) return;
      try {
        await ensureValidToken();
        startRealtimeListener();
        if (hasPendingSync(session.udise) && typeof window.__getCurrentAppData === 'function') {
          await pushDataNow(window.__getCurrentAppData());
        } else {
          setStatus('live', 'पुन्हा ऑनलाइन');
        }
      } catch (e) { /* will retry on manual sync */ }
    });

    window.addEventListener('offline', () => {
      if (session) {
        setStatus(hasPendingSync(session.udise) ? 'pending' : 'offline', 'इंटरनेट बंद (लोकल सेव्ह चालू)');
      }
    });

    window.addEventListener('focus', () => {
      retryPendingIfNeeded();
    });

    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) retryPendingIfNeeded();
      });
    }

    if (typeof setInterval !== 'undefined') {
      retryTimer = setInterval(() => {
        retryPendingIfNeeded();
      }, 30000);
      if (retryTimer && typeof retryTimer.unref === 'function') {
        retryTimer.unref();
      }
    }
  }

  return {
    config: FIREBASE_CONFIG,
    MASTER_ID,
    MASTER_EMAIL,
    isValidUdise,
    udiseToEmail,
    isMasterSession,
    checkSchoolAccess,
    loginMaster,
    masterGetConfig,
    masterSetRegistrationMode,
    masterFetchAllSchools,
    masterSetSchoolAccess,
    sha256Hex,
    getDeviceId,
    loadSession,
    getSession: () => session,
    getStatus: () => syncStatus,
    getLastSyncedAt: () => lastSyncedAt || (session ? loadLastSyncedAt(session.udise) : 0),
    getServerVersion: () => lastServerVersion || (session ? loadServerVersion(session.udise) : 0),
    getLastError: () => lastError,
    wasLastPushBlockedForDataLoss: () => lastPushBlockedForDataLoss,
    getDataRichness,
    isDataLossRisk,
    saveSafetyBackup,
    getSafetyBackup,
    hasSafetyBackup,
    getSyncQueue,
    clearSyncQueue,
    getQueueCount,
    setBaselineSnapshot,
    enqueueDiffFromSnapshot,
    markPendingSync,
    hasPendingSync,
    classifySyncError,
    encodeFirebaseKey,
    decodeFirebaseKey,
    encodeFirebaseKeysDeep,
    decodeFirebaseKeysDeep,
    normalizeFirebaseAppData,
    initCallbacks,
    registerSchool,
    loginSchool,
    changePassword,
    logout,
    ensureValidToken,
    refreshIdToken,
    pullData,
    pushDataNow,
    schedulePush,
    retryPendingIfNeeded,
    startRealtimeListener,
    stopRealtimeListener,
    handleIncomingRemoteSnapshot,
    setPendingRemoteData,
    consumePendingRemoteData
  };
})();

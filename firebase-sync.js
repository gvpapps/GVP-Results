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
  const EMAIL_DOMAIN = 'gvprresult.app';
  const DB_BASE = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, '');
  const API_KEY = FIREBASE_CONFIG.apiKey;

  let session = null;          // { udise, uid, email, idToken, refreshToken, expiresAt, remember, offlineMode }
  let eventSource = null;
  let pushTimer = null;
  let refreshTimer = null;
  let isPushing = false;
  let pendingPushAfterCurrent = false;
  let lastSyncedAt = 0;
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
      throw new Error('ऑफलाइन मोड चालू आहे.');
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

    // Push initial school data if provided
    if (initialData) {
      const normalized = normalizeFirebaseAppData(initialData, udise);
      normalized.schoolInfo.udise = udise;
      normalized.schoolInfo.schoolName = schoolName;
      if (taluka) normalized.schoolInfo.taluka = String(taluka).trim();
      if (district) normalized.schoolInfo.district = String(district).trim();
      await pushDataNow(normalized);
      lastSyncedAt = now;
    }

    scheduleTokenRefresh();
    return { session: newSession, meta: metaPayload };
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
    clearSession();
    setStatus('offline', '');
  }

  /* --------------------------------------------------------------------------
     Firebase Realtime Database REST & SSE Operations
     -------------------------------------------------------------------------- */

  async function rtdbRequest(path, method = 'GET', body = null, retried = false) {
    const token = await ensureValidToken();
    const sep = path.includes('?') ? '&' : '?';
    const url = `${DB_BASE}${path}${sep}auth=${encodeURIComponent(token)}`;
    const opts = {
      method,
      headers: {}
    };
    if (body !== null && method !== 'GET') {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }

    const res = await fetch(url, opts);
    if (res.status === 401 && !retried) {
      await refreshIdToken();
      return rtdbRequest(path, method, body, true);
    }
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const err = new Error(`Database error (${res.status}): ${errText || res.statusText}`);
      err.status = res.status;
      throw err;
    }
    if (method === 'DELETE') return null;
    return res.json();
  }

  async function pullData(defaultFactory = null) {
    if (!session || !session.udise) return null;
    setStatus('syncing', 'क्लाउडवरून डेटा आणत आहे...');
    try {
      const remote = await rtdbRequest(`/schools/${session.udise}/data.json`, 'GET');
      if (remote && typeof remote === 'object') {
        lastSyncedAt = Number(remote.updatedAt) || Date.now();
        markPendingSync(session.udise, false);
        setStatus('live', 'लाइव्ह सिंक चालू');
        return normalizeFirebaseAppData(remote, session.udise, defaultFactory);
      }
      setStatus('live', 'लाइव्ह सिंक चालू');
      return null;
    } catch (e) {
      console.warn('Pull data failed:', e);
      setStatus('offline', 'ऑफलाइन कॅश वापरत आहे');
      throw e;
    }
  }

  async function pushDataNow(dataObj) {
    if (!session || !session.udise || !dataObj) return false;

    if (session.offlineMode || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      markPendingSync(session.udise, true);
      setStatus('pending', 'ऑफलाइन — लोकल सेव्ह झाले');
      return false;
    }

    if (isPushing) {
      pendingPushAfterCurrent = dataObj;
      return false;
    }

    isPushing = true;
    setStatus('syncing', 'सिंक होत आहे...');

    try {
      const now = Date.now();
      const payload = JSON.parse(JSON.stringify(dataObj));
      // Guarantee server security rule compliance: schoolInfo.udise must match logged-in school
      if (!payload.schoolInfo) payload.schoolInfo = {};
      payload.schoolInfo.udise = session.udise;
      payload.updatedAt = now;
      payload.updatedBy = getDeviceId();

      await rtdbRequest(`/schools/${session.udise}/data.json`, 'PUT', payload);
      lastSyncedAt = now;
      markPendingSync(session.udise, false);
      setStatus('live', 'सर्व बदल क्लाउडवर सेव्ह झाले');
      return true;
    } catch (e) {
      console.error('Push failed:', e);
      markPendingSync(session.udise, true);
      const isAuthErr = e && (e.status === 401 || e.status === 403 || e.code === 'TOKEN_REFRESH_FAILED');
      setStatus(isAuthErr ? 'error' : 'pending', isAuthErr ? 'प्रमाणीकरण/Rules त्रुटी' : 'ऑफलाइन — पुन्हा प्रयत्न होईल');
      return false;
    } finally {
      isPushing = false;
      if (pendingPushAfterCurrent) {
        const nextPayload = pendingPushAfterCurrent;
        pendingPushAfterCurrent = null;
        pushDataNow(nextPayload);
      }
    }
  }

  function schedulePush(dataObj, delayMs = 800) {
    if (!session || !session.udise) return;
    markPendingSync(session.udise, true);
    if (pushTimer) clearTimeout(pushTimer);

    if (session.offlineMode || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setStatus('pending', 'ऑफलाइन — लोकल सेव्ह झाले');
      return;
    }

    setStatus('syncing', 'बदल सेव्ह होत आहेत...');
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
            handleIncomingRemoteSnapshot(msg.data);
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
    // Ignore stale snapshots
    const remoteTs = Number(remote.updatedAt) || 0;
    if (remoteTs && remoteTs <= lastSyncedAt) return;

    lastSyncedAt = remoteTs || Date.now();
    if (typeof onRemoteUpdateCb === 'function') {
      const normalized = normalizeFirebaseAppData(remote, session ? session.udise : '');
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

  // Auto-sync when browser regains internet connectivity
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
  }

  return {
    config: FIREBASE_CONFIG,
    isValidUdise,
    udiseToEmail,
    sha256Hex,
    getDeviceId,
    loadSession,
    getSession: () => session,
    getStatus: () => syncStatus,
    getLastSyncedAt: () => lastSyncedAt,
    hasPendingSync,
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
    startRealtimeListener,
    stopRealtimeListener,
    handleIncomingRemoteSnapshot,
    setPendingRemoteData,
    consumePendingRemoteData
  };
})();

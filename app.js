/**
 * शाळा निकाल सॉफ्टवेअर (School Result Software) - इयत्ता १ ली ते ८ वी
 * निर्माता: श्री. गणेश विलास पष्टे (Creator: Ganesh Pashte)
 * शाळा: रायगड जिल्हा परिषद शाळा - मोहपाडा ,ता-कर्जत ,जि - रायगड
 */

// Load initial data
const STORAGE_KEY = 'MAHARASHTRA_RESULT_SOFTWARE_DATA_V1';
const PRE_UDISE_BACKUP_KEY = 'MAHARASHTRA_RESULT_SOFTWARE_PRE_UDISE_BACKUP';

// Default initial state
const DEFAULT_APP_DATA = {
  schoolInfo: {
    schoolName: "रायगड जिल्हा परिषद शाळा - मोहपाडा ,ता-कर्जत ,जि - रायगड",
    officeName: "पंचायत समिती कर्जत",
    taluka: "कर्जत",
    district: "रायगड",
    udise: "27240219201",
    session: "2024-25",
    creatorName: "श्री. गणेश विलास पष्टे",
    creatorRole: "सॉफ्टवेअर निर्माता / शिक्षक",
    creatorContact: "Ganesh Pashte",
    headmasterName: "मुख्याध्यापक",
    officerName: "प्रकल्प अधिकारी / गटशिक्षणाधिकारी",
    teachers: {
      1: "श्री गणेश विलास पष्टे",
      2: "श्री गणेश विलास पष्टे",
      3: "",
      4: "श्री .योगेश बाबासाहेब धुमाळ",
      5: "श्री .योगेश बाबासाहेब धुमाळ",
      6: "",
      7: "",
      8: ""
    },
    workingDays: {
      1: 220, 2: 220, 3: 220, 4: 220, 5: 220, 6: 220, 7: 220, 8: 220
    },
    activeClasses: [1, 2, 3, 4, 5, 6, 7, 8]
  },
  classSubjectConfigs: {
    1: { maxMarks: 600, subjects: ['मराठी', 'इंग्रजी', 'गणित', 'कला', 'कार्या', 'शाशि'] },
    2: { maxMarks: 600, subjects: ['मराठी', 'इंग्रजी', 'गणित', 'कला', 'कार्या', 'शाशि'] },
    3: { maxMarks: 700, subjects: ['मराठी', 'इंग्रजी', 'गणित', 'प.अ-1व2', 'कला', 'कार्या', 'शाशि'] },
    4: { maxMarks: 700, subjects: ['मराठी', 'इंग्रजी', 'गणित', 'प.अ-1व2', 'कला', 'कार्या', 'शाशि'] },
    5: { maxMarks: 800, subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'पअ-1,2', 'कला', 'कार्या', 'शाशि'] },
    6: { maxMarks: 900, subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'] },
    7: { maxMarks: 900, subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'] },
    8: { maxMarks: 900, subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'] }
  },
  classesData: {
    1: {
      classNum: 1,
      className: "इयत्ता १ ली",
      teacher: "श्री गणेश विलास पष्टे",
      workingDays: 220,
      maxMarks: 600,
      subjects: ['मराठी', 'इंग्रजी', 'गणित', 'कला', 'कार्या', 'शाशि'],
      students: [
        {
          roll: 1,
          name: "दक्ष गुरुनाथ चिमटे",
          gender: "मुलगा",
          presentDays: 212,
          sem1Marks: { "मराठी": 72, "इंग्रजी": 68, "गणित": 75, "कला": 80, "कार्या": 78, "शाशि": 82 },
          sem2Marks: { "मराठी": 76, "इंग्रजी": 70, "गणित": 78, "कला": 82, "कार्या": 80, "शाशि": 85 }
        }
      ]
    },
    2: {
      classNum: 2,
      className: "इयत्ता २ री",
      teacher: "श्री गणेश विलास पष्टे",
      workingDays: 220,
      maxMarks: 600,
      subjects: ['मराठी', 'इंग्रजी', 'गणित', 'कला', 'कार्या', 'शाशि'],
      students: [
        { roll: 1, name: "प्रतीक्षा तुकाराम कारोटे", gender: "मुलगी", presentDays: 215, sem1Marks: { "मराठी": 75, "इंग्रजी": 70, "गणित": 78, "कला": 80, "कार्या": 82, "शाशि": 85 }, sem2Marks: { "मराठी": 78, "इंग्रजी": 72, "गणित": 80, "कला": 85, "कार्या": 84, "शाशि": 88 } },
        { roll: 2, name: "विधी दीपक शिद", gender: "मुलगी", presentDays: 210, sem1Marks: { "मराठी": 68, "इंग्रजी": 65, "गणित": 70, "कला": 75, "कार्या": 78, "शाशि": 80 }, sem2Marks: { "मराठी": 72, "इंग्रजी": 68, "गणित": 74, "कला": 78, "कार्या": 80, "शाशि": 82 } },
        { roll: 3, name: "आराध्या यशवंत भवारी", gender: "मुलगी", presentDays: 218, sem1Marks: { "मराठी": 82, "इंग्रजी": 78, "गणित": 85, "कला": 88, "कार्या": 86, "शाशि": 90 }, sem2Marks: { "मराठी": 85, "इंग्रजी": 80, "गणित": 88, "कला": 90, "कार्या": 88, "शाशि": 92 } },
        { roll: 4, name: "परी काशिनाथ गिघे", gender: "मुलगी", presentDays: 205, sem1Marks: { "मराठी": 65, "इंग्रजी": 60, "गणित": 68, "कला": 72, "कार्या": 75, "शाशि": 78 }, sem2Marks: { "मराठी": 68, "इंग्रजी": 64, "गणित": 70, "कला": 76, "कार्या": 78, "शाशि": 80 } },
        { roll: 5, name: "रुद्र प्रकाश घिगे", gender: "मुलगा", presentDays: 212, sem1Marks: { "मराठी": 70, "इंग्रजी": 66, "गणित": 72, "कला": 76, "कार्या": 80, "शाशि": 82 }, sem2Marks: { "मराठी": 74, "इंग्रजी": 70, "गणित": 76, "कला": 80, "कार्या": 82, "शाशि": 85 } },
        { roll: 6, name: "अथर्व दिनेश कारोटे", gender: "मुलगा", presentDays: 214, sem1Marks: { "मराठी": 78, "इंग्रजी": 74, "गणित": 80, "कला": 82, "कार्या": 84, "शाशि": 86 }, sem2Marks: { "मराठी": 80, "इंग्रजी": 76, "गणित": 82, "कला": 85, "कार्या": 86, "शाशि": 88 } },
        { roll: 7, name: "ऋषी दीपक चिमटे", gender: "मुलगा", presentDays: 208, sem1Marks: { "मराठी": 62, "इंग्रजी": 58, "गणित": 65, "कला": 70, "कार्या": 72, "शाशि": 75 }, sem2Marks: { "मराठी": 65, "इंग्रजी": 62, "गणित": 68, "कला": 74, "कार्या": 75, "शाशि": 78 } },
        { roll: 8, name: "गणेश महेंद्र घिगे", gender: "मुलगा", presentDays: 216, sem1Marks: { "मराठी": 80, "इंग्रजी": 75, "गणित": 82, "कला": 85, "कार्या": 86, "शाशि": 88 }, sem2Marks: { "मराठी": 84, "इंग्रजी": 78, "गणित": 85, "कला": 88, "कार्या": 88, "शाशि": 90 } }
      ]
    },
    3: {
      classNum: 3,
      className: "इयत्ता ३ री",
      teacher: "श्री गणेश विलास पष्टे",
      workingDays: 220,
      maxMarks: 700,
      subjects: ['मराठी', 'इंग्रजी', 'गणित', 'प.अ-1व2', 'कला', 'कार्या', 'शाशि'],
      students: []
    },
    4: {
      classNum: 4,
      className: "इयत्ता ४ थी",
      teacher: "श्री .योगेश बाबासाहेब धुमाळ",
      workingDays: 220,
      maxMarks: 700,
      subjects: ['मराठी', 'इंग्रजी', 'गणित', 'प.अ-1व2', 'कला', 'कार्या', 'शाशि'],
      students: [
        {
          roll: 1,
          name: "मोनिका गजानन चिमटे",
          gender: "मुलगी",
          presentDays: 175,
          sem1Marks: { "मराठी": 60, "इंग्रजी": 49, "गणित": 55, "प.अ-1व2": 52, "कला": 42, "कार्या": 50, "शाशि": 50 },
          sem2Marks: { "मराठी": 52, "इंग्रजी": 63, "गणित": 60, "प.अ-1व2": 58, "कला": 55, "कार्या": 57, "शाशि": 62 }
        },
        {
          roll: 2,
          name: "आर्यन सुदाम जोशी",
          gender: "मुलगी",
          presentDays: 210,
          sem1Marks: { "मराठी": 53, "इंग्रजी": 77, "गणित": 63, "प.अ-1व2": 76, "कला": 70, "कार्या": 55, "शाशि": 55 },
          sem2Marks: { "मराठी": 81, "इंग्रजी": 80, "गणित": 77, "प.अ-1व2": 79, "कला": 90, "कार्या": 90, "शाशि": 95 }
        },
        {
          roll: 3,
          name: "प्रज्ञा काशिनाथ घिगे",
          gender: "मुलगा",
          presentDays: 214,
          sem1Marks: { "मराठी": 63, "इंग्रजी": 73, "गणित": 63, "प.अ-1व2": 72, "कला": 82, "कार्या": 90, "शाशि": 65 },
          sem2Marks: { "मराठी": 80, "इंग्रजी": 73, "गणित": 77, "प.अ-1व2": 84, "कला": 85, "कार्या": 90, "शाशि": 85 }
        }
      ]
    },
    5: {
      classNum: 5,
      className: "इयत्ता ५ वी",
      teacher: "श्री .योगेश बाबासाहेब धुमाळ",
      workingDays: 220,
      maxMarks: 800,
      subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'पअ-1,2', 'कला', 'कार्या', 'शाशि'],
      students: [
        {
          roll: 1,
          name: "तेजस्विनी तुकाराम कारोटे",
          gender: "मुलगी",
          presentDays: 211,
          sem1Marks: { "मराठी": 61, "हिंदी": 65, "इंग्रजी": 68, "गणित": 68, "पअ-1,2": 66, "कला": 70, "कार्या": 70, "शाशि": 70 },
          sem2Marks: { "मराठी": 75, "हिंदी": 71, "इंग्रजी": 67, "गणित": 74, "पअ-1,2": 68, "कला": 75, "कार्या": 75, "शाशि": 75 }
        },
        {
          roll: 2,
          name: "ओमकार शंकर कारोटे",
          gender: "मुलगा",
          presentDays: 210,
          sem1Marks: { "मराठी": 61, "हिंदी": 63, "इंग्रजी": 57, "गणित": 60, "पअ-1,2": 69, "कला": 70, "कार्या": 75, "शाशि": 70 },
          sem2Marks: { "मराठी": 73, "हिंदी": 69, "इंग्रजी": 69, "गणित": 68, "पअ-1,2": 69, "कला": 80, "कार्या": 70, "शाशि": 75 }
        },
        {
          roll: 3,
          name: "सुमित वसंत चिमटे",
          gender: "मुलगा",
          presentDays: 190,
          sem1Marks: { "मराठी": 64, "हिंदी": 61, "इंग्रजी": 56, "गणित": 64, "पअ-1,2": 57, "कला": 50, "कार्या": 70, "शाशि": 60 },
          sem2Marks: { "मराठी": 65, "हिंदी": 74, "इंग्रजी": 74, "गणित": 66, "पअ-1,2": 69, "कला": 70, "कार्या": 75, "शाशि": 70 }
        }
      ]
    },
    6: {
      classNum: 6,
      className: "इयत्ता ६ वी",
      teacher: "",
      workingDays: 220,
      maxMarks: 900,
      subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'],
      students: []
    },
    7: {
      classNum: 7,
      className: "इयत्ता ७ वी",
      teacher: "",
      workingDays: 220,
      maxMarks: 900,
      subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'],
      students: []
    },
    8: {
      classNum: 8,
      className: "इयत्ता ८ वी",
      teacher: "",
      workingDays: 220,
      maxMarks: 900,
      subjects: ['मराठी', 'हिंदी', 'इंग्रजी', 'गणित', 'विज्ञान', 'सा.शास्त्र', 'कला', 'कार्या', 'शाशि'],
      students: []
    }
  }
};

// Current Application State
let appData = null;
let currentTab = 'dashboard';
let currentSelectedClass = 4; // default view class 4 which has rich data
let currentSelectedStudentRoll = null;

// Mobile-only Card View State (zero effect on PC/Desktop layout)
let mobileMarkStudentIdx = 0;
let mobileMarkSem = 1;
let mobileCceSem = 1;
let cceSelectedStudentIdx = 0;
let cceViewMode = 'easy';      // 'easy' (default big font) | 'subject' (fast bulk) | 'print' (Image-2 preview)
let cceActiveSem = 1;          // 1 | 2
let ccePrintTerm = 'both';     // 'sem1' | 'sem2' | 'both'
let cceSelectedSubject = '';
let cceLockMaxMarks = false;   // Lock inline 'गुण पैकी' while rapidly typing marks
let descSelectedStudentIdx = 0;
let mobileDescSem = 1;
let hajeriMobileStudentIdx = 0;
let reportCardFormat = 'booklet';     // 'booklet' (2-page bi-fold A4 landscape) | 'classic' (1-page A4 portrait)
let reportCardTheme = 'yellow';       // 'yellow' (booklet look) | 'white' (ink-saving B&W)
let reportCardBookletPage = 'both';   // 'both' | 'outer' | 'inner'
let showBookletMetaEditor = false;
let annualRegisterMode = 'detailed';  // 'detailed' (auto marks+grades) | 'compact' (marks only)
let annualRegisterTerm = 'both';      // 'sem1' | 'sem2' | 'both'

// UDISE Import State
let udiseImportState = {
  workbook: null,
  fileName: '',
  sheetNames: [],
  selectedSheet: '',
  meta: { udise: '', session: '' },
  rows: [], // parsed preview student rows with _uid, _selected, _warnings
  filterClass: 'all',
  filterSearch: '',
  options: {
    mode: 'merge',            // 'merge' (default) | 'replace'
    nameFormat: 'title',      // 'title' | 'original'
    sortOrder: 'alpha',       // 'alpha' | 'file'
    updateSchoolInfo: true,
    syncActiveClasses: false,
    selectedClasses: [1, 2, 3, 4, 5, 6, 7, 8]
  },
  lastResult: null            // summary shown right after import
};

// Get active school-specific localStorage key
function getSchoolStorageKey() {
  if (typeof FirebaseSync !== 'undefined') {
    const sess = FirebaseSync.getSession();
    if (sess && sess.udise) {
      return `${STORAGE_KEY}_${sess.udise}`;
    }
  }
  return STORAGE_KEY;
}

// Create clean blank school template (prevents leaking demo/Mohpada data to new schools)
function createBlankSchoolData(udise, schoolName = '', taluka = '', district = '') {
  const blank = JSON.parse(JSON.stringify(DEFAULT_APP_DATA));
  blank.schoolInfo.udise = String(udise || '').trim();
  blank.schoolInfo.schoolName = String(schoolName || '').trim() || `शाळा (${blank.schoolInfo.udise})`;
  blank.schoolInfo.officeName = taluka ? `पंचायत समिती ${taluka}` : 'पंचायत समिती';
  blank.schoolInfo.taluka = String(taluka || '').trim();
  blank.schoolInfo.district = String(district || '').trim();
  blank.schoolInfo.session = '2026-27';
  blank.schoolInfo.teachers = { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '' };
  blank.schoolInfo.workingDays = { 1: 220, 2: 220, 3: 220, 4: 220, 5: 220, 6: 220, 7: 220, 8: 220 };
  blank.schoolInfo.activeClasses = [1, 2, 3, 4, 5, 6, 7, 8];
  for (let c = 1; c <= 8; c++) {
    if (blank.classesData[c]) {
      blank.classesData[c].teacher = '';
      blank.classesData[c].workingDays = 220;
      blank.classesData[c].students = [];
    }
  }
  return blank;
}

function showFileProtocolWarningIfNeeded() {
  try {
    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      const b = document.getElementById('file-protocol-warning-banner');
      if (b) b.style.display = 'block';
    }
  } catch (e) { /* ignore */ }
}

// Initialize App (with multi-school Firebase Auth gate when loaded)
function initApp() {
  showFileProtocolWarningIfNeeded();
  bindNavigationEvents();

  if (typeof window !== 'undefined') {
    window.__getCurrentAppData = () => appData;
  }

  if (typeof FirebaseSync !== 'undefined') {
    FirebaseSync.initCallbacks({
      onRemoteUpdate: handleIncomingFirebaseUpdate,
      onStatusChange: updateSyncStatusUi
    });

    const existingSession = FirebaseSync.loadSession();
    if (existingSession && FirebaseSync.isMasterSession && FirebaseSync.isMasterSession(existingSession)) {
      hideAuthOverlay();
      openMasterAdminPanel();
      return;
    }
    if (!existingSession || !existingSession.udise) {
      showAuthOverlay('login');
      updateSyncStatusUi('offline', '');
      return;
    }

    hideAuthOverlay();
    loadDataFromStorage();
    updateHeaderSchoolInfo();
    renderCurrentTab();

    // Connect to Firebase in background for fresh token, sync & live updates
    bootstrapFirebaseAfterAuth(existingSession);
    return;
  }

  loadDataFromStorage();
  updateHeaderSchoolInfo();
  renderCurrentTab();
}

async function bootstrapFirebaseAfterAuth(sess) {
  if (typeof FirebaseSync === 'undefined' || !sess) return;
  if (sess.offlineMode) {
    updateSyncStatusUi('error', 'ऑफलाइन मोडमध्ये लॉगिन झाले — पुन्हा ऑनलाइन लॉगिन करा');
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    updateSyncStatusUi(FirebaseSync.hasPendingSync(sess.udise) ? 'pending' : 'offline', 'इंटरनेट बंद — ऑफलाइन कॅश वापरत आहे');
    return;
  }

  try {
    await FirebaseSync.ensureValidToken();
    if (FirebaseSync.checkSchoolAccess) {
      const acc = await FirebaseSync.checkSchoolAccess(sess.udise);
      if (!acc.allowed) {
        const msg = `⛔ या शाळेचा अ‍ॅक्सेस सध्या बंद आहे. कारण: ${acc.reason} कृपया श्री. गणेश विलास पष्टे यांच्याशी संपर्क साधा.`;
        FirebaseSync.logout();
        showAuthOverlay('login');
        showAuthError(msg);
        showToast(msg, 'error');
        return;
      }
    }
    const localUpdatedAt = Number(appData && appData.updatedAt) || 0;
    const isPending = FirebaseSync.hasPendingSync(sess.udise) || (FirebaseSync.getQueueCount ? FirebaseSync.getQueueCount(sess.udise) > 0 : false);
    const localRich = FirebaseSync.getDataRichness ? FirebaseSync.getDataRichness(appData) : { students: 0 };

    if (isPending && localRich.students > 0) {
      await FirebaseSync.pushDataNow(appData);
    } else {
      const remoteData = await FirebaseSync.pullData(() => createBlankSchoolData(sess.udise), true);
      if (remoteData) {
        const remoteUpdatedAt = Number(remoteData.updatedAt) || 0;
        const remotePoorer = FirebaseSync.isDataLossRisk ? FirebaseSync.isDataLossRisk(appData, remoteData) : false;
        // Golden Rules: NEVER overwrite newer or richer local data with an older/empty cloud snapshot!
        if (remotePoorer) {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
          showToast('🛡️ सुरक्षा अलर्ट: क्लाउडपेक्षा या डिव्हाइसवर जास्त माहिती आहे — स्थानिक डेटा सुरक्षित ठेवला आहे.', 'warning');
          updateSyncStatusUi('error', 'क्लाउडवर कमी डेटा — स्थानिक डेटा सुरक्षित ठेवला');
        } else if (localUpdatedAt > remoteUpdatedAt) {
          await FirebaseSync.pushDataNow(appData);
        } else {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
          appData = remoteData;
          saveDataToStorage(true);
          updateHeaderSchoolInfo();
          renderCurrentTab();
        }
      } else if (localRich.students > 0) {
        // First time cloud sync ONLY when local actually has students (never auto-push blank!)
        await FirebaseSync.pushDataNow(appData);
      }
    }
    FirebaseSync.startRealtimeListener();
  } catch (err) {
    console.warn('Firebase bootstrap issue:', err);
    if (err && (err.code === 'TOKEN_REFRESH_FAILED' || err.status === 401)) {
      showToast('सत्र कालबाह्य झाले आहे — कृपया पुन्हा लॉगिन करा.', 'warning');
      FirebaseSync.logout();
      showAuthOverlay('login');
    } else {
      const reason = FirebaseSync.classifySyncError ? FirebaseSync.classifySyncError(err) : (err.message || 'सिंक त्रुटी');
      const isAuthOrRuleErr = err && (err.status === 403 || err.status === 400 || err.code === 'OFFLINE_LOGIN_MODE');
      updateSyncStatusUi(isAuthOrRuleErr ? 'error' : 'offline', reason);
      if (isAuthOrRuleErr) {
        showToast(reason, 'error');
      }
    }
  }
}

function handleIncomingFirebaseUpdate(normalizedRemote) {
  if (!normalizedRemote) return;
  const sess = (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession) ? FirebaseSync.getSession() : null;
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.isDataLossRisk && FirebaseSync.isDataLossRisk(appData, normalizedRemote)) {
    if (sess && FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
    showToast('🛡️ सुरक्षा अलर्ट: क्लाउडवरून रिकामा/कमी डेटा आला होता — तुमचा स्थानिक डेटा सुरक्षित ठेवला आहे!', 'warning');
    return;
  }
  const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
  const isTyping = activeEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName);

  if (isTyping) {
    FirebaseSync.setPendingRemoteData(normalizedRemote);
    const banner = document.getElementById('remote-update-banner');
    if (banner) banner.style.display = 'flex';
    return;
  }

  if (sess && FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
  appData = normalizedRemote;
  saveDataToStorage(true);
  updateHeaderSchoolInfo();
  renderCurrentTab();
  showToast('दुसऱ्या डिव्हाइसवरून नवीन डेटा सिंक झाला!', 'info');
}

function applyPendingRemoteUpdate() {
  const pending = typeof FirebaseSync !== 'undefined' ? FirebaseSync.consumePendingRemoteData() : null;
  const banner = document.getElementById('remote-update-banner');
  if (banner) banner.style.display = 'none';
  if (pending) {
    const sess = FirebaseSync.getSession ? FirebaseSync.getSession() : null;
    if (sess && FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
    appData = pending;
    saveDataToStorage(true);
    updateHeaderSchoolInfo();
    renderCurrentTab();
    showToast('नवीन डेटा यशस्वीरीत्या लागू केला!', 'success');
  }
}

function dismissRemoteUpdateBanner() {
  const banner = document.getElementById('remote-update-banner');
  if (banner) banner.style.display = 'none';
}

function updateSyncStatusUi(status, detail = '') {
  const btn = document.getElementById('sync-status-btn');
  if (!btn) return;
  btn.className = `sync-status-pill ${status} no-print`;
  const qCount = (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession && FirebaseSync.getSession() && FirebaseSync.getQueueCount)
    ? FirebaseSync.getQueueCount(FirebaseSync.getSession().udise)
    : 0;
  let label = '⚪ ऑफलाइन';
  if (status === 'live') label = '🟢 लाइव्ह सिंक';
  else if (status === 'syncing') label = '🟡 सिंक होत आहे...';
  else if (status === 'pending') label = qCount > 0 ? `🟠 सिंक बाकी (${qCount})` : '🟠 सिंक बाकी';
  else if (status === 'error') label = '🔴 सिंक त्रुटी';
  btn.textContent = label;
  btn.title = detail ? `${detail} — आता सिंक करण्यासाठी क्लिक करा` : 'आता सिंक करण्यासाठी क्लिक करा';
}

async function triggerManualSync() {
  if (typeof FirebaseSync === 'undefined') return;
  const sess = FirebaseSync.getSession();
  if (!sess) {
    showAuthOverlay('login');
    return;
  }
  if (FirebaseSync.isMasterSession && FirebaseSync.isMasterSession(sess)) {
    refreshMasterSchoolsList();
    return;
  }
  if (sess.offlineMode) {
    const msg = 'तुम्ही ऑफलाइन मोडमध्ये लॉगिन केले आहे. क्लाउड सिंक सुरू करण्यासाठी एकदा लॉगआउट करून पुन्हा ऑनलाइन लॉगिन करा.';
    updateSyncStatusUi('error', msg);
    showToast(msg, 'warning');
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    showToast('सध्या इंटरनेट बंद आहे. ऑनलाइन आल्यावर आपोआप सिंक होईल.', 'warning');
    return;
  }
  try {
    await FirebaseSync.ensureValidToken();
    if (FirebaseSync.checkSchoolAccess) {
      const acc = await FirebaseSync.checkSchoolAccess(sess.udise);
      if (!acc.allowed) {
        const msg = `⛔ या शाळेचा अ‍ॅक्सेस सध्या बंद आहे. कारण: ${acc.reason} कृपया श्री. गणेश विलास पष्टे यांच्याशी संपर्क साधा.`;
        FirebaseSync.logout();
        showAuthOverlay('login');
        showAuthError(msg);
        showToast(msg, 'error');
        return;
      }
    }
    const localUpdatedAt = Number(appData && appData.updatedAt) || 0;
    if (FirebaseSync.hasPendingSync(sess.udise)) {
      const ok = await FirebaseSync.pushDataNow(appData);
      if (ok) {
        showToast('✅ सर्व स्थानिक बदल क्लाउडवर सेव्ह झाले!', 'success');
      } else {
        showToast(`⚠️ क्लाउड सिंक झाले नाही: ${FirebaseSync.getLastError() || 'कृपया पुन्हा प्रयत्न करा.'}`, 'error');
      }
    } else {
      const remoteData = await FirebaseSync.pullData(() => createBlankSchoolData(sess.udise), true);
      if (remoteData) {
        const remoteUpdatedAt = Number(remoteData.updatedAt) || 0;
        const remotePoorer = FirebaseSync.isDataLossRisk ? FirebaseSync.isDataLossRisk(appData, remoteData) : false;
        if (remotePoorer) {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
          showToast('🛡️ सुरक्षा अलर्ट: क्लाउडवरील डेटापेक्षा या डिव्हाइसवर जास्त माहिती आहे — स्थानिक डेटा सुरक्षित ठेवला आहे!', 'warning');
          updateSyncStatusUi('error', 'क्लाउडवर कमी डेटा — स्थानिक डेटा सुरक्षित');
        } else if (localUpdatedAt > remoteUpdatedAt) {
          const ok = await FirebaseSync.pushDataNow(appData);
          if (ok) {
            showToast('✅ नवीन स्थानिक बदल क्लाउडवर पाठवले!', 'success');
          } else {
            showToast(`⚠️ क्लाउड सिंक झाले नाही: ${FirebaseSync.getLastError() || 'तपासा.'}`, 'error');
          }
        } else {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(sess.udise, appData);
          appData = remoteData;
          saveDataToStorage(true);
          updateHeaderSchoolInfo();
          renderCurrentTab();
          showToast('✅ क्लाउड डेटा अद्ययावत आहे!', 'success');
        }
      } else {
        const ok = await FirebaseSync.pushDataNow(appData);
        showToast(ok ? '✅ डेटा प्रथमच क्लाउडवर सेव्ह झाला!' : `⚠️ सिंक त्रुटी: ${FirebaseSync.getLastError() || ''}`, ok ? 'success' : 'error');
      }
    }
    FirebaseSync.startRealtimeListener();
  } catch (err) {
    const reason = FirebaseSync.classifySyncError ? FirebaseSync.classifySyncError(err) : (err.message || 'सिंक करताना त्रुटी आली!');
    showToast(reason, 'error');
  }
}

/* --------------------------------------------------------------------------
   Login / Register / Logout UI Handlers
   -------------------------------------------------------------------------- */

function showAuthOverlay(tab = 'login') {
  const overlay = document.getElementById('auth-overlay');
  if (overlay) overlay.classList.remove('hidden');
  switchAuthTab(tab);
  hideAuthError();
}

function hideAuthOverlay() {
  const overlay = document.getElementById('auth-overlay');
  if (overlay) overlay.classList.add('hidden');
  hideAuthError();
}

let masterAdminState = {
  schools: [],
  registrationMode: 'open',
  search: '',
  filter: 'all', // 'all' | 'active' | 'blocked'
  loading: false
};

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  const isReg = tab === 'register';
  const isMaster = tab === 'master';
  const loginTab = document.getElementById('auth-tab-login');
  const regTab = document.getElementById('auth-tab-register');
  const masterTab = document.getElementById('auth-tab-master');
  const loginForm = document.getElementById('auth-login-form');
  const regForm = document.getElementById('auth-register-form');
  const masterForm = document.getElementById('auth-master-form');
  if (loginTab) loginTab.classList.toggle('active', isLogin);
  if (regTab) regTab.classList.toggle('active', isReg);
  if (masterTab) masterTab.classList.toggle('active', isMaster);
  if (loginForm) loginForm.style.display = isLogin ? '' : 'none';
  if (regForm) regForm.style.display = isReg ? '' : 'none';
  if (masterForm) masterForm.style.display = isMaster ? '' : 'none';
  hideAuthError();
}

async function handleMasterLogin(event) {
  event.preventDefault();
  hideAuthError();
  const adminId = (document.getElementById('master-id-input').value || '').trim();
  const password = document.getElementById('master-password-input').value || '';
  const btn = document.getElementById('auth-master-btn');
  const origText = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '⏳ तपासत आहे...'; }

  try {
    await FirebaseSync.loginMaster({ adminId, password, remember: true });
    hideAuthOverlay();
    await openMasterAdminPanel();
    showToast('🛡️ मास्टर अॅडमिन पॅनलमध्ये स्वागत आहे!', 'success');
  } catch (err) {
    showAuthError(err.message || 'मास्टर लॉगिन करताना त्रुटी आली!');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = origText; }
  }
}

async function openMasterAdminPanel() {
  const nav = document.querySelector('.main-nav');
  if (nav) nav.style.display = 'none';
  const mobNav = document.getElementById('mobile-bottom-nav');
  if (mobNav) mobNav.style.display = 'none';
  const syncBtn = document.getElementById('sync-status-btn');
  if (syncBtn) {
    syncBtn.className = 'sync-status-pill live no-print';
    syncBtn.textContent = '🛡️ मास्टर मोड';
  }
  const hName = document.getElementById('header-school-name');
  if (hName) hName.textContent = 'मास्टर अॅडमिन नियंत्रण पॅनल (सर्व शाळा)';
  masterAdminState.loading = true;
  renderMasterAdminView();
  await refreshMasterSchoolsList();
}

async function refreshMasterSchoolsList() {
  masterAdminState.loading = true;
  renderMasterAdminView();
  try {
    await FirebaseSync.ensureValidToken();
    const [schools, cfg] = await Promise.all([
      FirebaseSync.masterFetchAllSchools(),
      FirebaseSync.masterGetConfig()
    ]);
    masterAdminState.schools = schools || [];
    masterAdminState.registrationMode = cfg ? cfg.registrationMode : 'open';
  } catch (err) {
    showToast(err.message || 'शाळा यादी आणताना त्रुटी आली!', 'error');
  } finally {
    masterAdminState.loading = false;
    renderMasterAdminView();
  }
}

function setMasterSearch(val) {
  masterAdminState.search = String(val || '').trim().toLowerCase();
  renderMasterAdminView();
}

function setMasterFilter(flt) {
  masterAdminState.filter = ['all', 'active', 'blocked'].includes(flt) ? flt : 'all';
  renderMasterAdminView();
}

async function toggleMasterSchoolAccess(udise, enableNow) {
  let reason = '';
  if (!enableNow) {
    const inp = prompt(`UDISE ${udise} या शाळेचा अ‍ॅक्सेस बंद करायचे कारण लिहा (ऐच्छिक):`, 'प्रशासकांकडून तात्पुरते बंद');
    if (inp === null) return;
    reason = inp.trim();
  }
  const school = masterAdminState.schools.find(s => s.udise === udise);
  const keepExpiry = enableNow ? 0 : (school ? Number(school.expiresAt) || 0 : 0);
  try {
    await FirebaseSync.masterSetSchoolAccess(udise, { enabled: !!enableNow, reason, expiresAt: keepExpiry });
    showToast(enableNow ? `✅ UDISE ${udise} चा अ‍ॅक्सेस पुन्हा चालू केला!` : `🚫 UDISE ${udise} चा अ‍ॅक्सेस बंद केला!`, enableNow ? 'success' : 'warning');
    await refreshMasterSchoolsList();
  } catch (err) {
    showToast(err.message || 'स्थिती बदलताना त्रुटी आली!', 'error');
  }
}

async function updateMasterSchoolExpiry(udise, dateIso) {
  const school = masterAdminState.schools.find(s => s.udise === udise);
  let expiresAt = 0;
  if (dateIso) {
    const dt = new Date(`${dateIso}T23:59:59`);
    if (!isNaN(dt.getTime())) expiresAt = dt.getTime();
  }
  try {
    await FirebaseSync.masterSetSchoolAccess(udise, {
      enabled: school ? school.enabled : true,
      reason: school ? school.reason : '',
      expiresAt
    });
    showToast(expiresAt ? `📅 वैधता तारीख ${dateIso} सेट केली!` : '♾️ वैधता अमर्याद (Unlimited) केली!', 'success');
    await refreshMasterSchoolsList();
  } catch (err) {
    showToast(err.message || 'वैधता सेट करताना त्रुटी आली!', 'error');
  }
}

async function switchMasterRegistrationMode(mode) {
  try {
    const updated = await FirebaseSync.masterSetRegistrationMode(mode);
    masterAdminState.registrationMode = updated;
    renderMasterAdminView();
    showToast(updated === 'approval' ? '🔒 नवीन नोंदणीसाठी मास्टर मंजुरी आवश्यक केली!' : '🟢 नवीन शाळा नोंदणी खुली (Option A) केली!', 'success');
  } catch (err) {
    showToast(err.message || 'मोड बदलताना त्रुटी आली!', 'error');
  }
}

function handleMasterLogout() {
  if (!confirm('मास्टर पॅनलमधून लॉगआउट करायचे का?')) return;
  FirebaseSync.logout();
  const nav = document.querySelector('.main-nav');
  if (nav) nav.style.display = '';
  const mobNav = document.getElementById('mobile-bottom-nav');
  if (mobNav) mobNav.style.display = '';
  showAuthOverlay('login');
}

function renderMasterAdminView() {
  const container = document.getElementById('tab-container');
  if (!container) return;

  const list = masterAdminState.schools || [];
  const totalCount = list.length;
  const activeCount = list.filter(s => s.enabled && !s.expired).length;
  const blockedCount = list.filter(s => !s.enabled).length;
  const expiredCount = list.filter(s => s.enabled && s.expired).length;

  const q = masterAdminState.search;
  const filtered = list.filter(s => {
    if (masterAdminState.filter === 'active' && (!s.enabled || s.expired)) return false;
    if (masterAdminState.filter === 'blocked' && s.enabled && !s.expired) return false;
    if (q) {
      const hay = `${s.udise} ${s.schoolName} ${s.taluka} ${s.district}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const rowsHtml = filtered.length === 0
    ? `<tr><td colspan="7" style="padding:2rem; color:#64748b;">${masterAdminState.loading ? '⏳ शाळांची यादी लोड होत आहे...' : 'कोणतीही शाळा सापडली नाही.'}</td></tr>`
    : filtered.map(s => {
        const isActive = s.enabled && !s.expired;
        const badge = !s.enabled
          ? `<span class="badge-grade grade-E2">🔴 बंद</span>`
          : s.expired
            ? `<span class="badge-grade grade-D">⏳ मुदत संपली</span>`
            : `<span class="badge-grade grade-A1">🟢 चालू</span>`;
        const expVal = s.expiresAt ? new Date(s.expiresAt).toISOString().slice(0, 10) : '';
        return `
          <tr>
            <td><strong>${escapeHtml(s.udise)}</strong></td>
            <td class="text-left">
              <strong>${escapeHtml(s.schoolName)}</strong>
              ${s.reason && !isActive ? `<div style="font-size:0.74rem; color:#b91c1c;">कारण: ${escapeHtml(s.reason)}</div>` : ''}
            </td>
            <td>${escapeHtml(s.taluka)}${s.district ? `, ${escapeHtml(s.district)}` : ''}</td>
            <td><strong>${s.studentCount}</strong></td>
            <td>${badge}</td>
            <td>
              <input type="date" class="form-control" style="padding:0.2rem 0.35rem; font-size:0.78rem; width:132px; display:inline-block;"
                value="${expVal}" onchange="updateMasterSchoolExpiry('${escapeHtml(s.udise)}', this.value)" title="रिकामे = अमर्याद">
            </td>
            <td>
              ${isActive
                ? `<button type="button" class="btn btn-danger btn-sm" onclick="toggleMasterSchoolAccess('${escapeHtml(s.udise)}', false)">🚫 बंद करा</button>`
                : `<button type="button" class="btn btn-success btn-sm" onclick="toggleMasterSchoolAccess('${escapeHtml(s.udise)}', true)">✅ चालू करा</button>`}
            </td>
          </tr>
        `;
      }).join('');

  container.innerHTML = `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-size:1.35rem; font-weight:800; color:var(--primary); margin:0;">
            🛡️ मास्टर अॅडमिन पॅनल (शाळा अ‍ॅक्सेस नियंत्रण)
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            प्रशासक: <strong>अधिकृत मास्टर खाते</strong> | एखाद्या शाळेला बंद केल्यास Firebase सर्व्हरवरच तिचा अ‍ॅक्सेस तात्काळ थांबतो.
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="refreshMasterSchoolsList()">🔄 यादी रिफ्रेश</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="handleMasterLogout()">🚪 मास्टर लॉगआउट</button>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:0.75rem; margin-bottom:1rem;">
        <div class="kpi-card"><div class="kpi-label">एकूण शाळा</div><div class="kpi-value">${totalCount}</div></div>
        <div class="kpi-card"><div class="kpi-label">🟢 चालू शाळा</div><div class="kpi-value" style="color:#16a34a;">${activeCount}</div></div>
        <div class="kpi-card"><div class="kpi-label">🔴 बंद शाळा</div><div class="kpi-value" style="color:#dc2626;">${blockedCount}</div></div>
        <div class="kpi-card"><div class="kpi-label">⏳ मुदत संपलेल्या</div><div class="kpi-value" style="color:#d97706;">${expiredCount}</div></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; background:#f8fafc; border:1px solid var(--border); border-radius:8px; padding:0.7rem; margin-bottom:1rem;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="font-size:0.84rem; font-weight:700;">नवीन शाळा नोंदणी मोड:</span>
          <div class="cce-mode-switcher">
            <button type="button" class="${masterAdminState.registrationMode === 'open' ? 'active' : ''}" onclick="switchMasterRegistrationMode('open')">🟢 खुली नोंदणी (Option A)</button>
            <button type="button" class="${masterAdminState.registrationMode === 'approval' ? 'active' : ''}" onclick="switchMasterRegistrationMode('approval')">🔒 मंजुरी आवश्यक</button>
          </div>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <input type="text" class="form-control" style="width:220px;" placeholder="UDISE / नाव / तालुका शोधा..." value="${escapeHtml(masterAdminState.search)}" oninput="setMasterSearch(this.value)">
          <select class="form-control" style="width:auto;" onchange="setMasterFilter(this.value)">
            <option value="all" ${masterAdminState.filter === 'all' ? 'selected' : ''}>सर्व शाळा</option>
            <option value="active" ${masterAdminState.filter === 'active' ? 'selected' : ''}>फक्त चालू</option>
            <option value="blocked" ${masterAdminState.filter === 'blocked' ? 'selected' : ''}>फक्त बंद</option>
          </select>
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>UDISE कोड</th>
              <th class="text-left">शाळेचे नाव</th>
              <th>तालुका / जिल्हा</th>
              <th>विद्यार्थी</th>
              <th>स्थिती</th>
              <th>वैधता तारीख (ऐच्छिक)</th>
              <th>अ‍ॅक्सेस नियंत्रण</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function showAuthError(msg) {
  const box = document.getElementById('auth-error-box');
  if (box) {
    box.textContent = msg;
    box.style.display = 'block';
  }
}

function hideAuthError() {
  const box = document.getElementById('auth-error-box');
  if (box) {
    box.textContent = '';
    box.style.display = 'none';
  }
}

function togglePasswordVisibility(inputId, btn) {
  const el = document.getElementById(inputId);
  if (!el) return;
  if (el.type === 'password') {
    el.type = 'text';
    if (btn) btn.textContent = '🙈';
  } else {
    el.type = 'password';
    if (btn) btn.textContent = '👁️';
  }
}

async function handleAuthLogin(event) {
  event.preventDefault();
  hideAuthError();
  const udise = (document.getElementById('login-udise').value || '').trim();
  const password = document.getElementById('login-password').value || '';
  const remember = !!document.getElementById('login-remember').checked;
  const btn = document.getElementById('auth-login-btn');

  if (!FirebaseSync.isValidUdise(udise)) {
    showAuthError('कृपया अचूक ११-अंकी UDISE कोड टाका!');
    return;
  }

  const origText = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '⏳ तपासत आहे...'; }

  try {
    const res = await FirebaseSync.loginSchool({ udise, password, remember });
    hideAuthOverlay();
    loadDataFromStorage();
    if (!res.offline) {
      const localUpdatedAt = Number(appData && appData.updatedAt) || 0;
      const hasLocalPending = FirebaseSync.hasPendingSync(udise) || (FirebaseSync.getQueueCount ? FirebaseSync.getQueueCount(udise) > 0 : false);
      const localRich = FirebaseSync.getDataRichness ? FirebaseSync.getDataRichness(appData) : { students: 0 };

      const remoteData = await FirebaseSync.pullData(() => createBlankSchoolData(udise), true);
      if (remoteData) {
        const remoteUpdatedAt = Number(remoteData.updatedAt) || 0;
        const remotePoorer = FirebaseSync.isDataLossRisk ? FirebaseSync.isDataLossRisk(appData, remoteData) : false;

        // Golden Rules: NEVER blindly wipe newer, pending, or richer local data with older/empty cloud data!
        if (remotePoorer) {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(udise, appData);
          showToast('🛡️ सुरक्षा अलर्ट: या डिव्हाइसवर क्लाउडपेक्षा जास्त विद्यार्थी/गुण/नोंदी आहेत — स्थानिक डेटा सुरक्षित ठेवला आहे!', 'warning');
          updateSyncStatusUi('error', 'क्लाउडवर कमी डेटा — स्थानिक डेटा सुरक्षित ठेवला');
        } else if (hasLocalPending || localUpdatedAt > remoteUpdatedAt) {
          if (localRich.students > 0) {
            const ok = await FirebaseSync.pushDataNow(appData);
            if (!ok) {
              showToast('स्थानिक सिंक बाकी बदल सुरक्षित ठेवले आहेत (पुन्हा सिंक करा).', 'warning');
            }
          } else {
            if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(udise, appData);
            appData = remoteData;
            saveDataToStorage(true);
          }
        } else {
          if (FirebaseSync.saveSafetyBackup) FirebaseSync.saveSafetyBackup(udise, appData);
          appData = remoteData;
          saveDataToStorage(true);
        }
      } else {
        // Migrate legacy local data ONLY if its UDISE matches this school
        try {
          const legacyRaw = localStorage.getItem(STORAGE_KEY);
          if (legacyRaw) {
            const legacy = JSON.parse(legacyRaw);
            if (legacy && legacy.schoolInfo && String(legacy.schoolInfo.udise).trim() === udise) {
              appData = legacy;
            } else if (localRich.students === 0) {
              appData = createBlankSchoolData(udise);
            }
          } else if (localRich.students === 0) {
            appData = createBlankSchoolData(udise);
          }
        } catch (e) {
          if (localRich.students === 0) appData = createBlankSchoolData(udise);
        }
        saveDataToStorage(true);
        // Never auto-push an empty school snapshot to cloud!
        const finalRich = FirebaseSync.getDataRichness ? FirebaseSync.getDataRichness(appData) : { students: 0 };
        if (finalRich.students > 0) {
          await FirebaseSync.pushDataNow(appData);
        }
      }
      FirebaseSync.startRealtimeListener();
    }

    currentTab = 'dashboard';
    document.querySelectorAll('.nav-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === 'dashboard');
    });
    updateHeaderSchoolInfo();
    renderCurrentTab();
    showToast(res.offline ? 'ऑफलाइन मोडमध्ये लॉगिन झाले!' : 'यशस्वी लॉगिन! लाइव्ह सिंक चालू झाले.', 'success');
  } catch (err) {
    showAuthError(err.message || 'लॉगिन करताना त्रुटी आली!');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = origText; }
  }
}

async function handleAuthRegister(event) {
  event.preventDefault();
  hideAuthError();
  const udise = (document.getElementById('reg-udise').value || '').trim();
  const schoolName = (document.getElementById('reg-school-name').value || '').trim();
  const taluka = (document.getElementById('reg-taluka').value || '').trim();
  const district = (document.getElementById('reg-district').value || '').trim();
  const password = document.getElementById('reg-password').value || '';
  const confirmPwd = document.getElementById('reg-password-confirm').value || '';
  const btn = document.getElementById('auth-register-btn');

  if (!FirebaseSync.isValidUdise(udise)) {
    showAuthError('कृपया अचूक ११-अंकी UDISE कोड टाका!');
    return;
  }
  if (password.length < 6) {
    showAuthError('पासवर्ड किमान ६ अक्षरांचा असावा!');
    return;
  }
  if (password !== confirmPwd) {
    showAuthError('दोन्ही पासवर्ड जुळत नाहीत!');
    return;
  }

  const origText = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '⏳ खाते तयार होत आहे...'; }

  try {
    // Check if legacy local Mohpada data matches this exact UDISE code
    let initialData = createBlankSchoolData(udise, schoolName, taluka, district);
    try {
      const legacyRaw = localStorage.getItem(STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy && legacy.schoolInfo && String(legacy.schoolInfo.udise).trim() === udise) {
          initialData = legacy;
        }
      }
    } catch (e) { /* keep blank */ }

    await FirebaseSync.registerSchool({
      udise,
      password,
      schoolName,
      taluka,
      district,
      remember: true,
      initialData
    });

    appData = initialData;
    saveDataToStorage(true);
    hideAuthOverlay();
    FirebaseSync.startRealtimeListener();

    currentTab = 'dashboard';
    document.querySelectorAll('.nav-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === 'dashboard');
    });
    updateHeaderSchoolInfo();
    renderCurrentTab();
    showToast(`"${schoolName}" शाळेची नोंदणी यशस्वी झाली!`, 'success');
  } catch (err) {
    showAuthError(err.message || 'नोंदणी करताना त्रुटी आली!');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = origText; }
  }
}

function handleLogoutClick() {
  if (typeof FirebaseSync === 'undefined') return;
  const sess = FirebaseSync.getSession();
  const hasPending = sess && FirebaseSync.hasPendingSync(sess.udise);
  const msg = hasPending
    ? 'काही बदल अजून क्लाउडवर सिंक झालेले नाहीत (ते या ब्राउझरवर सुरक्षित राहतील). तरीही लॉगआउट करायचे का?'
    : 'तुम्हाला खात्री आहे का की तुम्हाला लॉगआउट करायचे आहे?';
  if (!confirm(msg)) return;

  FirebaseSync.logout();
  dismissRemoteUpdateBanner();
  const pwdEl = document.getElementById('login-password');
  if (pwdEl) pwdEl.value = '';
  showAuthOverlay('login');
  showToast('यशस्वीरीत्या लॉगआउट झाले.', 'info');
}

async function handleChangePasswordSubmit() {
  if (typeof FirebaseSync === 'undefined') return;
  const currPwd = document.getElementById('settings-current-password')?.value || '';
  const newPwd = document.getElementById('settings-new-password')?.value || '';
  const confPwd = document.getElementById('settings-confirm-password')?.value || '';

  if (!currPwd || !newPwd) {
    showToast('कृपया जुना आणि नवीन पासवर्ड टाका!', 'warning');
    return;
  }
  if (newPwd.length < 6) {
    showToast('नवीन पासवर्ड किमान ६ अक्षरांचा असावा!', 'warning');
    return;
  }
  if (newPwd !== confPwd) {
    showToast('नवीन पासवर्ड व पुष्टी जुळत नाहीत!', 'warning');
    return;
  }

  try {
    await FirebaseSync.changePassword(currPwd, newPwd);
    document.getElementById('settings-current-password').value = '';
    document.getElementById('settings-new-password').value = '';
    document.getElementById('settings-confirm-password').value = '';
    showToast('पासवर्ड यशस्वीरीत्या बदलला गेला!', 'success');
  } catch (err) {
    showToast(err.message || 'पासवर्ड बदलताना त्रुटी आली!', 'error');
  }
}

// Load Data from LocalStorage or Defaults
function loadDataFromStorage() {
  try {
    const key = getSchoolStorageKey();
    const saved = localStorage.getItem(key);
    const activeUdise = (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession())
      ? FirebaseSync.getSession().udise
      : '';

    if (saved) {
      appData = JSON.parse(saved);
      // Migration: ensure activeClasses exists
      if (!appData.schoolInfo || !appData.schoolInfo.activeClasses || !Array.isArray(appData.schoolInfo.activeClasses)) {
        if (!appData.schoolInfo) appData.schoolInfo = {};
        appData.schoolInfo.activeClasses = [1, 2, 3, 4, 5, 6, 7, 8];
        saveDataToStorage(true);
      }
    } else if (activeUdise) {
      // Check legacy single-school storage if UDISE matches
      const legacyRaw = localStorage.getItem(STORAGE_KEY);
      let loadedLegacy = false;
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy && legacy.schoolInfo && String(legacy.schoolInfo.udise).trim() === activeUdise) {
          appData = legacy;
          loadedLegacy = true;
        }
      }
      if (!loadedLegacy) {
        appData = createBlankSchoolData(activeUdise);
      }
      saveDataToStorage(true);
    } else {
      appData = JSON.parse(JSON.stringify(DEFAULT_APP_DATA));
      saveDataToStorage(true);
    }

    // Ensure all classes have students strictly sequenced 1, 2, 3, 4... N
    if (appData && appData.classesData) {
      for (let c = 1; c <= 8; c++) {
        if (appData.classesData[c] && Array.isArray(appData.classesData[c].students)) {
          appData.classesData[c].students.sort((a, b) => a.roll - b.roll);
          appData.classesData[c].students.forEach((s, idx) => {
            s.roll = idx + 1;
          });
        }
      }
    }
  } catch (e) {
    console.error('Error loading data:', e);
    appData = JSON.parse(JSON.stringify(DEFAULT_APP_DATA));
  }
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.setBaselineSnapshot && appData) {
    FirebaseSync.setBaselineSnapshot(appData);
  }
}

// Save Data to LocalStorage (+ Golden Rule createdAt/updatedAt/version + FIFO Sync Queue)
function saveDataToStorage(skipRemotePush = false, queueMeta = null) {
  try {
    if (!skipRemotePush && appData && typeof appData === 'object') {
      const now = Date.now();
      if (!appData.createdAt) appData.createdAt = now;
      appData.updatedAt = now;
      if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getDeviceId) {
        appData.updatedBy = FirebaseSync.getDeviceId();
      }
    }
    const key = getSchoolStorageKey();
    localStorage.setItem(key, JSON.stringify(appData));
    if (!skipRemotePush && typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
      FirebaseSync.schedulePush(appData, 800, queueMeta);
      maybeShowDailyBackupReminder();
    }
  } catch (e) {
    console.error('Failed to save data:', e);
    showToast('डेटा सेव्ह करताना त्रुटी आली!', 'error');
  }
}

function maybeShowDailyBackupReminder() {
  try {
    if (typeof FirebaseSync === 'undefined' || !FirebaseSync.getSession || !FirebaseSync.getDataRichness) return;
    const sess = FirebaseSync.getSession();
    if (!sess || !sess.udise) return;
    const rich = FirebaseSync.getDataRichness(appData);
    if (!rich || rich.students < 1) return;
    const today = new Date().toISOString().slice(0, 10);
    const remKey = `GVPR_BACKUP_REMINDER_${sess.udise}`;
    if (localStorage.getItem(remKey) === today) return;
    localStorage.setItem(remKey, today);
    if (typeof showToast === 'function') {
      showToast('💡 महत्त्वाचे काम सुरू आहे — दिवसाअखेरीस "💾 डेटा सेव्ह" ने JSON बॅकअप अवश्य घ्या.', 'info');
    }
  } catch (e) { /* ignore */ }
}

// Golden Rule: Warn before closing/refreshing tab if unsynced changes remain & sync across tabs
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('beforeunload', (e) => {
    if (typeof FirebaseSync !== 'undefined') {
      const sess = FirebaseSync.getSession();
      if (sess && FirebaseSync.hasPendingSync(sess.udise)) {
        e.preventDefault();
        e.returnValue = 'काही बदल अजून क्लाउडवर सिंक झालेले नाहीत!';
        return e.returnValue;
      }
    }
  });

  window.addEventListener('storage', (evt) => {
    try {
      const activeKey = getSchoolStorageKey();
      if (evt.key === activeKey && evt.newValue) {
        const otherTabData = JSON.parse(evt.newValue);
        const otherTs = Number(otherTabData && otherTabData.updatedAt) || 0;
        const myTs = Number(appData && appData.updatedAt) || 0;
        if (otherTs > myTs) {
          appData = otherTabData;
          updateHeaderSchoolInfo();
          renderCurrentTab();
        }
      }
    } catch (e) { /* ignore cross-tab parse errors */ }
  });
}

// Update School Header Titles
function updateHeaderSchoolInfo() {
  const info = appData.schoolInfo;
  document.getElementById('header-school-name').textContent = info.schoolName || 'शाळा निकाल सॉफ्टवेअर';
  document.getElementById('header-taluka').textContent = info.taluka || 'कर्जत';
  document.getElementById('header-district').textContent = info.district || 'रायगड';
  document.getElementById('header-udise').textContent = info.udise || '27240219201';
  document.getElementById('header-session').textContent = info.session || '2024-25';
  document.getElementById('header-creator-name').textContent = info.creatorName || 'श्री. गणेश विलास पष्टे';
  
  const classesTextEl = document.getElementById('header-classes-text');
  if (classesTextEl) {
    classesTextEl.textContent = getActiveClassesText();
  }
}

/* ==========================================================================
   CLASS SELECTION & CONFIGURATION LOGIC (शाळेतील वर्ग निवड)
   ========================================================================== */

function getActiveClasses() {
  if (!appData || !appData.schoolInfo || !appData.schoolInfo.activeClasses || !Array.isArray(appData.schoolInfo.activeClasses) || appData.schoolInfo.activeClasses.length === 0) {
    if (appData && appData.schoolInfo) {
      appData.schoolInfo.activeClasses = [1, 2, 3, 4, 5, 6, 7, 8];
    } else {
      return [1, 2, 3, 4, 5, 6, 7, 8];
    }
  }
  return appData.schoolInfo.activeClasses.map(Number).sort((a, b) => a - b);
}

function getActiveClassesText() {
  const arr = getActiveClasses();
  if (arr.length === 0) return 'कोणतेही वर्ग नाहीत';
  if (arr.length === 8 && arr[0] === 1 && arr[7] === 8) return 'इयत्ता १ ली ते ८ वी';
  if (arr.length === 5 && arr[0] === 1 && arr[4] === 5) return 'इयत्ता १ ली ते ५ वी';
  if (arr.length === 4 && arr[0] === 1 && arr[3] === 4) return 'इयत्ता १ ली ते ४ थी';
  if (arr.length === 7 && arr[0] === 1 && arr[6] === 7) return 'इयत्ता १ ली ते ७ वी';
  if (arr.length === 3 && arr[0] === 6 && arr[2] === 8) return 'इयत्ता ६ वी ते ८ वी';
  return arr.map(c => `इ.${c}`).join(', ');
}

function setActiveClassesPreset(presetKey) {
  let list = [];
  if (presetKey === '1-4') list = [1, 2, 3, 4];
  else if (presetKey === '1-5') list = [1, 2, 3, 4, 5];
  else if (presetKey === '1-7') list = [1, 2, 3, 4, 5, 6, 7];
  else if (presetKey === '1-8') list = [1, 2, 3, 4, 5, 6, 7, 8];
  else if (presetKey === '6-8') list = [6, 7, 8];
  applyActiveClasses(list);
}

function toggleActiveClass(classNum, isChecked) {
  let list = getActiveClasses().slice();
  classNum = Number(classNum);
  if (isChecked) {
    if (!list.includes(classNum)) list.push(classNum);
  } else {
    if (list.length === 1 && list.includes(classNum)) {
      showToast('किमान एक वर्ग निवडलेला असणे आवश्यक आहे!', 'warning');
      renderCurrentTab();
      return;
    }
    list = list.filter(c => c !== classNum);
  }
  applyActiveClasses(list);
}

function applyActiveClasses(list) {
  list = list.map(Number).sort((a, b) => a - b);
  appData.schoolInfo.activeClasses = list;
  if (!list.includes(currentSelectedClass)) {
    currentSelectedClass = list[0] || 1;
  }
  saveDataToStorage();
  updateHeaderSchoolInfo();

  // Golden Rule: Immediately push critical bulk/school changes to Firebase (no waiting for debounce)
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
    FirebaseSync.pushDataNow(appData).then(ok => {
      if (!ok) {
        showToast(`⚠️ बदल लोकल सेव्ह झाले, पण क्लाउड सिंक बाकी: ${FirebaseSync.getLastError() || 'तपासा'}`, 'warning');
      }
    });
  }
  renderCurrentTab();
  showToast(`शाळेतील चालू वर्ग निवडले: ${getActiveClassesText()}`, 'success');
}

function renderClassSelectorBox() {
  const active = getActiveClasses();
  const isPreset1_4 = active.length === 4 && active[0] === 1 && active[3] === 4;
  const isPreset1_5 = active.length === 5 && active[0] === 1 && active[4] === 5;
  const isPreset1_7 = active.length === 7 && active[0] === 1 && active[6] === 7;
  const isPreset1_8 = active.length === 8 && active[0] === 1 && active[7] === 8;
  const isPreset6_8 = active.length === 3 && active[0] === 6 && active[2] === 8;

  let checkboxesHtml = '';
  for (let c = 1; c <= 8; c++) {
    const isChecked = active.includes(c);
    checkboxesHtml += `
      <label class="class-checkbox-label ${isChecked ? 'checked' : ''}">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleActiveClass(${c}, this.checked)">
        इयत्ता ${c} ${c === 1 ? 'ली' : c === 2 ? 'री' : c === 4 ? 'थी' : c >= 5 ? 'वी' : 'री'}
      </label>
    `;
  }

  return `
    <div class="class-selector-box no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <strong style="color:var(--primary); font-size:0.95rem;">🏫 शाळेत १ ते ८ पैकी कोणते वर्ग आहेत ते निवडा (Select Classes in School):</strong>
          <span style="color:var(--text-muted); font-size:0.85rem; margin-left:0.5rem;">
            (सध्या चालू वर्ग: <strong style="color:var(--primary);">${getActiveClassesText()}</strong> - एकूण ${active.length} वर्ग)
          </span>
        </div>
      </div>

      <!-- Quick Presets -->
      <div class="class-presets">
        <span style="font-size:0.82rem; font-weight:700; color:var(--text-muted); display:flex; align-items:center;">जलद निवड (Presets):</span>
        <button class="preset-btn ${isPreset1_4 ? 'active' : ''}" onclick="setActiveClassesPreset('1-4')">
          १ ली ते ४ थी (प्राथमिक)
        </button>
        <button class="preset-btn ${isPreset1_5 ? 'active' : ''}" onclick="setActiveClassesPreset('1-5')">
          १ ली ते ५ वी (प्राथमिक)
        </button>
        <button class="preset-btn ${isPreset1_7 ? 'active' : ''}" onclick="setActiveClassesPreset('1-7')">
          १ ली ते ७ वी
        </button>
        <button class="preset-btn ${isPreset1_8 ? 'active' : ''}" onclick="setActiveClassesPreset('1-8')">
          १ ली ते ८ वी (उच्च प्राथमिक)
        </button>
        <button class="preset-btn ${isPreset6_8 ? 'active' : ''}" onclick="setActiveClassesPreset('6-8')">
          ६ वी ते ८ वी
        </button>
      </div>

      <!-- Checkboxes -->
      <div class="class-checkboxes">
        ${checkboxesHtml}
      </div>
    </div>
  `;
}

// Bind Navigation Bar Tabs
function bindNavigationEvents() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabName = tab.getAttribute('data-tab');
      switchTab(tabName);
    });
  });
}

// Switch Active Tab
function switchTab(tabName, classNum = null) {
  currentTab = tabName;
  if (classNum !== null) {
    currentSelectedClass = Number(classNum);
  }

  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-tab') === tabName);
  });

  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render active tab view
function renderCurrentTab() {
  const container = document.getElementById('tab-container');
  container.innerHTML = '';

  switch (currentTab) {
    case 'dashboard':
      renderDashboard(container);
      break;
    case 'students':
      renderStudentsView(container);
      break;
    case 'udise-import':
      renderUdiseImportView(container);
      break;
    case 'marksheet':
      renderAnnualRegisterView(container);
      break;
    case 'cce-entry':
      renderCceEntryView(container);
      break;
    case 'descriptive-records':
      renderDescriptiveRecordsView(container);
      break;
    case 'hajeri':
      renderHajeriView(container);
      break;
    case 'annual-register':
      renderAnnualRegisterView(container);
      break;
    case 'class-ghoshwara':
      renderClassGhoshwaraView(container);
      break;
    case 'school-ghoshwara':
      renderSchoolGhoshwaraView(container);
      break;
    case 'report-card':
      renderReportCardView(container);
      break;
    case 'settings':
      renderSettingsView(container);
      break;
    case 'info':
      renderInfoView(container);
      break;
    default:
      renderDashboard(container);
  }

  // Ensure print styles & orientation match the active view
  applyPrintOrientation();
  // Sync mobile bottom navigation active highlight
  syncMobileBottomNav();
}

/* ==========================================================================
   MOBILE APP-LIKE CARD VIEW HELPERS (Strictly hidden on PC & Print via CSS)
   ========================================================================== */

function syncMobileBottomNav() {
  if (typeof document === 'undefined') return;
  const primaryTabs = ['dashboard', 'students', 'cce-entry', 'annual-register'];
  const activeKey = primaryTabs.includes(currentTab) ? currentTab : 'more';
  document.querySelectorAll('.mob-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-mtab') === activeKey);
  });
}

function openMobileMoreSheet() {
  const bd = document.getElementById('mobile-more-backdrop');
  const sh = document.getElementById('mobile-more-sheet');
  if (bd) bd.classList.add('active');
  if (sh) sh.classList.add('active');
}

function closeMobileMoreSheet() {
  const bd = document.getElementById('mobile-more-backdrop');
  const sh = document.getElementById('mobile-more-sheet');
  if (bd) bd.classList.remove('active');
  if (sh) sh.classList.remove('active');
}

function mobileNavigateFromSheet(tabName) {
  closeMobileMoreSheet();
  switchTab(tabName);
}

function buildMobileStudentsCardsHtml(cls) {
  const students = cls.students || [];
  let out = `<div class="mobile-cards-list no-print" id="mobile-roster-cards">`;
  if (students.length === 0) {
    out += `
      <div class="mob-card" style="text-align:center; padding:1.5rem 1rem;">
        <div style="color:var(--text-muted); margin-bottom:0.75rem;">या वर्गात सध्या एकही विद्यार्थी नोंदवलेला नाही.</div>
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <button class="btn btn-primary" onclick="openAddStudentModal()">➕ नवीन विद्यार्थी जोडा</button>
          <button class="btn btn-warning" onclick="switchTab('udise-import')">📥 UDISE Excel मधून इम्पोर्ट करा</button>
          <button class="btn btn-success" onclick="openBulkAddModal()">📋 अनेक विद्यार्थी जोडा</button>
        </div>
      </div>
    `;
  } else {
    students.forEach((st, idx) => {
      let s1Count = 0;
      let s2Count = 0;
      cls.subjects.forEach(subj => {
        if (st.sem1Marks && st.sem1Marks[subj] !== null && st.sem1Marks[subj] !== undefined && st.sem1Marks[subj] !== '') s1Count++;
        if (st.sem2Marks && st.sem2Marks[subj] !== null && st.sem2Marks[subj] !== undefined && st.sem2Marks[subj] !== '') s2Count++;
      });
      const totalExpected = cls.subjects.length * 2;
      const totalEntered = s1Count + s2Count;
      const statusText = totalEntered === totalExpected
        ? '✅ गुण पूर्ण'
        : (totalEntered > 0 ? `⚠️ ${totalEntered}/${totalExpected} गुण` : '⚪ गुण बाकी');
      const statusCls = totalEntered === totalExpected
        ? 'mob-chip-green'
        : (totalEntered > 0 ? 'mob-chip-amber' : 'mob-chip-muted');

      const searchAttr = escapeHtml(`${st.roll} ${st.name} ${st.grNo || ''} ${st.phone || ''} ${st.pen || ''}`.toLowerCase());
      out += `
        <div class="mob-card mob-student-card" data-mob-search="${searchAttr}">
          <div class="mob-card-top">
            <div class="mob-card-identity">
              <div class="mob-roll-circle">${st.roll}</div>
              <div style="min-width:0;">
                <div class="mob-student-title">${escapeHtml(st.name)}</div>
                ${st.grNo ? `<div class="mob-pen-line">ज.रजि.क्र.: ${escapeHtml(st.grNo)}</div>` : ''}
              </div>
            </div>
            <span class="mob-gender-pill ${st.gender === 'मुलगी' ? 'girl' : 'boy'}">${st.gender}</span>
          </div>
          <div class="mob-chips-row">
            ${st.phone ? `<span class="mob-chip">📞 ${escapeHtml(st.phone)}</span>` : ''}
            ${st.motherName ? `<span class="mob-chip">आई: ${escapeHtml(st.motherName)}</span>` : ''}
            ${st.socialCategory ? `<span class="mob-chip">${escapeHtml(st.socialCategory)}</span>` : ''}
            ${st.section ? `<span class="mob-chip">तुकडी: ${escapeHtml(st.section)}</span>` : ''}
            <span class="mob-chip ${statusCls}">${statusText}</span>
          </div>
          <div style="display:flex; align-items:center; gap:0.4rem; margin-top:0.45rem; font-size:0.78rem;">
            <label style="font-weight:700; color:#475569; white-space:nowrap;">🎂 जन्म दिनांक:</label>
            <input type="date" class="form-control" style="padding:0.25rem 0.45rem; font-size:0.8rem;" value="${escapeHtml(st.dob || '')}" onchange="updateStudentField(${currentSelectedClass}, ${st.roll}, 'dob', this.value)">
          </div>
          <div class="mob-card-actions">
            <button class="btn btn-secondary btn-sm" onclick="openEditStudentModal(${currentSelectedClass}, ${st.roll})">✏️ संपादन</button>
            <button class="btn btn-primary btn-sm" onclick="openMobileMarksheetForStudent(${currentSelectedClass}, ${idx})">✍️ गुण भरा</button>
            <button class="btn btn-warning btn-sm" onclick="openStudentReportCard(${currentSelectedClass}, ${st.roll})">📄 पत्रक</button>
          </div>
          <div class="mob-card-subactions">
            <button class="btn btn-secondary btn-sm" onclick="moveStudentUp(${currentSelectedClass}, ${st.roll})" ${idx === 0 ? 'disabled' : ''}>⬆️ वर</button>
            <button class="btn btn-secondary btn-sm" onclick="moveStudentDown(${currentSelectedClass}, ${st.roll})" ${idx === students.length - 1 ? 'disabled' : ''}>⬇️ खाली</button>
            <button class="btn btn-danger btn-sm" onclick="deleteStudent(${currentSelectedClass}, ${st.roll})">🗑️ हटवा</button>
          </div>
        </div>
      `;
    });
  }
  out += `</div>`;
  return out;
}

function openMobileMarksheetForStudent(classNum, studentIdx) {
  currentSelectedClass = Number(classNum);
  cceSelectedStudentIdx = Number(studentIdx) || 0;
  mobileMarkStudentIdx = Number(studentIdx) || 0;
  switchTab('cce-entry', classNum);
}

function setMobileMarkSem(sem) {
  mobileMarkSem = Number(sem) === 2 ? 2 : 1;
  renderCurrentTab();
}

function mobilePrevStudent() {
  if (mobileMarkStudentIdx > 0) {
    mobileMarkStudentIdx--;
    renderCurrentTab();
  }
}

function mobileNextStudent() {
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students && mobileMarkStudentIdx < cls.students.length - 1) {
    mobileMarkStudentIdx++;
    renderCurrentTab();
  }
}

function jumpToMobileStudent(idx) {
  mobileMarkStudentIdx = Number(idx) || 0;
  renderCurrentTab();
}

function updateMobileStudentMark(classNum, roll, sem, subject, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  const markVal = val === '' ? null : Number(val);
  if (sem === 1) {
    if (!st.sem1Marks) st.sem1Marks = {};
    st.sem1Marks[subject] = markVal;
  } else {
    if (!st.sem2Marks) st.sem2Marks = {};
    st.sem2Marks[subject] = markVal;
  }

  saveDataToStorage();

  // Live DOM update without re-rendering input (prevents mobile keyboard/focus loss)
  const g = markVal !== null && !isNaN(markVal) ? calculateGrade(markVal) : '-';
  const gradeEl = document.getElementById(`mob-grade-${encodeURIComponent(subject)}`);
  if (gradeEl) {
    gradeEl.textContent = g;
    gradeEl.className = `mob-grade-pill ${g !== '-' ? getGradeBadgeClass(g) : ''}`;
  }

  const res = calculateStudentResults(st, cls.subjects);
  const sumBar = document.getElementById('mob-mark-summary-bar');
  if (sumBar) {
    const semTotal = sem === 1 ? res.s1Total : res.s2Total;
    sumBar.innerHTML = `
      <div><small>${sem === 1 ? 'प्रथम' : 'द्वितीय'} सत्र एकूण</small><strong>${semTotal} / ${cls.maxMarks}</strong></div>
      <div><small>वार्षिक %</small><strong>${res.percentage}%</strong></div>
      <div><small>अंतिम श्रेणी</small><span class="mob-summary-grade">${res.overallGrade || '-'}</span></div>
    `;
  }
}

function updateMobileStudentAttendance(classNum, roll, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;
  st.presentDays = Number(val) || 0;
  saveDataToStorage();
}

function buildMobileMarksheetCardHtml(cls) {
  const students = cls.students || [];
  let out = `<div class="mobile-marksheet-cards no-print" id="mobile-marksheet-view">`;
  if (students.length === 0) {
    out += `
      <div class="mob-card" style="text-align:center; padding:1.5rem 1rem;">
        <div style="color:var(--text-muted); margin-bottom:0.75rem;">या वर्गात गुण भरण्यासाठी विद्यार्थी नाहीत.</div>
        <button class="btn btn-primary" onclick="openAddStudentModal()">➕ विद्यार्थी जोडा</button>
      </div>
    </div>`;
    return out;
  }

  if (mobileMarkStudentIdx >= students.length) mobileMarkStudentIdx = 0;
  if (mobileMarkStudentIdx < 0) mobileMarkStudentIdx = 0;

  const st = students[mobileMarkStudentIdx];
  const res = calculateStudentResults(st, cls.subjects);
  const sem = mobileMarkSem === 2 ? 2 : 1;
  const semTotal = sem === 1 ? res.s1Total : res.s2Total;

  out += `
    <div class="mob-card mob-student-switcher">
      <button type="button" class="btn btn-secondary btn-sm" onclick="mobilePrevStudent()" ${mobileMarkStudentIdx === 0 ? 'disabled' : ''}>← मागील</button>
      <select class="form-control mob-student-select" onchange="jumpToMobileStudent(this.value)">
        ${students.map((s, i) => `<option value="${i}" ${i === mobileMarkStudentIdx ? 'selected' : ''}>${s.roll}. ${escapeHtml(s.name)}</option>`).join('')}
      </select>
      <button type="button" class="btn btn-secondary btn-sm" onclick="mobileNextStudent()" ${mobileMarkStudentIdx >= students.length - 1 ? 'disabled' : ''}>पुढील →</button>
    </div>

    <div class="mob-card" style="padding:0.75rem;">
      <div class="mob-card-top" style="margin-bottom:0.6rem;">
        <div class="mob-card-identity">
          <div class="mob-roll-circle">${st.roll}</div>
          <div style="min-width:0;">
            <div class="mob-student-title">${escapeHtml(st.name)}</div>
            <div class="mob-pen-line">${mobileMarkStudentIdx + 1} / ${students.length} | ${st.gender}${st.pen ? ` | PEN: ${escapeHtml(st.pen)}` : ''}</div>
          </div>
        </div>
        <button type="button" class="btn btn-warning btn-sm" onclick="openStudentReportCard(${currentSelectedClass}, ${st.roll})">📄</button>
      </div>

      <div class="mob-attendance-row">
        <label>हजर दिवस (${cls.workingDays} पैकी):</label>
        <input type="number" inputmode="numeric" min="0" max="${cls.workingDays}" class="form-control mob-att-input" value="${st.presentDays || ''}" placeholder="0" onchange="updateMobileStudentAttendance(${currentSelectedClass}, ${st.roll}, this.value)">
      </div>

      <div class="mob-sem-toggle">
        <button type="button" class="${sem === 1 ? 'active' : ''}" onclick="setMobileMarkSem(1)">प्रथम सत्र (${res.s1Total})</button>
        <button type="button" class="${sem === 2 ? 'active' : ''}" onclick="setMobileMarkSem(2)">द्वितीय सत्र (${res.s2Total})</button>
      </div>

      <div class="mob-subjects-list">
        ${cls.subjects.map(subj => {
          const marksObj = sem === 1 ? st.sem1Marks : st.sem2Marks;
          const m = marksObj && marksObj[subj] !== undefined && marksObj[subj] !== null ? marksObj[subj] : '';
          const g = m !== '' ? calculateGrade(m) : '-';
          return `
            <div class="mob-subject-row">
              <span class="mob-subject-name">${escapeHtml(subj)}</span>
              <div class="mob-subject-input-wrap">
                <input
                  type="number"
                  inputmode="numeric"
                  min="0"
                  max="100"
                  class="mob-mark-input"
                  value="${m}"
                  placeholder="0-100"
                  oninput="updateMobileStudentMark(${currentSelectedClass}, ${st.roll}, ${sem}, '${escapeHtml(subj)}', this.value)"
                >
                <span id="mob-grade-${encodeURIComponent(subj)}" class="mob-grade-pill ${g !== '-' ? getGradeBadgeClass(g) : ''}">${g}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div id="mob-mark-summary-bar" class="mob-mark-summary-bar">
        <div><small>${sem === 1 ? 'प्रथम' : 'द्वितीय'} सत्र एकूण</small><strong>${semTotal} / ${cls.maxMarks}</strong></div>
        <div><small>वार्षिक %</small><strong>${res.percentage}%</strong></div>
        <div><small>अंतिम श्रेणी</small><span class="mob-summary-grade">${res.overallGrade || '-'}</span></div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-top:0.65rem;">
        <button type="button" class="btn btn-success" onclick="saveAllMarks()">💾 सेव्ह करा</button>
        <button type="button" class="btn btn-primary" onclick="mobileNextStudent()" ${mobileMarkStudentIdx >= students.length - 1 ? 'disabled' : ''}>पुढील विद्यार्थी →</button>
      </div>
    </div>
  </div>`;
  return out;
}

function buildMobileAnnualRegisterCardsHtml(cls) {
  const students = cls.students || [];
  const term = annualRegisterTerm || 'both';
  let out = `<div class="mobile-cards-list no-print">`;
  if (students.length === 0) {
    out += `<div class="mob-card" style="text-align:center; padding:1.5rem; color:var(--text-muted);">या वर्गात विद्यार्थी उपलब्ध नाहीत.</div>`;
  } else {
    students.forEach(st => {
      const res = calculateStudentResults(st, cls.subjects);
      const attPct = cls.workingDays > 0 && st.presentDays ? ((st.presentDays / cls.workingDays) * 100).toFixed(1) : '0';
      const maxTotal = res.totalMaxMarks || (cls.subjects.length * 100);
      const t1Pct = res.s1Count > 0 && maxTotal > 0 ? Number(((res.s1Total / maxTotal) * 100).toFixed(2)) : 0;
      const t2Pct = res.s2Count > 0 && maxTotal > 0 ? Number(((res.s2Total / maxTotal) * 100).toFixed(2)) : 0;
      const dispGrade = term === 'sem1'
        ? (res.s1Count > 0 ? calculateGrade(t1Pct) : ' ')
        : term === 'sem2'
          ? (res.s2Count > 0 ? calculateGrade(t2Pct) : ' ')
          : res.overallGrade;
      const statHtml = term === 'sem1'
        ? `<div><small>सत्र १ एकूण</small><strong>${res.s1Total} / ${maxTotal}</strong></div><div><small>टक्केवारी</small><strong style="color:var(--primary);">${res.s1Count > 0 ? t1Pct + '%' : '-'}</strong></div><div><small>श्रेणी</small><strong>${dispGrade.trim() || '-'}</strong></div>`
        : term === 'sem2'
          ? `<div><small>सत्र २ एकूण</small><strong>${res.s2Total} / ${maxTotal}</strong></div><div><small>टक्केवारी</small><strong style="color:var(--primary);">${res.s2Count > 0 ? t2Pct + '%' : '-'}</strong></div><div><small>श्रेणी</small><strong>${dispGrade.trim() || '-'}</strong></div>`
          : `<div><small>सत्र १</small><strong>${res.s1Total}</strong></div><div><small>सत्र २</small><strong>${res.s2Total}</strong></div><div><small>सरासरी / %</small><strong style="color:var(--primary);">${res.annualAvg} (${res.percentage}%)</strong></div>`;

      out += `
        <div class="mob-card">
          <div class="mob-card-top">
            <div class="mob-card-identity">
              <div class="mob-roll-circle">${st.roll}</div>
              <div>
                <div class="mob-student-title">${escapeHtml(st.name)}</div>
                <div class="mob-pen-line">${st.gender} | हजर: ${st.presentDays || 0} दिवस (${attPct}%)</div>
              </div>
            </div>
            <span class="${getGradeBadgeClass(dispGrade)}" style="font-size:0.85rem; padding:0.2rem 0.55rem;">${dispGrade.trim() || '-'}</span>
          </div>
          <div class="mob-stat-triple">
            ${statHtml}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem; font-size:0.8rem;">
            <span style="font-weight:700; color:#166534;">${term === 'both' ? res.resultStatus : (term === 'sem1' ? 'प्रथम सत्र निकाल' : 'द्वितीय सत्र निकाल')}</span>
            <button type="button" class="btn btn-warning btn-sm" onclick="openStudentReportCard(${currentSelectedClass}, ${st.roll})">📄 प्रगती पुस्तक</button>
          </div>
        </div>
      `;
    });
  }
  out += `</div>`;
  return out;
}

function buildMobileClassGhoshwaraCardsHtml(cls, summary) {
  let out = `<div class="mobile-cards-list no-print">`;
  out += `
    <div class="mob-card">
      <div class="mob-student-title" style="color:var(--primary); margin-bottom:0.5rem;">📊 निकाल गोषवारा विवरण</div>
      <div class="mob-stat-triple">
        <div><small>एकूण पट</small><strong>${summary.totalEnrolled}</strong><div class="mob-mini">मु:${summary.boys} | मुली:${summary.girls}</div></div>
        <div><small>परीक्षेस हजर</small><strong style="color:#166534;">${summary.appearedTotal}</strong><div class="mob-mini">मु:${summary.appearedBoys} | मुली:${summary.appearedGirls}</div></div>
        <div><small>गैरहजर</small><strong style="color:#dc2626;">${summary.absentTotal}</strong><div class="mob-mini">मु:${summary.absentBoys} | मुली:${summary.absentGirls}</div></div>
      </div>
    </div>
  `;
  cls.subjects.forEach(subj => {
    const sd = summary.subjectGrades[subj];
    const s1GradesSummary = summary.gradesList
      .map(g => ({ g, n: sd.s1[g].boys + sd.s1[g].girls }))
      .filter(x => x.n > 0)
      .map(x => `<span class="mob-chip">${x.g}: <strong>${x.n}</strong></span>`).join('');
    const s2GradesSummary = summary.gradesList
      .map(g => ({ g, n: sd.s2[g].boys + sd.s2[g].girls }))
      .filter(x => x.n > 0)
      .map(x => `<span class="mob-chip">${x.g}: <strong>${x.n}</strong></span>`).join('');
    out += `
      <div class="mob-card">
        <div class="mob-student-title" style="color:var(--primary); margin-bottom:0.4rem;">${escapeHtml(subj)}</div>
        <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.2rem;">प्रथम सत्र श्रेणी:</div>
        <div class="mob-chips-row">${s1GradesSummary || '<span class="mob-chip mob-chip-muted">नोंद बाकी</span>'}</div>
        <div style="font-size:0.78rem; color:var(--text-muted); margin:0.4rem 0 0.2rem;">द्वितीय सत्र श्रेणी:</div>
        <div class="mob-chips-row">${s2GradesSummary || '<span class="mob-chip mob-chip-muted">नोंद बाकी</span>'}</div>
      </div>
    `;
  });
  out += `</div>`;
  return out;
}

function buildMobileSchoolGhoshwaraCardsHtml(activeClasses) {
  let gB = 0, gG = 0, gT = 0, aB = 0, aG = 0, aT = 0;
  let cards = '';
  activeClasses.forEach(c => {
    const cls = appData.classesData[c];
    const s = calculateClassSummary(c);
    const teacher = cls.teacher || appData.schoolInfo.teachers[c] || '-';
    gB += s.boys; gG += s.girls; gT += s.totalEnrolled;
    aB += s.appearedBoys; aG += s.appearedGirls; aT += s.appearedTotal;
    cards += `
      <div class="mob-card">
        <div class="mob-card-top">
          <div>
            <div class="mob-student-title">${cls.className}</div>
            <div class="mob-pen-line">शिक्षक: ${escapeHtml(teacher)}</div>
          </div>
          <span class="mob-chip mob-chip-green">१००% निकाल</span>
        </div>
        <div class="mob-stat-triple">
          <div><small>एकूण पट</small><strong>${s.totalEnrolled}</strong><div class="mob-mini">मु:${s.boys} | मुली:${s.girls}</div></div>
          <div><small>हजर</small><strong style="color:#166534;">${s.appearedTotal}</strong><div class="mob-mini">मु:${s.appearedBoys} | मुली:${s.appearedGirls}</div></div>
          <div><small>गैरहजर</small><strong style="color:#dc2626;">${s.absentTotal}</strong></div>
        </div>
      </div>
    `;
  });
  return `
    <div class="mobile-cards-list no-print">
      <div class="mob-card" style="background:#eff6ff; border-color:#93c5fd;">
        <div class="mob-student-title" style="color:var(--primary); margin-bottom:0.4rem;">🏛️ संपूर्ण शाळा एकूण</div>
        <div class="mob-stat-triple">
          <div><small>एकूण पट</small><strong>${gT}</strong><div class="mob-mini">मु:${gB} | मुली:${gG}</div></div>
          <div><small>एकूण हजर</small><strong style="color:#166534;">${aT}</strong><div class="mob-mini">मु:${aB} | मुली:${aG}</div></div>
          <div><small>निकाल</small><strong style="color:#166534;">१००%</strong></div>
        </div>
      </div>
      ${cards}
    </div>
  `;
}

function buildMobileUdisePreviewCardsHtml(filteredRows, state) {
  let out = `<div class="mobile-cards-list no-print" id="mobile-udise-cards">`;
  if (filteredRows.length === 0) {
    out += `<div class="mob-card" style="text-align:center; padding:1.5rem; color:var(--text-muted);">या फिल्टरनुसार कोणताही विद्यार्थी आढळला नाही.</div>`;
  } else {
    filteredRows.forEach(r => {
      const displayName = formatStudentName(r.rawName, state.options.nameFormat);
      const displayFather = formatStudentName(r.fatherName, state.options.nameFormat);
      const displayMother = formatStudentName(r.motherName, state.options.nameFormat);
      const match = state.options.mode === 'merge' ? matchExistingStudent(r.classNum, r, state.options.nameFormat) : null;
      const clsDisabled = !state.options.selectedClasses.includes(r.classNum);
      const searchStr = escapeHtml(`${r.rawName} ${r.pen} ${r.fatherName} ${r.motherName} ${r.socialCategory}`.toLowerCase());
      const badge = state.options.mode === 'replace'
        ? '<span class="udise-badge udise-badge-new">🆕 नवीन यादीत</span>'
        : (match ? '<span class="udise-badge udise-badge-update">🔄 अपडेट</span>' : '<span class="udise-badge udise-badge-new">🆕 नवीन</span>');
      out += `
        <div class="mob-card mob-udise-card" data-mob-search="${searchStr}" style="${clsDisabled ? 'opacity:0.5;' : ''}">
          <div class="mob-card-top">
            <label style="display:flex; align-items:center; gap:0.55rem; min-width:0; cursor:pointer;">
              <input type="checkbox" ${r._selected ? 'checked' : ''} ${clsDisabled ? 'disabled' : ''} onchange="toggleUdiseRowSelection(${r._uid}, this.checked)">
              <div style="min-width:0;">
                <div class="mob-student-title">${escapeHtml(displayName)}</div>
                <div class="mob-pen-line">PEN: ${escapeHtml(r.pen || '-')}</div>
              </div>
            </label>
            <span class="mob-gender-pill ${r.gender === 'मुलगी' ? 'girl' : 'boy'}">${r.gender}</span>
          </div>
          <div class="mob-chips-row">
            <span class="mob-chip">इ.${r.classNum}${r.section ? ` (${escapeHtml(r.section)})` : ''}</span>
            ${displayFather ? `<span class="mob-chip">वडील: ${escapeHtml(displayFather)}</span>` : ''}
            ${displayMother ? `<span class="mob-chip">आई: ${escapeHtml(displayMother)}</span>` : ''}
            ${r.socialCategory ? `<span class="mob-chip">${escapeHtml(r.socialCategory)}</span>` : ''}
            ${badge}
          </div>
          ${(r._warnings && r._warnings.length > 0) ? `<div class="udise-warning-text">⚠️ ${escapeHtml(r._warnings.join(', '))}</div>` : ''}
        </div>
      `;
    });
  }
  out += `</div>`;
  return out;
}

/* ==========================================================================
   CALCULATION ENGINE (महाराष्ट्र प्राथमिक शिक्षण मूल्यमापन श्रेणी प्रणाली)
   ========================================================================== */

function calculateGrade(marks) {
  if (marks === null || marks === undefined || marks === '' || marks === ' ') return ' ';
  const m = Number(marks);
  if (isNaN(m) || m < 0) return ' ';
  if (m >= 91) return 'अ-१';
  if (m >= 81) return 'अ-२';
  if (m >= 71) return 'ब-१';
  if (m >= 61) return 'ब-२';
  if (m >= 51) return 'क-१';
  if (m >= 41) return 'क-२';
  if (m >= 31) return 'ड';
  if (m >= 21) return 'ई-१';
  return 'ई-२';
}

function getGradeBadgeClass(grade) {
  switch (grade) {
    case 'अ-१': return 'grade-badge grade-a1';
    case 'अ-२': return 'grade-badge grade-a2';
    case 'ब-१': return 'grade-badge grade-b1';
    case 'ब-२': return 'grade-badge grade-b2';
    case 'क-१': return 'grade-badge grade-c1';
    case 'क-२': return 'grade-badge grade-c2';
    case 'ड': return 'grade-badge grade-d';
    case 'ई-१': return 'grade-badge grade-e1';
    case 'ई-२': return 'grade-badge grade-e2';
    default: return '';
  }
}

function calculateStudentResults(student, subjects, maxMarksPerSubject = 100) {
  let s1Total = 0;
  let s2Total = 0;
  let s1Count = 0;
  let s2Count = 0;

  const s1Grades = {};
  const s2Grades = {};

  subjects.forEach(subj => {
    const m1 = student.sem1Marks ? student.sem1Marks[subj] : null;
    if (m1 !== null && m1 !== undefined && m1 !== '' && !isNaN(m1)) {
      s1Total += Number(m1);
      s1Count++;
      s1Grades[subj] = calculateGrade(m1);
    } else {
      s1Grades[subj] = ' ';
    }

    const m2 = student.sem2Marks ? student.sem2Marks[subj] : null;
    if (m2 !== null && m2 !== undefined && m2 !== '' && !isNaN(m2)) {
      s2Total += Number(m2);
      s2Count++;
      s2Grades[subj] = calculateGrade(m2);
    } else {
      s2Grades[subj] = ' ';
    }
  });

  const hasMarks = s1Count > 0 || s2Count > 0;
  const annualAvg = hasMarks ? Math.round((s1Total + s2Total) / 2) : 0;
  const totalMaxMarks = subjects.length * maxMarksPerSubject;
  const percentage = hasMarks ? Number(((annualAvg / totalMaxMarks) * 100).toFixed(2)) : 0;
  const overallGrade = hasMarks ? calculateGrade(percentage) : ' ';

  return {
    s1Total,
    s2Total,
    s1Count,
    s2Count,
    annualAvg,
    totalMaxMarks,
    percentage,
    overallGrade,
    s1Grades,
    s2Grades,
    hasMarks,
    resultStatus: hasMarks ? (percentage >= 31 ? 'पुढील इयत्तेत प्रवेश पात्र (उत्तीर्ण)' : 'पूरक मार्गदर्शन आवश्यक (पुढील इयत्तेत पात्र)') : '-'
  };
}

function calculateClassSummary(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls) return null;

  const students = cls.students || [];
  let boys = 0;
  let girls = 0;
  let appearedBoys = 0;
  let appearedGirls = 0;

  // Grade matrix for each subject: { subj: { s1: { 'अ-१': { boys: 0, girls: 0 } }, s2: { ... } } }
  const gradesList = ['अ-१', 'अ-२', 'ब-१', 'ब-२', 'क-१', 'क-२', 'ड', 'ई-१', 'ई-२'];
  const subjectGrades = {};

  cls.subjects.forEach(subj => {
    subjectGrades[subj] = { s1: {}, s2: {} };
    gradesList.forEach(g => {
      subjectGrades[subj].s1[g] = { boys: 0, girls: 0 };
      subjectGrades[subj].s2[g] = { boys: 0, girls: 0 };
    });
  });

  students.forEach(st => {
    const isGirl = st.gender === 'मुलगी';
    if (isGirl) girls++;
    else boys++;

    const res = calculateStudentResults(st, cls.subjects);
    if (res.hasMarks) {
      if (isGirl) appearedGirls++;
      else appearedBoys++;
    }

    cls.subjects.forEach(subj => {
      const g1 = res.s1Grades[subj];
      if (g1 && subjectGrades[subj].s1[g1]) {
        if (isGirl) subjectGrades[subj].s1[g1].girls++;
        else subjectGrades[subj].s1[g1].boys++;
      }

      const g2 = res.s2Grades[subj];
      if (g2 && subjectGrades[subj].s2[g2]) {
        if (isGirl) subjectGrades[subj].s2[g2].girls++;
        else subjectGrades[subj].s2[g2].boys++;
      }
    });
  });

  return {
    totalEnrolled: boys + girls,
    boys,
    girls,
    appearedTotal: appearedBoys + appearedGirls,
    appearedBoys,
    appearedGirls,
    absentTotal: (boys + girls) - (appearedBoys + appearedGirls),
    absentBoys: boys - appearedBoys,
    absentGirls: girls - appearedGirls,
    subjectGrades,
    gradesList
  };
}

/* ==========================================================================
   VIEW 1: डॅशबोर्ड (DASHBOARD)
   ========================================================================== */

function renderDashboard(container) {
  const activeClasses = getActiveClasses();
  let totalBoys = 0;
  let totalGirls = 0;
  let totalAppearedBoys = 0;
  let totalAppearedGirls = 0;

  activeClasses.forEach(c => {
    const summary = calculateClassSummary(c);
    if (summary) {
      totalBoys += summary.boys;
      totalGirls += summary.girls;
      totalAppearedBoys += summary.appearedBoys;
      totalAppearedGirls += summary.appearedGirls;
    }
  });

  const totalStudents = totalBoys + totalGirls;
  const totalAppeared = totalAppearedBoys + totalAppearedGirls;
  const passPercentage = totalAppeared > 0 ? 100 : 0; // standard primary no-detention rule

  let html = `
    <!-- Top Highlights Banner -->
    <div class="card" style="background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 60%, #2563eb 100%); color: #ffffff; border: none; margin-bottom: 1rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <span style="background: #f59e0b; color: #1e293b; padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: 700; font-size: 0.8rem; text-transform: uppercase;">
            महाराष्ट्र प्राथमिक शिक्षण निकाल प्रणाली
          </span>
          <h2 style="font-size: 1.5rem; font-weight: 800; margin-top: 0.4rem; color: #ffffff;">
            ${appData.schoolInfo.schoolName}
          </h2>
          <p style="color: #bfdbfe; font-size: 0.95rem; margin-top: 0.2rem;">
            सातत्यपूर्ण सर्वंकष मूल्यमापन (CCE) अंतर्गत ${getActiveClassesText()} वार्षिक निकाल संगणकीय सॉफ्टवेअर
          </p>
        </div>
        <div style="text-align: right; background: rgba(255,255,255,0.1); padding: 0.8rem 1.2rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2);">
          <div style="font-size: 0.82rem; color: #fef08a;">सॉफ्टवेअर संकल्पना व निर्मिती</div>
          <div style="font-size: 1.2rem; font-weight: 800; color: #ffffff;">${appData.schoolInfo.creatorName}</div>
          <div style="font-size: 0.8rem; color: #bfdbfe;">सहाय्यक शिक्षक / तंत्रस्नेही</div>
        </div>
      </div>
    </div>

    <!-- Interactive Class Selector for School -->
    ${renderClassSelectorBox()}

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon blue">👥</div>
        <div class="stat-content">
          <h3>एकूण पटसंख्या</h3>
          <div class="stat-value">${totalStudents}</div>
          <div class="stat-subtext">मुले: ${totalBoys} | मुली: ${totalGirls}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">📝</div>
        <div class="stat-content">
          <h3>परीक्षेस प्रविष्ट</h3>
          <div class="stat-value">${totalAppeared}</div>
          <div class="stat-subtext">मुले: ${totalAppearedBoys} | मुली: ${totalAppearedGirls}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amber">🎯</div>
        <div class="stat-content">
          <h3>निकाल टक्केवारी</h3>
          <div class="stat-value">${passPercentage}%</div>
          <div class="stat-subtext">सर्व विद्यार्थी प्रगत / उत्तीर्ण</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon purple">🏫</div>
        <div class="stat-content">
          <h3>शाळेतील चालू वर्ग</h3>
          <div class="stat-value">${activeClasses.length} वर्ग</div>
          <div class="stat-subtext">${getActiveClassesText()}</div>
        </div>
      </div>
    </div>

    <!-- Class Cards Grid -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">
          <span>📚</span> वर्गनिहाय निकाल व्यवस्थापन (${getActiveClassesText()})
        </div>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn btn-secondary btn-sm" onclick="openSchoolGhoshwara()">
            🏛️ शाळा गोषवारा पहा
          </button>
          <button class="btn btn-primary btn-sm" onclick="exportFullExcel()">
            📥 संपूर्ण शाळा Excel डाउनलोड (.xlsx)
          </button>
        </div>
      </div>

      <div class="class-cards-grid">
  `;

  activeClasses.forEach(c => {
    const cls = appData.classesData[c];
    const summary = calculateClassSummary(c);
    const teacherName = cls.teacher || appData.schoolInfo.teachers[c] || 'शिक्षक नियुक्त नाही';

    html += `
      <div class="class-card">
        <div>
          <div class="class-card-header">
            <div class="class-card-title">${cls.className}</div>
            <span class="badge" style="background:#e0f2fe; color:#0369a1; padding:0.2rem 0.5rem; border-radius:4px; font-weight:700; font-size:0.75rem;">
              ${cls.subjects.length} विषय (${cls.maxMarks} गुण)
            </span>
          </div>
          <div class="class-card-teacher">
            <strong>वर्गशिक्षक:</strong> ${teacherName}
          </div>
          <div class="class-card-stats">
            <div>
              <span>एकूण पट</span>
              <strong>${summary.totalEnrolled}</strong>
            </div>
            <div>
              <span>मुले</span>
              <strong style="color:#2563eb;">${summary.boys}</strong>
            </div>
            <div>
              <span>मुली</span>
              <strong style="color:#db2777;">${summary.girls}</strong>
            </div>
          </div>
        </div>
        <div class="class-card-actions" style="display:grid; grid-template-columns: 1fr 1fr; gap:0.4rem;">
          <button class="btn btn-secondary btn-sm" onclick="switchTab('students', ${c})">
            👥 विद्यार्थी यादी
          </button>
          <button class="btn btn-primary btn-sm" onclick="switchTab('cce-entry', ${c})">
            📝 CCE गुण भरा
          </button>
          <button class="btn btn-secondary btn-sm" onclick="switchTab('annual-register', ${c})">
            📋 निकालपत्रक
          </button>
          <button class="btn btn-secondary btn-sm" onclick="switchTab('class-ghoshwara', ${c})">
            📊 गोषवारा
          </button>
          <button class="btn btn-warning btn-sm" style="grid-column: span 2;" onclick="switchTab('report-card', ${c})">
            🎖️ प्रगती पुस्तक
          </button>
        </div>
      </div>
    `;
  });

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;
}

function openSchoolGhoshwara() {
  switchTab('school-ghoshwara');
}

/* ==========================================================================
   VIEW 1.5: विद्यार्थी यादी व नोंदणी (STUDENT ROSTER / ENROLLMENT)
   ========================================================================== */

function renderStudentsView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const teacherName = cls.teacher || appData.schoolInfo.teachers[currentSelectedClass] || '';
  const students = cls.students || [];

  let boysCount = 0;
  let girlsCount = 0;

  students.forEach(s => {
    if (s.gender === 'मुलगी') girlsCount++;
    else boysCount++;
  });

  let html = `
    <!-- Top Action Card (No-Print) -->
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-size:1.35rem; font-weight:800; color:var(--primary);">
            👥 विद्यार्थी यादी व नोंदणी (Student Roster) - ${cls.className}
          </h2>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.2rem;">
            वर्गशिक्षक: <strong>${teacherName || 'माहिती भरा'}</strong> | कामाचे दिवस: <strong>${cls.workingDays}</strong>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="openAddStudentModal()">
            ➕ १ विद्यार्थी जोडा
          </button>
          <button class="btn btn-success" onclick="openBulkAddModal()">
            📋 अनेक विद्यार्थी जोडा (Bulk)
          </button>
          <button class="btn btn-warning" onclick="switchTab('udise-import')" title="UDISE Excel/CSV मधून सर्व विद्यार्थी व PEN ID इम्पोर्ट करा">
            📥 UDISE Excel इम्पोर्ट
          </button>
          <button class="btn btn-secondary" onclick="sortStudentsAlphabetically(${currentSelectedClass})" title="नावे अ ते ज्ञ क्रमाने लावून १..N क्रमांक द्या">
            🔤 अकारविल्हे (A-Z) क्रम
          </button>
          <button class="btn btn-secondary" onclick="resequenceRollNumbers(${currentSelectedClass})" title="अनुक्रमांक १, २, ३.. क्रमाने पुनर्गठित करा">
            🔢 अनुक्रमांक १..N क्रमवारी
          </button>
          <button class="btn btn-warning" onclick="switchTab('cce-entry', ${currentSelectedClass})">
            📝 थेट CCE गुण नोंदणीकडे जा
          </button>
          <button class="btn btn-secondary" onclick="exportStudentsRosterExcel(${currentSelectedClass})">
            📥 Excel यादी
          </button>
          <button class="btn btn-secondary" onclick="printDocument('portrait')">
            🖨️ यादी प्रिंट (A4)
          </button>
        </div>
      </div>

      <!-- Class Selector Pills (Filtered by activeClasses) -->
      <div class="class-pills" style="margin-bottom:1rem;">
  `;

  activeClasses.forEach(c => {
    const cStudents = appData.classesData[c].students || [];
    html += `
      <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForStudentsView(${c})">
        इयत्ता ${c} ${c === 1 ? 'ली' : c === 2 ? 'री' : c === 4 ? 'थी' : c >= 5 ? 'वी' : 'री'} (${cStudents.length})
      </button>
    `;
  });

  html += `
      </div>

      <!-- Quick Class Stats & Search Filter Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; background:#f8fafc; padding:0.75rem 1rem; border-radius:6px; border:1px solid var(--border);">
        <div style="display:flex; gap:1.25rem; flex-wrap:wrap; font-size:0.9rem;">
          <span>एकूण पट: <strong style="font-size:1.1rem; color:var(--primary);">${students.length}</strong></span>
          <span>मुले: <strong style="color:#2563eb;">${boysCount}</strong></span>
          <span>मुली: <strong style="color:#db2777;">${girlsCount}</strong></span>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted);">शोध:</span>
          <input type="text" id="roster-search-input" class="form-control" style="width:265px; padding:0.35rem 0.65rem;" placeholder="नाव, ज.रजि.क्र., संपर्क क्र. किंवा हजेरी क्र..." oninput="filterRosterTable(this.value)">
        </div>
      </div>
    </div>

    <!-- Official Printable List Header -->
    <div class="official-header">
      <h2>${appData.schoolInfo.schoolName}</h2>
      <h3>विद्यार्थी यादी - सत्र ${appData.schoolInfo.session}</h3>
      <div class="meta-row">
        <div><strong>इयत्ता:</strong> ${cls.className}</div>
        <div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>
        <div><strong>युडायझ:</strong> ${appData.schoolInfo.udise}</div>
        <div><strong>एकूण पट:</strong> ${students.length} (मुले: ${boysCount}, मुली: ${girlsCount})</div>
      </div>
    </div>

    <!-- Student Roster Table -->
    <div class="card table-responsive desktop-table-wrap" style="padding:0.5rem;">
      <table class="data-table" id="student-roster-table">
        <thead>
          <tr>
            <th style="width: 56px;">अनुक्रमांक<br><small>(हजेरी क्र.)</small></th>
            <th style="width: 112px;">जनरल रजि. क्र.<br><small>(G.R. No.)</small></th>
            <th class="text-left" style="min-width: 185px;">विद्यार्थ्यांचे पूर्ण नाव</th>
            <th style="width: 120px;">संपर्क क्रमांक</th>
            <th style="width: 132px;">जन्म दिनांक<br><small>(DOB)</small></th>
            <th style="width: 72px;">लिंग</th>
            <th style="width: 118px;">गुण नोंदणी स्थिती</th>
            <th class="no-print" style="width: 215px;">कृती (Actions)</th>
          </tr>
        </thead>
        <tbody id="roster-table-body">
  `;

  if (students.length === 0) {
    html += `
      <tr>
        <td colspan="8" style="padding: 3rem 1rem; color: var(--text-muted); font-size: 1rem;">
          या वर्गात सध्या एकही विद्यार्थी नोंदवलेला नाही.<br>
          <div style="margin-top:0.75rem;">
            <button class="btn btn-primary btn-sm" onclick="openAddStudentModal()">➕ नवीन विद्यार्थी जोडा</button>
            <button class="btn btn-warning btn-sm" style="margin-left:0.4rem;" onclick="switchTab('udise-import')">📥 UDISE Excel मधून इम्पोर्ट करा</button>
            <button class="btn btn-success btn-sm" style="margin-left:0.4rem;" onclick="openBulkAddModal()">📋 एकाच वेळी अनेक विद्यार्थी जोडा</button>
            <button class="btn btn-secondary btn-sm" style="margin-left:0.4rem;" onclick="fillDemoStudents(${currentSelectedClass})">🔄 नमुना विद्यार्थी डेटा भरा</button>
          </div>
        </td>
      </tr>
    `;
  } else {
    students.forEach((st, idx) => {
      // Calculate marks completeness status
      let s1Count = 0;
      let s2Count = 0;
      cls.subjects.forEach(subj => {
        if (st.sem1Marks && st.sem1Marks[subj] !== null && st.sem1Marks[subj] !== undefined && st.sem1Marks[subj] !== '') s1Count++;
        if (st.sem2Marks && st.sem2Marks[subj] !== null && st.sem2Marks[subj] !== undefined && st.sem2Marks[subj] !== '') s2Count++;
      });

      const totalExpected = cls.subjects.length * 2;
      const totalEntered = s1Count + s2Count;
      let statusBadge = '';
      if (totalEntered === totalExpected) {
        statusBadge = '<span class="grade-badge grade-a1" style="font-size:0.75rem; padding:0.2rem 0.5rem;">✅ पूर्ण भरले</span>';
      } else if (totalEntered > 0) {
        statusBadge = `<span class="grade-badge grade-c1" style="font-size:0.75rem; padding:0.2rem 0.5rem;">⚠️ ${totalEntered}/${totalExpected} भरले</span>`;
      } else {
        statusBadge = '<span class="grade-badge" style="background:#e2e8f0; color:#64748b; font-size:0.75rem; padding:0.2rem 0.5rem;">⚪ बाकी</span>';
      }

      const profileBits = [];
      if (st.motherName) profileBits.push(`आई: ${escapeHtml(st.motherName)}`);
      if (st.socialCategory) profileBits.push(`${escapeHtml(st.socialCategory)}`);
      if (st.section) profileBits.push(`तुकडी: ${escapeHtml(st.section)}`);
      const profileSubline = profileBits.length > 0
        ? `<div class="student-profile-subline">${profileBits.join(' | ')}</div>`
        : '';

      html += `
        <tr data-student-row="${st.roll}" data-student-name="${escapeHtml(st.name.toLowerCase())}" data-student-grno="${escapeHtml((st.grNo || '').toLowerCase())}" data-student-phone="${escapeHtml((st.phone || '').toLowerCase())}" data-student-pen="${escapeHtml((st.pen || '').toLowerCase())}">
          <td><strong>${st.roll}</strong></td>
          <td class="pen-cell">${st.grNo ? escapeHtml(st.grNo) : '<span style="color:#94a3b8;">-</span>'}</td>
          <td class="text-left student-name" style="font-size:0.95rem;">
            <div>${escapeHtml(st.name)}</div>
            ${profileSubline}
          </td>
          <td style="font-size:0.86rem; font-weight:600; color:#334155;">${st.phone ? escapeHtml(st.phone) : '<span style="color:#94a3b8;">-</span>'}</td>
          <td>
            <input type="date" class="form-control roster-dob-input no-print" style="padding:0.2rem 0.3rem; font-size:0.78rem;" value="${escapeHtml(st.dob || '')}" onchange="updateStudentField(${currentSelectedClass}, ${st.roll}, 'dob', this.value)" title="जन्म दिनांक निवडा">
            <span class="print-only-dob">${st.dob ? escapeHtml(formatDobDisplay(st.dob)) : '-'}</span>
          </td>
          <td>
            <span class="badge" style="background:${st.gender === 'मुलगी' ? '#fce7f3' : '#dbeafe'}; color:${st.gender === 'मुलगी' ? '#be185d' : '#1d4ed8'}; padding:0.2rem 0.5rem; border-radius:4px; font-weight:700;">
              ${st.gender}
            </span>
          </td>
          <td>
            ${statusBadge}
          </td>
          <td class="no-print">
            <div style="display:flex; gap:0.2rem; justify-content:center; align-items:center;">
              <button class="btn btn-secondary btn-sm" title="अनुक्रमांक वर करा" onclick="moveStudentUp(${currentSelectedClass}, ${st.roll})" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''}>
                ⬆️
              </button>
              <button class="btn btn-secondary btn-sm" title="अनुक्रमांक खाली करा" onclick="moveStudentDown(${currentSelectedClass}, ${st.roll})" ${idx === students.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>
                ⬇️
              </button>
              <button class="btn btn-secondary btn-sm" title="माहिती संपादन करा" onclick="openEditStudentModal(${currentSelectedClass}, ${st.roll})">
                ✏️ संपादन
              </button>
              <button class="btn btn-primary btn-sm" title="CCE गुण नोंदवा" onclick="switchTab('cce-entry', ${currentSelectedClass})">
                📝 गुण
              </button>
              <button class="btn btn-warning btn-sm" title="प्रगती पुस्तक" onclick="openStudentReportCard(${currentSelectedClass}, ${st.roll})">
                📄
              </button>
              <button class="btn btn-danger btn-sm" title="विद्यार्थी हटवा" onclick="deleteStudent(${currentSelectedClass}, ${st.roll})">
                🗑️
              </button>
            </div>
          </td>
        </tr>
      `;
    });
  }

  html += `
        </tbody>
      </table>
    </div>
    ${buildMobileStudentsCardsHtml(cls)}

    <!-- Signatures for print -->
    <div class="signatures-container">
      <div class="signature-box">
        <div class="signature-line"></div>
        वर्गशिक्षक स्वाक्षरी<br>
        <small>(${teacherName})</small>
      </div>
      <div class="signature-box">
        <div class="signature-line"></div>
        मुख्याध्यापक स्वाक्षरी व शिक्का<br>
        <small>(${appData.schoolInfo.schoolName})</small>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

function selectClassForStudentsView(classNum) {
  currentSelectedClass = Number(classNum);
  renderCurrentTab();
}

function filterRosterTable(query) {
  query = (query || '').trim().toLowerCase();
  const rows = document.querySelectorAll('#roster-table-body tr[data-student-row]');
  rows.forEach(r => {
    const roll = r.getAttribute('data-student-row') || '';
    const name = r.getAttribute('data-student-name') || '';
    const grNo = r.getAttribute('data-student-grno') || '';
    const phone = r.getAttribute('data-student-phone') || '';
    const pen = r.getAttribute('data-student-pen') || '';
    if (!query || roll.includes(query) || name.includes(query) || grNo.includes(query) || phone.includes(query) || pen.includes(query)) {
      r.style.display = '';
    } else {
      r.style.display = 'none';
    }
  });
  document.querySelectorAll('#mobile-roster-cards .mob-student-card').forEach(card => {
    const text = card.getAttribute('data-mob-search') || '';
    card.style.display = (!query || text.includes(query)) ? '' : 'none';
  });
}

/* ==========================================================================
   VIEW 1.8: IMPORT FROM UDISE (UDISE Excel / CSV इम्पोर्ट इंजिन)
   ========================================================================== */

function cleanUdiseValue(val) {
  if (val === null || val === undefined) return '';
  let str = String(val).trim();
  if (!str) return '';
  const upper = str.toUpperCase();
  if (
    upper === 'NA' ||
    upper === 'N/A' ||
    upper === 'NOT AVAILABLE' ||
    upper === 'NOT APPLICABLE' ||
    upper === 'NULL' ||
    upper === 'UNDEFINED' ||
    upper === '-'
  ) {
    return '';
  }
  return str.replace(/\s+/g, ' ');
}

function normalizeUdiseClass(rawClass) {
  const str = cleanUdiseValue(rawClass).toUpperCase();
  if (!str) return null;

  // Remove common prefixes like CLASS, STD, GRADE, इयत्ता
  const stripped = str
    .replace(/^(CLASS|STD\.?|GRADE|इयत्ता|इ\.?)\s*/i, '')
    .replace(/\s*(ST|ND|RD|TH|ली|री|थी|वी)$/i, '')
    .trim();

  const romanMap = {
    'I': 1, 'II': 2, 'III': 3, 'IV': 4,
    'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8
  };
  if (romanMap[stripped]) return romanMap[stripped];

  // Devanagari digits
  const devMap = { '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8' };
  const normalizedNum = stripped.replace(/[१-८]/g, ch => devMap[ch] || ch);
  const num = parseInt(normalizedNum, 10);
  if (!isNaN(num) && num >= 1 && num <= 8) return num;

  return null;
}

function normalizeUdiseGender(rawGender) {
  const str = cleanUdiseValue(rawGender).toLowerCase();
  if (str.startsWith('f') || str.includes('girl') || str.includes('मुलगी') || str.includes('स्त्री')) {
    return 'मुलगी';
  }
  return 'मुलगा';
}

function formatStudentName(rawName, mode = 'title') {
  const cleaned = cleanUdiseValue(rawName);
  if (!cleaned) return '';
  if (mode === 'original') return cleaned;
  // Convert UPPERCASE English names to clean Title Case; leave non-ASCII (Marathi) untouched
  return cleaned
    .split(' ')
    .map(word => {
      if (!/[a-zA-Z]/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

function normalizeHeaderKey(header) {
  return String(header || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function detectUdiseHeaderRow(rows) {
  const limit = Math.min(rows.length, 15);
  for (let i = 0; i < limit; i++) {
    const row = rows[i];
    if (!Array.isArray(row)) continue;
    const keys = row.map(normalizeHeaderKey);
    const hasClass = keys.some(k => k === 'class' || k === 'std' || k === 'grade');
    const hasName = keys.some(k => k === 'name' || k === 'studentname');
    const hasPen = keys.some(k => k === 'studentpen' || k === 'pen' || k === 'penid');
    const hasGender = keys.some(k => k === 'gender' || k === 'sex');
    if (hasClass && hasName && (hasPen || hasGender)) {
      return i;
    }
  }
  return -1;
}

function extractUdiseTitleMeta(rows, headerRowIdx) {
  const meta = { udise: '', session: '' };
  const limit = headerRowIdx > 0 ? headerRowIdx : Math.min(rows.length, 3);
  for (let i = 0; i < limit; i++) {
    const row = rows[i];
    if (!Array.isArray(row)) continue;
    const joined = row.filter(Boolean).join(' ');
    if (!meta.udise) {
      const udiseMatch = joined.match(/\b(\d{11})\b/);
      if (udiseMatch) meta.udise = udiseMatch[1];
    }
    if (!meta.session) {
      const sessionMatch = joined.match(/(\d{4}\s*-\s*\d{2,4})/);
      if (sessionMatch) meta.session = sessionMatch[1].replace(/\s+/g, '');
    }
  }
  return meta;
}

function findColumnIndex(headerKeys, candidates) {
  for (const cand of candidates) {
    const idx = headerKeys.indexOf(cand);
    if (idx !== -1) return idx;
  }
  for (const cand of candidates) {
    const idx = headerKeys.findIndex(k => k.includes(cand));
    if (idx !== -1) return idx;
  }
  return -1;
}

function normalizeDateToIso(rawVal) {
  const s = cleanUdiseValue(rawVal);
  if (!s) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/);
  if (m) {
    const dd = m[1].padStart(2, '0');
    const mm = m[2].padStart(2, '0');
    return `${m[3]}-${mm}-${dd}`;
  }
  return '';
}

function parseUdiseRowsArray(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('फाईलमध्ये कोणताही डेटा आढळला नाही.');
  }

  const headerRowIdx = detectUdiseHeaderRow(rows);
  if (headerRowIdx === -1) {
    throw new Error('UDISE हेडर ओळ सापडली नाही! कृपया Class, Name, Gender, Student PEN असलेली मूळ UDISE Excel/CSV फाईल निवडा.');
  }

  const meta = extractUdiseTitleMeta(rows, headerRowIdx);
  const headerKeys = rows[headerRowIdx].map(normalizeHeaderKey);

  const colMap = {
    classNum: findColumnIndex(headerKeys, ['class', 'std', 'grade']),
    section: findColumnIndex(headerKeys, ['section', 'div', 'division']),
    name: findColumnIndex(headerKeys, ['name', 'studentname']),
    gender: findColumnIndex(headerKeys, ['gender', 'sex']),
    pen: findColumnIndex(headerKeys, ['studentpen', 'penid', 'pen']),
    stateCode: findColumnIndex(headerKeys, ['studentstatecode', 'statecode', 'saralid', 'stateid']),
    fatherName: findColumnIndex(headerKeys, ['fathername', 'fathersname']),
    motherName: findColumnIndex(headerKeys, ['mothername', 'mothersname']),
    socialCategory: findColumnIndex(headerKeys, ['socialcategory', 'category', 'caste']),
    apaarId: findColumnIndex(headerKeys, ['apaarid', 'apaar']),
    dob: findColumnIndex(headerKeys, ['dob', 'dateofbirth', 'birthdate']),
    grNo: findColumnIndex(headerKeys, ['grno', 'generalregisterno', 'admissionno']),
    suspectedDuplicate: findColumnIndex(headerKeys, ['suspectedduplicate', 'duplicate']),
    entryStatus: findColumnIndex(headerKeys, ['entrystatus', 'status'])
  };

  const parsedStudents = [];
  const skippedRows = [];

  for (let r = headerRowIdx + 1; r < rows.length; r++) {
    const row = rows[r];
    if (!Array.isArray(row) || row.every(cell => cell === null || cell === undefined || String(cell).trim() === '')) {
      continue;
    }

    const rawClass = colMap.classNum >= 0 ? row[colMap.classNum] : '';
    const rawName = colMap.name >= 0 ? row[colMap.name] : '';
    const classNum = normalizeUdiseClass(rawClass);
    const cleanedName = cleanUdiseValue(rawName);

    if (!cleanedName) continue;
    if (!classNum) {
      skippedRows.push({ rowNum: r + 1, name: cleanedName, rawClass: String(rawClass || '') });
      continue;
    }

    const rawPen = colMap.pen >= 0 ? row[colMap.pen] : '';
    const pen = cleanUdiseValue(rawPen);
    const rawGender = colMap.gender >= 0 ? row[colMap.gender] : '';
    const gender = normalizeUdiseGender(rawGender);
    const section = colMap.section >= 0 ? cleanUdiseValue(row[colMap.section]) : '';
    const stateCode = colMap.stateCode >= 0 ? cleanUdiseValue(row[colMap.stateCode]) : '';
    const fatherName = colMap.fatherName >= 0 ? cleanUdiseValue(row[colMap.fatherName]) : '';
    const motherName = colMap.motherName >= 0 ? cleanUdiseValue(row[colMap.motherName]) : '';
    const socialCategory = colMap.socialCategory >= 0 ? cleanUdiseValue(row[colMap.socialCategory]) : '';
    const apaarId = colMap.apaarId >= 0 ? cleanUdiseValue(row[colMap.apaarId]) : '';
    const dob = colMap.dob >= 0 ? normalizeDateToIso(row[colMap.dob]) : '';
    const grNo = colMap.grNo >= 0 ? cleanUdiseValue(row[colMap.grNo]) : '';
    const suspectedDuplicate = colMap.suspectedDuplicate >= 0 ? cleanUdiseValue(row[colMap.suspectedDuplicate]) : '';
    const entryStatus = colMap.entryStatus >= 0 ? cleanUdiseValue(row[colMap.entryStatus]) : '';

    const warnings = [];
    if (suspectedDuplicate && suspectedDuplicate.toLowerCase() === 'yes') {
      warnings.push('डुप्लिकेट शंका (Duplicate)');
    }
    if (entryStatus && entryStatus.toLowerCase() !== 'completed') {
      warnings.push(`स्थिती: ${entryStatus}`);
    }
    if (!pen) {
      warnings.push('PEN ID उपलब्ध नाही');
    }

    parsedStudents.push({
      _uid: parsedStudents.length + 1,
      _selected: true,
      _warnings: warnings,
      classNum,
      rawClass: cleanUdiseValue(rawClass),
      section,
      rawName: cleanedName,
      gender,
      pen,
      stateCode,
      fatherName,
      motherName,
      socialCategory,
      apaarId,
      dob,
      grNo,
      suspectedDuplicate,
      entryStatus
    });
  }

  return {
    meta,
    headerRowIdx,
    students: parsedStudents,
    skippedRows
  };
}

function parseUdiseSheet(workbook, sheetName) {
  const ws = workbook.Sheets[sheetName];
  if (!ws) throw new Error('निवडलेली शीट सापडली नाही.');
  // raw: false keeps long numeric PEN IDs as exact strings without scientific notation
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: false });
  return parseUdiseRowsArray(rows);
}

function matchExistingStudent(classNum, parsedStudent, nameFormat = 'title') {
  const cls = appData && appData.classesData ? appData.classesData[classNum] : null;
  if (!cls || !Array.isArray(cls.students)) return null;

  // 1. Exact PEN ID match (most reliable)
  if (parsedStudent.pen) {
    const byPen = cls.students.find(s => s.pen && String(s.pen).trim() === String(parsedStudent.pen).trim());
    if (byPen) return { student: byPen, matchType: 'pen' };
  }

  // 2. Normalized name match inside same class
  const candFormatted = formatStudentName(parsedStudent.rawName, nameFormat).trim().toLowerCase();
  const candRaw = parsedStudent.rawName.trim().toLowerCase();
  const byName = cls.students.find(s => {
    const existingName = (s.name || '').trim().toLowerCase();
    return existingName && (existingName === candFormatted || existingName === candRaw);
  });
  if (byName) return { student: byName, matchType: 'name' };

  return null;
}

function hasPreUdiseBackup() {
  try {
    return !!localStorage.getItem(PRE_UDISE_BACKUP_KEY);
  } catch (e) {
    return false;
  }
}

function undoLastUdiseImport() {
  try {
    const raw = localStorage.getItem(PRE_UDISE_BACKUP_KEY);
    if (!raw) {
      showToast('पूर्ववत करण्यासाठी कोणताही बॅकअप उपलब्ध नाही!', 'warning');
      return;
    }
    if (!confirm('शेवटच्या UDISE इम्पोर्टपूर्वीची विद्यार्थी यादी व डेटा पूर्ववत करायचा आहे का?')) {
      return;
    }
    const backup = JSON.parse(raw);
    if (backup && backup.schoolInfo && backup.classesData) {
      appData = backup;
      saveDataToStorage();
      localStorage.removeItem(PRE_UDISE_BACKUP_KEY);
      udiseImportState.lastResult = null;
      updateHeaderSchoolInfo();
      renderCurrentTab();
      showToast('मागील स्थिती यशस्वीरीत्या पूर्ववत (Undo) करण्यात आली!', 'success');
    }
  } catch (e) {
    console.error('Undo failed:', e);
    showToast('पूर्ववत करताना त्रुटी आली!', 'error');
  }
}

function handleUdiseFileInput(inputEl) {
  const file = inputEl && inputEl.files ? inputEl.files[0] : null;
  if (file) processUdiseFile(file);
}

function handleUdiseDrop(event) {
  event.preventDefault();
  event.stopPropagation();
  const dropzone = document.getElementById('udise-dropzone');
  if (dropzone) dropzone.classList.remove('drag-over');
  const file = event.dataTransfer && event.dataTransfer.files ? event.dataTransfer.files[0] : null;
  if (file) processUdiseFile(file);
}

function handleUdiseDragOver(event) {
  event.preventDefault();
  event.stopPropagation();
  const dropzone = document.getElementById('udise-dropzone');
  if (dropzone) dropzone.classList.add('drag-over');
}

function handleUdiseDragLeave(event) {
  event.preventDefault();
  event.stopPropagation();
  const dropzone = document.getElementById('udise-dropzone');
  if (dropzone) dropzone.classList.remove('drag-over');
}

// Ensure SheetJS (XLSX) library is loaded (tries local paths + CDN fallbacks)
function ensureXlsxLoaded() {
  if (typeof XLSX !== 'undefined') return Promise.resolve(true);

  const sources = [
    'xlsx.full.min.js',
    'lib/xlsx.full.min.js',
    'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
    'https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js'
  ];

  return new Promise((resolve) => {
    let idx = 0;
    function tryNext() {
      if (typeof XLSX !== 'undefined') return resolve(true);
      if (idx >= sources.length) return resolve(false);
      const src = sources[idx++];
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve(typeof XLSX !== 'undefined');
      s.onerror = () => tryNext();
      (document.head || document.body).appendChild(s);
    }
    tryNext();
  });
}

// Built-in RFC-4180 CSV parser fallback (works even if XLSX library cannot load)
function parseCsvTextToRows(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const cleanText = String(text || '').replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

async function processUdiseFile(file) {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!['xlsx', 'xls', 'csv'].includes(ext)) {
    showToast('कृपया फक्त .xlsx, .xls किंवा .csv फाईल निवडा!', 'warning');
    return;
  }

  // For Excel files, ensure SheetJS is loaded (with automatic CDN fallback)
  if (ext !== 'csv' && typeof XLSX === 'undefined') {
    showToast('Excel लायब्ररी लोड होत आहे, कृपया थांबा...', 'info');
    const loaded = await ensureXlsxLoaded();
    if (!loaded) {
      showToast('Excel लायब्ररी लोड झालेली नाही! कृपया GitHub वर lib/xlsx.full.min.js अपलोड करा किंवा फाईल .csv स्वरूपात अपलोड करा.', 'error');
      return;
    }
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      let wb = null;
      let parsed = null;

      if (ext === 'csv' && typeof XLSX === 'undefined') {
        const csvRows = parseCsvTextToRows(e.target.result);
        parsed = parseUdiseRowsArray(csvRows);
        wb = { SheetNames: ['CSV'], Sheets: {} };
      } else if (ext === 'csv') {
        const text = e.target.result;
        wb = XLSX.read(text, { type: 'string', raw: true });
        parsed = parseUdiseSheet(wb, wb.SheetNames[0]);
      } else {
        const data = new Uint8Array(e.target.result);
        wb = XLSX.read(data, { type: 'array' });
        if (!wb || !wb.SheetNames || wb.SheetNames.length === 0) {
          throw new Error('फाईलमध्ये कोणतीही शीट आढळली नाही.');
        }
        parsed = parseUdiseSheet(wb, wb.SheetNames[0]);
      }

      if (parsed.students.length === 0) {
        throw new Error('या फाईलमध्ये इयत्ता १ ते ८ मधील एकही वैध विद्यार्थी सापडला नाही.');
      }

      const firstSheet = wb.SheetNames[0];
      const foundClasses = [...new Set(parsed.students.map(s => s.classNum))].sort((a, b) => a - b);

      udiseImportState.workbook = wb;
      udiseImportState.fileName = file.name;
      udiseImportState.sheetNames = wb.SheetNames;
      udiseImportState.selectedSheet = firstSheet;
      udiseImportState.meta = parsed.meta;
      udiseImportState.rows = parsed.students;
      udiseImportState.skippedCount = parsed.skippedRows.length;
      udiseImportState.filterClass = 'all';
      udiseImportState.filterSearch = '';
      udiseImportState.options.selectedClasses = foundClasses.slice();
      udiseImportState.lastResult = null;

      renderCurrentTab();
      showToast(`"${file.name}" मधून ${parsed.students.length} विद्यार्थी यशस्वीरीत्या वाचले!`, 'success');
    } catch (err) {
      console.error('UDISE Parse Error:', err);
      showToast(err.message || 'फाईल वाचताना त्रुटी आली!', 'error');
    }
  };

  if (ext === 'csv') {
    reader.readAsText(file, 'utf-8');
  } else {
    reader.readAsArrayBuffer(file);
  }
}

function changeUdiseSheet(sheetName) {
  if (!udiseImportState.workbook) return;
  try {
    const parsed = parseUdiseSheet(udiseImportState.workbook, sheetName);
    const foundClasses = [...new Set(parsed.students.map(s => s.classNum))].sort((a, b) => a - b);
    udiseImportState.selectedSheet = sheetName;
    udiseImportState.meta = parsed.meta;
    udiseImportState.rows = parsed.students;
    udiseImportState.skippedCount = parsed.skippedRows.length;
    udiseImportState.filterClass = 'all';
    udiseImportState.options.selectedClasses = foundClasses.slice();
    renderCurrentTab();
  } catch (err) {
    showToast(err.message || 'शीट वाचताना त्रुटी आली!', 'error');
  }
}

function clearUdiseUpload() {
  udiseImportState.workbook = null;
  udiseImportState.fileName = '';
  udiseImportState.sheetNames = [];
  udiseImportState.selectedSheet = '';
  udiseImportState.meta = { udise: '', session: '' };
  udiseImportState.rows = [];
  udiseImportState.filterClass = 'all';
  udiseImportState.filterSearch = '';
  udiseImportState.lastResult = null;
  renderCurrentTab();
}

function updateUdiseOption(key, value) {
  udiseImportState.options[key] = value;
  if (key === 'mode' || key === 'nameFormat') {
    renderCurrentTab();
  }
}

function toggleUdiseClassSelection(classNum, isChecked) {
  classNum = Number(classNum);
  let list = udiseImportState.options.selectedClasses.slice();
  if (isChecked) {
    if (!list.includes(classNum)) list.push(classNum);
  } else {
    list = list.filter(c => c !== classNum);
  }
  udiseImportState.options.selectedClasses = list.sort((a, b) => a - b);
  renderCurrentTab();
}

function toggleUdiseRowSelection(uid, isChecked) {
  const row = udiseImportState.rows.find(r => r._uid === Number(uid));
  if (row) {
    row._selected = !!isChecked;
    updateUdiseExecuteButtonLabel();
  }
}

function toggleAllUdiseVisibleRows(isChecked) {
  const rows = getFilteredUdiseRows();
  rows.forEach(r => { r._selected = !!isChecked; });
  renderCurrentTab();
}

function updateUdiseFilter(key, value) {
  udiseImportState[key] = value;
  if (key === 'filterClass') {
    renderCurrentTab();
  } else {
    // Smooth DOM filter for search input so focus is preserved
    const q = (value || '').trim().toLowerCase();
    document.querySelectorAll('#udise-preview-tbody tr[data-udise-uid]').forEach(tr => {
      const searchText = tr.getAttribute('data-search') || '';
      tr.style.display = (!q || searchText.includes(q)) ? '' : 'none';
    });
    document.querySelectorAll('#mobile-udise-cards .mob-udise-card').forEach(card => {
      const searchText = card.getAttribute('data-mob-search') || '';
      card.style.display = (!q || searchText.includes(q)) ? '' : 'none';
    });
  }
}

function getFilteredUdiseRows() {
  const fc = udiseImportState.filterClass;
  const q = (udiseImportState.filterSearch || '').trim().toLowerCase();
  return udiseImportState.rows.filter(r => {
    if (fc !== 'all' && r.classNum !== Number(fc)) return false;
    if (q) {
      const hay = `${r.rawName} ${r.pen} ${r.fatherName} ${r.motherName} ${r.socialCategory}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function updateUdiseExecuteButtonLabel() {
  const btn = document.getElementById('udise-execute-btn');
  if (!btn) return;
  const selectedClasses = udiseImportState.options.selectedClasses;
  const count = udiseImportState.rows.filter(r => r._selected && selectedClasses.includes(r.classNum)).length;
  btn.textContent = `✅ ${count} विद्यार्थी इम्पोर्ट करा व यादी अपडेट करा`;
  btn.disabled = count === 0;
}

function executeUdiseImport(overrideOpts = null) {
  const opts = overrideOpts || udiseImportState.options;
  const selectedClasses = opts.selectedClasses || [];
  const toImport = udiseImportState.rows.filter(r => r._selected && selectedClasses.includes(r.classNum));

  if (toImport.length === 0) {
    showToast('इम्पोर्ट करण्यासाठी किमान एक विद्यार्थी निवडा!', 'warning');
    return;
  }

  // Confirmation prompt in browser UI
  if (!overrideOpts && typeof confirm === 'function') {
    const modeLabel = opts.mode === 'replace'
      ? 'रिप्लेस मोड (निवडलेल्या वर्गातील जुनी यादी काढून नवीन बसवली जाईल; गुण रिकामे व हजर दिवस 0 राहतील)'
      : 'स्मार्ट मर्ज मोड (जुने गुण व उपस्थिती अबाधित ठेवून PEN ID / नावाने प्रोफाइल अपडेट होईल आणि नवीन विद्यार्थी जोडले जातील)';
    const msg = `${toImport.length} विद्यार्थ्यांची माहिती इम्पोर्ट करायची आहे का?\n\nमोड: ${modeLabel}\n\nटीप: इम्पोर्टपूर्वी स्वयंचलित बॅकअप (Undo) घेतला जाईल.`;
    if (!confirm(msg)) return;
  }

  // 1. Save safety backup snapshot before modifying appData
  try {
    localStorage.setItem(PRE_UDISE_BACKUP_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn('Could not save pre-UDISE backup:', e);
  }

  // 2. Group students by class
  const byClass = {};
  selectedClasses.forEach(c => { byClass[c] = []; });
  toImport.forEach(st => {
    if (!byClass[st.classNum]) byClass[st.classNum] = [];
    byClass[st.classNum].push(st);
  });

  const stats = {
    totalProcessed: 0,
    added: 0,
    updated: 0,
    classesAffected: []
  };

  Object.keys(byClass).forEach(clsKey => {
    const classNum = Number(clsKey);
    const list = byClass[classNum];
    if (!list || list.length === 0) return;

    const cls = appData.classesData[classNum];
    if (!cls) return;
    if (!Array.isArray(cls.students)) cls.students = [];

    if (opts.mode === 'replace') {
      cls.students = [];
    }

    let clsAdded = 0;
    let clsUpdated = 0;

    list.forEach(parsed => {
      const formattedName = formatStudentName(parsed.rawName, opts.nameFormat);
      const formattedFather = formatStudentName(parsed.fatherName, opts.nameFormat);
      const formattedMother = formatStudentName(parsed.motherName, opts.nameFormat);

      if (opts.mode === 'merge') {
        const match = matchExistingStudent(classNum, parsed, opts.nameFormat);
        if (match && match.student) {
          // Update ONLY basic profile fields; NEVER touch sem1Marks, sem2Marks, or presentDays
          match.student.name = formattedName;
          match.student.gender = parsed.gender;
          if (parsed.pen) match.student.pen = parsed.pen;
          if (parsed.section) match.student.section = parsed.section;
          if (formattedFather) match.student.fatherName = formattedFather;
          if (formattedMother) match.student.motherName = formattedMother;
          if (parsed.socialCategory) match.student.socialCategory = parsed.socialCategory;
          if (parsed.stateCode) match.student.stateCode = parsed.stateCode;
          if (parsed.apaarId) match.student.apaarId = parsed.apaarId;
          if (parsed.dob) match.student.dob = parsed.dob;
          if (parsed.grNo) match.student.grNo = parsed.grNo;
          clsUpdated++;
          stats.updated++;
          stats.totalProcessed++;
          return;
        }
      }

      // Add new student with EMPTY marks and 0 presentDays (user enters them separately later)
      cls.students.push({
        roll: cls.students.length + 1,
        name: formattedName,
        gender: parsed.gender,
        pen: parsed.pen || '',
        section: parsed.section || '',
        fatherName: formattedFather || '',
        motherName: formattedMother || '',
        socialCategory: parsed.socialCategory || '',
        stateCode: parsed.stateCode || '',
        apaarId: parsed.apaarId || '',
        grNo: parsed.grNo || '',
        dob: parsed.dob || '',
        presentDays: 0,
        sem1Marks: {},
        sem2Marks: {}
      });
      clsAdded++;
      stats.added++;
      stats.totalProcessed++;
    });

    if (opts.sortOrder === 'alpha') {
      cls.students.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'en'));
    }

    // Strictly resequence roll numbers 1, 2, 3... N
    autoResequenceClass(classNum);

    stats.classesAffected.push({
      classNum,
      className: cls.className,
      added: clsAdded,
      updated: clsUpdated,
      totalNow: cls.students.length
    });
  });

  // 3. Optional school info sync (lock UDISE to logged-in school when Firebase auth is active)
  const loggedInUdise = (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession())
    ? FirebaseSync.getSession().udise
    : '';
  if (opts.updateSchoolInfo && udiseImportState.meta) {
    if (udiseImportState.meta.udise) {
      if (loggedInUdise && udiseImportState.meta.udise !== loggedInUdise) {
        showToast(`सावधान: Excel मधील UDISE (${udiseImportState.meta.udise}) तुमच्या लॉगिन UDISE (${loggedInUdise}) पेक्षा वेगळा आहे; त्यामुळे शाळेचा UDISE कोड बदलला नाही.`, 'warning');
      } else {
        appData.schoolInfo.udise = udiseImportState.meta.udise;
      }
    }
    if (udiseImportState.meta.session) {
      appData.schoolInfo.session = udiseImportState.meta.session;
    }
  }

  // 4. Optional activeClasses sync
  if (opts.syncActiveClasses && stats.classesAffected.length > 0) {
    const importedClassNums = stats.classesAffected.map(x => x.classNum).sort((a, b) => a - b);
    appData.schoolInfo.activeClasses = importedClassNums;
    if (!importedClassNums.includes(currentSelectedClass)) {
      currentSelectedClass = importedClassNums[0];
    }
  } else if (stats.classesAffected.length > 0) {
    currentSelectedClass = stats.classesAffected[0].classNum;
  }

  saveDataToStorage();
  updateHeaderSchoolInfo();

  // Golden Rule: Immediately push critical bulk/school changes to Firebase (no waiting for debounce)
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
    FirebaseSync.pushDataNow(appData).then(ok => {
      if (!ok) {
        showToast(`⚠️ बदल लोकल सेव्ह झाले, पण क्लाउड सिंक बाकी: ${FirebaseSync.getLastError() || 'तपासा'}`, 'warning');
      }
    });
  }

  udiseImportState.lastResult = {
    fileName: udiseImportState.fileName,
    mode: opts.mode,
    meta: { ...udiseImportState.meta },
    ...stats
  };

  renderCurrentTab();
  showToast(`यशस्वी! एकूण ${stats.totalProcessed} विद्यार्थी (नवीन: ${stats.added}, अद्ययावत: ${stats.updated}) इम्पोर्ट झाले.`, 'success');
  return stats;
}

function renderUdiseImportView(container) {
  const state = udiseImportState;
  const hasFile = state.rows.length > 0;
  const canUndo = hasPreUdiseBackup();

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <div>
          <h2 style="font-size:1.35rem; font-weight:800; color:var(--primary);">
            📥 Import from UDISE (विद्यार्थी यादी व PEN ID इम्पोर्ट)
          </h2>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.2rem;">
            UDISE+ पोर्टलवरून डाउनलोड केलेली Excel/CSV फाईल अपलोड करा. फक्त <strong>नावे, PEN ID आणि मूलभूत प्रोफाइल माहिती</strong> भरली जाईल; गुण व उपस्थितीला हात लावला जाणार नाही.
          </p>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${canUndo ? `
            <button class="btn btn-danger btn-sm" onclick="undoLastUdiseImport()" title="शेवटच्या UDISE इम्पोर्टपूर्वीची स्थिती परत आणा">
              ↩️ शेवटचा इम्पोर्ट पूर्ववत करा (Undo)
            </button>
          ` : ''}
          <button class="btn btn-secondary btn-sm" onclick="switchTab('students')">
            👥 विद्यार्थी यादी पहा
          </button>
        </div>
      </div>
    </div>
  `;

  // Post-import success card
  if (state.lastResult) {
    const lr = state.lastResult;
    const classBadges = lr.classesAffected
      .map(c => `<span class="udise-class-chip">${c.className}: <strong>+${c.added} नवीन</strong>${c.updated ? `, ${c.updated} अपडेट` : ''} (एकूण ${c.totalNow})</span>`)
      .join('');

    html += `
      <div class="card udise-success-card no-print">
        <h3 style="color:#166534; font-size:1.15rem; font-weight:800;">
          ✅ UDISE इम्पोर्ट यशस्वीरीत्या पूर्ण झाले!
        </h3>
        <p style="margin-top:0.35rem; color:#14532d; font-size:0.92rem;">
          फाईल: <strong>${escapeHtml(lr.fileName)}</strong> | एकूण प्रक्रिया: <strong>${lr.totalProcessed}</strong> विद्यार्थी
          (नवीन जोडले: <strong>${lr.added}</strong>, अद्ययावत केले: <strong>${lr.updated}</strong>)
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.75rem;">
          ${classBadges}
        </div>
        <div style="margin-top:1rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="switchTab('students', ${lr.classesAffected[0] ? lr.classesAffected[0].classNum : currentSelectedClass})">
            👥 अद्ययावत विद्यार्थी यादी पहा
          </button>
          <button class="btn btn-success btn-sm" onclick="switchTab('cce-entry', ${lr.classesAffected[0] ? lr.classesAffected[0].classNum : currentSelectedClass})">
            📝 CCE गुण नोंदणी सुरू करा
          </button>
          <button class="btn btn-secondary btn-sm" onclick="clearUdiseUpload()">
            📂 दुसरी UDISE फाईल अपलोड करा
          </button>
        </div>
      </div>
    `;
  }

  // Upload Dropzone (visible when no file loaded)
  if (!hasFile) {
    html += `
      <div class="card no-print">
        <div
          id="udise-dropzone"
          class="udise-dropzone"
          onclick="document.getElementById('udise-file-input').click()"
          ondrop="handleUdiseDrop(event)"
          ondragover="handleUdiseDragOver(event)"
          ondragleave="handleUdiseDragLeave(event)"
        >
          <div style="font-size:2.8rem; margin-bottom:0.5rem;">📊</div>
          <h3 style="color:var(--primary); font-size:1.15rem; font-weight:800;">
            UDISE Excel / CSV फाईल येथे ड्रॅग करून टाका किंवा क्लिक करून निवडा
          </h3>
          <p style="color:var(--text-muted); font-size:0.88rem; margin-top:0.4rem;">
            स्वीकारले जाणारे प्रकार: <strong>.xlsx</strong>, <strong>.xls</strong>, <strong>.csv</strong> (१००% ऑफलाइन प्रक्रिया — डेटा ब्राउझरबाहेर जात नाही)
          </p>
          <input type="file" id="udise-file-input" accept=".xlsx,.xls,.csv" style="display:none;" onchange="handleUdiseFileInput(this)">
          <div style="margin-top:1rem;">
            <span class="btn btn-primary">📂 कॉम्प्युटरवरून फाईल निवडा</span>
          </div>
        </div>

        <div class="udise-guide-box">
          <h4>📋 इम्पोर्ट केली जाणारी आवश्यक प्रोफाइल माहिती:</h4>
          <div class="udise-fields-grid">
            <span>✅ <strong>PEN ID</strong> (Student PEN)</span>
            <span>✅ <strong>विद्यार्थ्याचे नाव</strong> (Name)</span>
            <span>✅ <strong>इयत्ता व तुकडी</strong> (Class I–VIII, Section)</span>
            <span>✅ <strong>लिंग</strong> (Male→मुलगा, Female→मुलगी)</span>
            <span>✅ <strong>वडिलांचे नाव</strong> (Father Name)</span>
            <span>✅ <strong>आईचे नाव</strong> (Mother Name)</span>
            <span>✅ <strong>सामाजिक प्रवर्ग</strong> (Social Category)</span>
            <span>✅ <strong>स्टेट कोड व APAAR ID</strong> (असल्यास)</span>
          </div>
          <p style="margin-top:0.65rem; font-size:0.84rem; color:#475569;">
            <strong>महत्त्वाची टीप:</strong> या फाईलमध्ये गुण व उपस्थिती नसल्यामुळे नवीन विद्यार्थ्यांचे गुण रिकामे व हजर दिवस <code>0</code> ठेवले जातील. जुन्या विद्यार्थ्यांचे आधीचे गुण व उपस्थिती सुरक्षित ठेवली जाईल.
          </p>
        </div>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  // Compute Summary Metrics from loaded preview rows
  const foundClasses = [...new Set(state.rows.map(r => r.classNum))].sort((a, b) => a - b);
  const classCounts = {};
  let boysCount = 0;
  let girlsCount = 0;
  let warningCount = 0;
  let missingPenCount = 0;

  state.rows.forEach(r => {
    classCounts[r.classNum] = (classCounts[r.classNum] || 0) + 1;
    if (r.gender === 'मुलगी') girlsCount++;
    else boysCount++;
    if (r._warnings && r._warnings.length > 0) warningCount++;
    if (!r.pen) missingPenCount++;
  });

  const selectedCount = state.rows.filter(r => r._selected && state.options.selectedClasses.includes(r.classNum)).length;
  const filteredRows = getFilteredUdiseRows();
  const allFilteredSelected = filteredRows.length > 0 && filteredRows.every(r => r._selected);

  // Sheet selector HTML (if multiple sheets)
  let sheetSelectHtml = '';
  if (state.sheetNames.length > 1) {
    sheetSelectHtml = `
      <div style="display:flex; align-items:center; gap:0.4rem;">
        <label style="font-size:0.82rem; font-weight:700;">शीट:</label>
        <select class="form-control" style="width:auto; padding:0.25rem 0.5rem;" onchange="changeUdiseSheet(this.value)">
          ${state.sheetNames.map(sn => `<option value="${escapeHtml(sn)}" ${sn === state.selectedSheet ? 'selected' : ''}>${escapeHtml(sn)}</option>`).join('')}
        </select>
      </div>
    `;
  }

  // Summary Banner & Cards
  html += `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <div>
          <strong style="color:var(--primary); font-size:1.05rem;">📄 ${escapeHtml(state.fileName)}</strong>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.15rem;">
            ${state.meta.udise ? `ओळखलेला UDISE कोड: <strong>${escapeHtml(state.meta.udise)}</strong>` : ''}
            ${state.meta.udise && state.meta.session ? ' | ' : ''}
            ${state.meta.session ? `शैक्षणिक वर्ष: <strong>${escapeHtml(state.meta.session)}</strong>` : ''}
            ${state.skippedCount ? ` | वगळलेल्या अ-प्राथमिक ओळी: <strong>${state.skippedCount}</strong>` : ''}
          </div>
        </div>
        <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
          ${sheetSelectHtml}
          <button class="btn btn-secondary btn-sm" onclick="clearUdiseUpload()">
            ✕ दुसरी फाईल निवडा
          </button>
        </div>
      </div>

      <div class="stats-grid" style="margin-bottom:0.75rem;">
        <div class="stat-card">
          <div class="stat-icon blue">👥</div>
          <div class="stat-content">
            <h3>एकूण विद्यार्थी</h3>
            <div class="stat-value">${state.rows.length}</div>
            <div class="stat-subtext">मुले: ${boysCount} | मुली: ${girlsCount}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">🏫</div>
          <div class="stat-content">
            <h3>आढळलेले वर्ग</h3>
            <div class="stat-value">${foundClasses.length}</div>
            <div class="stat-subtext">${foundClasses.map(c => `इ.${c}: ${classCounts[c]}`).join(', ')}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon purple">🆔</div>
          <div class="stat-content">
            <h3>PEN ID उपलब्ध</h3>
            <div class="stat-value">${state.rows.length - missingPenCount}/${state.rows.length}</div>
            <div class="stat-subtext">${missingPenCount > 0 ? `${missingPenCount} अपूर्ण` : 'सर्व विद्यार्थ्यांकडे PEN'}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber">⚠️</div>
          <div class="stat-content">
            <h3>चेतावणी / शंका</h3>
            <div class="stat-value">${warningCount}</div>
            <div class="stat-subtext">Duplicate / अपूर्ण स्थिती</div>
          </div>
        </div>
      </div>

      <!-- Import Options Panel -->
      <div class="udise-options-panel">
        <div class="udise-options-grid">
          <div class="form-group" style="margin-bottom:0;">
            <label>इम्पोर्ट मोड:</label>
            <select class="form-control" onchange="updateUdiseOption('mode', this.value)">
              <option value="merge" ${state.options.mode === 'merge' ? 'selected' : ''}>🔄 स्मार्ट मर्ज (जुने गुण व उपस्थिती सुरक्षित ठेवा)</option>
              <option value="replace" ${state.options.mode === 'replace' ? 'selected' : ''}>♻️ रिप्लेस (निवडलेल्या वर्गाची यादी नवीन बसवा)</option>
            </select>
          </div>

          <div class="form-group" style="margin-bottom:0;">
            <label>नावाचे स्वरूप:</label>
            <select class="form-control" onchange="updateUdiseOption('nameFormat', this.value)">
              <option value="title" ${state.options.nameFormat === 'title' ? 'selected' : ''}>सुवाच्य (Title Case - उदा. Vijay Sanjay Gosavi)</option>
              <option value="original" ${state.options.nameFormat === 'original' ? 'selected' : ''}>मूळ स्वरूप (UPPERCASE - उदा. VIJAY SANJAY GOSAVI)</option>
            </select>
          </div>

          <div class="form-group" style="margin-bottom:0;">
            <label>अनुक्रमांक क्रमवारी:</label>
            <select class="form-control" onchange="updateUdiseOption('sortOrder', this.value)">
              <option value="alpha" ${state.options.sortOrder === 'alpha' ? 'selected' : ''}>अकारविल्हे (A–Z) लावून १..N क्रमांक</option>
              <option value="file" ${state.options.sortOrder === 'file' ? 'selected' : ''}>Excel मधील मूळ क्रमानुसार १..N क्रमांक</option>
            </select>
          </div>
        </div>

        <div class="udise-checkboxes-row">
          <label class="udise-inline-check">
            <input type="checkbox" ${state.options.updateSchoolInfo ? 'checked' : ''} onchange="updateUdiseOption('updateSchoolInfo', this.checked)">
            शाळेचा UDISE कोड व शैक्षणिक वर्ष अपडेट करा
          </label>
          <label class="udise-inline-check">
            <input type="checkbox" ${state.options.syncActiveClasses ? 'checked' : ''} onchange="updateUdiseOption('syncActiveClasses', this.checked)">
            फक्त फाईलमधील वर्ग चालू वर्ग (Active Classes) म्हणून सेट करा
          </label>
        </div>

        <div style="margin-top:0.65rem; display:flex; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <strong style="font-size:0.84rem; color:var(--text-main);">इम्पोर्टसाठी वर्ग निवडा:</strong>
          ${foundClasses.map(c => {
            const isSel = state.options.selectedClasses.includes(c);
            return `
              <label class="class-checkbox-label ${isSel ? 'checked' : ''}" style="padding:0.25rem 0.6rem; font-size:0.82rem;">
                <input type="checkbox" ${isSel ? 'checked' : ''} onchange="toggleUdiseClassSelection(${c}, this.checked)">
                इ.${c} (${classCounts[c]})
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Preview Filter & Execute Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-top:1rem;">
        <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
          <select class="form-control" style="width:auto; padding:0.35rem 0.65rem;" onchange="updateUdiseFilter('filterClass', this.value)">
            <option value="all" ${state.filterClass === 'all' ? 'selected' : ''}>सर्व वर्ग (${state.rows.length})</option>
            ${foundClasses.map(c => `<option value="${c}" ${String(state.filterClass) === String(c) ? 'selected' : ''}>इयत्ता ${c} (${classCounts[c]})</option>`).join('')}
          </select>
          <input type="text" class="form-control" style="width:230px; padding:0.35rem 0.65rem;" placeholder="नाव, PEN ID किंवा आई-वडील शोधा..." value="${escapeHtml(state.filterSearch)}" oninput="updateUdiseFilter('filterSearch', this.value)">
        </div>
        <div>
          <button id="udise-execute-btn" class="btn btn-success" onclick="executeUdiseImport()" ${selectedCount === 0 ? 'disabled' : ''}>
            ✅ ${selectedCount} विद्यार्थी इम्पोर्ट करा व यादी अपडेट करा
          </button>
        </div>
      </div>
    </div>

    <!-- Preview Table -->
    <div class="card table-responsive desktop-table-wrap no-print" style="padding:0.5rem;">
      <table class="data-table" id="udise-preview-table">
        <thead>
          <tr>
            <th style="width:40px;">
              <input type="checkbox" ${allFilteredSelected ? 'checked' : ''} onchange="toggleAllUdiseVisibleRows(this.checked)" title="सर्व निवडा / काढा">
            </th>
            <th style="width:55px;">इयत्ता</th>
            <th style="width:45px;">तुकडी</th>
            <th style="width:125px;">PEN ID</th>
            <th class="text-left" style="min-width:190px;">विद्यार्थ्याचे नाव</th>
            <th style="width:65px;">लिंग</th>
            <th class="text-left" style="min-width:110px;">वडिलांचे नाव</th>
            <th class="text-left" style="min-width:110px;">आईचे नाव</th>
            <th style="width:75px;">प्रवर्ग</th>
            <th style="width:155px;">इम्पोर्ट स्थिती</th>
          </tr>
        </thead>
        <tbody id="udise-preview-tbody">
  `;

  if (filteredRows.length === 0) {
    html += `<tr><td colspan="10" style="padding:2rem; color:var(--text-muted);">या फिल्टरनुसार कोणताही विद्यार्थी आढळला नाही.</td></tr>`;
  } else {
    filteredRows.forEach(r => {
      const displayName = formatStudentName(r.rawName, state.options.nameFormat);
      const displayFather = formatStudentName(r.fatherName, state.options.nameFormat);
      const displayMother = formatStudentName(r.motherName, state.options.nameFormat);
      const match = state.options.mode === 'merge' ? matchExistingStudent(r.classNum, r, state.options.nameFormat) : null;

      let statusBadge = '';
      if (state.options.mode === 'replace') {
        statusBadge = '<span class="udise-badge udise-badge-new">🆕 नवीन यादीत समाविष्ट</span>';
      } else if (match) {
        statusBadge = match.matchType === 'pen'
          ? '<span class="udise-badge udise-badge-update">🔄 अपडेट (PEN जुळला)</span>'
          : '<span class="udise-badge udise-badge-update">🔄 अपडेट (नाव जुळले)</span>';
      } else {
        statusBadge = '<span class="udise-badge udise-badge-new">🆕 नवीन विद्यार्थी</span>';
      }

      if (r._warnings && r._warnings.length > 0) {
        statusBadge += `<div class="udise-warning-text">⚠️ ${escapeHtml(r._warnings.join(', '))}</div>`;
      }

      const searchStr = escapeHtml(`${r.rawName} ${r.pen} ${r.fatherName} ${r.motherName} ${r.socialCategory}`.toLowerCase());
      const clsDisabled = !state.options.selectedClasses.includes(r.classNum);

      html += `
        <tr data-udise-uid="${r._uid}" data-search="${searchStr}" style="${clsDisabled ? 'opacity:0.45;' : ''}">
          <td>
            <input type="checkbox" ${r._selected ? 'checked' : ''} ${clsDisabled ? 'disabled' : ''} onchange="toggleUdiseRowSelection(${r._uid}, this.checked)">
          </td>
          <td><strong>इ.${r.classNum}</strong></td>
          <td>${escapeHtml(r.section || '-')}</td>
          <td class="pen-cell">${escapeHtml(r.pen || '-')}</td>
          <td class="text-left"><strong>${escapeHtml(displayName)}</strong></td>
          <td>${r.gender}</td>
          <td class="text-left">${escapeHtml(displayFather || '-')}</td>
          <td class="text-left">${escapeHtml(displayMother || '-')}</td>
          <td>${escapeHtml(r.socialCategory || '-')}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    });
  }

  html += `
        </tbody>
      </table>
    </div>
    ${buildMobileUdisePreviewCardsHtml(filteredRows, state)}
  `;

  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 2: विद्यार्थी गुण नोंदणी (STUDENT MARK ENTRY / MARKSHEET)
   ========================================================================== */

function renderMarksheetView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const teacherName = cls.teacher || appData.schoolInfo.teachers[currentSelectedClass] || '';
  const students = cls.students || [];

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            ✍️ विद्यार्थी गुण नोंदणी (निकालपत्रक) - ${cls.className}
          </h2>
          <div style="font-size:0.85rem; color:var(--text-muted);">
            वर्गशिक्षक: <strong>${teacherName || 'माहिती भरा'}</strong> | एकूण विषय: <strong>${cls.subjects.length}</strong> | कमाल गुण: <strong>${cls.maxMarks}</strong>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="btn btn-warning" onclick="switchTab('cce-entry', ${currentSelectedClass})" title="आकारिक (८ साधने) व संकलित गुण नोंदणी">
            📝 आकारिक व संकलित (CCE)
          </button>
          <button class="btn btn-success" onclick="saveAllMarks()">
            💾 बदल सेव्ह करा
          </button>
          <button class="btn btn-primary" onclick="openAddStudentModal()">
            ➕ नवीन विद्यार्थी जोडा
          </button>
          <button class="btn btn-secondary" onclick="fillDemoStudents(${currentSelectedClass})">
            🔄 नमुना विद्यार्थी जोडा
          </button>
          <button class="btn btn-secondary" onclick="printDocument('landscape')">
            🖨️ निकालपत्रक प्रिंट (A4)
          </button>
        </div>
      </div>

      <!-- Class selector tabs -->
      <div class="class-pills">
  `;

  activeClasses.forEach(c => {
    html += `
      <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForMarksheet(${c})">
        इयत्ता ${c} ${c === 1 ? 'ली' : c === 2 ? 'री' : c === 4 ? 'थी' : c >= 5 ? 'वी' : 'री'} (${appData.classesData[c].students.length})
      </button>
    `;
  });

  html += `
      </div>
    </div>

    <!-- Print Header -->
    <div class="official-header">
      <h2>${appData.schoolInfo.schoolName}</h2>
      <h3>निकालपत्रक - सत्र ${appData.schoolInfo.session} | ${cls.className}</h3>
      <div class="meta-row">
        <div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>
        <div><strong>युडायझ:</strong> ${appData.schoolInfo.udise}</div>
        <div><strong>एकूण पट:</strong> ${students.length}</div>
        <div><strong>कामाचे दिवस:</strong> ${cls.workingDays}</div>
      </div>
    </div>

    <!-- Marksheet Table -->
    <div class="table-responsive card desktop-table-wrap" style="padding: 0.5rem;">
      <table class="data-table" id="marksheet-table">
        <thead>
          <tr>
            <th rowspan="3" style="width: 40px;">अ.क्र.</th>
            <th rowspan="3" style="min-width: 180px;">विद्यार्थ्यांचे नाव</th>
            <th rowspan="3" style="width: 75px;">लिंग</th>
            <th rowspan="3" style="width: 65px;">हजर दिवस<br><small>(${cls.workingDays} पैकी)</small></th>
            <th colspan="${cls.subjects.length * 2}">प्रथम सत्र (१०० पैकी)</th>
            <th colspan="${cls.subjects.length * 2}">द्वितीय सत्र (१०० पैकी)</th>
            <th rowspan="3" style="width: 55px;">प्रथम सत्र एकूण<br><small>(${cls.maxMarks})</small></th>
            <th rowspan="3" style="width: 55px;">द्वितीय सत्र एकूण<br><small>(${cls.maxMarks})</small></th>
            <th rowspan="3" style="width: 55px;">वार्षिक सरासरी</th>
            <th rowspan="3" style="width: 55px;">टक्केवारी (%)</th>
            <th rowspan="3" style="width: 55px;">एकूण श्रेणी</th>
            <th rowspan="3" class="no-print" style="width: 70px;">कृती</th>
          </tr>
          <tr>
  `;

  // First Term Subject Headers
  cls.subjects.forEach(subj => {
    html += `<th colspan="2">${subj}</th>`;
  });

  // Second Term Subject Headers
  cls.subjects.forEach(subj => {
    html += `<th colspan="2">${subj}</th>`;
  });

  html += `
          </tr>
          <tr>
  `;

  // Sub-headers: गुण / श्रेणी for S1
  cls.subjects.forEach(() => {
    html += `<th style="width: 45px;">गुण</th><th style="width: 38px;">श्रेणी</th>`;
  });

  // Sub-headers: गुण / श्रेणी for S2
  cls.subjects.forEach(() => {
    html += `<th style="width: 45px;">गुण</th><th style="width: 38px;">श्रेणी</th>`;
  });

  html += `
          </tr>
        </thead>
        <tbody>
  `;

  if (students.length === 0) {
    const totalColspan = 4 + (cls.subjects.length * 4) + 6;
    html += `
      <tr>
        <td colspan="${totalColspan}" style="padding: 2rem; color: var(--text-muted); font-size: 1rem;">
          या वर्गात सध्या कोणतेही विद्यार्थी नाहीत. वर दिलेल्या <strong>"➕ नवीन विद्यार्थी जोडा"</strong> किंवा <strong>"🔄 नमुना विद्यार्थी जोडा"</strong> बटणावर क्लिक करा.
        </td>
      </tr>
    `;
  } else {
    students.forEach((st, idx) => {
      const res = calculateStudentResults(st, cls.subjects);

      html += `
        <tr data-roll="${st.roll}">
          <td><strong>${st.roll}</strong></td>
          <td class="text-left student-name">
            <input type="text" class="name-input" value="${escapeHtml(st.name)}" onchange="updateStudentField(${currentSelectedClass}, ${st.roll}, 'name', this.value)">
          </td>
          <td>
            <select class="gender-select" onchange="updateStudentField(${currentSelectedClass}, ${st.roll}, 'gender', this.value)">
              <option value="मुलगा" ${st.gender === 'मुलगा' ? 'selected' : ''}>मुलगा</option>
              <option value="मुलगी" ${st.gender === 'मुलगी' ? 'selected' : ''}>मुलगी</option>
            </select>
          </td>
          <td>
            <input type="number" class="mark-input" min="0" max="${cls.workingDays}" value="${st.presentDays || ''}" onchange="updateStudentField(${currentSelectedClass}, ${st.roll}, 'presentDays', this.value)">
          </td>
      `;

      // S1 Marks inputs & live grades
      cls.subjects.forEach(subj => {
        const mark = st.sem1Marks && st.sem1Marks[subj] !== undefined && st.sem1Marks[subj] !== null ? st.sem1Marks[subj] : '';
        const grade = res.s1Grades[subj] || ' ';
        html += `
          <td>
            <input type="number" min="0" max="100" class="mark-input" value="${mark}" oninput="updateStudentMark(${currentSelectedClass}, ${st.roll}, 1, '${escapeHtml(subj)}', this.value)">
          </td>
          <td>
            <span class="${getGradeBadgeClass(grade)}">${grade}</span>
          </td>
        `;
      });

      // S2 Marks inputs & live grades
      cls.subjects.forEach(subj => {
        const mark = st.sem2Marks && st.sem2Marks[subj] !== undefined && st.sem2Marks[subj] !== null ? st.sem2Marks[subj] : '';
        const grade = res.s2Grades[subj] || ' ';
        html += `
          <td>
            <input type="number" min="0" max="100" class="mark-input" value="${mark}" oninput="updateStudentMark(${currentSelectedClass}, ${st.roll}, 2, '${escapeHtml(subj)}', this.value)">
          </td>
          <td>
            <span class="${getGradeBadgeClass(grade)}">${grade}</span>
          </td>
        `;
      });

      // Calculated Total, Avg, %, Grade
      html += `
          <td style="font-weight:700; color:var(--primary);">${res.s1Total}</td>
          <td style="font-weight:700; color:var(--primary);">${res.s2Total}</td>
          <td style="font-weight:700;">${res.annualAvg}</td>
          <td style="font-weight:700;">${res.percentage}%</td>
          <td><span class="${getGradeBadgeClass(res.overallGrade)}">${res.overallGrade}</span></td>
          <td class="no-print">
            <button class="btn btn-danger btn-sm" title="विद्यार्थी हटवा" onclick="deleteStudent(${currentSelectedClass}, ${st.roll})">
              🗑️
            </button>
            <button class="btn btn-secondary btn-sm" title="प्रगती पुस्तक पहा" onclick="openStudentReportCard(${currentSelectedClass}, ${st.roll})">
              📄
            </button>
          </td>
        </tr>
      `;
    });
  }

  html += `
        </tbody>
      </table>
    </div>

    <!-- Signatures for print -->
    <div class="signatures-container">
      <div class="signature-box">
        <div class="signature-line"></div>
        वर्गशिक्षक स्वाक्षरी<br>
        <small>(${teacherName})</small>
      </div>
      <div class="signature-box">
        <div class="signature-line"></div>
        मुख्याध्यापक स्वाक्षरी<br>
        <small>(${appData.schoolInfo.schoolName})</small>
      </div>
    </div>
  `;

  html += buildMobileMarksheetCardHtml(cls);
  container.innerHTML = html;
}

function selectClassForMarksheet(classNum) {
  currentSelectedClass = Number(classNum);
  renderCurrentTab();
}

// Update single student mark in state
function updateStudentMark(classNum, roll, sem, subject, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  const markVal = val === '' ? null : Number(val);
  if (sem === 1) {
    if (!st.sem1Marks) st.sem1Marks = {};
    st.sem1Marks[subject] = markVal;
  } else {
    if (!st.sem2Marks) st.sem2Marks = {};
    st.sem2Marks[subject] = markVal;
  }

  saveDataToStorage();

  // Optimistically update the specific row totals & grades without redrawing inputs
  refreshTableRowCalculations(classNum, roll);
}

// Update student non-mark fields
function updateStudentField(classNum, roll, field, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  if (field === 'presentDays') {
    st[field] = Number(val) || 0;
  } else {
    st[field] = val;
  }

  saveDataToStorage();
}

function refreshTableRowCalculations(classNum, roll) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  const res = calculateStudentResults(st, cls.subjects);
  const row = document.querySelector(`tr[data-roll="${roll}"]`);
  if (!row) return;

  // re-render current row or tab smoothly
  renderCurrentTab();
}

function saveAllMarks() {
  saveDataToStorage();
  showToast('सर्व गुण व माहिती यशस्वीरीत्या सेव्ह केली!', 'success');
}

/* ==========================================================================
   VIEW 2.5: सातत्यपूर्ण सर्वंकष मूल्यमापन — आकारिक (८ साधने) व संकलित (CCE)
   शासन निर्णय क्र. पीआरई / २०१० / (प्र.क्र. १३६) / प्राशि-५, दि. २० ऑगस्ट २०१० — प्रपत्र अ
   ========================================================================== */

const CCE_FORMATIVE_TOOLS = [
  { key: 'obs', num: 1, mr: 'दैनंदिन निरीक्षण', en: 'Daily Observation' },
  { key: 'oral', num: 2, mr: 'तोंडीकाम', en: 'Oral Work' },
  { key: 'prac', num: 3, mr: 'प्रात्यक्षिक / प्रयोग', en: 'Practical / Expe.' },
  { key: 'act', num: 4, mr: 'उपक्रम / कृती', en: 'Activity / Action' },
  { key: 'proj', num: 5, mr: 'प्रकल्प', en: 'Project' },
  { key: 'test', num: 6, mr: 'चाचणी / लेखी', en: 'Test (Written)' },
  { key: 'hw', num: 7, mr: 'स्वाध्याय / वर्गकार्य', en: 'H.W. / Class Work' },
  { key: 'other', num: 8, mr: 'इतर', en: 'Others' }
];

function isCoCurricularSubject(subj) {
  const s = String(subj || '').trim();
  return s === 'कला' || s === 'कार्या' || s === 'कार्यानुभव' || s === 'शाशि' || s.includes('शारीरिक') || s.includes('कला');
}

function getCceSchemeForClass(classNum, subject) {
  const c = Number(classNum) || 1;
  if (isCoCurricularSubject(subject)) {
    return {
      isCoCurricular: true,
      formativeMax: 100,
      summativeOralPracMax: 0,
      summativeWrittenMax: 0,
      summativeMax: 0,
      termMax: 100,
      annualMax: 200
    };
  }
  if (c <= 2) {
    return { isCoCurricular: false, formativeMax: 70, summativeOralPracMax: 10, summativeWrittenMax: 20, summativeMax: 30, termMax: 100, annualMax: 200 };
  }
  if (c <= 4) {
    return { isCoCurricular: false, formativeMax: 60, summativeOralPracMax: 10, summativeWrittenMax: 30, summativeMax: 40, termMax: 100, annualMax: 200 };
  }
  if (c <= 6) {
    return { isCoCurricular: false, formativeMax: 50, summativeOralPracMax: 10, summativeWrittenMax: 40, summativeMax: 50, termMax: 100, annualMax: 200 };
  }
  return { isCoCurricular: false, formativeMax: 40, summativeOralPracMax: 10, summativeWrittenMax: 50, summativeMax: 60, termMax: 100, annualMax: 200 };
}

function getDefaultCceToolConfig(classNum, subject) {
  const c = Number(classNum) || 1;
  const scheme = getCceSchemeForClass(c, subject);
  // Note: 'obs' (दैनंदिन निरीक्षण) defaults to 0 per updated evaluation method; teacher can edit anytime inline.
  if (scheme.isCoCurricular) {
    return {
      tools: { obs: 0, oral: 0, prac: 40, act: 30, proj: 30, test: 0, hw: 0, other: 0 },
      sumOral: 0,
      sumPrac: 0,
      sumWritten: 0
    };
  }
  if (c <= 2) {
    return {
      tools: { obs: 0, oral: 15, prac: 10, act: 15, proj: 10, test: 15, hw: 5, other: 0 },
      sumOral: 5, sumPrac: 5, sumWritten: 20
    };
  }
  if (c <= 4) {
    return {
      tools: { obs: 0, oral: 15, prac: 0, act: 15, proj: 10, test: 20, hw: 0, other: 0 },
      sumOral: 5, sumPrac: 5, sumWritten: 30
    };
  }
  if (c <= 6) {
    return {
      tools: { obs: 0, oral: 10, prac: 0, act: 10, proj: 10, test: 15, hw: 5, other: 0 },
      sumOral: 5, sumPrac: 5, sumWritten: 40
    };
  }
  return {
    tools: { obs: 0, oral: 10, prac: 0, act: 10, proj: 10, test: 10, hw: 0, other: 0 },
    sumOral: 5, sumPrac: 5, sumWritten: 50
  };
}

function getEffectiveCceToolConfig(classNum, subject) {
  const c = Number(classNum) || 1;
  const def = getDefaultCceToolConfig(c, subject);

  // 1. Highest priority: independent per-subject config (appData.cceSubjectConfigs[classNum][subject])
  const subjBucket = appData && appData.cceSubjectConfigs && appData.cceSubjectConfigs[c]
    ? appData.cceSubjectConfigs[c][subject]
    : null;
  if (subjBucket && subjBucket.tools) {
    return {
      tools: Object.assign({}, def.tools, subjBucket.tools),
      sumOral: subjBucket.sumOral !== undefined ? Number(subjBucket.sumOral) : def.sumOral,
      sumPrac: subjBucket.sumPrac !== undefined ? Number(subjBucket.sumPrac) : def.sumPrac,
      sumWritten: subjBucket.sumWritten !== undefined ? Number(subjBucket.sumWritten) : def.sumWritten
    };
  }

  // 2. Legacy backward-compatibility fallback: shared class bucket (cceToolConfigs)
  const customAll = appData && appData.cceToolConfigs ? appData.cceToolConfigs[c] : null;
  if (!customAll) return def;
  const bucket = isCoCurricularSubject(subject) ? customAll.co : customAll.main;
  if (!bucket || !bucket.tools) return def;
  return {
    tools: Object.assign({}, def.tools, bucket.tools),
    sumOral: bucket.sumOral !== undefined ? Number(bucket.sumOral) : def.sumOral,
    sumPrac: bucket.sumPrac !== undefined ? Number(bucket.sumPrac) : def.sumPrac,
    sumWritten: bucket.sumWritten !== undefined ? Number(bucket.sumWritten) : def.sumWritten
  };
}

function updateCceSubjectMax(classNum, subject, section, fieldKey, rawVal) {
  const c = Number(classNum);
  const cls = appData.classesData[c];
  if (!cls) return;

  if (!appData.cceSubjectConfigs) appData.cceSubjectConfigs = {};
  if (!appData.cceSubjectConfigs[c]) appData.cceSubjectConfigs[c] = {};
  if (!appData.cceSubjectConfigs[c][subject]) {
    const cur = getEffectiveCceToolConfig(c, subject);
    appData.cceSubjectConfigs[c][subject] = {
      tools: Object.assign({}, cur.tools),
      sumOral: cur.sumOral,
      sumPrac: cur.sumPrac,
      sumWritten: cur.sumWritten
    };
  }

  const val = Math.max(0, Number(rawVal) || 0);
  const cfg = appData.cceSubjectConfigs[c][subject];
  if (section === 'f') {
    cfg.tools[fieldKey] = val;
  } else if (fieldKey === 'oral') {
    cfg.sumOral = val;
  } else if (fieldKey === 'prac') {
    cfg.sumPrac = val;
  } else if (fieldKey === 'written') {
    cfg.sumWritten = val;
  }

  // Re-sync sem1Marks / sem2Marks for all students in this class for this subject
  (cls.students || []).forEach(st => {
    [1, 2].forEach(sem => {
      const calc = calculateCceSubjectTerm(st, c, sem, subject);
      if (sem === 1 && st.cceMarks && st.cceMarks.s1 && st.cceMarks.s1[subject]) {
        if (!st.sem1Marks) st.sem1Marks = {};
        st.sem1Marks[subject] = calc.hasAny ? calc.totalNum : null;
      } else if (sem === 2 && st.cceMarks && st.cceMarks.s2 && st.cceMarks.s2[subject]) {
        if (!st.sem2Marks) st.sem2Marks = {};
        st.sem2Marks[subject] = calc.hasAny ? calc.totalNum : null;
      }
    });
  });

  saveDataToStorage();
  renderCurrentTab();
}

function toggleCceMaxLock() {
  cceLockMaxMarks = !cceLockMaxMarks;
  renderCurrentTab();
  showToast(cceLockMaxMarks ? 'गुण पैकी लॉक केले (चुकून बदल होणार नाहीत).' : 'गुण पैकी एडिट सुरू केले.', 'info');
}

function resetClassCceSubjectConfigs(classNum) {
  const c = Number(classNum);
  if (!confirm(`इयत्ता ${c} मधील सर्व विषयांचे "गुण पैकी" शासकीय डिफॉल्टवर (निरीक्षण = 0) पूर्ववत करायचे आहेत का?`)) return;
  if (appData.cceSubjectConfigs && appData.cceSubjectConfigs[c]) delete appData.cceSubjectConfigs[c];
  if (appData.cceToolConfigs && appData.cceToolConfigs[c]) delete appData.cceToolConfigs[c];
  saveDataToStorage();
  renderCurrentTab();
  showToast('सर्व विषयांचे गुण पैकी डिफॉल्टवर पूर्ववत झाले!', 'success');
}

function getStudentCceEntry(student, sem, subject) {
  const semKey = sem === 1 ? 's1' : 's2';
  const entry = student && student.cceMarks && student.cceMarks[semKey] && student.cceMarks[semKey][subject];
  return entry || { f: {}, s: {} };
}

function calculateCceSubjectTerm(student, classNum, sem, subject) {
  const scheme = getCceSchemeForClass(classNum, subject);
  const cfg = getEffectiveCceToolConfig(classNum, subject);
  const entry = getStudentCceEntry(student, sem, subject);
  const f = entry.f || {};
  const s = entry.s || {};

  let fTotal = 0;
  let hasAny = false;
  CCE_FORMATIVE_TOOLS.forEach(t => {
    const maxVal = Number(cfg.tools[t.key]) || 0;
    if (maxVal <= 0) return; // Ignore disabled tools!
    const v = f[t.key];
    if (v !== null && v !== undefined && v !== '' && !isNaN(v)) {
      fTotal += Number(v);
      hasAny = true;
    }
  });

  let sTotal = 0;
  if (!scheme.isCoCurricular) {
    const maxMap = { oral: Number(cfg.sumOral) || 0, prac: Number(cfg.sumPrac) || 0, written: Number(cfg.sumWritten) || 0 };
    ['oral', 'prac', 'written'].forEach(k => {
      if (maxMap[k] <= 0) return; // Ignore disabled summative sub-part!
      const v = s[k];
      if (v !== null && v !== undefined && v !== '' && !isNaN(v)) {
        sTotal += Number(v);
        hasAny = true;
      }
    });
  }

  const total = fTotal + sTotal;
  const grade = hasAny ? calculateGrade(total) : '';
  return {
    fTotal: hasAny ? fTotal : '',
    sTotal: hasAny ? (scheme.isCoCurricular ? '' : sTotal) : '',
    total: hasAny ? total : '',
    totalNum: total,
    hasAny,
    grade,
    scheme
  };
}

function updateCceMark(classNum, roll, sem, subject, section, fieldKey, rawVal, inputEl = null, maxAllowed = null) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  if (!st.cceMarks) st.cceMarks = {};
  const semKey = sem === 1 ? 's1' : 's2';
  if (!st.cceMarks[semKey]) st.cceMarks[semKey] = {};
  if (!st.cceMarks[semKey][subject]) st.cceMarks[semKey][subject] = { f: {}, s: {} };
  if (!st.cceMarks[semKey][subject].f) st.cceMarks[semKey][subject].f = {};
  if (!st.cceMarks[semKey][subject].s) st.cceMarks[semKey][subject].s = {};

  const numVal = rawVal === '' ? null : Number(rawVal);
  if (section === 'f') {
    st.cceMarks[semKey][subject].f[fieldKey] = numVal;
  } else {
    st.cceMarks[semKey][subject].s[fieldKey] = numVal;
  }

  // Visual validation highlight if user types more than allowed max marks
  if (inputEl && inputEl.classList) {
    const isOver = maxAllowed !== null && numVal !== null && !isNaN(numVal) && (numVal > Number(maxAllowed) || numVal < 0);
    inputEl.classList.toggle('cce-over-max', isOver);
    if (isOver) {
      inputEl.title = `कमाल ${maxAllowed} गुणांपेक्षा जास्त आहे!`;
    } else {
      inputEl.title = '';
    }
  }

  // Auto-sync computed term total directly into sem1Marks / sem2Marks (single source of truth!)
  const calc = calculateCceSubjectTerm(st, classNum, sem, subject);
  if (sem === 1) {
    if (!st.sem1Marks) st.sem1Marks = {};
    st.sem1Marks[subject] = calc.hasAny ? calc.totalNum : null;
  } else {
    if (!st.sem2Marks) st.sem2Marks = {};
    st.sem2Marks[subject] = calc.hasAny ? calc.totalNum : null;
  }

  saveDataToStorage();

  // Live DOM updates for Student-wise & Print views (zero focus loss while typing!)
  const domKey = `${sem}-${encodeURIComponent(subject)}`;
  const fEl = document.getElementById(`cce-ftot-${domKey}`);
  if (fEl) fEl.textContent = calc.fTotal;
  const sEl = document.getElementById(`cce-stot-${domKey}`);
  if (sEl) sEl.textContent = calc.sTotal;
  const tEl = document.getElementById(`cce-tot-${domKey}`);
  if (tEl) tEl.textContent = calc.total;
  const gEl = document.getElementById(`cce-grd-${domKey}`);
  if (gEl) {
    gEl.textContent = calc.grade || '-';
    gEl.className = calc.grade ? getGradeBadgeClass(calc.grade) : '';
  }

  // Live DOM updates for Subject-wise bulk entry view
  const swF = document.getElementById(`cce-sw-ftot-${roll}`);
  if (swF) swF.textContent = calc.fTotal;
  const swS = document.getElementById(`cce-sw-stot-${roll}`);
  if (swS) swS.textContent = calc.sTotal;
  const swT = document.getElementById(`cce-sw-tot-${roll}`);
  if (swT) swT.textContent = calc.total;
  const swG = document.getElementById(`cce-sw-grd-${roll}`);
  if (swG) {
    swG.textContent = calc.grade || '-';
    swG.className = calc.grade ? getGradeBadgeClass(calc.grade) : '';
  }

  // Live DOM updates for Mobile cards
  const mfEl = document.getElementById(`mob-cce-ftot-${domKey}`);
  if (mfEl) mfEl.textContent = calc.hasAny ? calc.fTotal : 0;
  const msEl = document.getElementById(`mob-cce-stot-${domKey}`);
  if (msEl) msEl.textContent = calc.hasAny ? (calc.scheme.isCoCurricular ? 0 : calc.sTotal) : 0;
  const mtEl = document.getElementById(`mob-cce-tot-${domKey}`);
  if (mtEl) mtEl.textContent = calc.hasAny ? calc.totalNum : 0;
  const mgEl = document.getElementById(`mob-cce-grd-${domKey}`);
  if (mgEl) {
    mgEl.textContent = calc.grade || '-';
    mgEl.className = `mob-grade-pill ${calc.grade ? getGradeBadgeClass(calc.grade) : ''}`;
  }
}

// Excel-like Enter / Arrow-key navigation inside Easy & Subject-wise CCE tables
function handleCceKeyNav(event) {
  const key = event.key;
  if (!['Enter', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(key)) return;
  const input = event.target;
  if (!input || !input.classList || !input.classList.contains('cce-easy-input')) return;
  const table = input.closest('table');
  if (!table) return;

  const allInputs = Array.from(table.querySelectorAll('input.cce-easy-input'));
  const curIdx = allInputs.indexOf(input);
  if (curIdx === -1) return;

  if (key === 'Enter' || key === 'ArrowRight') {
    event.preventDefault();
    const next = allInputs[curIdx + 1];
    if (next) { next.focus(); next.select(); }
  } else if (key === 'ArrowLeft') {
    const prev = allInputs[curIdx - 1];
    if (prev && (input.selectionStart === 0 || key === 'ArrowLeft')) {
      event.preventDefault();
      prev.focus(); prev.select();
    }
  } else if (key === 'ArrowDown' || key === 'ArrowUp') {
    event.preventDefault();
    const td = input.closest('td');
    const tr = input.closest('tr');
    if (!td || !tr) return;
    const colIdx = td.cellIndex;
    const targetRow = key === 'ArrowDown' ? tr.nextElementSibling : tr.previousElementSibling;
    if (targetRow && targetRow.cells[colIdx]) {
      const targetInput = targetRow.cells[colIdx].querySelector('input.cce-easy-input');
      if (targetInput) { targetInput.focus(); targetInput.select(); }
    }
  }
}

function setCceViewMode(mode) {
  cceViewMode = ['easy', 'subject', 'print'].includes(mode) ? mode : 'easy';
  renderCurrentTab();
}

function setCceActiveSem(sem) {
  cceActiveSem = Number(sem) === 2 ? 2 : 1;
  renderCurrentTab();
}

function setCceSelectedSubject(subj) {
  cceSelectedSubject = subj;
  renderCurrentTab();
}

const CCE_SHORT_LABELS = {
  obs: 'निरीक्षण',
  oral: 'तोंडी',
  prac: 'प्रात्य.',
  act: 'उपक्रम',
  proj: 'प्रकल्प',
  test: 'चाचणी',
  hw: 'स्वाध्याय',
  other: 'इतर'
};

function buildEasyCceEntryHtml(cls, student) {
  const sem = cceActiveSem === 2 ? 2 : 1;
  const mainScheme = getCceSchemeForClass(cls.classNum, 'मराठी');

  let enteredSubjects = 0;
  let rowsHtml = '';

  cls.subjects.forEach(subj => {
    const cfg = getEffectiveCceToolConfig(cls.classNum, subj);
    const scheme = getCceSchemeForClass(cls.classNum, subj);
    const entry = getStudentCceEntry(student, sem, subj);
    const calc = calculateCceSubjectTerm(student, cls.classNum, sem, subj);
    if (calc.hasAny) enteredSubjects++;

    const domKey = `${sem}-${encodeURIComponent(subj)}`;
    const escSubj = escapeHtml(subj);

    // Compute per-subject configured max sums for live green/red check
    const fMaxSum = CCE_FORMATIVE_TOOLS.reduce((a, t) => a + (Number(cfg.tools[t.key]) || 0), 0);
    const sMaxSum = scheme.isCoCurricular ? 0 : ((Number(cfg.sumOral) || 0) + (Number(cfg.sumPrac) || 0) + (Number(cfg.sumWritten) || 0));
    const fOk = fMaxSum === scheme.formativeMax;
    const sOk = scheme.isCoCurricular || sMaxSum === scheme.summativeMax;

    // Row 1: प्राप्त गुण (Marks Obtained) — active tools get big white boxes, 0 tools get shaded "—"
    const fObtCells = CCE_FORMATIVE_TOOLS.map(t => {
      const maxVal = Number(cfg.tools[t.key]) || 0;
      if (maxVal <= 0) {
        return `<td class="cce-obt-off">—</td>`;
      }
      const val = entry.f && entry.f[t.key] !== undefined && entry.f[t.key] !== null ? entry.f[t.key] : '';
      const isOver = val !== '' && (Number(val) > maxVal || Number(val) < 0);
      return `
        <td>
          <input type="number" inputmode="numeric" min="0" max="${maxVal}"
            class="cce-easy-input ${isOver ? 'cce-over-max' : ''}"
            value="${val}" placeholder="-"
            onkeydown="handleCceKeyNav(event)"
            oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 'f', '${t.key}', this.value, this, ${maxVal})">
        </td>
      `;
    }).join('');

    // Row 2: गुण पैकी (Inline editable PER SUBJECT right on the page!)
    const fMaxCells = CCE_FORMATIVE_TOOLS.map(t => {
      const maxVal = Number(cfg.tools[t.key]) || 0;
      return `
        <td class="cce-max-inline-cell">
          <input type="number" inputmode="numeric" min="0" max="100"
            class="cce-max-inline-input ${maxVal > 0 ? 'has-val' : 'zero-val'}"
            value="${maxVal > 0 ? maxVal : ''}" placeholder="0"
            ${cceLockMaxMarks ? 'disabled' : ''}
            onchange="updateCceSubjectMax(${cls.classNum}, '${escSubj}', 'f', '${t.key}', this.value)">
        </td>
      `;
    }).join('');

    let sObtCells = '';
    let sMaxCells = '';
    if (scheme.isCoCurricular) {
      sObtCells = `<td colspan="4" rowspan="2" class="cce-easy-disabled">फक्त आकारिक १००<br><small>(संकलित नाही)</small></td>`;
    } else {
      const sMeta = [
        { key: 'oral', max: Number(cfg.sumOral) || 0 },
        { key: 'prac', max: Number(cfg.sumPrac) || 0 },
        { key: 'written', max: Number(cfg.sumWritten) || 0 }
      ];
      sObtCells = sMeta.map(m => {
        if (m.max <= 0) return `<td class="cce-obt-off">—</td>`;
        const val = entry.s && entry.s[m.key] !== undefined && entry.s[m.key] !== null ? entry.s[m.key] : '';
        const isOver = val !== '' && (Number(val) > m.max || Number(val) < 0);
        return `
          <td class="cce-zone-sum">
            <input type="number" inputmode="numeric" min="0" max="${m.max}"
              class="cce-easy-input ${isOver ? 'cce-over-max' : ''}"
              value="${val}" placeholder="-"
              onkeydown="handleCceKeyNav(event)"
              oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', '${m.key}', this.value, this, ${m.max})">
          </td>
        `;
      }).join('') + `<td class="cce-easy-sum-tot" id="cce-stot-${domKey}">${calc.sTotal}</td>`;

      sMaxCells = sMeta.map(m => `
        <td class="cce-max-inline-cell cce-zone-sum">
          <input type="number" inputmode="numeric" min="0" max="100"
            class="cce-max-inline-input sum-zone ${m.max > 0 ? 'has-val' : 'zero-val'}"
            value="${m.max > 0 ? m.max : ''}" placeholder="0"
            ${cceLockMaxMarks ? 'disabled' : ''}
            onchange="updateCceSubjectMax(${cls.classNum}, '${escSubj}', 's', '${m.key}', this.value)">
        </td>
      `).join('') + `<td class="cce-max-sum-cell ${sOk ? 'cce-sum-ok' : 'cce-sum-bad'}" title="संकलित लक्ष्य: ${scheme.summativeMax}">${sMaxSum}/${scheme.summativeMax}</td>`;
    }

    rowsHtml += `
      <tr class="cce-obt-row">
        <td rowspan="2" class="cce-easy-subj">${escSubj}</td>
        <td class="cce-obt-label">प्राप्त गुण</td>
        ${fObtCells}
        <td class="cce-easy-form-tot" id="cce-ftot-${domKey}">${calc.fTotal}</td>
        ${sObtCells}
        <td rowspan="2" class="cce-easy-grand" id="cce-tot-${domKey}">${calc.total}</td>
        <td rowspan="2" class="cce-easy-grade"><span id="cce-grd-${domKey}" class="${calc.grade ? getGradeBadgeClass(calc.grade) : ''}">${calc.grade || '-'}</span></td>
      </tr>
      <tr class="cce-max-inline-row">
        <td class="cce-max-label">गुण पैकी</td>
        ${fMaxCells}
        <td class="cce-max-sum-cell ${fOk ? 'cce-sum-ok' : 'cce-sum-bad'}" title="आकारिक लक्ष्य: ${scheme.formativeMax}">${fMaxSum}/${scheme.formativeMax}</td>
        ${sMaxCells}
      </tr>
    `;
  });

  return `
    <div class="card cce-easy-card no-print desktop-table-wrap cce-screen-only">
      <div class="cce-easy-topbar">
        <div class="cce-easy-student-info">
          <span class="cce-roll-badge">${student.roll}</span>
          <div>
            <div style="font-size:1.1rem; font-weight:800; color:var(--primary);">${escapeHtml(student.name)}</div>
            <div style="font-size:0.82rem; color:var(--text-muted);">
              ${cls.className}${student.section ? ` (${escapeHtml(student.section)})` : ''} | ${student.gender}
              ${student.pen ? ` | PEN: ${escapeHtml(student.pen)}` : ''}
              | नोंदी पूर्ण: <strong>${enteredSubjects}/${cls.subjects.length}</strong> विषय
            </div>
            <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap; margin-top:0.35rem; font-size:0.8rem;">
              <label style="display:inline-flex; align-items:center; gap:0.3rem; font-weight:700; color:#334155;">
                🎂 जन्म दिनांक:
                <input type="date" class="form-control" style="width:auto; padding:0.2rem 0.45rem; font-size:0.8rem;" value="${escapeHtml(student.dob || '')}" onchange="updateStudentField(${cls.classNum}, ${student.roll}, 'dob', this.value)">
              </label>
              <label style="display:inline-flex; align-items:center; gap:0.3rem; font-weight:700; color:#334155;">
                ज.रजि.क्र.:
                <input type="text" class="form-control" style="width:95px; padding:0.2rem 0.45rem; font-size:0.8rem;" placeholder="उदा. 145" value="${escapeHtml(student.grNo || '')}" onchange="updateStudentField(${cls.classNum}, ${student.roll}, 'grNo', this.value)">
              </label>
            </div>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
          <button type="button" class="btn ${cceLockMaxMarks ? 'btn-warning' : 'btn-secondary'} btn-sm" onclick="toggleCceMaxLock()">
            ${cceLockMaxMarks ? '🔒 गुण पैकी लॉक (एडिटसाठी क्लिक करा)' : '🔓 गुण पैकी एडिट चालू'}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="resetClassCceSubjectConfigs(${cls.classNum})" title="निरीक्षण=0 सह डिफॉल्ट गुण पैकी">
            ↩️ डिफॉल्ट
          </button>
          <div class="cce-sem-pills">
            <button type="button" class="${sem === 1 ? 'active' : ''}" onclick="setCceActiveSem(1)">प्रथम सत्र (Term I)</button>
            <button type="button" class="${sem === 2 ? 'active' : ''}" onclick="setCceActiveSem(2)">द्वितीय सत्र (Term II)</button>
          </div>
        </div>
      </div>

      <div class="table-responsive" style="margin-top:0.65rem;">
        <table class="cce-easy-table">
          <thead>
            <tr>
              <th rowspan="2" class="cce-eh-subj">विषय</th>
              <th rowspan="2" class="cce-eh-detail">तपशील</th>
              <th colspan="8" class="cce-eh-form">(अ) आकारिक साधने — प्रत्येक विषयाखाली स्वतंत्र "गुण पैकी" सेट करा (मुख्य विषय: ${mainScheme.formativeMax})</th>
              <th rowspan="2" class="cce-eh-form-tot">अ<br>एकूण</th>
              <th colspan="3" class="cce-eh-sum">(ब) संकलित (${mainScheme.summativeMax})</th>
              <th rowspan="2" class="cce-eh-sum-tot">ब<br>एकूण</th>
              <th rowspan="2" class="cce-eh-grand">एकूण<br>(100)</th>
              <th rowspan="2" class="cce-eh-grand">श्रेणी</th>
            </tr>
            <tr>
              ${CCE_FORMATIVE_TOOLS.map(t => `<th class="cce-eh-tool ${t.key === 'obs' ? 'cce-eh-obs' : ''}" title="${t.num}. ${t.mr} (${t.en})">${CCE_SHORT_LABELS[t.key]}</th>`).join('')}
              <th class="cce-eh-stool">तोंडी</th>
              <th class="cce-eh-stool">प्रात्य.</th>
              <th class="cce-eh-stool">लेखी</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>

      <div class="cce-easy-hint">
        <span>💡 वरची <strong>पांढरी ओळ = प्राप्त गुण</strong> | खालची <strong>निळी/राखाडी ओळ = गुण पैकी (थेट एडिटेबल — १ वेळा सेट करा, संपूर्ण वर्गाला लागू!)</strong> | <code>0</code> किंवा रिकामे = साधन बंद.</span>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="ccePrevStudent()" ${cceSelectedStudentIdx === 0 ? 'disabled' : ''}>← मागील विद्यार्थी</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="cceNextStudent()" ${cceSelectedStudentIdx >= cls.students.length - 1 ? 'disabled' : ''}>पुढील विद्यार्थी →</button>
        </div>
      </div>
    </div>
  `;
}

function buildSubjectWiseCceEntryHtml(cls) {
  const sem = cceActiveSem === 2 ? 2 : 1;
  if (!cceSelectedSubject || !cls.subjects.includes(cceSelectedSubject)) {
    cceSelectedSubject = cls.subjects[0] || '';
  }
  const subj = cceSelectedSubject;
  const escSubj = escapeHtml(subj);
  const cfg = getEffectiveCceToolConfig(cls.classNum, subj);
  const scheme = getCceSchemeForClass(cls.classNum, subj);

  const fMaxSum = CCE_FORMATIVE_TOOLS.reduce((a, t) => a + (Number(cfg.tools[t.key]) || 0), 0);
  const sMaxSum = scheme.isCoCurricular ? 0 : ((Number(cfg.sumOral) || 0) + (Number(cfg.sumPrac) || 0) + (Number(cfg.sumWritten) || 0));
  const fOk = fMaxSum === scheme.formativeMax;
  const sOk = scheme.isCoCurricular || sMaxSum === scheme.summativeMax;

  let rowsHtml = '';
  // Top editable 'गुण पैकी' row for the selected subject!
  rowsHtml += `
    <tr class="cce-max-inline-row">
      <td style="text-align:center; font-weight:800; font-size:0.78rem;">—</td>
      <td class="cce-max-label" style="text-align:left !important; padding-left:10px !important;"><strong>${escSubj}</strong> — गुण पैकी</td>
      ${CCE_FORMATIVE_TOOLS.map(t => {
        const m = Number(cfg.tools[t.key]) || 0;
        return `<td class="cce-max-inline-cell"><input type="number" min="0" max="100" class="cce-max-inline-input ${m > 0 ? 'has-val' : 'zero-val'}" value="${m > 0 ? m : ''}" placeholder="0" ${cceLockMaxMarks ? 'disabled' : ''} onchange="updateCceSubjectMax(${cls.classNum}, '${escSubj}', 'f', '${t.key}', this.value)"></td>`;
      }).join('')}
      <td class="cce-max-sum-cell ${fOk ? 'cce-sum-ok' : 'cce-sum-bad'}">${fMaxSum}/${scheme.formativeMax}</td>
      ${scheme.isCoCurricular
        ? `<td colspan="4" class="cce-easy-disabled">फक्त आकारिक १००</td>`
        : ['oral', 'prac', 'written'].map(k => {
            const m = k === 'oral' ? Number(cfg.sumOral) || 0 : (k === 'prac' ? Number(cfg.sumPrac) || 0 : Number(cfg.sumWritten) || 0);
            return `<td class="cce-max-inline-cell cce-zone-sum"><input type="number" min="0" max="100" class="cce-max-inline-input sum-zone ${m > 0 ? 'has-val' : 'zero-val'}" value="${m > 0 ? m : ''}" placeholder="0" ${cceLockMaxMarks ? 'disabled' : ''} onchange="updateCceSubjectMax(${cls.classNum}, '${escSubj}', 's', '${k}', this.value)"></td>`;
          }).join('') + `<td class="cce-max-sum-cell ${sOk ? 'cce-sum-ok' : 'cce-sum-bad'}">${sMaxSum}/${scheme.summativeMax}</td>`}
      <td class="cce-max-sum-cell cce-sum-ok">100</td>
      <td class="cce-max-sum-cell">-</td>
    </tr>
  `;

  (cls.students || []).forEach(st => {
    const entry = getStudentCceEntry(st, sem, subj);
    const calc = calculateCceSubjectTerm(st, cls.classNum, sem, subj);
    const fCells = CCE_FORMATIVE_TOOLS.map(t => {
      const maxVal = Number(cfg.tools[t.key]) || 0;
      if (maxVal <= 0) return `<td class="cce-obt-off">—</td>`;
      const val = entry.f && entry.f[t.key] !== undefined && entry.f[t.key] !== null ? entry.f[t.key] : '';
      const isOver = val !== '' && (Number(val) > maxVal || Number(val) < 0);
      return `
        <td>
          <input type="number" inputmode="numeric" min="0" max="${maxVal}"
            class="cce-easy-input ${isOver ? 'cce-over-max' : ''}"
            value="${val}" placeholder="-"
            onkeydown="handleCceKeyNav(event)"
            oninput="updateCceMark(${cls.classNum}, ${st.roll}, ${sem}, '${escSubj}', 'f', '${t.key}', this.value, this, ${maxVal})">
        </td>
      `;
    }).join('');

    let sCells = '';
    if (scheme.isCoCurricular) {
      sCells = `<td colspan="4" class="cce-easy-disabled">फक्त आकारिक १००</td>`;
    } else {
      const sMeta = [
        { key: 'oral', max: Number(cfg.sumOral) || 0 },
        { key: 'prac', max: Number(cfg.sumPrac) || 0 },
        { key: 'written', max: Number(cfg.sumWritten) || 0 }
      ];
      sCells = sMeta.map(m => {
        if (m.max <= 0) return `<td class="cce-obt-off">—</td>`;
        const val = entry.s && entry.s[m.key] !== undefined && entry.s[m.key] !== null ? entry.s[m.key] : '';
        return `<td class="cce-zone-sum"><input type="number" inputmode="numeric" min="0" max="${m.max}" class="cce-easy-input ${val !== '' && Number(val) > m.max ? 'cce-over-max' : ''}" value="${val}" placeholder="-" onkeydown="handleCceKeyNav(event)" oninput="updateCceMark(${cls.classNum}, ${st.roll}, ${sem}, '${escSubj}', 's', '${m.key}', this.value, this, ${m.max})"></td>`;
      }).join('') + `<td class="cce-easy-sum-tot" id="cce-sw-stot-${st.roll}">${calc.sTotal}</td>`;
    }

    rowsHtml += `
      <tr>
        <td style="text-align:center; font-weight:800;">${st.roll}</td>
        <td class="cce-easy-subj">${escapeHtml(st.name)}</td>
        ${fCells}
        <td class="cce-easy-form-tot" id="cce-sw-ftot-${st.roll}">${calc.fTotal}</td>
        ${sCells}
        <td class="cce-easy-grand" id="cce-sw-tot-${st.roll}">${calc.total}</td>
        <td class="cce-easy-grade"><span id="cce-sw-grd-${st.roll}" class="${calc.grade ? getGradeBadgeClass(calc.grade) : ''}">${calc.grade || '-'}</span></td>
      </tr>
    `;
  });

  return `
    <div class="card cce-easy-card no-print desktop-table-wrap cce-screen-only">
      <div class="cce-easy-topbar">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <strong style="color:var(--primary);">📚 विषय निवडा:</strong>
          ${cls.subjects.map(s => `
            <button type="button" class="class-pill ${s === subj ? 'active' : ''}" style="margin:0; padding:0.35rem 0.75rem;" onclick="setCceSelectedSubject('${escapeHtml(s)}')">
              ${escapeHtml(s)}
            </button>
          `).join('')}
        </div>
        <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
          <button type="button" class="btn ${cceLockMaxMarks ? 'btn-warning' : 'btn-secondary'} btn-sm" onclick="toggleCceMaxLock()">
            ${cceLockMaxMarks ? '🔒 गुण पैकी लॉक' : '🔓 गुण पैकी एडिट'}
          </button>
          <div class="cce-sem-pills">
            <button type="button" class="${sem === 1 ? 'active' : ''}" onclick="setCceActiveSem(1)">प्रथम सत्र (Term I)</button>
            <button type="button" class="${sem === 2 ? 'active' : ''}" onclick="setCceActiveSem(2)">द्वितीय सत्र (Term II)</button>
          </div>
        </div>
      </div>

      <div class="table-responsive" style="margin-top:0.65rem;">
        <table class="cce-easy-table">
          <thead>
            <tr>
              <th rowspan="2" style="width:45px; background:#e2e8f0;">अ.क्र.</th>
              <th rowspan="2" class="cce-eh-subj" style="min-width:170px;">विद्यार्थ्याचे नाव</th>
              <th colspan="8" class="cce-eh-form">(अ) आकारिक — ${escSubj} (कमाल ${scheme.formativeMax})</th>
              <th rowspan="2" class="cce-eh-form-tot">अ<br>एकूण</th>
              <th colspan="3" class="cce-eh-sum">(ब) संकलित (${scheme.isCoCurricular ? 'लागू नाही' : `कमाल ${scheme.summativeMax}`})</th>
              <th rowspan="2" class="cce-eh-sum-tot">ब<br>एकूण</th>
              <th rowspan="2" class="cce-eh-grand">एकूण<br>(100)</th>
              <th rowspan="2" class="cce-eh-grand">श्रेणी</th>
            </tr>
            <tr>
              ${CCE_FORMATIVE_TOOLS.map(t => `<th class="cce-eh-tool ${t.key === 'obs' ? 'cce-eh-obs' : ''}">${CCE_SHORT_LABELS[t.key]}</th>`).join('')}
              <th class="cce-eh-stool">तोंडी</th>
              <th class="cce-eh-stool">प्रात्य.</th>
              <th class="cce-eh-stool">लेखी</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
      <div class="cce-easy-hint">
        <span>💡 पहिल्या ओळीत <strong>${escSubj}</strong> साठी स्वतंत्र <strong>गुण पैकी</strong> सेट करा; <code>0</code> किंवा रिकामे ठेवलेले साधन बंद होईल.</span>
      </div>
    </div>
  `;
}

function formatDobDisplay(dobStr) {
  if (!dobStr) return '___ / ___ / ____';
  const parts = String(dobStr).split('-');
  if (parts.length === 3) return `${parts[2]} / ${parts[1]} / ${parts[0]}`;
  return dobStr;
}

function setCcePrintTerm(mode) {
  ccePrintTerm = ['sem1', 'sem2', 'both'].includes(mode) ? mode : 'both';
  renderCurrentTab();
}

function generateSingleCceSheetHtml(cls, student, isEditable = false, termMode = null) {
  const mode = ['sem1', 'sem2', 'both'].includes(termMode) ? termMode : (['sem1', 'sem2', 'both'].includes(ccePrintTerm) ? ccePrintTerm : 'both');
  const isSingle = mode !== 'both';
  const showS1 = mode === 'both' || mode === 'sem1';
  const showS2 = mode === 'both' || mode === 'sem2';
  const teacherName = cls.teacher || appData.schoolInfo.teachers[cls.classNum] || '';
  const dobText = formatDobDisplay(student.dob);

  function buildTermHeaderHtml(semLabel) {
    return `
      <th colspan="9" class="cce-term-group">(अ) आकारिक मूल्यमापन Formative Evaluation (A)</th>
      <th colspan="4" class="cce-term-group">(ब) संकलित मूल्यमापन Summative Evaluation (B)</th>
      <th rowspan="2" class="cce-narrow">एकूण<br>(अ+ब)<br>Total</th>
      <th rowspan="2" class="cce-narrow">श्रेणी<br>Grade</th>
    `;
  }

  function buildToolSubHeadersHtml() {
    return `
      ${CCE_FORMATIVE_TOOLS.map(t => `<th class="cce-tool-th"><div class="cce-rot-text">${t.num}. ${t.mr}</div></th>`).join('')}
      <th class="cce-sum-th">एकूण<br>Total</th>
      <th class="cce-tool-th"><div class="cce-rot-text">तोंडी Oral</div></th>
      <th class="cce-tool-th"><div class="cce-rot-text">प्रात्य. Prac.</div></th>
      <th class="cce-tool-th"><div class="cce-rot-text">लेखी Written</div></th>
      <th class="cce-sum-th">एकूण<br>Total</th>
    `;
  }

  function buildSubjectTermCells(sem, subj) {
    const cfg = getEffectiveCceToolConfig(cls.classNum, subj);
    const scheme = getCceSchemeForClass(cls.classNum, subj);
    const entry = getStudentCceEntry(student, sem, subj);
    const calc = calculateCceSubjectTerm(student, cls.classNum, sem, subj);
    const domKey = `${sem}-${encodeURIComponent(subj)}`;
    const escSubj = escapeHtml(subj);

    // Row 1: प्राप्त गुण (Marks Obtained) — show "—" & grey shading for disabled tools (max = 0)
    let rowObt = '';
    CCE_FORMATIVE_TOOLS.forEach(t => {
      const val = entry.f && entry.f[t.key] !== undefined && entry.f[t.key] !== null ? entry.f[t.key] : '';
      const maxVal = Number(cfg.tools[t.key]) || 0;
      if (maxVal <= 0) {
        rowObt += `<td class="cce-tool-off">—</td>`;
      } else if (isEditable) {
        rowObt += `<td><input type="number" min="0" max="${maxVal}" class="cce-input" value="${val}" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 'f', '${t.key}', this.value, this, ${maxVal})"></td>`;
      } else {
        rowObt += `<td>${val !== '' ? val : ''}</td>`;
      }
    });
    rowObt += `<td class="cce-total-cell" id="cce-ftot-${domKey}">${calc.fTotal}</td>`;

    if (scheme.isCoCurricular) {
      rowObt += `<td colspan="4" rowspan="2" class="cce-disabled-cell" title="कला/कार्या/शाशि साठी फक्त आकारिक १०० गुण">लागू नाही</td>`;
    } else {
      const sOral = entry.s && entry.s.oral !== undefined && entry.s.oral !== null ? entry.s.oral : '';
      const sPrac = entry.s && entry.s.prac !== undefined && entry.s.prac !== null ? entry.s.prac : '';
      const sWri = entry.s && entry.s.written !== undefined && entry.s.written !== null ? entry.s.written : '';
      if (cfg.sumOral <= 0) {
        rowObt += `<td class="cce-tool-off">—</td>`;
      } else if (isEditable) {
        rowObt += `<td><input type="number" min="0" max="${cfg.sumOral}" class="cce-input" value="${sOral}" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'oral', this.value, this, ${cfg.sumOral})"></td>`;
      } else {
        rowObt += `<td>${sOral}</td>`;
      }
      if (cfg.sumPrac <= 0) {
        rowObt += `<td class="cce-tool-off">—</td>`;
      } else if (isEditable) {
        rowObt += `<td><input type="number" min="0" max="${cfg.sumPrac}" class="cce-input" value="${sPrac}" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'prac', this.value, this, ${cfg.sumPrac})"></td>`;
      } else {
        rowObt += `<td>${sPrac}</td>`;
      }
      if (isEditable) {
        rowObt += `<td><input type="number" min="0" max="${cfg.sumWritten}" class="cce-input" value="${sWri}" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'written', this.value, this, ${cfg.sumWritten})"></td>`;
      } else {
        rowObt += `<td>${sWri}</td>`;
      }
      rowObt += `<td class="cce-total-cell" id="cce-stot-${domKey}">${calc.sTotal}</td>`;
    }

    rowObt += `<td class="cce-grand-cell" rowspan="2" id="cce-tot-${domKey}">${calc.total}</td>`;
    rowObt += `<td class="cce-grade-cell" rowspan="2"><span id="cce-grd-${domKey}" class="${calc.grade ? getGradeBadgeClass(calc.grade) : ''}">${calc.grade || '-'}</span></td>`;

    // Row 2: गुण पैकी (Total Max Marks)
    let rowMax = '';
    CCE_FORMATIVE_TOOLS.forEach(t => {
      const mVal = Number(cfg.tools[t.key]) || 0;
      rowMax += mVal > 0 ? `<td class="cce-max-cell">${mVal}</td>` : `<td class="cce-max-cell cce-tool-off">—</td>`;
    });
    rowMax += `<td class="cce-max-cell cce-total-cell">${scheme.formativeMax}</td>`;
    if (!scheme.isCoCurricular) {
      rowMax += Number(cfg.sumOral) > 0 ? `<td class="cce-max-cell">${cfg.sumOral}</td>` : `<td class="cce-max-cell cce-tool-off">—</td>`;
      rowMax += Number(cfg.sumPrac) > 0 ? `<td class="cce-max-cell">${cfg.sumPrac}</td>` : `<td class="cce-max-cell cce-tool-off">—</td>`;
      rowMax += `<td class="cce-max-cell">${cfg.sumWritten}</td>`;
      rowMax += `<td class="cce-max-cell cce-total-cell">${scheme.summativeMax}</td>`;
    }

    return { rowObt, rowMax };
  }

  let bodyRows = '';
  cls.subjects.forEach(subj => {
    const t1 = showS1 ? buildSubjectTermCells(1, subj) : null;
    const t2 = showS2 ? buildSubjectTermCells(2, subj) : null;
    bodyRows += `
      <tr>
        <td rowspan="2" class="cce-subj-cell"><strong>${escapeHtml(subj)}</strong></td>
        <td class="cce-sublabel">प्राप्त गुण</td>
        ${showS1 ? t1.rowObt : ''}
        ${showS2 ? t2.rowObt : ''}
      </tr>
      <tr class="cce-max-row">
        <td class="cce-sublabel">गुण पैकी</td>
        ${showS1 ? t1.rowMax : ''}
        ${showS2 ? t2.rowMax : ''}
      </tr>
    `;
  });

  const colGroupHtml = isSingle
    ? `
      <col style="width:12%">
      <col style="width:7%">
      <col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%">
      <col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%">
      <col style="width:6%">
      <col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%"><col style="width:5.5%">
      <col style="width:5%"><col style="width:5%">
    `
    : `
      <col style="width:9.2%">
      <col style="width:5.4%">
      <!-- Term 1 (15 cols = 42.7%) -->
      <col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%">
      <col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%">
      <col style="width:3.1%">
      <col style="width:2.8%"><col style="width:2.8%"><col style="width:2.9%"><col style="width:3.1%">
      <col style="width:3.4%"><col style="width:3.4%">
      <!-- Term 2 (15 cols = 42.7%) -->
      <col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%">
      <col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%"><col style="width:2.65%">
      <col style="width:3.1%">
      <col style="width:2.8%"><col style="width:2.8%"><col style="width:2.9%"><col style="width:3.1%">
      <col style="width:3.4%"><col style="width:3.4%">
    `;

  const termLabel = mode === 'sem1' ? 'प्रथम सत्र / I Term' : mode === 'sem2' ? 'द्वितीय सत्र / II Term' : 'दोन्ही सत्रे एकत्र';
  const teacherSuffix = teacherName && teacherName.trim() ? `<br><small>(${escapeHtml(teacherName.trim())})</small>` : '';
  const sigHtml = isSingle
    ? `
      <div class="cce-signatures cce-sigs-2">
        <div class="cce-sig-box">वर्गशिक्षक स्वाक्षरी (${mode === 'sem1' ? 'प्रथम सत्र' : 'द्वितीय सत्र'})${teacherSuffix}</div>
        <div class="cce-sig-box">मुख्याध्यापक स्वाक्षरी (${mode === 'sem1' ? 'प्रथम सत्र' : 'द्वितीय सत्र'})</div>
      </div>
    `
    : `
      <div class="cce-signatures">
        <div class="cce-sig-box">वर्गशिक्षक स्वाक्षरी (प्रथम सत्र)${teacherSuffix}</div>
        <div class="cce-sig-box">मुख्याध्यापक स्वाक्षरी (प्रथम सत्र)</div>
        <div class="cce-sig-box">वर्गशिक्षक स्वाक्षरी (द्वितीय सत्र)${teacherSuffix}</div>
        <div class="cce-sig-box">मुख्याध्यापक स्वाक्षरी (द्वितीय सत्र)</div>
      </div>
    `;

  return `
    <div class="cce-sheet-container ${isSingle ? 'cce-single-term' : ''} ${isEditable ? 'desktop-table-wrap' : ''}">
      <div class="cce-sheet-header">
        <div class="cce-sheet-title">
          सातत्यपूर्ण सर्वंकष मूल्यमापन (आकारिक व संकलित) — ${isSingle ? termLabel : 'Continuous Comprehensive Evaluation'}
        </div>
        <div class="cce-sheet-subtitle">
          ${escapeHtml(appData.schoolInfo.schoolName)} | शासन निर्णय दि. २० ऑगस्ट २०१० (प्रपत्र अ)
        </div>
        <div class="cce-student-meta">
          <div><strong>विद्यार्थ्याचे नाव:</strong> ${escapeHtml(student.name)}</div>
          <div><strong>ह.क्र. (R.No.):</strong> ${student.roll}</div>
          <div><strong>इयत्ता व तुकडी:</strong> ${cls.className}${student.section ? ` (${escapeHtml(student.section)})` : ''}</div>
          <div><strong>ज.रजि.क्र. (G.R.No.):</strong> ${escapeHtml(student.grNo || '-')}</div>
          <div><strong>जन्म दिनांक:</strong> ${escapeHtml(dobText)}</div>
          <div><strong>वर्ष:</strong> ${escapeHtml(appData.schoolInfo.session)}</div>
        </div>
      </div>

      <div class="table-responsive cce-table-fill-wrap">
        <table class="data-table cce-matrix-table">
          <colgroup>
            ${colGroupHtml}
          </colgroup>
          <thead>
            <tr>
              <th rowspan="3" class="cce-subj-th">विषय<br>Subject</th>
              <th rowspan="3" class="cce-sublabel-th">तपशील</th>
              ${showS1 ? `<th colspan="15" class="cce-term-title">प्रथम सत्र / I Term</th>` : ''}
              ${showS2 ? `<th colspan="15" class="cce-term-title">द्वितीय सत्र / II Term</th>` : ''}
            </tr>
            <tr>
              ${showS1 ? buildTermHeaderHtml('प्रथम सत्र') : ''}
              ${showS2 ? buildTermHeaderHtml('द्वितीय सत्र') : ''}
            </tr>
            <tr>
              ${showS1 ? buildToolSubHeadersHtml() : ''}
              ${showS2 ? buildToolSubHeadersHtml() : ''}
            </tr>
          </thead>
          <tbody>
            ${bodyRows}
          </tbody>
        </table>
      </div>

      <div class="cce-footer-block">
        <div class="cce-sheet-note">
          श्रेणी: अ-१ (९१–१००) | अ-२ (८१–९०) | ब-१ (७१–८०) | ब-२ (६१–७०) | क-१ (५१–६०) | क-२ (४१–५०) | ड (३१–४०) | ई-१ (२१–३०) | ई-२ (२० व कमी)
          &nbsp;•&nbsp; कला, कार्यानुभव व शाशि साठी फक्त आकारिक १०० गुण लागू.
        </div>

        ${sigHtml}
      </div>
    </div>
  `;
}

function buildMobileCceCardsHtml(cls, student) {
  const sem = mobileCceSem === 2 ? 2 : 1;
  let cards = '';
  cls.subjects.forEach(subj => {
    const cfg = getEffectiveCceToolConfig(cls.classNum, subj);
    const scheme = getCceSchemeForClass(cls.classNum, subj);
    const entry = getStudentCceEntry(student, sem, subj);
    const calc = calculateCceSubjectTerm(student, cls.classNum, sem, subj);
    const domKey = `${sem}-${encodeURIComponent(subj)}`;
    const escSubj = escapeHtml(subj);

    const activeTools = CCE_FORMATIVE_TOOLS.filter(t => (Number(cfg.tools[t.key]) || 0) > 0);
    const fInputs = activeTools.map(t => {
      const val = entry.f && entry.f[t.key] !== undefined && entry.f[t.key] !== null ? entry.f[t.key] : '';
      const maxVal = Number(cfg.tools[t.key]) || 0;
      return `
        <div class="mob-cce-field">
          <label>${t.num}. ${t.mr} <small>(/${maxVal})</small></label>
          <input type="number" inputmode="numeric" min="0" max="${maxVal}" class="mob-mark-input" value="${val}" placeholder="0" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 'f', '${t.key}', this.value, this, ${maxVal})">
        </div>
      `;
    }).join('');

    let sBlock = '';
    if (scheme.isCoCurricular) {
      sBlock = `<div style="font-size:0.78rem; color:#64748b; background:#f1f5f9; padding:0.4rem 0.6rem; border-radius:6px; margin-top:0.5rem;">कला/कार्या/शाशि साठी संकलित लागू नाही (फक्त आकारिक १०० गुण).</div>`;
    } else {
      const sOral = entry.s && entry.s.oral !== undefined && entry.s.oral !== null ? entry.s.oral : '';
      const sPrac = entry.s && entry.s.prac !== undefined && entry.s.prac !== null ? entry.s.prac : '';
      const sWri = entry.s && entry.s.written !== undefined && entry.s.written !== null ? entry.s.written : '';
      sBlock = `
        <div class="mob-cce-subhead">(ब) संकलित मूल्यमापन (एकूण /${scheme.summativeMax})</div>
        <div class="mob-cce-grid">
          ${cfg.sumOral > 0 ? `<div class="mob-cce-field"><label>तोंडी <small>(/${cfg.sumOral})</small></label><input type="number" inputmode="numeric" min="0" max="${cfg.sumOral}" class="mob-mark-input" value="${sOral}" placeholder="0" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'oral', this.value, this, ${cfg.sumOral})"></div>` : ''}
          ${cfg.sumPrac > 0 ? `<div class="mob-cce-field"><label>प्रात्य. <small>(/${cfg.sumPrac})</small></label><input type="number" inputmode="numeric" min="0" max="${cfg.sumPrac}" class="mob-mark-input" value="${sPrac}" placeholder="0" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'prac', this.value, this, ${cfg.sumPrac})"></div>` : ''}
          <div class="mob-cce-field">
            <label>लेखी <small>(/${cfg.sumWritten})</small></label>
            <input type="number" inputmode="numeric" min="0" max="${cfg.sumWritten}" class="mob-mark-input" value="${sWri}" placeholder="0" oninput="updateCceMark(${cls.classNum}, ${student.roll}, ${sem}, '${escSubj}', 's', 'written', this.value, this, ${cfg.sumWritten})">
          </div>
        </div>
      `;
    }

    cards += `
      <details class="mob-card mob-cce-details">
        <summary class="mob-cce-summary">
          <div>
            <div class="mob-student-title">${escapeHtml(subj)}</div>
            <div class="mob-pen-line">
              अ: <strong id="mob-cce-ftot-${domKey}">${calc.hasAny ? calc.fTotal : 0}</strong>/${scheme.formativeMax}
              ${!scheme.isCoCurricular ? ` | ब: <strong id="mob-cce-stot-${domKey}">${calc.hasAny ? calc.sTotal : 0}</strong>/${scheme.summativeMax}` : ''}
              | एकूण: <strong id="mob-cce-tot-${domKey}">${calc.hasAny ? calc.totalNum : 0}</strong>/100
            </div>
          </div>
          <span id="mob-cce-grd-${domKey}" class="mob-grade-pill ${calc.grade ? getGradeBadgeClass(calc.grade) : ''}">${calc.grade || '-'}</span>
        </summary>
        <div style="margin-top:0.55rem; padding-top:0.5rem; border-top:1px solid #e2e8f0;">
          <div class="mob-cce-subhead">(अ) आकारिक मूल्यमापन — निवडलेली ${activeTools.length} साधने (/${scheme.formativeMax})</div>
          <div class="mob-cce-grid">${fInputs || '<div style="color:#64748b; font-size:0.8rem;">कोणतेही साधन निवडलेले नाही.</div>'}</div>
          ${sBlock}
        </div>
      </details>
    `;
  });

  return `
    <div class="mobile-cards-list no-print">
      <div class="mob-sem-toggle">
        <button type="button" class="${sem === 1 ? 'active' : ''}" onclick="setMobileCceSem(1)">प्रथम सत्र (Term I)</button>
        <button type="button" class="${sem === 2 ? 'active' : ''}" onclick="setMobileCceSem(2)">द्वितीय सत्र (Term II)</button>
      </div>
      ${cards}
    </div>
  `;
}

function setMobileCceSem(sem) {
  mobileCceSem = Number(sem) === 2 ? 2 : 1;
  renderCurrentTab();
}

function selectClassForCce(classNum) {
  currentSelectedClass = Number(classNum);
  cceSelectedStudentIdx = 0;
  renderCurrentTab();
}

function changeCceStudent(idx) {
  cceSelectedStudentIdx = Number(idx) || 0;
  renderCurrentTab();
}

function ccePrevStudent() {
  if (cceSelectedStudentIdx > 0) {
    cceSelectedStudentIdx--;
    renderCurrentTab();
  }
}

function cceNextStudent() {
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students && cceSelectedStudentIdx < cls.students.length - 1) {
    cceSelectedStudentIdx++;
    renderCurrentTab();
  }
}

function renderCceEntryView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const students = cls.students || [];
  if (cceSelectedStudentIdx >= students.length) cceSelectedStudentIdx = 0;
  if (cceSelectedStudentIdx < 0) cceSelectedStudentIdx = 0;

  const schemeMain = getCceSchemeForClass(currentSelectedClass, 'मराठी');

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            📝 आकारिक व संकलित मूल्यमापन (CCE नमुना) - ${cls.className}
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            मुख्य विषय विभागणी: आकारिक <strong>${schemeMain.formativeMax}</strong> + संकलित तोंडी/प्रात्य. <strong>${schemeMain.summativeOralPracMax}</strong> + लेखी <strong>${schemeMain.summativeWrittenMax}</strong> = <strong>१००</strong> | कला/कार्या/शाशि: फक्त आकारिक <strong>१००</strong>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="switchTab('annual-register', ${currentSelectedClass})">
            📋 वार्षिक निकालपत्रक पहा
          </button>
          <button class="btn btn-success btn-sm" onclick="saveAllMarks()">
            💾 बदल सेव्ह करा
          </button>
          <button class="btn btn-primary btn-sm" onclick="printCurrentCceSheet()">
            🖨️ हे पत्रक प्रिंट (A4)
          </button>
          <button class="btn btn-warning btn-sm" onclick="bulkPrintAllCceSheets(${currentSelectedClass})">
            🖨️ सर्व वर्गाची पत्रके प्रिंट
          </button>
        </div>
      </div>

      <div class="class-pills">
        ${activeClasses.map(c => `
          <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForCce(${c})">
            इयत्ता ${c} (${appData.classesData[c].students.length})
          </button>
        `).join('')}
      </div>

      ${students.length > 0 ? `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.5rem;">
          <div class="cce-mode-switcher">
            <button type="button" class="${cceViewMode === 'easy' ? 'active' : ''}" onclick="setCceViewMode('easy')">🖥️ सोपा एंट्री (मोठे फॉन्ट)</button>
            <button type="button" class="${cceViewMode === 'subject' ? 'active' : ''}" onclick="setCceViewMode('subject')">📚 विषयनिहाय वेगवान एंट्री</button>
            <button type="button" class="${cceViewMode === 'print' ? 'active' : ''}" onclick="setCceViewMode('print')">📄 प्रिंट नमुना (प्रतिमा २)</button>
          </div>
          ${cceViewMode !== 'subject' ? `
            <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
              <button class="btn btn-secondary btn-sm" onclick="ccePrevStudent()" ${cceSelectedStudentIdx === 0 ? 'disabled' : ''}>← मागील</button>
              <select class="form-control" style="width:auto; min-width:200px; font-weight:700; padding:0.35rem 0.6rem;" onchange="changeCceStudent(this.value)">
                ${students.map((s, i) => `<option value="${i}" ${i === cceSelectedStudentIdx ? 'selected' : ''}>${s.roll}. ${escapeHtml(s.name)} (${s.gender})</option>`).join('')}
              </select>
              <button class="btn btn-secondary btn-sm" onclick="cceNextStudent()" ${cceSelectedStudentIdx >= students.length - 1 ? 'disabled' : ''}>पुढील →</button>
            </div>
          ` : ''}
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.25rem;">
          <span style="font-size:0.8rem; font-weight:700; color:#475569;">🖨️ प्रिंट निवड:</span>
          <div class="cce-mode-switcher">
            <button type="button" class="${ccePrintTerm === 'sem1' ? 'active' : ''}" onclick="setCcePrintTerm('sem1')">1️⃣ फक्त प्रथम सत्र</button>
            <button type="button" class="${ccePrintTerm === 'sem2' ? 'active' : ''}" onclick="setCcePrintTerm('sem2')">2️⃣ फक्त द्वितीय सत्र</button>
            <button type="button" class="${ccePrintTerm === 'both' ? 'active' : ''}" onclick="setCcePrintTerm('both')">📘 दोन्ही सत्रे एकत्र</button>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  if (students.length === 0) {
    html += `
      <div class="card" style="text-align:center; padding:2.5rem;">
        <h3>या वर्गात कोणतेही विद्यार्थी नाहीत.</h3>
        <button class="btn btn-primary" style="margin-top:0.75rem;" onclick="switchTab('students', ${currentSelectedClass})">👥 विद्यार्थी जोडा</button>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  const student = students[cceSelectedStudentIdx];
  if (cceViewMode === 'easy') {
    html += buildEasyCceEntryHtml(cls, student);
    // Hidden official CCE print sheet used automatically when printing A4 Landscape
    html += `<div class="cce-print-only">${generateSingleCceSheetHtml(cls, student, false, ccePrintTerm)}</div>`;
  } else if (cceViewMode === 'subject') {
    html += buildSubjectWiseCceEntryHtml(cls);
    html += `<div class="cce-print-only">${generateSingleCceSheetHtml(cls, student, false, ccePrintTerm)}</div>`;
  } else {
    html += generateSingleCceSheetHtml(cls, student, true, ccePrintTerm);
  }
  html += buildMobileCceCardsHtml(cls, student);
  container.innerHTML = html;
}

function printCurrentCceSheet() {
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students && cls.students[cceSelectedStudentIdx]) {
    const printWrap = document.querySelector('.cce-print-only');
    if (printWrap) {
      printWrap.innerHTML = generateSingleCceSheetHtml(cls, cls.students[cceSelectedStudentIdx], false, ccePrintTerm);
    }
  }
  printDocument('landscape');
}

function bulkPrintAllCceSheets(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }
  const termLbl = ccePrintTerm === 'sem1' ? 'फक्त प्रथम सत्र' : ccePrintTerm === 'sem2' ? 'फक्त द्वितीय सत्र' : 'दोन्ही सत्रे एकत्र';
  const container = document.getElementById('tab-container');
  let html = `
    <div class="no-print" style="margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <button class="btn btn-secondary" onclick="renderCceEntryView(document.getElementById('tab-container'))">⬅️ मागे जा</button>
      <div class="cce-mode-switcher">
        <button type="button" class="${ccePrintTerm === 'sem1' ? 'active' : ''}" onclick="ccePrintTerm='sem1'; bulkPrintAllCceSheets(${classNum});">1️⃣ फक्त प्रथम सत्र</button>
        <button type="button" class="${ccePrintTerm === 'sem2' ? 'active' : ''}" onclick="ccePrintTerm='sem2'; bulkPrintAllCceSheets(${classNum});">2️⃣ फक्त द्वितीय सत्र</button>
        <button type="button" class="${ccePrintTerm === 'both' ? 'active' : ''}" onclick="ccePrintTerm='both'; bulkPrintAllCceSheets(${classNum});">📘 दोन्ही सत्रे एकत्र</button>
      </div>
      <button class="btn btn-primary" onclick="printDocument('landscape')">🖨️ सर्व ${cls.students.length} CCE पत्रके प्रिंट करा (${termLbl})</button>
    </div>
  `;
  cls.students.forEach(st => {
    html += generateSingleCceSheetHtml(cls, st, false, ccePrintTerm);
  });
  container.innerHTML = html;
  applyPrintOrientation('landscape');
}

function buildCfgToolCard(bucket, t, val) {
  const isOn = Number(val) > 0;
  return `
    <div id="cce-cfg-card-${bucket}-${t.key}" class="cce-cfg-card ${isOn ? 'active' : 'off'}">
      <label class="cce-cfg-toggle">
        <input type="checkbox" id="cce-cfg-chk-${bucket}-${t.key}" ${isOn ? 'checked' : ''} onchange="toggleCceConfigTool('${bucket}', '${t.key}', this.checked)">
        <span>${t.num}. ${t.mr}</span>
      </label>
      <input type="number" min="0" max="100" class="form-control cce-cfg-num" id="cce-cfg-${bucket}-${t.key}" value="${val || 0}" ${isOn ? '' : 'disabled'} oninput="updateCceConfigLiveSum()">
    </div>
  `;
}

function toggleCceConfigTool(bucket, key, isChecked) {
  const inp = document.getElementById(`cce-cfg-${bucket}-${key}`);
  const card = document.getElementById(`cce-cfg-card-${bucket}-${key}`);
  if (inp) {
    inp.disabled = !isChecked;
    if (!isChecked) inp.value = 0;
    else if (Number(inp.value) === 0) inp.value = 10;
  }
  if (card) {
    card.classList.toggle('active', !!isChecked);
    card.classList.toggle('off', !isChecked);
  }
  updateCceConfigLiveSum();
}

function applyCceToolPreset(bucket, preset) {
  const classNum = Number(document.getElementById('cce-cfg-classnum').value) || 1;
  const scheme = getCceSchemeForClass(classNum, bucket === 'co' ? 'कला' : 'मराठी');
  let vals = {};

  if (preset === '0') {
    vals = {};
  } else if (preset === '8') {
    vals = getDefaultCceToolConfig(classNum, bucket === 'co' ? 'कला' : 'मराठी').tools;
  } else if (preset === '5') {
    const f = scheme.formativeMax;
    const base = Math.floor(f / 5);
    const rem = f - base * 5;
    vals = { obs: base, oral: base, act: base + rem, proj: base, test: base };
  } else if (preset === '3') {
    if (bucket === 'co') {
      vals = { obs: 30, prac: 40, act: 30 };
    } else {
      const f = scheme.formativeMax;
      const base = Math.floor(f / 3);
      const rem = f - base * 3;
      vals = { obs: base, oral: base, test: base + rem };
    }
  }

  CCE_FORMATIVE_TOOLS.forEach(t => {
    const v = vals[t.key] || 0;
    const chk = document.getElementById(`cce-cfg-chk-${bucket}-${t.key}`);
    const inp = document.getElementById(`cce-cfg-${bucket}-${t.key}`);
    const card = document.getElementById(`cce-cfg-card-${bucket}-${t.key}`);
    if (chk) chk.checked = v > 0;
    if (inp) { inp.value = v; inp.disabled = v <= 0; }
    if (card) { card.classList.toggle('active', v > 0); card.classList.toggle('off', v <= 0); }
  });

  updateCceConfigLiveSum();
}

function updateCceConfigLiveSum() {
  const classNum = Number(document.getElementById('cce-cfg-classnum')?.value) || 1;
  const mainTarget = getCceSchemeForClass(classNum, 'मराठी').formativeMax;
  let mainSum = 0, mainCount = 0;
  let coSum = 0, coCount = 0;
  CCE_FORMATIVE_TOOLS.forEach(t => {
    const mv = Number(document.getElementById(`cce-cfg-main-${t.key}`)?.value) || 0;
    if (mv > 0) { mainSum += mv; mainCount++; }
    const cv = Number(document.getElementById(`cce-cfg-co-${t.key}`)?.value) || 0;
    if (cv > 0) { coSum += cv; coCount++; }
  });

  const mainBar = document.getElementById('cce-cfg-sum-main');
  if (mainBar) {
    const ok = mainSum === mainTarget;
    mainBar.className = `cce-cfg-sum-bar ${ok ? 'ok' : 'warn'}`;
    mainBar.innerHTML = `<span>वापरलेली साधने: <strong>${mainCount} / 8</strong></span><span>बेरीज: <strong>${mainSum} / ${mainTarget}</strong> ${ok ? '✅ अचूक!' : '⚠️ जुळवून घ्या'}</span>`;
  }

  const coBar = document.getElementById('cce-cfg-sum-co');
  if (coBar) {
    const ok = coSum === 100;
    coBar.className = `cce-cfg-sum-bar ${ok ? 'ok' : 'warn'}`;
    coBar.innerHTML = `<span>वापरलेली साधने: <strong>${coCount} / 8</strong></span><span>बेरीज: <strong>${coSum} / 100</strong> ${ok ? '✅ अचूक!' : '⚠️ जुळवून घ्या'}</span>`;
  }
}

function openCceConfigModal(classNum) {
  classNum = Number(classNum) || currentSelectedClass;
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const mainScheme = getCceSchemeForClass(classNum, 'मराठी');
  const mainCfg = getEffectiveCceToolConfig(classNum, 'मराठी');
  const coCfg = getEffectiveCceToolConfig(classNum, 'कला');

  document.getElementById('cce-config-class-title').textContent = cls.className;
  document.getElementById('cce-config-modal-body').innerHTML = `
    <input type="hidden" id="cce-cfg-classnum" value="${classNum}">
    <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:0.75rem;">
      ज्या साधनांचा वापर करायचा आहे <strong>फक्त तीच टिक (✓) करून त्यांचे गुण लिहा</strong>. न निवडलेली साधने एंट्री स्क्रीनवरून आपोआप लपवली जातील!
    </p>

    <div class="cce-cfg-section-head">
      <h4>अ) मुख्य विषय (लक्ष्य: ${mainScheme.formativeMax})</h4>
      <div class="cce-cfg-presets">
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('main', '5')">⚡ ५ साधने</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('main', '3')">⚡ ३ साधने</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('main', '8')">सर्व ८</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('main', '0')">० करा</button>
      </div>
    </div>
    <div class="cce-cfg-grid">
      ${CCE_FORMATIVE_TOOLS.map(t => buildCfgToolCard('main', t, mainCfg.tools[t.key] || 0)).join('')}
    </div>
    <div id="cce-cfg-sum-main" class="cce-cfg-sum-bar"></div>

    <div class="form-row" style="grid-template-columns:repeat(3, 1fr); margin:0.75rem 0 1rem 0;">
      <div class="form-group" style="margin-bottom:0;">
        <label style="font-size:0.78rem;">संकलित तोंडी:</label>
        <input type="number" min="0" max="10" class="form-control" id="cce-cfg-sum-oral" value="${mainCfg.sumOral}">
      </div>
      <div class="form-group" style="margin-bottom:0;">
        <label style="font-size:0.78rem;">संकलित प्रात्य.:</label>
        <input type="number" min="0" max="10" class="form-control" id="cce-cfg-sum-prac" value="${mainCfg.sumPrac}">
      </div>
      <div class="form-group" style="margin-bottom:0;">
        <label style="font-size:0.78rem;">संकलित लेखी:</label>
        <input type="number" min="0" max="100" class="form-control" id="cce-cfg-sum-written" value="${mainCfg.sumWritten}" readonly style="background:#f1f5f9;">
      </div>
    </div>

    <div class="cce-cfg-section-head">
      <h4>ब) कला, कार्यानुभव व शाशि (लक्ष्य: १००)</h4>
      <div class="cce-cfg-presets">
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('co', '3')">⚡ ३ साधने</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('co', '5')">⚡ ५ साधने</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('co', '8')">सर्व ८</button>
        <button type="button" class="preset-btn" onclick="applyCceToolPreset('co', '0')">० करा</button>
      </div>
    </div>
    <div class="cce-cfg-grid">
      ${CCE_FORMATIVE_TOOLS.map(t => buildCfgToolCard('co', t, coCfg.tools[t.key] || 0)).join('')}
    </div>
    <div id="cce-cfg-sum-co" class="cce-cfg-sum-bar"></div>
  `;
  document.getElementById('cce-config-modal').classList.add('active');
  updateCceConfigLiveSum();
}

function closeCceConfigModal() {
  document.getElementById('cce-config-modal').classList.remove('active');
}

function saveCceConfigModal() {
  const classNum = Number(document.getElementById('cce-cfg-classnum').value);
  const mainScheme = getCceSchemeForClass(classNum, 'मराठी');

  const mainTools = {};
  let mainSum = 0;
  CCE_FORMATIVE_TOOLS.forEach(t => {
    const v = Number(document.getElementById(`cce-cfg-main-${t.key}`).value) || 0;
    mainTools[t.key] = v;
    mainSum += v;
  });

  const sumOral = Number(document.getElementById('cce-cfg-sum-oral').value) || 0;
  const sumPrac = Number(document.getElementById('cce-cfg-sum-prac').value) || 0;
  const sumWritten = mainScheme.summativeWrittenMax;

  const coTools = {};
  let coSum = 0;
  CCE_FORMATIVE_TOOLS.forEach(t => {
    const v = Number(document.getElementById(`cce-cfg-co-${t.key}`).value) || 0;
    coTools[t.key] = v;
    coSum += v;
  });

  if (mainSum !== mainScheme.formativeMax) {
    showToast(`मुख्य विषयांच्या आकारिक साधनांची बेरीज ${mainScheme.formativeMax} असणे आवश्यक आहे! (सध्या: ${mainSum})`, 'warning');
    return;
  }
  if (sumOral + sumPrac !== mainScheme.summativeOralPracMax) {
    showToast(`संकलित तोंडी + प्रात्य. यांची बेरीज ${mainScheme.summativeOralPracMax} असावी! (सध्या: ${sumOral + sumPrac})`, 'warning');
    return;
  }
  if (coSum !== 100) {
    showToast(`कला/कार्या/शाशि आकारिक बेरीज १०० असणे आवश्यक आहे! (सध्या: ${coSum})`, 'warning');
    return;
  }

  if (!appData.cceToolConfigs) appData.cceToolConfigs = {};
  appData.cceToolConfigs[classNum] = {
    main: { tools: mainTools, sumOral, sumPrac, sumWritten },
    co: { tools: coTools, sumOral: 0, sumPrac: 0, sumWritten: 0 }
  };

  saveDataToStorage();
  closeCceConfigModal();
  renderCurrentTab();
  showToast('गुण विभागणी यशस्वीरीत्या सेव्ह केली!', 'success');
}

function resetCceConfigToDefault() {
  const classNum = Number(document.getElementById('cce-cfg-classnum').value);
  if (appData.cceToolConfigs && appData.cceToolConfigs[classNum]) {
    delete appData.cceToolConfigs[classNum];
    saveDataToStorage();
  }
  closeCceConfigModal();
  renderCurrentTab();
  showToast('शासकीय डिफॉल्ट गुण विभागणी पूर्ववत केली!', 'info');
}

/* ==========================================================================
   VIEW 2.8: विद्यार्थी दैनिक नोंदी — आकारिक मूल्यमापन वर्णनात्मक नोंदी (Descriptive Record)
   ========================================================================== */

const DESCRIPTIVE_PERSONAL_ROWS = [
  { key: 'specialProgress', mr: 'विशेष प्रगती', en: 'Special Progress' },
  { key: 'hobby', mr: 'आवड, छंद', en: 'Interest / Hobby' },
  { key: 'improvementNeeded', mr: 'सुधारणा आवश्यक', en: 'Improvement Needed' },
  { key: 'personalQualities', mr: 'व्यक्तिमत्व गुण-विशेष', en: 'Personal Qualities' }
];

const DESCRIPTIVE_REMARKS_BANK = {
  lang1: {
    high: [
      'स्पष्ट, अचूक व ओघवते वाचन करते/करतो; सुंदर वळणदार लेखन आहे.',
      'शब्दसंग्रह उत्तम असून स्वतःचे विचार आत्मविश्वासाने मांडते/मांडतो.',
      'कविता व गोष्टींचे सादरीकरण प्रभावीपणे करते/करतो; प्रश्नोत्तरात सक्रिय.'
    ],
    mid: [
      'दिलेला मजकूर समजपूर्वक वाचून प्रश्नांची योग्य उत्तरे देते/देतो.',
      'शुद्धलेखनात चांगली प्रगती असून स्वाध्याय वेळेवर पूर्ण करते/करतो.',
      'वर्गातील चर्चा व संभाषणात नियमित सहभाग घेते/घेतो.'
    ],
    support: [
      'जोडाक्षरे व सोप्या वाक्यांचा नियमित वाचन सराव केल्यास उत्तम प्रगती होईल.',
      'शब्दलेखन व शुद्धलेखनासाठी अतिरिक्त पूरक मार्गदर्शनाची आवश्यकता आहे.',
      'ऐकलेल्या गोष्टीचे स्वतःच्या शब्दांत कथन करण्याचा सराव करावा.'
    ]
  },
  lang2: {
    high: [
      'हिंदी भाषेतील पाठ स्पष्ट उच्चारासह अचूक वाचते/वाचतो.',
      'सोपी वाक्ये व प्रश्नोत्तरे अचूक व सुंदर अक्षरात लिहिते/लिहितो.'
    ],
    mid: [
      'हिंदी शब्दांचे अर्थ समजून घेऊन योग्य उत्तरे देते/देतो.',
      'वाचन व लेखनात सातत्यपूर्ण प्रगती दिसून येते.'
    ],
    support: [
      'दररोज हिंदी शब्दवाचन व श्रुतलेखनाचा सराव केल्यास सुधारणा होईल.',
      'मात्रा व अक्षर ओळखीचा नियमित सराव आवश्यक आहे.'
    ]
  },
  lang3: {
    high: [
      'इंग्रजी शब्द व छोटी वाक्ये स्पष्ट उच्चारासह अचूक वाचते/वाचतो.',
      'नवीन इंग्रजी शब्दसंग्रह उत्तम असून संभाषणात उत्साहाने भाग घेते/घेतो.'
    ],
    mid: [
      'परिचित इंग्रजी शब्द ओळखून अर्थ सांगते/सांगतो व लेखन नीटनेटके करते/करतो.',
      'सोपे संवाद व इंग्रजी गाण्यांत आनंदाने सहभागी होते/होतो.'
    ],
    support: [
      'दररोज सोप्या इंग्रजी शब्दांचे वाचन व स्पेलिंग सराव करावा.',
      'इंग्रजी उच्चार व लेखन सुधारण्यासाठी पूरक सराव आवश्यक आहे.'
    ]
  },
  math: {
    high: [
      'बेरीज, वजाबाकी, गुणाकार व भागाकार या क्रिया अचूक व वेगाने सोडवते/सोडवतो.',
      'पाढे उत्तम येतात; शाब्दिक उदाहरणे व गणिती कोडी सहज सोडवते/सोडवतो.'
    ],
    mid: [
      'मूलभूत गणिती क्रिया व्यवस्थित सोडवते/सोडवतो; सरावात सातत्य आहे.',
      'आकृत्या व मापनाची उदाहरणे समजपूर्वक सोडवते/सोडवतो.'
    ],
    support: [
      'पाढे पाठांतर व मूलभूत क्रियांचा नियमित सराव केल्यास प्रगती होईल.',
      'शाब्दिक उदाहरणे समजून घेण्यासाठी अधिक मार्गदर्शनाची गरज आहे.'
    ]
  },
  evs: {
    high: [
      'निसर्ग व परिसराचे सूक्ष्म निरीक्षण करून वैज्ञानिक कारणे सांगते/सांगतो.',
      'प्रयोग, प्रकल्प व उपक्रमांत अत्यंत सक्रिय व जिज्ञासू सहभाग.'
    ],
    mid: [
      'पाठ्यपुस्तकातील माहिती परिसराशी जोडून समजपूर्वक उत्तरे देते/देतो.',
      'स्वच्छता, आरोग्य व पर्यावरण रक्षणाबाबत जागरूक आहे.'
    ],
    support: [
      'चित्रे व प्रयोगांच्या मदतीने विषय समजून घेण्याचा सराव करावा.',
      'मुद्देसूद वाचन व आकृत्या काढण्याचा सराव केल्यास प्रगती होईल.'
    ]
  },
  socsci: {
    high: [
      'इतिहास, भूगोल व नागरिकशास्त्रातील संकल्पनांची सखोल समज असून नकाशा वाचन उत्तम आहे.',
      'ऐतिहासिक घटना, सामाजिक मूल्ये व भौगोलिक माहितीचे प्रभावीपणे वर्णन करते/करतो.'
    ],
    mid: [
      'समाजजीवन, ऐतिहासिक माहिती व दिशा-नकाशांची चांगली ओळख आहे.',
      'वर्गातील चर्चा व सामाजिक उपक्रमांत नियमित व उत्साही सहभाग घेते/घेतो.'
    ],
    support: [
      'नकाशा वाचन, ऐतिहासिक चित्रे व मुद्देसूद वाचनाचा नियमित सराव केल्यास प्रगती होईल.',
      'दिशा, ऋतू व नागरिकशास्त्रातील मूलभूत संकल्पना समजण्यासाठी पूरक मार्गदर्शन आवश्यक.'
    ]
  },
  art: {
    high: [
      'सुंदर, आकर्षक चित्रे काढते/काढतो; रंगसंगती व कल्पनाशक्ती उत्तम आहे.',
      'कलाकृती व हस्तकलेत विशेष आवड आणि कौशल्य दिसून येते.'
    ],
    mid: [
      'दिलेल्या विषयावर सुबक चित्र काढून योग्य रंग भरते/भरतो.',
      'चित्रकला व संगीत उपक्रमांत आनंदाने सहभागी होते/होतो.'
    ],
    support: [
      'रेखाटन व रंगकाम सुधारण्यासाठी नियमित सरावाची गरज आहे.',
      'स्वतःच्या कल्पना चित्रांतून मांडण्यासाठी प्रोत्साहन आवश्यक आहे.'
    ]
  },
  work: {
    high: [
      'कागदकाम, मातीकाम व विविध कृती कौशल्याने आणि स्वच्छतेने पूर्ण करते/करतो.',
      'गटकार्यात पुढाकार घेते/घेतो; श्रमप्रतिष्ठेचे मूल्य जपते/जपतो.'
    ],
    mid: [
      'विविध उपक्रम व स्वाध्याय वेळेवर आणि नीटनेटके पूर्ण करते/करतो.',
      'साहित्याचा योग्य व जबाबदारीने वापर करते/करतो.'
    ],
    support: [
      'कृती अधिक सुबक व पूर्ण करण्यासाठी थोडे अधिक लक्ष व सराव आवश्यक आहे.',
      'गटातील मित्रांसोबत सहकार्याने काम करण्यासाठी प्रोत्साहन द्यावे.'
    ]
  },
  pe: {
    high: [
      'मैदानी खेळ, कवायत व योगासनांत अत्यंत उत्साही व सक्रिय सहभाग.',
      'उत्तम खेळभाव, नेतृत्वगुण आणि वैयक्तिक स्वच्छतेची काळजी घेते/घेतो.'
    ],
    mid: [
      'सर्व शारीरिक कृती व खेळांत नियमित व आनंदाने सहभागी होते/होतो.',
      'आरोग्य व स्वच्छतेच्या चांगल्या सवयी पाळते/पाळतो.'
    ],
    support: [
      'मैदानी खेळ व व्यायामात अधिक नियमित सहभाग घेतल्यास उत्साह वाढेल.',
      'नियमित कवायत व आरोग्यविषयक सवयींसाठी प्रोत्साहन द्यावे.'
    ]
  },
  specialProgress: [
    'वाचन, लेखन आणि गणितात सातत्यपूर्ण व उल्लेखनीय प्रगती.',
    'चित्रकला, क्रीडा व सांस्कृतिक कार्यक्रमांत विशेष नैपुण्य.',
    'वर्गातील सर्व उपक्रमांत सक्रिय व जबाबदारीने सहभाग.',
    'स्पर्धा परीक्षा व प्रकल्प कार्यात उत्कृष्ट कामगिरी.'
  ],
  hobby: [
    'चित्रकला, वाचन, खेळ व गीतगायन.',
    'क्रीडा, निसर्ग निरीक्षण व हस्तकला.',
    'गोष्टी वाचणे, सुलेखन व वक्तृत्व.',
    'संगीत, नृत्य व विविध कलाकृती तयार करणे.'
  ],
  improvementNeeded: [
    'वाचन वेग व शुद्धलेखनासाठी दररोज थोडा सराव करावा.',
    'इंग्रजी शब्दसंग्रह व गणिती पाढ्यांचा नियमित सराव आवश्यक.',
    'स्वाध्याय व वही लेखन अधिक नीटनेटके व वेळेवर पूर्ण करावे.',
    'प्रगती उत्तम आहे; आत्मविश्वासाने उत्तरे देण्याचा सराव सुरू ठेवावा.'
  ],
  personalQualities: [
    'शिस्तप्रिय, नम्र, आज्ञाधारक व मित्रांना मदत करणारी/करणारा.',
    'नियमित उपस्थिती, स्वच्छताप्रिय व अभ्यासात जिज्ञासू.',
    'प्रामाणिक, वेळेचे पालन करणारी/करणारा व उत्साही.',
    'आत्मविश्वासू, सहकार्यशील व खेळभाव जपणारी/जपणारा.'
  ]
};

function getSubjectDescriptiveMeta(subj) {
  const s = String(subj || '').trim();
  if (s === 'मराठी') return { bucket: 'lang1', mr: 'प्रथम भाषा', en: 'मराठी (1st Lang.)' };
  if (s === 'हिंदी') return { bucket: 'lang2', mr: 'द्वितीय भाषा', en: 'हिंदी (2nd Lang.)' };
  if (s === 'इंग्रजी') return { bucket: 'lang3', mr: 'तृतीय भाषा', en: 'इंग्रजी (3rd Lang.)' };
  if (s === 'गणित') return { bucket: 'math', mr: 'गणित', en: 'Mathematics' };
  if (s === 'विज्ञान') return { bucket: 'evs', mr: 'सा. विज्ञान', en: 'General Science' };
  if (s === 'सा.शास्त्र' || s === 'सामाजिक शास्त्र') return { bucket: 'socsci', mr: 'सामाजिक शास्त्र', en: 'Social Science' };
  if (s.includes('प.अ') || s.includes('पअ')) return { bucket: 'evs', mr: 'परिसर अभ्यास - १ (सा. विज्ञान)', en: 'EVS-I / G.Sci.' };
  if (s === 'कला') return { bucket: 'art', mr: 'कला', en: 'Art' };
  if (s.includes('कार्या')) return { bucket: 'work', mr: 'कार्यानुभव', en: 'Work Exp.' };
  if (s.includes('शाशि') || s.includes('शारीरिक')) return { bucket: 'pe', mr: 'शा.शि. व आरोग्य', en: 'Phy. Edu. Health' };
  return { bucket: 'work', mr: s, en: '' };
}

function getDescriptiveRowsForClass(cls) {
  const subjects = (cls && Array.isArray(cls.subjects)) ? cls.subjects : [];
  const hasExplicitSocSci = subjects.some(sub => {
    const t = String(sub || '').trim();
    return t === 'सा.शास्त्र' || t === 'सामाजिक शास्त्र' || t.includes('सामा.');
  });
  const rows = [];
  subjects.forEach(subj => {
    const s = String(subj || '').trim();
    const meta = getSubjectDescriptiveMeta(s);
    if ((s.includes('प.अ') || s.includes('पअ')) && !hasExplicitSocSci) {
      rows.push({
        key: s,
        marksKey: s,
        bucket: 'evs',
        mr: 'सा. विज्ञान / परिसर अभ्यास - १',
        en: 'G.Sci. / EVS-I'
      });
      rows.push({
        key: 'सामाजिक शास्त्र',
        marksKey: s,
        bucket: 'socsci',
        mr: 'सामाजिक शास्त्र / परिसर अभ्यास - २',
        en: 'Social Science / EVS-II'
      });
    } else {
      rows.push({
        key: s,
        marksKey: s,
        bucket: meta.bucket,
        mr: meta.mr,
        en: meta.en
      });
    }
  });
  return rows;
}

function getPresetsForBucket(bucket) {
  const bank = DESCRIPTIVE_REMARKS_BANK[bucket] || DESCRIPTIVE_REMARKS_BANK.work;
  return [...(bank.high || []), ...(bank.mid || []), ...(bank.support || [])];
}

function getPresetsForSubject(subj) {
  return getPresetsForBucket(getSubjectDescriptiveMeta(subj).bucket);
}

function getStudentDescriptiveEntry(student, sem) {
  const semKey = sem === 1 ? 's1' : 's2';
  const entry = student && student.descriptiveRecords && student.descriptiveRecords[semKey];
  return {
    subjects: (entry && entry.subjects && typeof entry.subjects === 'object') ? entry.subjects : {},
    specialProgress: (entry && entry.specialProgress) || '',
    hobby: (entry && entry.hobby) || '',
    improvementNeeded: (entry && entry.improvementNeeded) || '',
    personalQualities: (entry && entry.personalQualities) || ''
  };
}

function getReportCardHobbySummary(student) {
  const s2 = getStudentDescriptiveEntry(student, 2);
  const s1 = getStudentDescriptiveEntry(student, 1);
  const hobby = (s2.hobby || s1.hobby || '').trim();
  const special = (s2.specialProgress || s1.specialProgress || '').trim();
  if (hobby && special) return `${special} | छंद: ${hobby}`;
  if (hobby) return hobby;
  if (special) return special;
  return 'चित्रकला, खेळ, सुलेखन व वक्तृत्व';
}

function updateDescriptiveRecord(classNum, roll, sem, kind, key, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  if (!st.descriptiveRecords) st.descriptiveRecords = {};
  const semKey = sem === 1 ? 's1' : 's2';
  if (!st.descriptiveRecords[semKey]) st.descriptiveRecords[semKey] = { subjects: {} };
  if (!st.descriptiveRecords[semKey].subjects) st.descriptiveRecords[semKey].subjects = {};

  if (kind === 'subject') {
    st.descriptiveRecords[semKey].subjects[key] = val;
  } else {
    st.descriptiveRecords[semKey][key] = val;
  }
  saveDataToStorage();
}

function applyQuickRemark(classNum, roll, sem, kind, key, selectEl) {
  const val = selectEl ? String(selectEl.value || '').trim() : '';
  if (!val) return;

  const targetId = `desc-in-${sem}-${kind}-${encodeURIComponent(key)}`;
  const mobId = `mob-desc-in-${sem}-${kind}-${encodeURIComponent(key)}`;
  const ta = document.getElementById(targetId);
  const mta = document.getElementById(mobId);

  // Read existing remark (from visible textarea or saved data)
  let existing = '';
  if (ta && typeof ta.value === 'string' && ta.value.trim()) {
    existing = ta.value.trim();
  } else if (mta && typeof mta.value === 'string' && mta.value.trim()) {
    existing = mta.value.trim();
  } else {
    const cls = appData.classesData[classNum];
    const st = cls && cls.students ? cls.students.find(s => s.roll === roll) : null;
    if (st && st.descriptiveRecords) {
      const semKey = sem === 1 ? 's1' : 's2';
      const entry = st.descriptiveRecords[semKey];
      if (entry) {
        const saved = kind === 'subject' ? (entry.subjects && entry.subjects[key]) : entry[key];
        if (saved) existing = String(saved).trim();
      }
    }
  }

  // Avoid duplicate exact line if already selected
  const existingLines = existing ? existing.split(/\r?\n/).map(l => l.trim()).filter(Boolean) : [];
  if (existingLines.includes(val)) {
    if (selectEl) selectEl.value = '';
    if (typeof showToast === 'function') showToast('ही नोंद आधीच जोडलेली आहे!', 'info');
    return;
  }

  const newVal = existing ? `${existing}\n${val}` : val;
  const rowCount = Math.min(8, Math.max(2, newVal.split(/\r?\n/).length));

  updateDescriptiveRecord(classNum, roll, sem, kind, key, newVal);
  if (ta) {
    ta.value = newVal;
    ta.rows = rowCount;
  }
  if (mta) {
    mta.value = newVal;
    mta.rows = rowCount;
  }
  if (selectEl) selectEl.value = '';
}

function pickGradeRemark(bucket, grade) {
  const bank = DESCRIPTIVE_REMARKS_BANK[bucket] || DESCRIPTIVE_REMARKS_BANK.work;
  let tier = bank.mid;
  if (grade === 'अ-१' || grade === 'अ-२' || grade === 'ब-१') tier = bank.high;
  else if (grade === 'ड' || grade === 'ई-१' || grade === 'ई-२') tier = bank.support;
  if (!tier || tier.length === 0) tier = bank.mid || [];
  return tier[0] || '';
}

function autoFillStudentDescriptive(classNum, roll, overwrite = false) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  if (!st.descriptiveRecords) st.descriptiveRecords = {};
  const res = calculateStudentResults(st, cls.subjects);

  [1, 2].forEach(sem => {
    const semKey = sem === 1 ? 's1' : 's2';
    const marksObj = sem === 1 ? (st.sem1Marks || {}) : (st.sem2Marks || {});
    if (!st.descriptiveRecords[semKey]) st.descriptiveRecords[semKey] = { subjects: {} };
    const rec = st.descriptiveRecords[semKey];
    if (!rec.subjects) rec.subjects = {};

    let hasAnyWeak = false;
    const descRows = getDescriptiveRowsForClass(cls);
    descRows.forEach(row => {
      if (!overwrite && rec.subjects[row.key] && rec.subjects[row.key].trim()) return;
      const m = marksObj[row.marksKey];
      if (m === null || m === undefined || m === '' || isNaN(m)) return;
      const g = calculateGrade(m);
      if (g === 'ड' || g === 'ई-१' || g === 'ई-२') hasAnyWeak = true;
      rec.subjects[row.key] = pickGradeRemark(row.bucket, g);
    });

    if (overwrite || !rec.specialProgress) {
      rec.specialProgress = res.hasMarks && res.percentage >= 75
        ? DESCRIPTIVE_REMARKS_BANK.specialProgress[0]
        : DESCRIPTIVE_REMARKS_BANK.specialProgress[2];
    }
    if (overwrite || !rec.hobby) {
      rec.hobby = DESCRIPTIVE_REMARKS_BANK.hobby[roll % DESCRIPTIVE_REMARKS_BANK.hobby.length];
    }
    if (overwrite || !rec.improvementNeeded) {
      rec.improvementNeeded = hasAnyWeak
        ? DESCRIPTIVE_REMARKS_BANK.improvementNeeded[0]
        : DESCRIPTIVE_REMARKS_BANK.improvementNeeded[3];
    }
    if (overwrite || !rec.personalQualities) {
      rec.personalQualities = DESCRIPTIVE_REMARKS_BANK.personalQualities[roll % DESCRIPTIVE_REMARKS_BANK.personalQualities.length];
    }
  });

  saveDataToStorage();
  renderCurrentTab();
  showToast(`"${st.name}" साठी गुणांनुसार सकारात्मक वर्णनात्मक नोंदी भरल्या!`, 'success');
}

function autoFillClassDescriptive(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }
  if (!confirm(`${cls.className} मधील सर्व ${cls.students.length} विद्यार्थ्यांच्या रिकाम्या नोंदी गुणांनुसार स्वयंचलित भरायच्या का?\n\nटीप: आधी लिहिलेल्या नोंदी सुरक्षित राहतील (पुसल्या जाणार नाहीत).`)) return;
  cls.students.forEach(st => {
    autoFillStudentDescriptiveSilent(cls, st);
  });
  saveDataToStorage();
  renderCurrentTab();
  showToast(`सर्व ${cls.students.length} विद्यार्थ्यांच्या रिकाम्या नोंदी भरल्या!`, 'success');
}

function autoFillStudentDescriptiveSilent(cls, st) {
  if (!st.descriptiveRecords) st.descriptiveRecords = {};
  const res = calculateStudentResults(st, cls.subjects);
  [1, 2].forEach(sem => {
    const semKey = sem === 1 ? 's1' : 's2';
    const marksObj = sem === 1 ? (st.sem1Marks || {}) : (st.sem2Marks || {});
    if (!st.descriptiveRecords[semKey]) st.descriptiveRecords[semKey] = { subjects: {} };
    const rec = st.descriptiveRecords[semKey];
    if (!rec.subjects) rec.subjects = {};
    let hasAnyWeak = false;
    const descRows = getDescriptiveRowsForClass(cls);
    descRows.forEach(row => {
      if (rec.subjects[row.key] && rec.subjects[row.key].trim()) return;
      const m = marksObj[row.marksKey];
      if (m === null || m === undefined || m === '' || isNaN(m)) return;
      const g = calculateGrade(m);
      if (g === 'ड' || g === 'ई-१' || g === 'ई-२') hasAnyWeak = true;
      rec.subjects[row.key] = pickGradeRemark(row.bucket, g);
    });
    if (!rec.specialProgress) {
      rec.specialProgress = res.hasMarks && res.percentage >= 75
        ? DESCRIPTIVE_REMARKS_BANK.specialProgress[0]
        : DESCRIPTIVE_REMARKS_BANK.specialProgress[2];
    }
    if (!rec.hobby) rec.hobby = DESCRIPTIVE_REMARKS_BANK.hobby[st.roll % DESCRIPTIVE_REMARKS_BANK.hobby.length];
    if (!rec.improvementNeeded) {
      rec.improvementNeeded = hasAnyWeak
        ? DESCRIPTIVE_REMARKS_BANK.improvementNeeded[0]
        : DESCRIPTIVE_REMARKS_BANK.improvementNeeded[3];
    }
    if (!rec.personalQualities) rec.personalQualities = DESCRIPTIVE_REMARKS_BANK.personalQualities[st.roll % DESCRIPTIVE_REMARKS_BANK.personalQualities.length];
  });
}

function generateSingleDescriptiveSheetHtml(cls, student, isEditable = false) {
  const s1 = getStudentDescriptiveEntry(student, 1);
  const s2 = getStudentDescriptiveEntry(student, 2);

  function buildCell(sem, kind, key, value, presets) {
    const escKey = escapeHtml(key);
    const idKey = `${sem}-${kind}-${encodeURIComponent(key)}`;
    if (!isEditable) {
      return `
        <td class="desc-print-cell">
          <div class="desc-dotted-box">${value ? escapeHtml(value) : '&nbsp;'}</div>
        </td>
      `;
    }
    return `
      <td class="desc-edit-cell">
        <div class="desc-cell-inline">
          <textarea id="desc-in-${idKey}" rows="2" class="desc-textarea" placeholder="वर्णनात्मक नोंद लिहा..."
            oninput="updateDescriptiveRecord(${cls.classNum}, ${student.roll}, ${sem}, '${kind}', '${escKey}', this.value)">${escapeHtml(value)}</textarea>
          <select class="desc-quick-select" title="तयार सकारात्मक नोंद निवडा" onchange="applyQuickRemark(${cls.classNum}, ${student.roll}, ${sem}, '${kind}', '${escKey}', this)">
            <option value="">✨ तयार नोंद ▾</option>
            ${presets.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('')}
          </select>
        </div>
      </td>
    `;
  }

  let bodyRows = '';
  const descRows = getDescriptiveRowsForClass(cls);
  descRows.forEach(row => {
    const presets = getPresetsForBucket(row.bucket);
    bodyRows += `
      <tr>
        <td class="desc-label-cell">
          <strong>${escapeHtml(row.mr)}</strong>
          ${row.en ? `<div class="desc-label-en">${escapeHtml(row.en)}</div>` : ''}
        </td>
        ${buildCell(1, 'subject', row.key, s1.subjects[row.key] || '', presets)}
        ${buildCell(2, 'subject', row.key, s2.subjects[row.key] || '', presets)}
      </tr>
    `;
  });

  DESCRIPTIVE_PERSONAL_ROWS.forEach(pr => {
    const presets = DESCRIPTIVE_REMARKS_BANK[pr.key] || [];
    bodyRows += `
      <tr class="desc-personal-row">
        <td class="desc-label-cell desc-personal-label">
          <strong>${pr.mr}</strong>
          <div class="desc-label-en">${pr.en}</div>
        </td>
        ${buildCell(1, 'personal', pr.key, s1[pr.key] || '', presets)}
        ${buildCell(2, 'personal', pr.key, s2[pr.key] || '', presets)}
      </tr>
    `;
  });

  return `
    <div class="desc-sheet-container ${isEditable ? 'desktop-table-wrap cce-screen-only' : ''}">
      <div class="desc-sheet-header">
        <div class="desc-sheet-title">आकारिक मूल्यमापन – वर्णनात्मक नोंदी Formative Evaluation - Descriptive Record</div>
        <div class="desc-student-box">
          <div class="desc-box-name"><strong>विद्यार्थ्याचे नांव (Name):</strong> ${escapeHtml(student.name)}</div>
          <div class="desc-box-roll"><strong>हजेरी क्र. (Roll No.):</strong> ${student.roll}</div>
          <div class="desc-box-std"><strong>इयत्ता व तुकडी:</strong> ${cls.className}${student.section ? ` (${escapeHtml(student.section)})` : ''}</div>
        </div>
      </div>

      <div class="desc-table-wrap">
        <table class="data-table desc-table">
          <colgroup>
            <col style="width:18%;">
            <col style="width:41%;">
            <col style="width:41%;">
          </colgroup>
          <thead>
            <tr>
              <th class="desc-th-subj">विषय / तपशील</th>
              <th class="desc-th-term">प्रथम सत्र First Term</th>
              <th class="desc-th-term">द्वितीय सत्र Second Term</th>
            </tr>
          </thead>
          <tbody>
            ${bodyRows}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function buildMobileDescriptiveCardsHtml(cls, student) {
  const sem = mobileDescSem === 2 ? 2 : 1;
  const rec = getStudentDescriptiveEntry(student, sem);

  let cards = '';
  const descRows = getDescriptiveRowsForClass(cls);
  descRows.forEach(row => {
    const presets = getPresetsForBucket(row.bucket);
    const val = rec.subjects[row.key] || '';
    const idKey = `${sem}-subject-${encodeURIComponent(row.key)}`;
    const escSubj = escapeHtml(row.key);
    cards += `
      <div class="mob-card">
        <div class="mob-student-title" style="color:var(--primary); margin-bottom:0.35rem;">${escapeHtml(row.mr)}${row.en ? ` <small style="color:#64748b; font-weight:600;">(${escapeHtml(row.en)})</small>` : ''}</div>
        <textarea id="mob-desc-in-${idKey}" rows="2" class="form-control" style="font-size:0.86rem;" placeholder="नोंद लिहा..."
          oninput="updateDescriptiveRecord(${cls.classNum}, ${student.roll}, ${sem}, 'subject', '${escSubj}', this.value)">${escapeHtml(val)}</textarea>
        <select class="form-control" style="margin-top:0.35rem; font-size:0.8rem; padding:0.3rem;"
          onchange="applyQuickRemark(${cls.classNum}, ${student.roll}, ${sem}, 'subject', '${escSubj}', this)">
          <option value="">✨ तयार नोंद निवडा...</option>
          ${presets.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('')}
        </select>
      </div>
    `;
  });

  DESCRIPTIVE_PERSONAL_ROWS.forEach(pr => {
    const presets = DESCRIPTIVE_REMARKS_BANK[pr.key] || [];
    const val = rec[pr.key] || '';
    const idKey = `${sem}-personal-${encodeURIComponent(pr.key)}`;
    cards += `
      <div class="mob-card" style="background:#fffbeb; border-color:#fcd34d;">
        <div class="mob-student-title" style="color:#92400e; margin-bottom:0.35rem;">${pr.mr} <small style="font-weight:600;">(${pr.en})</small></div>
        <textarea id="mob-desc-in-${idKey}" rows="2" class="form-control" style="font-size:0.86rem;" placeholder="नोंद लिहा..."
          oninput="updateDescriptiveRecord(${cls.classNum}, ${student.roll}, ${sem}, 'personal', '${pr.key}', this.value)">${escapeHtml(val)}</textarea>
        <select class="form-control" style="margin-top:0.35rem; font-size:0.8rem; padding:0.3rem;"
          onchange="applyQuickRemark(${cls.classNum}, ${student.roll}, ${sem}, 'personal', '${pr.key}', this)">
          <option value="">✨ तयार नोंद निवडा...</option>
          ${presets.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('')}
        </select>
      </div>
    `;
  });

  return `
    <div class="mobile-cards-list no-print">
      <div class="mob-sem-toggle">
        <button type="button" class="${sem === 1 ? 'active' : ''}" onclick="setMobileDescSem(1)">प्रथम सत्र (First Term)</button>
        <button type="button" class="${sem === 2 ? 'active' : ''}" onclick="setMobileDescSem(2)">द्वितीय सत्र (Second Term)</button>
      </div>
      ${cards}
    </div>
  `;
}

function setMobileDescSem(sem) {
  mobileDescSem = Number(sem) === 2 ? 2 : 1;
  renderCurrentTab();
}

function selectClassForDesc(classNum) {
  currentSelectedClass = Number(classNum);
  descSelectedStudentIdx = 0;
  renderCurrentTab();
}

function changeDescStudent(idx) {
  descSelectedStudentIdx = Number(idx) || 0;
  renderCurrentTab();
}

function descPrevStudent() {
  if (descSelectedStudentIdx > 0) {
    descSelectedStudentIdx--;
    renderCurrentTab();
  }
}

function descNextStudent() {
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students && descSelectedStudentIdx < cls.students.length - 1) {
    descSelectedStudentIdx++;
    renderCurrentTab();
  }
}

function printCurrentDescriptiveSheet() {
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students && cls.students[descSelectedStudentIdx]) {
    const printWrap = document.querySelector('.desc-print-only');
    if (printWrap) {
      printWrap.innerHTML = generateSingleDescriptiveSheetHtml(cls, cls.students[descSelectedStudentIdx], false);
    }
  }
  printDocument('portrait');
}

function bulkPrintAllDescriptiveSheets(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }
  const container = document.getElementById('tab-container');
  let html = `
    <div class="no-print" style="margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <button class="btn btn-secondary" onclick="renderDescriptiveRecordsView(document.getElementById('tab-container'))">⬅️ मागे जा</button>
      <div style="font-size:0.88rem; color:var(--text-muted); font-weight:600;">
        A4 Portrait प्रिव्ह्यू — ${cls.className} (एकूण ${cls.students.length} विद्यार्थी)
      </div>
      <button class="btn btn-primary" onclick="printDocument('portrait')">🖨️ सर्व ${cls.students.length} नोंदी पत्रके प्रिंट करा (A4 Portrait)</button>
    </div>
    <div class="desc-bulk-preview-wrap">
  `;
  cls.students.forEach(st => {
    html += generateSingleDescriptiveSheetHtml(cls, st, false);
  });
  html += `</div>`;
  container.innerHTML = html;
  applyPrintOrientation('portrait');
}

function renderDescriptiveRecordsView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const students = cls.students || [];
  if (descSelectedStudentIdx >= students.length) descSelectedStudentIdx = 0;
  if (descSelectedStudentIdx < 0) descSelectedStudentIdx = 0;

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            📒 विद्यार्थी दैनिक नोंदी — वर्णनात्मक नोंदी (${cls.className})
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            आकारिक मूल्यमापन – प्रथम व द्वितीय सत्र वर्णनात्मक नोंदी (विशेष प्रगती, आवड/छंद, सुधारणा आवश्यक, व्यक्तिमत्व गुण-विशेष)
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${students.length > 0 ? `
            <button class="btn btn-warning btn-sm" onclick="autoFillStudentDescriptive(${currentSelectedClass}, ${students[descSelectedStudentIdx].roll}, false)">
              ⚡ गुणांवरून नोंदी भरा
            </button>
            <button class="btn btn-secondary btn-sm" onclick="autoFillClassDescriptive(${currentSelectedClass})">
              ⚡ संपूर्ण वर्गाच्या रिकाम्या नोंदी भरा
            </button>
          ` : ''}
          <button class="btn btn-success btn-sm" onclick="saveAllMarks()">
            💾 सेव्ह करा
          </button>
          <button class="btn btn-primary btn-sm" onclick="printCurrentDescriptiveSheet()">
            🖨️ हे पत्रक प्रिंट (A4 Portrait)
          </button>
          <button class="btn btn-secondary btn-sm" onclick="bulkPrintAllDescriptiveSheets(${currentSelectedClass})">
            🖨️ सर्व वर्गाची प्रिंट
          </button>
        </div>
      </div>

      <div class="class-pills">
        ${activeClasses.map(c => `
          <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForDesc(${c})">
            इयत्ता ${c} (${appData.classesData[c].students.length})
          </button>
        `).join('')}
      </div>

      ${students.length > 0 ? `
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; background:#f8fafc; padding:0.55rem 0.8rem; border-radius:6px; border:1px solid var(--border);">
          <button class="btn btn-secondary btn-sm" onclick="descPrevStudent()" ${descSelectedStudentIdx === 0 ? 'disabled' : ''}>← मागील विद्यार्थी</button>
          <select class="form-control" style="width:auto; min-width:220px; font-weight:700; padding:0.35rem 0.6rem;" onchange="changeDescStudent(this.value)">
            ${students.map((s, i) => `<option value="${i}" ${i === descSelectedStudentIdx ? 'selected' : ''}>${s.roll}. ${escapeHtml(s.name)} (${s.gender})</option>`).join('')}
          </select>
          <button class="btn btn-secondary btn-sm" onclick="descNextStudent()" ${descSelectedStudentIdx >= students.length - 1 ? 'disabled' : ''}>पुढील विद्यार्थी →</button>
          <span style="font-size:0.8rem; color:var(--text-muted); margin-left:auto;">विद्यार्थी ${descSelectedStudentIdx + 1} / ${students.length} (भरताच प्रगती पुस्तकातही सिंक होतात)</span>
        </div>
      ` : ''}
    </div>
  `;

  if (students.length === 0) {
    html += `
      <div class="card" style="text-align:center; padding:2.5rem;">
        <h3>या वर्गात कोणतेही विद्यार्थी नाहीत.</h3>
        <button class="btn btn-primary" style="margin-top:0.75rem;" onclick="switchTab('students', ${currentSelectedClass})">👥 विद्यार्थी जोडा</button>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  const student = students[descSelectedStudentIdx];
  html += generateSingleDescriptiveSheetHtml(cls, student, true);
  html += `<div class="desc-print-only">${generateSingleDescriptiveSheetHtml(cls, student, false)}</div>`;
  html += buildMobileDescriptiveCardsHtml(cls, student);
  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 2.9: हजेरी (मासिक उपस्थिती — जून ते मे)
   ========================================================================== */

const ATTENDANCE_MONTHS = [
  { key: 'jun', mr: 'जून', short: 'जून' },
  { key: 'jul', mr: 'जुलै', short: 'जुलै' },
  { key: 'aug', mr: 'ऑगस्ट', short: 'ऑगस्ट' },
  { key: 'sep', mr: 'सप्टेंबर', short: 'सप्टें<br>बर' },
  { key: 'oct', mr: 'ऑक्टोबर', short: 'ऑक्टो<br>बर' },
  { key: 'nov', mr: 'नोव्हेंबर', short: 'नोव्हें<br>बर' },
  { key: 'dec', mr: 'डिसेंबर', short: 'डिसें<br>बर' },
  { key: 'jan', mr: 'जानेवारी', short: 'जाने<br>वारी' },
  { key: 'feb', mr: 'फेब्रुवारी', short: 'फेब्रु<br>वारी' },
  { key: 'mar', mr: 'मार्च', short: 'मार्च' },
  { key: 'apr', mr: 'एप्रिल', short: 'एप्रिल' },
  { key: 'may', mr: 'मे', short: 'मे' }
];

function getMonthlyWorkingDays(cls) {
  if (!cls.monthlyWorkingDays || typeof cls.monthlyWorkingDays !== 'object') {
    cls.monthlyWorkingDays = {};
  }
  return cls.monthlyWorkingDays;
}

function getStudentMonthlyAttendance(st) {
  if (!st.monthlyAttendance || typeof st.monthlyAttendance !== 'object') {
    st.monthlyAttendance = {};
  }
  return st.monthlyAttendance;
}

function sumMonthlyValues(obj) {
  let sum = 0;
  let hasAny = false;
  if (!obj || typeof obj !== 'object') return { sum: 0, hasAny: false };
  ATTENDANCE_MONTHS.forEach(m => {
    const raw = obj[m.key];
    if (raw !== undefined && raw !== null && raw !== '' && !isNaN(raw)) {
      sum += Number(raw);
      hasAny = true;
    }
  });
  return { sum, hasAny };
}

function recalcClassAttendanceTotals(cls) {
  const wdSum = sumMonthlyValues(cls.monthlyWorkingDays);
  if (wdSum.hasAny && wdSum.sum > 0) {
    cls.workingDays = wdSum.sum;
    if (appData && appData.schoolInfo && appData.schoolInfo.workingDays) {
      appData.schoolInfo.workingDays[cls.classNum] = wdSum.sum;
    }
  }
  return wdSum;
}

function updateMonthlyWorkingDays(classNum, monthKey, rawVal) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const wd = getMonthlyWorkingDays(cls);
  const trimmed = String(rawVal === null || rawVal === undefined ? '' : rawVal).trim();
  if (trimmed === '') {
    delete wd[monthKey];
  } else {
    let n = Math.max(0, Math.min(31, Number(trimmed) || 0));
    wd[monthKey] = n;
  }
  const wdInfo = recalcClassAttendanceTotals(cls);
  const totEl = document.getElementById('hajeri-wd-total');
  if (totEl) totEl.textContent = wdInfo.hasAny ? wdInfo.sum : (cls.workingDays || 0);

  // Refresh every student's % display live
  (cls.students || []).forEach(st => {
    const stInfo = sumMonthlyValues(st.monthlyAttendance);
    const totalPres = stInfo.hasAny ? stInfo.sum : (Number(st.presentDays) || 0);
    const totalWork = wdInfo.hasAny && wdInfo.sum > 0 ? wdInfo.sum : (Number(cls.workingDays) || 0);
    const pct = totalWork > 0 ? ((totalPres / totalWork) * 100).toFixed(1) : '0.0';
    const wdCell = document.getElementById(`hajeri-st-wd-${st.roll}`);
    if (wdCell) wdCell.textContent = totalWork;
    const pctCell = document.getElementById(`hajeri-st-pct-${st.roll}`);
    if (pctCell) pctCell.textContent = `${pct}%`;
    const mInp = document.getElementById(`hajeri-in-${st.roll}-${monthKey}`);
    if (mInp) {
      const mWd = wd[monthKey];
      const mVal = st.monthlyAttendance ? st.monthlyAttendance[monthKey] : '';
      const over = mWd !== undefined && mVal !== '' && mVal !== undefined && Number(mVal) > Number(mWd);
      mInp.classList.toggle('hajeri-over-warn', over);
    }
  });
  saveDataToStorage();
}

function updateStudentMonthlyAttendance(classNum, roll, monthKey, rawVal) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = (cls.students || []).find(s => s.roll === Number(roll));
  if (!st) return;

  const att = getStudentMonthlyAttendance(st);
  const wd = getMonthlyWorkingDays(cls);
  const trimmed = String(rawVal === null || rawVal === undefined ? '' : rawVal).trim();
  if (trimmed === '') {
    delete att[monthKey];
  } else {
    const n = Math.max(0, Math.min(31, Number(trimmed) || 0));
    att[monthKey] = n;
  }

  const stInfo = sumMonthlyValues(att);
  if (stInfo.hasAny) {
    st.presentDays = stInfo.sum;
  } else {
    st.presentDays = 0;
  }
  const wdInfo = sumMonthlyValues(wd);
  const totalWork = wdInfo.hasAny && wdInfo.sum > 0 ? wdInfo.sum : (Number(cls.workingDays) || 0);
  const pct = totalWork > 0 ? ((st.presentDays / totalWork) * 100).toFixed(1) : '0.0';

  const presEl = document.getElementById(`hajeri-st-total-${st.roll}`);
  if (presEl) presEl.textContent = st.presentDays;
  const mobPresEl = document.getElementById(`mob-hajeri-total-${st.roll}`);
  if (mobPresEl) mobPresEl.textContent = `${st.presentDays} / ${totalWork} (${pct}%)`;
  const pctEl = document.getElementById(`hajeri-st-pct-${st.roll}`);
  if (pctEl) pctEl.textContent = `${pct}%`;

  const mWd = wd[monthKey];
  const over = mWd !== undefined && att[monthKey] !== undefined && Number(att[monthKey]) > Number(mWd);
  const inp = document.getElementById(`hajeri-in-${st.roll}-${monthKey}`);
  if (inp) inp.classList.toggle('hajeri-over-warn', over);
  const minp = document.getElementById(`mob-hajeri-in-${st.roll}-${monthKey}`);
  if (minp) minp.classList.toggle('hajeri-over-warn', over);

  saveDataToStorage();
}

function fillClassFullAttendance(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }
  const wd = getMonthlyWorkingDays(cls);
  const wdInfo = sumMonthlyValues(wd);
  if (!wdInfo.hasAny || wdInfo.sum === 0) {
    showToast('कृपया आधी वरच्या ओळीत महिन्यांचे "कामाचे दिवस" भरा!', 'warning');
    return;
  }
  if (!confirm(`${cls.className} मधील सर्व ${cls.students.length} विद्यार्थ्यांचे रिकामे हजर दिवस कामाच्या दिवसांप्रमाणे भरायचे का?\n\nटीप: आधी भरलेले हजर दिवस बदलले जाणार नाहीत.`)) return;

  cls.students.forEach(st => {
    const att = getStudentMonthlyAttendance(st);
    ATTENDANCE_MONTHS.forEach(m => {
      if (wd[m.key] !== undefined && wd[m.key] !== '' && (att[m.key] === undefined || att[m.key] === '')) {
        att[m.key] = Number(wd[m.key]);
      }
    });
    const stInfo = sumMonthlyValues(att);
    if (stInfo.hasAny) st.presentDays = stInfo.sum;
  });

  saveDataToStorage();
  renderCurrentTab();
  showToast('सर्व रिकामे हजर दिवस भरले आणि एकूण उपस्थिती सिंक झाली!', 'success');
}

function selectClassForHajeri(classNum) {
  currentSelectedClass = Number(classNum);
  hajeriMobileStudentIdx = 0;
  renderCurrentTab();
}

function changeMobileHajeriStudent(idx) {
  hajeriMobileStudentIdx = Number(idx) || 0;
  renderCurrentTab();
}

function exportHajeriExcel(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || typeof XLSX === 'undefined') {
    showToast('Excel लायब्ररी लोड झालेली नाही!', 'error');
    return;
  }
  const wd = getMonthlyWorkingDays(cls);
  const wdInfo = sumMonthlyValues(wd);
  const totalWork = wdInfo.hasAny && wdInfo.sum > 0 ? wdInfo.sum : (Number(cls.workingDays) || 0);

  const header = ['अ.क्र.', 'विद्यार्थ्याचे नाव', ...ATTENDANCE_MONTHS.map(m => m.mr), 'एकूण हजर', 'कामाचे दिवस', 'हजेरी %'];
  const wdRow = ['', 'कामाचे दिवस (वर्ग)', ...ATTENDANCE_MONTHS.map(m => wd[m.key] !== undefined ? wd[m.key] : ''), '', totalWork, ''];
  const rows = [header, wdRow];

  (cls.students || []).forEach(st => {
    const att = getStudentMonthlyAttendance(st);
    const stInfo = sumMonthlyValues(att);
    const pres = stInfo.hasAny ? stInfo.sum : (Number(st.presentDays) || 0);
    const pct = totalWork > 0 ? ((pres / totalWork) * 100).toFixed(1) + '%' : '0.0%';
    rows.push([
      st.roll,
      st.name,
      ...ATTENDANCE_MONTHS.map(m => att[m.key] !== undefined ? att[m.key] : ''),
      pres,
      totalWork,
      pct
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Monthly_Hajeri');
  XLSX.writeFile(wb, `Hajeri_Class_${classNum}_${appData.schoolInfo.session || '2026-27'}.xlsx`);
  showToast('मासिक हजेरी Excel डाउनलोड झाली!', 'success');
}

function buildMobileHajeriCardsHtml(cls) {
  const wd = getMonthlyWorkingDays(cls);
  const wdInfo = sumMonthlyValues(wd);
  const totalWork = wdInfo.hasAny && wdInfo.sum > 0 ? wdInfo.sum : (Number(cls.workingDays) || 0);
  const students = cls.students || [];
  if (hajeriMobileStudentIdx >= students.length) hajeriMobileStudentIdx = 0;

  let wdGrid = '';
  ATTENDANCE_MONTHS.forEach(m => {
    const v = wd[m.key] !== undefined ? wd[m.key] : '';
    wdGrid += `
      <div class="mob-hajeri-cell">
        <label>${m.mr}</label>
        <input type="number" min="0" max="31" value="${v}" placeholder="-"
          oninput="updateMonthlyWorkingDays(${cls.classNum}, '${m.key}', this.value)">
      </div>
    `;
  });

  let studentCard = '';
  if (students.length > 0) {
    const st = students[hajeriMobileStudentIdx];
    const att = getStudentMonthlyAttendance(st);
    const stInfo = sumMonthlyValues(att);
    const pres = stInfo.hasAny ? stInfo.sum : (Number(st.presentDays) || 0);
    const pct = totalWork > 0 ? ((pres / totalWork) * 100).toFixed(1) : '0.0';

    let stGrid = '';
    ATTENDANCE_MONTHS.forEach(m => {
      const v = att[m.key] !== undefined ? att[m.key] : '';
      const over = wd[m.key] !== undefined && v !== '' && Number(v) > Number(wd[m.key]);
      stGrid += `
        <div class="mob-hajeri-cell">
          <label>${m.mr} <small>(${wd[m.key] !== undefined ? wd[m.key] : '-'})</small></label>
          <input id="mob-hajeri-in-${st.roll}-${m.key}" class="${over ? 'hajeri-over-warn' : ''}" type="number" min="0" max="31" value="${v}" placeholder="-"
            oninput="updateStudentMonthlyAttendance(${cls.classNum}, ${st.roll}, '${m.key}', this.value)">
        </div>
      `;
    });

    studentCard = `
      <div class="mob-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem; flex-wrap:wrap;">
          <select class="form-control" style="font-weight:700; flex:1; min-width:180px;" onchange="changeMobileHajeriStudent(this.value)">
            ${students.map((s, i) => `<option value="${i}" ${i === hajeriMobileStudentIdx ? 'selected' : ''}>${s.roll}. ${escapeHtml(s.name)}</option>`).join('')}
          </select>
          <span id="mob-hajeri-total-${st.roll}" style="font-weight:800; color:var(--primary); font-size:0.85rem;">${pres} / ${totalWork} (${pct}%)</span>
        </div>
        <div class="mob-hajeri-grid">${stGrid}</div>
      </div>
    `;
  }

  return `
    <div class="mobile-cards-list no-print">
      <div class="mob-card" style="background:#eff6ff; border-color:#93c5fd;">
        <div class="mob-student-title" style="color:var(--primary); margin-bottom:0.4rem;">📅 वर्गाचे कामाचे दिवस (जून ते मे)</div>
        <div class="mob-hajeri-grid">${wdGrid}</div>
      </div>
      ${studentCard}
    </div>
  `;
}

function renderHajeriView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const wd = getMonthlyWorkingDays(cls);
  const wdInfo = sumMonthlyValues(wd);
  const totalWork = wdInfo.hasAny && wdInfo.sum > 0 ? wdInfo.sum : (Number(cls.workingDays) || 0);
  const students = cls.students || [];

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            📅 विद्यार्थी मासिक हजेरी — ${cls.className} (जून ते मे)
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            येथे भरलेली महिन्यानिहाय हजेरी आपोआप विद्यार्थी प्रगतीपत्रक (पुस्तिका) आणि एकूण उपस्थितीत सिंक होते.
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${students.length > 0 ? `
            <button class="btn btn-warning btn-sm" onclick="fillClassFullAttendance(${currentSelectedClass})">
              ⚡ रिकामे १००% भरा
            </button>
          ` : ''}
          <button class="btn btn-success btn-sm" onclick="saveAllMarks()">
            💾 सेव्ह करा
          </button>
          <button class="btn btn-secondary btn-sm" onclick="exportHajeriExcel(${currentSelectedClass})">
            📥 Excel डाउनलोड
          </button>
          <button class="btn btn-primary btn-sm" onclick="printDocument('landscape')">
            🖨️ प्रिंट (A4 Landscape)
          </button>
        </div>
      </div>

      <div class="class-pills">
        ${activeClasses.map(c => `
          <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForHajeri(${c})">
            इयत्ता ${c} (${appData.classesData[c].students.length})
          </button>
        `).join('')}
      </div>
    </div>
  `;

  if (students.length === 0) {
    html += `
      <div class="card" style="text-align:center; padding:2.5rem;">
        <h3>या वर्गात कोणतेही विद्यार्थी नाहीत.</h3>
        <button class="btn btn-primary" style="margin-top:0.75rem;" onclick="switchTab('students', ${currentSelectedClass})">👥 विद्यार्थी जोडा</button>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  let monthHeaders = ATTENDANCE_MONTHS.map(m => `<th class="hajeri-m-th">${m.short}</th>`).join('');
  let wdInputs = ATTENDANCE_MONTHS.map(m => {
    const v = wd[m.key] !== undefined ? wd[m.key] : '';
    return `<td><input type="number" class="hajeri-input hajeri-wd-input" min="0" max="31" value="${v}" placeholder="-" oninput="updateMonthlyWorkingDays(${cls.classNum}, '${m.key}', this.value)"></td>`;
  }).join('');

  let stRows = '';
  students.forEach(st => {
    const att = getStudentMonthlyAttendance(st);
    const stInfo = sumMonthlyValues(att);
    const pres = stInfo.hasAny ? stInfo.sum : (Number(st.presentDays) || 0);
    const pct = totalWork > 0 ? ((pres / totalWork) * 100).toFixed(1) : '0.0';
    const cells = ATTENDANCE_MONTHS.map(m => {
      const v = att[m.key] !== undefined ? att[m.key] : '';
      const over = wd[m.key] !== undefined && v !== '' && Number(v) > Number(wd[m.key]);
      return `<td><input id="hajeri-in-${st.roll}-${m.key}" type="number" class="hajeri-input ${over ? 'hajeri-over-warn' : ''}" min="0" max="31" value="${v}" placeholder="-" oninput="updateStudentMonthlyAttendance(${cls.classNum}, ${st.roll}, '${m.key}', this.value)"></td>`;
    }).join('');
    stRows += `
      <tr>
        <td>${st.roll}</td>
        <td class="text-left student-name">${escapeHtml(st.name)}</td>
        ${cells}
        <td id="hajeri-st-total-${st.roll}" style="font-weight:800; color:var(--primary);">${pres}</td>
        <td id="hajeri-st-wd-${st.roll}">${totalWork}</td>
        <td id="hajeri-st-pct-${st.roll}" style="font-weight:700;">${pct}%</td>
      </tr>
    `;
  });

  html += `
    <div class="card desktop-table-wrap" style="padding:1rem;">
      <div class="official-header" style="margin-bottom:0.75rem;">
        <h2>${escapeHtml(appData.schoolInfo.schoolName)}</h2>
        <div style="font-size:1.05rem; font-weight:700;">मासिक विद्यार्थी उपस्थिती पत्रक (हजेरी) — ${cls.className} (सत्र: ${escapeHtml(appData.schoolInfo.session)})</div>
      </div>
      <div class="table-responsive">
        <table class="data-table hajeri-table">
          <thead>
            <tr>
              <th>अ.क्र.</th>
              <th style="min-width:170px;">विद्यार्थ्याचे नाव</th>
              ${monthHeaders}
              <th>एकूण<br>हजर</th>
              <th>कामाचे<br>दिवस</th>
              <th>हजेरी<br>%</th>
            </tr>
            <tr class="hajeri-wd-row">
              <th>—</th>
              <th class="text-left">कामाचे दिवस (वर्ग)</th>
              ${wdInputs}
              <th colspan="2" id="hajeri-wd-total">${totalWork}</th>
              <th>१००%</th>
            </tr>
          </thead>
          <tbody>
            ${stRows}
          </tbody>
        </table>
      </div>
    </div>
    ${buildMobileHajeriCardsHtml(cls)}
  `;

  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 3: वार्षिक निकालपत्रक नमुना २ (ANNUAL PROGRESS REGISTER)
   ========================================================================== */

function setAnnualRegisterMode(mode) {
  annualRegisterMode = mode === 'compact' ? 'compact' : 'detailed';
  renderCurrentTab();
}

function setAnnualRegisterTerm(term) {
  annualRegisterTerm = (term === 'sem1' || term === 'sem2') ? term : 'both';
  renderCurrentTab();
}

function renderAnnualRegisterView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const teacherName = cls.teacher || appData.schoolInfo.teachers[currentSelectedClass] || '';
  const students = cls.students || [];
  const isDetailed = annualRegisterMode !== 'compact';
  const term = (annualRegisterTerm === 'sem1' || annualRegisterTerm === 'sem2') ? annualRegisterTerm : 'both';
  const isSingleTerm = term !== 'both';
  const docTitle = term === 'sem1'
    ? 'प्रथम सत्र निकालपत्रक नमुना २'
    : (term === 'sem2' ? 'द्वितीय सत्र निकालपत्रक नमुना २' : 'वार्षिक निकालपत्रक नमुना २');
  const printBtnLabel = term === 'sem1'
    ? '🖨️ प्रथम सत्र प्रिंट (A4 Landscape)'
    : (term === 'sem2' ? '🖨️ द्वितीय सत्र प्रिंट (A4 Landscape)' : '🖨️ नमुना २ प्रिंट (A4 Landscape)');

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            📋 ${docTitle} — ${cls.className}
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            🔒 ऑटो-जनरेटेड (रीड-ओन्ली) निकालपत्रक — CCE मधून गुण व हजेरी टॅबमधून उपस्थिती आपोआप येथे येते.
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="btn btn-warning btn-sm" onclick="switchTab('cce-entry', ${currentSelectedClass})">
            📝 CCE मध्ये गुण भरा / बदला
          </button>
          <button class="btn btn-secondary btn-sm" onclick="exportRegisterExcel(${currentSelectedClass})">
            📥 Excel डाउनलोड
          </button>
          <button class="btn btn-primary btn-sm" onclick="printDocument('landscape')">
            ${printBtnLabel}
          </button>
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
        <div class="class-pills" style="margin-bottom:0;">
          ${activeClasses.map(c => `
            <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForMarksheet(${c})">
              इयत्ता ${c} ${c === 1 ? 'ली' : c === 2 ? 'री' : c === 4 ? 'थी' : c >= 5 ? 'वी' : 'री'}
            </button>
          `).join('')}
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          <div class="cce-mode-switcher" aria-label="सत्र निवड">
            <button type="button" class="${term === 'sem1' ? 'active' : ''}" onclick="setAnnualRegisterTerm('sem1')">1️⃣ फक्त प्रथम सत्र</button>
            <button type="button" class="${term === 'sem2' ? 'active' : ''}" onclick="setAnnualRegisterTerm('sem2')">2️⃣ फक्त द्वितीय सत्र</button>
            <button type="button" class="${term === 'both' ? 'active' : ''}" onclick="setAnnualRegisterTerm('both')">📘 दोन्ही सत्रे एकत्र</button>
          </div>
          <div class="cce-mode-switcher" aria-label="नमुना प्रकार">
            <button type="button" class="${isDetailed ? 'active' : ''}" onclick="setAnnualRegisterMode('detailed')">📋 गुण + श्रेणी</button>
            <button type="button" class="${!isDetailed ? 'active' : ''}" onclick="setAnnualRegisterMode('compact')">📄 फक्त गुण</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Official Printable Document (100% Auto-Generated Read-Only) -->
    <div class="card" style="padding: 1.25rem;">
      <div class="official-header">
        <h2>${appData.schoolInfo.schoolName}</h2>
        <div style="font-size:1.1rem; font-weight:700; margin-top:0.2rem;">
          ${docTitle} (सत्र: ${appData.schoolInfo.session}) — ${cls.className}
        </div>
        <div class="meta-row">
          <div><strong>इयत्ता:</strong> ${cls.className}</div>
          <div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>
          <div><strong>युडायझ:</strong> ${appData.schoolInfo.udise}</div>
          <div><strong>एकूण पट:</strong> ${students.length}</div>
          <div><strong>एकूण कामाचे दिवस:</strong> ${cls.workingDays}</div>
        </div>
      </div>

      <div class="table-responsive desktop-table-wrap">
        <table class="data-table" id="annual-register-table">
          <thead>
  `;

  if (isSingleTerm) {
    const termTitle = term === 'sem1' ? 'प्रथम सत्र (१०० पैकी)' : 'द्वितीय सत्र (१०० पैकी)';
    const totalTitle = term === 'sem1' ? `प्रथम एकूण<br>(${cls.maxMarks})` : `द्वितीय एकूण<br>(${cls.maxMarks})`;
    if (isDetailed) {
      html += `
            <tr>
              <th rowspan="3" style="width:40px;">अ.क्र.</th>
              <th rowspan="3" style="min-width:175px;">विद्यार्थ्यांचे नाव</th>
              <th rowspan="3">लिंग</th>
              <th rowspan="3">हजर दिवस<br><small>(${cls.workingDays})</small></th>
              <th rowspan="3">हजेरी %</th>
              <th colspan="${cls.subjects.length * 2}">${termTitle}</th>
              <th rowspan="3">${totalTitle}</th>
              <th rowspan="3">टक्केवारी (%)</th>
              <th rowspan="3">सत्र श्रेणी</th>
              <th rowspan="3">शेरा</th>
            </tr>
            <tr>
              ${cls.subjects.map(s => `<th colspan="2">${s}</th>`).join('')}
            </tr>
            <tr>
              ${cls.subjects.map(() => `<th>गुण</th><th>श्रेणी</th>`).join('')}
            </tr>
      `;
    } else {
      html += `
            <tr>
              <th rowspan="2" style="width:40px;">अ.क्र.</th>
              <th rowspan="2" style="min-width:180px;">विद्यार्थ्यांचे नाव</th>
              <th rowspan="2">लिंग</th>
              <th colspan="${cls.subjects.length}">${termTitle}</th>
              <th rowspan="2">${totalTitle}</th>
              <th rowspan="2">टक्केवारी (%)</th>
              <th rowspan="2">सत्र श्रेणी</th>
              <th rowspan="2">हजर दिवस</th>
              <th rowspan="2">हजेरी %</th>
              <th rowspan="2">शेरा</th>
            </tr>
            <tr>
              ${cls.subjects.map(s => `<th>${s}</th>`).join('')}
            </tr>
      `;
    }
  } else if (isDetailed) {
    html += `
            <tr>
              <th rowspan="3" style="width:36px;">अ.क्र.</th>
              <th rowspan="3" style="min-width:160px;">विद्यार्थ्यांचे नाव</th>
              <th rowspan="3">लिंग</th>
              <th rowspan="3">हजर दिवस<br><small>(${cls.workingDays})</small></th>
              <th rowspan="3">हजेरी %</th>
              <th colspan="${cls.subjects.length * 2}">प्रथम सत्र (१०० पैकी)</th>
              <th colspan="${cls.subjects.length * 2}">द्वितीय सत्र (१०० पैकी)</th>
              <th rowspan="3">प्रथम एकूण<br>(${cls.maxMarks})</th>
              <th rowspan="3">द्वितीय एकूण<br>(${cls.maxMarks})</th>
              <th rowspan="3">वार्षिक सरासरी</th>
              <th rowspan="3">टक्केवारी (%)</th>
              <th rowspan="3">अंतिम श्रेणी</th>
              <th rowspan="3">शेरा / निकाल</th>
            </tr>
            <tr>
              ${cls.subjects.map(s => `<th colspan="2">${s}</th>`).join('')}
              ${cls.subjects.map(s => `<th colspan="2">${s}</th>`).join('')}
            </tr>
            <tr>
              ${cls.subjects.map(() => `<th>गुण</th><th>श्रेणी</th>`).join('')}
              ${cls.subjects.map(() => `<th>गुण</th><th>श्रेणी</th>`).join('')}
            </tr>
    `;
  } else {
    html += `
            <tr>
              <th rowspan="2">अ.क्र.</th>
              <th rowspan="2" style="min-width: 170px;">विद्यार्थ्यांचे नाव</th>
              <th rowspan="2">लिंग</th>
              <th colspan="${cls.subjects.length}">प्रथम सत्र गुण (१०० पैकी)</th>
              <th rowspan="2">प्रथम सत्र एकूण<br>(${cls.maxMarks})</th>
              <th colspan="${cls.subjects.length}">द्वितीय सत्र गुण (१०० पैकी)</th>
              <th rowspan="2">द्वितीय सत्र एकूण<br>(${cls.maxMarks})</th>
              <th rowspan="2">वार्षिक सरासरी</th>
              <th rowspan="2">टक्केवारी (%)</th>
              <th rowspan="2">अंतिम श्रेणी</th>
              <th rowspan="2">हजर दिवस</th>
              <th rowspan="2">हजेरी %</th>
              <th rowspan="2">शेरा / निकाल</th>
            </tr>
            <tr>
              ${cls.subjects.map(s => `<th>${s}</th>`).join('')}
              ${cls.subjects.map(s => `<th>${s}</th>`).join('')}
            </tr>
    `;
  }

  html += `
          </thead>
          <tbody>
  `;

  if (students.length === 0) {
    const colCount = isSingleTerm
      ? (isDetailed ? (5 + cls.subjects.length * 2 + 4) : (3 + cls.subjects.length + 6))
      : (isDetailed ? (5 + cls.subjects.length * 4 + 6) : (3 + cls.subjects.length * 2 + 8));
    html += `<tr><td colspan="${colCount}" style="padding:2rem;">या वर्गात विद्यार्थी उपलब्ध नाहीत. कृपया विद्यार्थी यादीत विद्यार्थी जोडा किंवा UDISE Excel इम्पोर्ट करा.</td></tr>`;
  } else {
    students.forEach(st => {
      const res = calculateStudentResults(st, cls.subjects);
      const attPct = cls.workingDays > 0 && st.presentDays ? ((st.presentDays / cls.workingDays) * 100).toFixed(1) : '0';

      if (isSingleTerm) {
        const isSem1 = term === 'sem1';
        const termMarksObj = isSem1 ? st.sem1Marks : st.sem2Marks;
        const termGradesObj = isSem1 ? res.s1Grades : res.s2Grades;
        const termTotal = isSem1 ? res.s1Total : res.s2Total;
        const termCount = isSem1 ? res.s1Count : res.s2Count;
        const maxTotal = res.totalMaxMarks || (cls.subjects.length * 100);
        const termPct = termCount > 0 && maxTotal > 0 ? Number(((termTotal / maxTotal) * 100).toFixed(2)) : 0;
        const termGrade = termCount > 0 ? calculateGrade(termPct) : '';
        const termRemark = termCount > 0 ? (termPct >= 31 ? 'चांगली प्रगती' : 'पूरक मार्गदर्शन आवश्यक') : '-';

        if (isDetailed) {
          const cells = cls.subjects.map(subj => {
            const m = termMarksObj ? termMarksObj[subj] : null;
            const g = termGradesObj[subj] || '';
            const showM = (m !== null && m !== undefined && m !== '') ? m : '-';
            return `<td>${showM}</td><td>${g.trim() ? `<span class="${getGradeBadgeClass(g)}">${g}</span>` : '-'}</td>`;
          }).join('');

          html += `
            <tr>
              <td>${st.roll}</td>
              <td class="text-left"><strong>${escapeHtml(st.name)}</strong></td>
              <td>${st.gender}</td>
              <td>${st.presentDays || 0}</td>
              <td>${attPct}%</td>
              ${cells}
              <td style="font-weight:700;">${termCount > 0 ? termTotal : '-'}</td>
              <td style="font-weight:700; color:var(--primary);">${termCount > 0 ? termPct + '%' : '-'}</td>
              <td>${termGrade ? `<span class="${getGradeBadgeClass(termGrade)}">${termGrade}</span>` : '-'}</td>
              <td style="font-weight:600; color:#166534;">${termRemark}</td>
            </tr>
          `;
        } else {
          const cells = cls.subjects.map(subj => {
            const m = termMarksObj ? termMarksObj[subj] : null;
            return `<td>${(m !== null && m !== undefined && m !== '') ? m : '-'}</td>`;
          }).join('');

          html += `
            <tr>
              <td>${st.roll}</td>
              <td class="text-left"><strong>${escapeHtml(st.name)}</strong></td>
              <td>${st.gender}</td>
              ${cells}
              <td style="font-weight:700;">${termCount > 0 ? termTotal : '-'}</td>
              <td style="font-weight:700; color:var(--primary);">${termCount > 0 ? termPct + '%' : '-'}</td>
              <td>${termGrade ? `<span class="${getGradeBadgeClass(termGrade)}">${termGrade}</span>` : '-'}</td>
              <td>${st.presentDays || 0}</td>
              <td>${attPct}%</td>
              <td style="font-weight:600; color:#166534;">${termRemark}</td>
            </tr>
          `;
        }
      } else if (isDetailed) {
        const s1Cells = cls.subjects.map(subj => {
          const m = st.sem1Marks ? st.sem1Marks[subj] : null;
          const g = res.s1Grades[subj] || '';
          const showM = (m !== null && m !== undefined && m !== '') ? m : '-';
          return `<td>${showM}</td><td>${g.trim() ? `<span class="${getGradeBadgeClass(g)}">${g}</span>` : '-'}</td>`;
        }).join('');
        const s2Cells = cls.subjects.map(subj => {
          const m = st.sem2Marks ? st.sem2Marks[subj] : null;
          const g = res.s2Grades[subj] || '';
          const showM = (m !== null && m !== undefined && m !== '') ? m : '-';
          return `<td>${showM}</td><td>${g.trim() ? `<span class="${getGradeBadgeClass(g)}">${g}</span>` : '-'}</td>`;
        }).join('');

        html += `
          <tr>
            <td>${st.roll}</td>
            <td class="text-left"><strong>${escapeHtml(st.name)}</strong></td>
            <td>${st.gender}</td>
            <td>${st.presentDays || 0}</td>
            <td>${attPct}%</td>
            ${s1Cells}
            ${s2Cells}
            <td style="font-weight:700;">${res.s1Total}</td>
            <td style="font-weight:700;">${res.s2Total}</td>
            <td style="font-weight:700; color:var(--primary);">${res.annualAvg}</td>
            <td style="font-weight:700;">${res.percentage}%</td>
            <td><span class="${getGradeBadgeClass(res.overallGrade)}">${res.overallGrade}</span></td>
            <td style="font-weight:600; color:#166534;">${res.resultStatus}</td>
          </tr>
        `;
      } else {
        html += `
          <tr>
            <td>${st.roll}</td>
            <td class="text-left"><strong>${escapeHtml(st.name)}</strong></td>
            <td>${st.gender}</td>
        `;
        cls.subjects.forEach(subj => {
          const m = st.sem1Marks ? st.sem1Marks[subj] : '-';
          html += `<td>${m !== null && m !== undefined ? m : '-'}</td>`;
        });
        html += `<td style="font-weight:700;">${res.s1Total}</td>`;
        cls.subjects.forEach(subj => {
          const m = st.sem2Marks ? st.sem2Marks[subj] : '-';
          html += `<td>${m !== null && m !== undefined ? m : '-'}</td>`;
        });
        html += `
            <td style="font-weight:700;">${res.s2Total}</td>
            <td style="font-weight:700; color:var(--primary);">${res.annualAvg}</td>
            <td style="font-weight:700;">${res.percentage}%</td>
            <td><span class="${getGradeBadgeClass(res.overallGrade)}">${res.overallGrade}</span></td>
            <td>${st.presentDays || 0}</td>
            <td>${attPct}%</td>
            <td style="font-weight:600; color:#166534;">${res.resultStatus}</td>
          </tr>
        `;
      }
    });
  }

  html += `
          </tbody>
        </table>
      </div>
      ${buildMobileAnnualRegisterCardsHtml(cls)}

      <!-- Signatures -->
      <div class="signatures-container">
        <div class="signature-box">
          <div class="signature-line"></div>
          वर्गशिक्षक स्वाक्षरी<br>
          <small>(${teacherName})</small>
        </div>
        <div class="signature-box">
          <div class="signature-line"></div>
          मुख्याध्यापक स्वाक्षरी व शिक्का<br>
          <small>(${appData.schoolInfo.schoolName})</small>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 4: विषयनिहाय श्रेणी गोषवारा (CLASS GRADE ABSTRACT G1 - G8)
   ========================================================================== */

function renderClassGhoshwaraView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const teacherName = cls.teacher || appData.schoolInfo.teachers[currentSelectedClass] || '';
  const summary = calculateClassSummary(currentSelectedClass);

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            📊 विषयनिहाय श्रेणी गोषवारा (G${currentSelectedClass}) - ${cls.className}
          </h2>
          <div style="font-size:0.85rem; color:var(--text-muted);">
            शासकीय नमुन्याप्रमाणे प्रत्येक विषयातील मुले व मुलींची श्रेणीनिहाय विभागणी (CCE Matrix)
          </div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-primary" onclick="printDocument('landscape')">
            🖨️ गोषवारा प्रिंट काढा (A4 Landscape)
          </button>
        </div>
      </div>

      <!-- Class pills -->
      <div class="class-pills">
  `;

  activeClasses.forEach(c => {
    html += `
      <button class="class-pill ${c === currentSelectedClass ? 'active' : ''}" onclick="selectClassForMarksheet(${c})">
        इयत्ता ${c} (G${c})
      </button>
    `;
  });

  html += `
      </div>
    </div>

    <!-- Official Printable Document -->
    <div class="card" style="padding: 1.5rem;">
      <div class="official-header">
        <h2>${appData.schoolInfo.schoolName}</h2>
        <div style="font-size:1.15rem; font-weight:700; margin-top:0.2rem;">
          विषयनिहाय श्रेणी गोषवारा (G${currentSelectedClass}) - सत्र: ${appData.schoolInfo.session}
        </div>
        <div class="meta-row">
          <div><strong>इयत्ता:</strong> ${cls.className}</div>
          <div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>
          <div><strong>युडायझ:</strong> ${appData.schoolInfo.udise}</div>
          <div><strong>एकूण पट:</strong> ${summary.totalEnrolled} (मुले: ${summary.boys}, मुली: ${summary.girls})</div>
        </div>
      </div>

      <div class="table-responsive desktop-table-wrap">
        <table class="data-table" id="class-ghoshwara-table">
          <thead>
            <tr>
              <th rowspan="3" style="width:35px;">क्र.</th>
              <th rowspan="3" style="min-width:110px;">विषय</th>
              <th colspan="18">प्रथम सत्र श्रेणी विभागणी</th>
              <th colspan="18">द्वितीय सत्र श्रेणी विभागणी</th>
              <th colspan="3" rowspan="2">प्रथम सत्र एकूण</th>
              <th colspan="3" rowspan="2">द्वितीय सत्र एकूण</th>
            </tr>
            <tr>
              <th colspan="2">अ-१</th>
              <th colspan="2">अ-२</th>
              <th colspan="2">ब-१</th>
              <th colspan="2">ब-२</th>
              <th colspan="2">क-१</th>
              <th colspan="2">क-२</th>
              <th colspan="2">ड</th>
              <th colspan="2">ई-१</th>
              <th colspan="2">ई-२</th>
              <th colspan="2">अ-१</th>
              <th colspan="2">अ-२</th>
              <th colspan="2">ब-१</th>
              <th colspan="2">ब-२</th>
              <th colspan="2">क-१</th>
              <th colspan="2">क-२</th>
              <th colspan="2">ड</th>
              <th colspan="2">ई-१</th>
              <th colspan="2">ई-२</th>
            </tr>
            <tr>
  `;

  // Repeat मुले / मुली 18 times (9 grades * 2 terms)
  for (let i = 0; i < 18; i++) {
    html += `<th>मु</th><th>मुली</th>`;
  }
  html += `<th>मु</th><th>मुली</th><th>एकूण</th><th>मु</th><th>मुली</th><th>एकूण</th></tr></thead><tbody>`;

  cls.subjects.forEach((subj, idx) => {
    const sData = summary.subjectGrades[subj];
    let s1BoysTotal = 0, s1GirlsTotal = 0;
    let s2BoysTotal = 0, s2GirlsTotal = 0;

    html += `<tr><td>${idx + 1}</td><td class="text-left"><strong>${subj}</strong></td>`;

    // S1 grades
    summary.gradesList.forEach(g => {
      const b = sData.s1[g].boys;
      const gl = sData.s1[g].girls;
      s1BoysTotal += b;
      s1GirlsTotal += gl;
      html += `<td>${b || 0}</td><td>${gl || 0}</td>`;
    });

    // S2 grades
    summary.gradesList.forEach(g => {
      const b = sData.s2[g].boys;
      const gl = sData.s2[g].girls;
      s2BoysTotal += b;
      s2GirlsTotal += gl;
      html += `<td>${b || 0}</td><td>${gl || 0}</td>`;
    });

    html += `
      <td style="font-weight:700;">${s1BoysTotal}</td>
      <td style="font-weight:700;">${s1GirlsTotal}</td>
      <td style="font-weight:700; color:var(--primary);">${s1BoysTotal + s1GirlsTotal}</td>
      <td style="font-weight:700;">${s2BoysTotal}</td>
      <td style="font-weight:700;">${s2GirlsTotal}</td>
      <td style="font-weight:700; color:var(--primary);">${s2BoysTotal + s2GirlsTotal}</td>
    </tr>`;
  });

  html += `
        </tbody>
      </table>
    </div>

    <!-- Student Attendance Summary Table (निकाल गोषवारा) -->
    <div class="desktop-table-wrap" style="margin-top: 1.5rem; display: flex; justify-content: flex-start;">
      <div style="min-width: 320px; border: 1px solid var(--border); border-radius: 6px; overflow: hidden;">
        <div style="background: #e2e8f0; padding: 0.5rem 1rem; font-weight: 700; color: var(--primary);">
          निकाल गोषवारा विवरण
        </div>
        <table class="data-table" style="width:100%;">
          <thead>
            <tr>
              <th>क्र.</th>
              <th class="text-left">विवरण</th>
              <th>मुले</th>
              <th>मुली</th>
              <th>एकूण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>१</td>
              <td class="text-left"><strong>एकूण पट</strong></td>
              <td>${summary.boys}</td>
              <td>${summary.girls}</td>
              <td style="font-weight:700;">${summary.totalEnrolled}</td>
            </tr>
            <tr>
              <td>२</td>
              <td class="text-left"><strong>परीक्षेस हजर</strong></td>
              <td>${summary.appearedBoys}</td>
              <td>${summary.appearedGirls}</td>
              <td style="font-weight:700; color:#166534;">${summary.appearedTotal}</td>
            </tr>
            <tr>
              <td>३</td>
              <td class="text-left"><strong>परीक्षेस गैरहजर</strong></td>
              <td>${summary.absentBoys}</td>
              <td>${summary.absentGirls}</td>
              <td style="font-weight:700; color:#dc2626;">${summary.absentTotal}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Signatures -->
    <div class="signatures-container">
      <div class="signature-box">
        <div class="signature-line"></div>
        वर्गशिक्षक स्वाक्षरी<br>
        <small>(${teacherName})</small>
      </div>
      <div class="signature-box">
        <div class="signature-line"></div>
        मुख्याध्यापक स्वाक्षरी व शिक्का<br>
        <small>(${appData.schoolInfo.schoolName})</small>
      </div>
    </div>
  </div>`;

  html += buildMobileClassGhoshwaraCardsHtml(cls, summary);
  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 5: शाळा इयत्तानिहाय गोषवारा (CONSOLIDATED SCHOOL GHOSHWARA)
   ========================================================================== */

function renderSchoolGhoshwaraView(container) {
  const activeClasses = getActiveClasses();
  let grandPatBoys = 0, grandPatGirls = 0, grandPatTotal = 0;
  let grandAppBoys = 0, grandAppGirls = 0, grandAppTotal = 0;
  let grandAbsBoys = 0, grandAbsGirls = 0, grandAbsTotal = 0;

  let rowsHtml = '';

  activeClasses.forEach((c, idx) => {
    const cls = appData.classesData[c];
    const summary = calculateClassSummary(c);
    const teacher = cls.teacher || appData.schoolInfo.teachers[c] || '-';

    grandPatBoys += summary.boys;
    grandPatGirls += summary.girls;
    grandPatTotal += summary.totalEnrolled;

    grandAppBoys += summary.appearedBoys;
    grandAppGirls += summary.appearedGirls;
    grandAppTotal += summary.appearedTotal;

    grandAbsBoys += summary.absentBoys;
    grandAbsGirls += summary.absentGirls;
    grandAbsTotal += summary.absentTotal;

    rowsHtml += `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${cls.className}</strong></td>
        <td class="text-left">${teacher}</td>
        <td>${summary.boys}</td>
        <td>${summary.girls}</td>
        <td style="font-weight:700;">${summary.totalEnrolled}</td>
        <td>${summary.appearedBoys}</td>
        <td>${summary.appearedGirls}</td>
        <td style="font-weight:700; color:#166534;">${summary.appearedTotal}</td>
        <td>${summary.absentBoys}</td>
        <td>${summary.absentGirls}</td>
        <td style="font-weight:700; color:#dc2626;">${summary.absentTotal}</td>
        <td>सर्व उत्तीर्ण</td>
      </tr>
    `;
  });

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            🏛️ शाळा इयत्तानिहाय गोषवारा (${getActiveClassesText()})
          </h2>
          <div style="font-size:0.85rem; color:var(--text-muted);">
            शाळेतील चालू वर्ग (${getActiveClassesText()}) एकत्रित पटसंख्या, उपस्थिती व निकाल अहवाल
          </div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-primary" onclick="printDocument('landscape')">
            🖨️ शाळा गोषवारा प्रिंट (A4 Landscape)
          </button>
        </div>
      </div>
    </div>

    <!-- Official Printable Document -->
    <div class="card" style="padding: 1.5rem;">
      <div class="official-header">
        <div style="font-size:1.1rem; color:#475569; font-weight:700;">${appData.schoolInfo.officeName}</div>
        <h2>${appData.schoolInfo.schoolName}</h2>
        <div style="font-size:1.25rem; font-weight:800; color:var(--primary); margin-top:0.3rem;">
          शाळा इयत्तानिहाय गोषवारा (${getActiveClassesText()})
        </div>
        <div class="meta-row">
          <div><strong>युडायझ क्रमांक:</strong> ${appData.schoolInfo.udise}</div>
          <div><strong>शैक्षणिक सत्र:</strong> ${appData.schoolInfo.session}</div>
          <div><strong>तालुका:</strong> ${appData.schoolInfo.taluka} | <strong>जिल्हा:</strong> ${appData.schoolInfo.district}</div>
        </div>
      </div>

      <div class="table-responsive desktop-table-wrap">
        <table class="data-table" id="school-ghoshwara-table" style="font-size: 0.95rem;">
          <thead>
            <tr>
              <th rowspan="2" style="width:40px;">अ.क्र.</th>
              <th rowspan="2" style="width:110px;">इयत्ता</th>
              <th rowspan="2" style="min-width:180px;">वर्गशिक्षकाचे नाव</th>
              <th colspan="3">एकूण पट</th>
              <th colspan="3">परीक्षेस हजर</th>
              <th colspan="3">परीक्षेस गैरहजर</th>
              <th rowspan="2" style="width:100px;">शेरा</th>
            </tr>
            <tr>
              <th>मुले</th>
              <th>मुली</th>
              <th>एकूण</th>
              <th>मुले</th>
              <th>मुली</th>
              <th>एकूण</th>
              <th>मुले</th>
              <th>मुली</th>
              <th>एकूण</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr class="row-totals" style="font-size:1.05rem; background:#e2e8f0 !important;">
              <td colspan="3" style="text-align:right; padding-right:1.5rem;">
                <strong>शाळा एकूण (Grand Total):</strong>
              </td>
              <td><strong>${grandPatBoys}</strong></td>
              <td><strong>${grandPatGirls}</strong></td>
              <td style="color:var(--primary); font-weight:800;">${grandPatTotal}</td>
              <td><strong>${grandAppBoys}</strong></td>
              <td><strong>${grandAppGirls}</strong></td>
              <td style="color:#166534; font-weight:800;">${grandAppTotal}</td>
              <td><strong>${grandAbsBoys}</strong></td>
              <td><strong>${grandAbsGirls}</strong></td>
              <td style="color:#dc2626; font-weight:800;">${grandAbsTotal}</td>
              <td style="font-weight:700; color:#166534;">१००% निकाल</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Signatures -->
      <div class="signatures-container" style="margin-top: 3.5rem;">
        <div class="signature-box">
          <div class="signature-line" style="width: 220px;"></div>
          मुख्याध्यापक स्वाक्षरी व शिक्का<br>
          <small>${appData.schoolInfo.schoolName}</small>
        </div>
        <div class="signature-box">
          <div class="signature-line" style="width: 220px;"></div>
          ${appData.schoolInfo.officerName}<br>
          <small>${appData.schoolInfo.officeName}</small>
        </div>
      </div>
    </div>
  `;

  html += buildMobileSchoolGhoshwaraCardsHtml(activeClasses);
  container.innerHTML = html;
}

/* ==========================================================================
   VIEW 6: विद्यार्थी प्रगती पुस्तक (STUDENT REPORT CARD / PROGRESS CARD)
   ========================================================================== */

function setReportCardFormat(fmt) {
  reportCardFormat = fmt === 'classic' ? 'classic' : 'booklet';
  renderCurrentTab();
}

function setReportCardTheme(theme) {
  reportCardTheme = theme === 'white' ? 'white' : 'yellow';
  renderCurrentTab();
}

function setReportCardBookletPage(pg) {
  reportCardBookletPage = ['both', 'outer', 'inner'].includes(pg) ? pg : 'both';
  renderCurrentTab();
}

function toggleBookletMetaEditor() {
  showBookletMetaEditor = !showBookletMetaEditor;
  renderCurrentTab();
}

function updateStudentBookletField(classNum, roll, field, val) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = (cls.students || []).find(s => s.roll === Number(roll));
  if (!st) return;

  if (field.startsWith('health.')) {
    const key = field.split('.')[1];
    if (!st.health || typeof st.health !== 'object') st.health = {};
    st.health[key] = val;
  } else {
    st[field] = val;
  }
  saveDataToStorage();
}

function toDevanagariDigits(val) {
  const map = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(val === null || val === undefined ? '' : val).replace(/[0-9]/g, d => map[Number(d)]);
}

function parseSessionYears(sessionStr) {
  const m = String(sessionStr || '').match(/(\d{4})\D+(\d{2,4})/);
  if (!m) return ['२०२५', '२०२६'];
  const y1 = m[1];
  const y2 = m[2].length === 2 ? y1.slice(0, 2) + m[2] : m[2];
  return [toDevanagariDigits(y1), toDevanagariDigits(y2)];
}

function getDobDigitBoxesHtml(dobIso) {
  let digits = ['', '', '', '', '', '', '', ''];
  if (dobIso) {
    const m = String(dobIso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      const str = m[3] + m[2] + m[1]; // DDMMYYYY
      digits = str.split('');
    }
  }
  return digits.map(d => `<span>${d ? toDevanagariDigits(d) : '&nbsp;'}</span>`).join('');
}

function calculateAgeFromDob(dobIso) {
  if (!dobIso) return '';
  const m = String(dobIso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const birthYear = Number(m[1]);
  const birthMonth = Number(m[2]) - 1;
  const birthDay = Number(m[3]);
  const now = new Date();
  let age = now.getFullYear() - birthYear;
  const md = now.getMonth() - birthMonth;
  if (md < 0 || (md === 0 && now.getDate() < birthDay)) age--;
  return age >= 0 && age <= 25 ? String(age) : '';
}

function getBookletSubjectRows(cls, student) {
  const subjects = (cls && Array.isArray(cls.subjects)) ? cls.subjects : [];
  const s1 = student.sem1Marks || {};
  const s2 = student.sem2Marks || {};

  function gradeForMatch(matcher) {
    const found = subjects.find(matcher);
    if (!found) return { g1: '-', g2: '-' };
    const m1 = s1[found];
    const m2 = s2[found];
    const g1 = (m1 !== undefined && m1 !== null && m1 !== '' && !isNaN(m1)) ? calculateGrade(Number(m1)) : '-';
    const g2 = (m2 !== undefined && m2 !== null && m2 !== '' && !isNaN(m2)) ? calculateGrade(Number(m2)) : '-';
    return { g1, g2 };
  }

  const defs = [
    { sr: '१', label: 'प्रथम भाषा', match: s => s === 'मराठी' },
    { sr: '२', label: 'द्वितीय भाषा', match: s => s === 'हिंदी' },
    { sr: '३', label: 'तृतीय भाषा', match: s => s === 'इंग्रजी' },
    { sr: '४', label: 'गणित', match: s => s === 'गणित' },
    { sr: '५', label: 'सा. विज्ञान<br>परिसर अभ्यास I', match: s => s === 'विज्ञान' || s.includes('प.अ') || s.includes('पअ') },
    { sr: '६', label: 'सामाजिक शास्त्रे/<br>प. अभ्यास II', match: s => s === 'सा.शास्त्र' || s === 'सामाजिक शास्त्र' },
    { sr: '७', label: 'कला', match: s => s === 'कला' },
    { sr: '८', label: 'कार्यानुभव', match: s => s.includes('कार्या') },
    { sr: '९', label: 'शा. शिक्षण व<br>आरोग्य', match: s => s.includes('शाशि') || s.includes('शारीरिक') }
  ];

  return defs.map(d => {
    const gr = gradeForMatch(d.match);
    return { sr: d.sr, label: d.label, g1: gr.g1, g2: gr.g2 };
  });
}

function generateBookletOuterSpreadHtml(cls, student, theme = 'yellow') {
  const wd = getMonthlyWorkingDays(cls);
  const att = getStudentMonthlyAttendance(student);
  const [y1, y2] = parseSessionYears(appData.schoolInfo.session);
  const info = appData.schoolInfo;
  const h = (student.health && typeof student.health === 'object') ? student.health : {};
  const age = calculateAgeFromDob(student.dob);
  const classShort = String(cls.className || '').replace('इयत्ता ', '');
  const rollDisp = toDevanagariDigits(String(student.roll).padStart(2, '0'));
  const themeCls = theme === 'white' ? 'bk-theme-white' : 'bk-theme-yellow';

  const mHead = ATTENDANCE_MONTHS.map(m => `<th>${m.short}</th>`).join('');
  const wdCells = ATTENDANCE_MONTHS.map(m => {
    const v = wd[m.key];
    return `<td class="bk-num">${v !== undefined && v !== '' ? toDevanagariDigits(v) : ''}</td>`;
  }).join('');
  const attCells = ATTENDANCE_MONTHS.map(m => {
    const v = att[m.key];
    return `<td class="bk-num">${v !== undefined && v !== '' ? toDevanagariDigits(v) : ''}</td>`;
  }).join('');

  return `
    <div class="bk-spread ${themeCls} bk-outer-spread">
      <!-- LEFT HALF: ATTENDANCE + OFFICIAL GRADE TABLE + PARENT INSTRUCTIONS -->
      <div class="bk-half">
        <div class="bk-panel-box">
          <div class="bk-section-title">-: उपस्थिती :-</div>
          <table class="bk-table bk-att-table">
            <thead>
              <tr>
                <th class="bk-lbl-col">महिना</th>
                ${mHead}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="bk-lbl-col">कामाचे<br>दिवस</td>
                ${wdCells}
              </tr>
              <tr>
                <td class="bk-lbl-col">हजर<br>दिवस</td>
                ${attCells}
              </tr>
              <tr>
                <td class="bk-lbl-col">वर्ग<br>शिक्षक<br>स्वाक्षरी</td>
                <td colspan="6" class="bk-sig-cell"><small>प्रथम सत्र</small></td>
                <td colspan="6" class="bk-sig-cell"><small>द्वितीय सत्र</small></td>
              </tr>
              <tr>
                <td class="bk-lbl-col">पालक<br>स्वाक्षरी</td>
                <td colspan="6" class="bk-sig-cell"></td>
                <td colspan="6" class="bk-sig-cell"></td>
              </tr>
              <tr>
                <td class="bk-lbl-col">मुख्या.<br>स्वाक्षरी</td>
                <td colspan="6" class="bk-sig-cell">मुख्याध्यापक<br><small>${escapeHtml(info.schoolName)}</small></td>
                <td colspan="6" class="bk-sig-cell">मुख्याध्यापक<br><small>${escapeHtml(info.schoolName)}</small></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="bk-panel-box">
          <div class="bk-section-title">-: श्रेणी तक्ता :-</div>
          <table class="bk-table bk-grade-table">
            <thead>
              <tr>
                <th style="width:14%;">गुणांचे<br>वर्गांतर</th>
                <th>९१%<br>ते<br>१००%</th><th>८१%<br>ते<br>९०%</th><th>७१%<br>ते<br>८०%</th>
                <th>६१%<br>ते<br>७०%</th><th>५१%<br>ते<br>६०%</th><th>४१%<br>ते<br>५०%</th>
                <th>३१%<br>ते<br>४०%</th><th>२१%<br>ते<br>३०%</th><th>२०% व<br>त्यापेक्षा<br>कमी</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:800;">श्रेणी</td>
                <td><strong>अ-१</strong></td><td><strong>अ-२</strong></td><td><strong>ब-१</strong></td>
                <td><strong>ब-२</strong></td><td><strong>क-१</strong></td><td><strong>क-२</strong></td>
                <td><strong>ड</strong></td><td><strong>ई-१</strong></td><td><strong>ई-२</strong></td>
              </tr>
            </tbody>
          </table>
          <div class="bk-grade-note">* शासन निर्णय क्र. पीआरई/२०१०/(प्र.क्र.१३६)/प्राशि-५, दि. २० ऑगस्ट २०१० अनुसार</div>
        </div>

        <div class="bk-panel-box bk-parent-notes">
          <div class="bk-section-title">-: पालकांसाठी सूचना :-</div>
          <ol>
            <li>आपल्या पाल्यांच्या प्रगतीसाठी शाळेस सहकार्य करा. शाळेची व शिक्षकांशी पाल्याच्या प्रगतीच्या दृष्टिने संपर्क ठेवा / शिक्षकांशी बोला.</li>
            <li>शाळेतील सूचना, कार्यक्रम, अभ्यास याविषयी दररोज माहिती घ्या.</li>
            <li>पाल्यांस आवडीचा छंद, खेळ व आरोग्य विषयक चांगल्या सवयीसाठी प्रेरणा द्या.</li>
            <li>पाल्यांस नियमित शाळेत पाठवा, दररोज थोडा वेळ अभ्यासाला बसवा.</li>
          </ol>
          <div class="bk-footer-note">सॉफ्टवेअर निर्मिती: ${escapeHtml(info.creatorName)} (${escapeHtml(info.creatorContact)})</div>
        </div>
      </div>

      <!-- RIGHT HALF: FRONT COVER + STUDENT PROFILE + HEALTH -->
      <div class="bk-half">
        <div class="bk-mottos">
          <span>।। विद्या विनयेन शोभते ।।</span>
          <span>।। तमसो मां ज्योतिर्गमय ।।</span>
        </div>

        <div class="bk-emblem-row">
          <div class="bk-stamp-circle">
            ${escapeHtml(info.schoolName || 'शाळेचा शिक्का')}
          </div>
          <div class="bk-logo-wrap">
            <img src="saraswati-logo.png?v=20261231g" alt="सरस्वती माता" class="bk-saraswati-logo">
          </div>
        </div>

        <div class="bk-cover-title">विद्यार्थी प्रगतीपत्रक</div>

        <div class="bk-year-row">
          <span>सन</span>
          <div class="bk-year-pill">${y1}</div>
          <span>–</span>
          <div class="bk-year-pill">${y2}</div>
        </div>

        <div class="bk-school-box">
          ${escapeHtml(info.schoolName)}
          <small>ता. ${escapeHtml(info.taluka)} | जि. ${escapeHtml(info.district)} | UDISE: ${escapeHtml(info.udise)}</small>
        </div>

        <div class="bk-profile-fields">
          <div class="bk-pf-row">
            <span>विद्यार्थ्याचे नांव</span>
            <span class="bk-pf-val">${escapeHtml(student.name)}</span>
            <span class="bk-roll-lbl">हजेरी<br>क्रमांक</span>
            <span class="bk-pf-box">${rollDisp}</span>
          </div>
          <div class="bk-pf-row">
            <span>इयत्ता</span>
            <span class="bk-pf-box" style="min-width:56px;">${escapeHtml(classShort)}</span>
            <span>तुकडी</span>
            <span class="bk-pf-box" style="min-width:34px;">${escapeHtml(student.section || '')}</span>
            <span>रजि. क्रमांक</span>
            <span class="bk-pf-box" style="flex:1;">${escapeHtml(student.grNo || '')}</span>
          </div>
          <div class="bk-pf-row">
            <span>वडिलांचे नांव</span>
            <span class="bk-pf-val">${escapeHtml(student.fatherName || '')}</span>
            <span>व्यवसाय</span>
            <span class="bk-pf-val" style="flex:0.65;">${escapeHtml(student.fatherOccupation || '')}</span>
          </div>
          <div class="bk-pf-row">
            <span>आईचे नांव</span>
            <span class="bk-pf-val">${escapeHtml(student.motherName || '')}</span>
            <span>व्यवसाय</span>
            <span class="bk-pf-val" style="flex:0.65;">${escapeHtml(student.motherOccupation || '')}</span>
          </div>
          <div class="bk-pf-row">
            <span>मातृभाषा</span>
            <span class="bk-pf-val">${escapeHtml(student.motherTongue || 'मराठी')}</span>
            <span>माध्यम</span>
            <span class="bk-pf-val" style="flex:0.65;">${escapeHtml(student.medium || 'मराठी')}</span>
          </div>
          <div class="bk-pf-row">
            <span>जन्म दिनांक</span>
            <span class="bk-dob-boxes">${getDobDigitBoxesHtml(student.dob)}</span>
            <span style="margin-left:auto;">वय</span>
            <span class="bk-pf-box" style="min-width:38px;">${age ? toDevanagariDigits(age) : ''}</span>
          </div>
          <div class="bk-pf-row">
            <span>पत्ता</span>
            <span class="bk-pf-val">${escapeHtml(student.address || '')}</span>
          </div>
          <div class="bk-pf-row">
            <span>PEN ID:</span>
            <span class="bk-pf-val" style="flex:0.8;">${escapeHtml(student.pen || '-')}</span>
            <span style="margin-left:6px;">दूरध्वनी क्र.</span>
            <span class="bk-pf-val" style="flex:0.75;">${escapeHtml(student.phone || '')}</span>
          </div>
        </div>

        <div class="bk-panel-box" style="margin-top:auto;">
          <table class="bk-table bk-health-table">
            <thead>
              <tr><th colspan="3" style="font-size:0.84rem;">★ आरोग्यविषयक माहिती ★</th></tr>
              <tr>
                <th style="width:34%;"></th>
                <th style="width:33%;">★ प्रथम सत्र ★</th>
                <th style="width:33%;">★ द्वितीय सत्र ★</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="text-align:left; padding-left:6px;">वजन (कि.ग्रॅम)</td>
                <td>${h.w1 ? escapeHtml(h.w1) + ' kg' : ''}</td>
                <td>${h.w2 ? escapeHtml(h.w2) + ' kg' : ''}</td>
              </tr>
              <tr>
                <td style="text-align:left; padding-left:6px;">उंची (सें.मी.)</td>
                <td>${h.h1 ? escapeHtml(h.h1) + ' cm' : ''}</td>
                <td>${h.h2 ? escapeHtml(h.h2) + ' cm' : ''}</td>
              </tr>${student.bloodGroup ? `
              <tr>
                <td style="text-align:left; padding-left:6px;">रक्तगट (Blood Group)</td>
                <td colspan="2" style="font-weight:700;">${escapeHtml(student.bloodGroup)}</td>
              </tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function generateBookletInnerTermHtml(cls, student, sem) {
  const rows = getBookletSubjectRows(cls, student);
  const desc = getStudentDescriptiveEntry(student, sem);
  const rollDisp = toDevanagariDigits(String(student.roll).padStart(2, '0'));
  const title = sem === 1 ? 'प्रथम सत्र<br>प्रगतीपत्रक' : 'द्वितीय सत्र<br>प्रगतीपत्रक';
  const gradeColHead = sem === 1 ? 'प्रथम सत्र<br>श्रेणी' : 'द्वितीय सत्र<br>श्रेणी';
  const gVal = r => sem === 1 ? r.g1 : r.g2;

  return `
    <div class="bk-half">
      <div class="bk-term-sheet">
        <div class="bk-term-head">
          <div class="bk-term-title">${title}</div>
          <div><small>विद्यार्थ्याचे नाव</small><strong>${escapeHtml(student.name)}</strong></div>
          <div><small>हजेरी क्र.</small><span class="bk-roll-chip">${rollDisp}</span></div>
        </div>
        <table class="bk-inner-table">
          <thead>
            <tr>
              <th style="width:8%;">अ.<br>क्र.</th>
              <th style="width:24%;">विषय</th>
              <th style="width:14%;">${gradeColHead}</th>
              <th style="width:54%;">वर्णनात्मक नोंदी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="bk-sr">${rows[0].sr}</td><td class="bk-subj">${rows[0].label}</td><td class="bk-grd">${gVal(rows[0])}</td>
              <td rowspan="3" class="bk-desc-cell">
                <span class="bk-desc-badge">विशेष प्रगती</span>
                <div class="bk-desc-lines">${escapeHtml(desc.specialProgress || '')}</div>
              </td>
            </tr>
            <tr><td class="bk-sr">${rows[1].sr}</td><td class="bk-subj">${rows[1].label}</td><td class="bk-grd">${gVal(rows[1])}</td></tr>
            <tr><td class="bk-sr">${rows[2].sr}</td><td class="bk-subj">${rows[2].label}</td><td class="bk-grd">${gVal(rows[2])}</td></tr>
            <tr>
              <td class="bk-sr">${rows[3].sr}</td><td class="bk-subj">${rows[3].label}</td><td class="bk-grd">${gVal(rows[3])}</td>
              <td rowspan="3" class="bk-desc-cell">
                <span class="bk-desc-badge">आवड / छंद</span>
                <div class="bk-desc-lines">${escapeHtml(desc.hobby || '')}</div>
              </td>
            </tr>
            <tr><td class="bk-sr">${rows[4].sr}</td><td class="bk-subj">${rows[4].label}</td><td class="bk-grd">${gVal(rows[4])}</td></tr>
            <tr><td class="bk-sr">${rows[5].sr}</td><td class="bk-subj">${rows[5].label}</td><td class="bk-grd">${gVal(rows[5])}</td></tr>
            <tr>
              <td class="bk-sr">${rows[6].sr}</td><td class="bk-subj">${rows[6].label}</td><td class="bk-grd">${gVal(rows[6])}</td>
              <td rowspan="3" class="bk-desc-cell">
                <span class="bk-desc-badge">सुधारणा आवश्यक</span>
                <div class="bk-desc-lines">${escapeHtml(desc.improvementNeeded || '')}</div>
              </td>
            </tr>
            <tr><td class="bk-sr">${rows[7].sr}</td><td class="bk-subj">${rows[7].label}</td><td class="bk-grd">${gVal(rows[7])}</td></tr>
            <tr><td class="bk-sr">${rows[8].sr}</td><td class="bk-subj">${rows[8].label}</td><td class="bk-grd">${gVal(rows[8])}</td></tr>
          </tbody>
        </table>
        <div class="bk-sig-row">
          <div>स्वाक्षरी</div>
          <div>✍ वर्गशिक्षक</div>
          <div>✍ मुख्याध्यापक</div>
          <div>✍ पालक</div>
        </div>
      </div>
    </div>
  `;
}

function generateBookletInnerSpreadHtml(cls, student, theme = 'yellow') {
  const themeCls = theme === 'white' ? 'bk-theme-white' : 'bk-theme-yellow';
  return `
    <div class="bk-spread ${themeCls} bk-inner-spread">
      ${generateBookletInnerTermHtml(cls, student, 1)}
      ${generateBookletInnerTermHtml(cls, student, 2)}
    </div>
  `;
}

function buildBookletMetaEditorHtml(cls, student) {
  const h = (student.health && typeof student.health === 'object') ? student.health : {};
  return `
    <div class="card no-print" style="background:#f8fafc; border:1.5px solid #93c5fd; margin-bottom:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
        <h3 style="font-size:1.02rem; color:var(--primary); margin:0;">✏️ पुस्तिका तपशील भरा — ${escapeHtml(student.name)} (हजेरी क्र. ${student.roll})</h3>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="switchTab('hajeri', ${cls.classNum})">📅 हजेरी टॅबमध्ये जा</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="switchTab('descriptive-records', ${cls.classNum})">📒 दैनिक नोंदी टॅबमध्ये जा</button>
          <button type="button" class="btn btn-success btn-sm" onclick="saveAllMarks(); renderCurrentTab();">💾 सेव्ह व प्रिव्ह्यू अपडेट</button>
        </div>
      </div>
      <div class="form-row" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));">
        <div class="form-group"><label>वजन प्रथम सत्र (kg)</label><input type="text" class="form-control" value="${escapeHtml(h.w1 || '')}" placeholder="उदा. 23" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'health.w1', this.value)"></div>
        <div class="form-group"><label>उंची प्रथम सत्र (cm)</label><input type="text" class="form-control" value="${escapeHtml(h.h1 || '')}" placeholder="उदा. 131" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'health.h1', this.value)"></div>
        <div class="form-group"><label>वजन द्वितीय सत्र (kg)</label><input type="text" class="form-control" value="${escapeHtml(h.w2 || '')}" placeholder="उदा. 23.5" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'health.w2', this.value)"></div>
        <div class="form-group"><label>उंची द्वितीय सत्र (cm)</label><input type="text" class="form-control" value="${escapeHtml(h.h2 || '')}" placeholder="उदा. 133" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'health.h2', this.value)"></div>
      </div>
      <div class="form-row" style="grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));">
        <div class="form-group"><label>वडिलांचा व्यवसाय</label><input type="text" class="form-control" value="${escapeHtml(student.fatherOccupation || '')}" placeholder="उदा. शेती" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'fatherOccupation', this.value)"></div>
        <div class="form-group"><label>आईचा व्यवसाय</label><input type="text" class="form-control" value="${escapeHtml(student.motherOccupation || '')}" placeholder="उदा. गृहिणी" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'motherOccupation', this.value)"></div>
        <div class="form-group"><label>मातृभाषा</label><input type="text" class="form-control" value="${escapeHtml(student.motherTongue || 'मराठी')}" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'motherTongue', this.value)"></div>
        <div class="form-group"><label>माध्यम</label><input type="text" class="form-control" value="${escapeHtml(student.medium || 'मराठी')}" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'medium', this.value)"></div>
      </div>
      <div class="form-row" style="grid-template-columns: 2fr 1fr 1fr;">
        <div class="form-group"><label>पत्ता</label><input type="text" class="form-control" value="${escapeHtml(student.address || '')}" placeholder="मु. पोस्ट, ता., जि." oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'address', this.value)"></div>
        <div class="form-group"><label>दूरध्वनी क्र.</label><input type="tel" inputmode="tel" class="form-control" value="${escapeHtml(student.phone || '')}" placeholder="मोबाईल नंबर" oninput="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'phone', this.value)"></div>
        <div class="form-group"><label>ब्लड ग्रुप</label>
          <select class="form-control" onchange="updateStudentBookletField(${cls.classNum}, ${student.roll}, 'bloodGroup', this.value)">
            ${['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => `<option value="${bg}" ${(student.bloodGroup || '') === bg ? 'selected' : ''}>${bg || '-- निवडा --'}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
  `;
}

function renderReportCardView(container) {
  const activeClasses = getActiveClasses();
  if (!activeClasses.includes(currentSelectedClass)) {
    currentSelectedClass = activeClasses[0] || 1;
  }
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const students = cls.students || [];
  if (currentSelectedStudentRoll === null && students.length > 0) {
    currentSelectedStudentRoll = students[0].roll;
  }
  if (students.length > 0 && !students.some(s => s.roll === currentSelectedStudentRoll)) {
    currentSelectedStudentRoll = students[0].roll;
  }

  const isBooklet = reportCardFormat === 'booklet';
  const printMode = isBooklet ? 'landscape' : 'portrait';

  let html = `
    <div class="card no-print">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--primary);">
            🎖️ विद्यार्थी प्रगती पुस्तक (Student Progress Report Card)
          </h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            पुस्तिका दुमड फॉरमॅट (A4 Landscape Back-to-Back) किंवा क्लासिक १-पान (A4 Portrait)
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${isBooklet && students.length > 0 ? `
            <button class="btn btn-secondary btn-sm" onclick="toggleBookletMetaEditor()">
              ${showBookletMetaEditor ? '▲ तपशील बंद करा' : '✏️ पुस्तिका तपशील भरा'}
            </button>
          ` : ''}
          <button class="btn btn-primary btn-sm" onclick="printDocument('${printMode}')">
            🖨️ हे प्रगतीपत्रक प्रिंट (${isBooklet ? 'A4 Landscape' : 'A4 Portrait'})
          </button>
          <button class="btn btn-warning btn-sm" onclick="bulkPrintAllReportCards(${currentSelectedClass})">
            🖨️ वर्गातील सर्व प्रिंट करा
          </button>
        </div>
      </div>

      <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap; margin-bottom:0.65rem;">
        <div class="cce-mode-switcher">
          <button type="button" class="${isBooklet ? 'active' : ''}" onclick="setReportCardFormat('booklet')">📘 पुस्तिका (२-पान दुमड)</button>
          <button type="button" class="${!isBooklet ? 'active' : ''}" onclick="setReportCardFormat('classic')">📄 क्लासिक (१-पान)</button>
        </div>
        ${isBooklet ? `
          <div class="cce-mode-switcher">
            <button type="button" class="${reportCardTheme === 'yellow' ? 'active' : ''}" onclick="setReportCardTheme('yellow')">🟡 पिवळा लूक</button>
            <button type="button" class="${reportCardTheme === 'white' ? 'active' : ''}" onclick="setReportCardTheme('white')">⚪ पांढरा प्रिंट</button>
          </div>
          <div class="cce-mode-switcher">
            <button type="button" class="${reportCardBookletPage === 'both' ? 'active' : ''}" onclick="setReportCardBookletPage('both')">दोन्ही पृष्ठे</button>
            <button type="button" class="${reportCardBookletPage === 'outer' ? 'active' : ''}" onclick="setReportCardBookletPage('outer')">पृष्ठ १ (बाहेरील)</button>
            <button type="button" class="${reportCardBookletPage === 'inner' ? 'active' : ''}" onclick="setReportCardBookletPage('inner')">पृष्ठ २ (आतील)</button>
          </div>
        ` : ''}
      </div>

      <div style="display:flex; gap:1rem; align-items:center; flex-wrap:wrap;">
        <div>
          <label style="font-weight:600; font-size:0.85rem; margin-right:0.3rem;">इयत्ता निवडा:</label>
          <select class="form-control" style="width:auto; display:inline-block;" onchange="changeClassForReportCard(this.value)">
            ${activeClasses.map(c => `<option value="${c}" ${c === currentSelectedClass ? 'selected' : ''}>${appData.classesData[c].className}</option>`).join('')}
          </select>
        </div>
        <div>
          <label style="font-weight:600; font-size:0.85rem; margin-right:0.3rem;">विद्यार्थी निवडा:</label>
          <select class="form-control" style="width:auto; display:inline-block;" onchange="changeStudentForReportCard(this.value)">
            ${students.length === 0
              ? `<option value="">विद्यार्थी उपलब्ध नाहीत</option>`
              : students.map(st => `<option value="${st.roll}" ${st.roll === currentSelectedStudentRoll ? 'selected' : ''}>${st.roll}. ${escapeHtml(st.name)} (${st.gender})</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
  `;

  if (students.length === 0) {
    html += `
      <div class="card" style="text-align:center; padding:3rem;">
        <h3>या वर्गात कोणतेही विद्यार्थी उपलब्ध नाहीत.</h3>
        <p style="color:var(--text-muted); margin-top:0.5rem;">कृपया विद्यार्थी यादी मेनूमध्ये जाऊन विद्यार्थी जोडा.</p>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  const student = students.find(s => s.roll === currentSelectedStudentRoll) || students[0];
  if (isBooklet) {
    if (showBookletMetaEditor) {
      html += buildBookletMetaEditorHtml(cls, student);
    }
    html += `<div class="bk-preview-wrap">`;
    if (reportCardBookletPage === 'both' || reportCardBookletPage === 'outer') {
      html += generateBookletOuterSpreadHtml(cls, student, reportCardTheme);
    }
    if (reportCardBookletPage === 'both' || reportCardBookletPage === 'inner') {
      html += generateBookletInnerSpreadHtml(cls, student, reportCardTheme);
    }
    html += `</div>`;
  } else {
    html += generateSingleReportCardHtml(cls, student);
  }

  container.innerHTML = html;
}

function generateSingleReportCardHtml(cls, student) {
  const teacherName = cls.teacher || appData.schoolInfo.teachers[cls.classNum] || '';
  const res = calculateStudentResults(student, cls.subjects);
  const attPct = cls.workingDays > 0 && student.presentDays ? ((student.presentDays / cls.workingDays) * 100).toFixed(1) : '0';

  let subRows = '';
  cls.subjects.forEach((subj, idx) => {
    const m1 = student.sem1Marks ? student.sem1Marks[subj] : '-';
    const g1 = res.s1Grades[subj] || ' ';
    const m2 = student.sem2Marks ? student.sem2Marks[subj] : '-';
    const g2 = res.s2Grades[subj] || ' ';
    const avg = (m1 !== '-' && m2 !== '-' && m1 !== null && m2 !== null) ? Math.round((Number(m1) + Number(m2)) / 2) : '-';
    const fGrade = avg !== '-' ? calculateGrade(avg) : ' ';

    subRows += `
      <tr>
        <td>${idx + 1}</td>
        <td class="text-left"><strong>${subj}</strong></td>
        <td>100</td>
        <td>${m1 !== null ? m1 : '-'}</td>
        <td><span class="${getGradeBadgeClass(g1)}">${g1}</span></td>
        <td>100</td>
        <td>${m2 !== null ? m2 : '-'}</td>
        <td><span class="${getGradeBadgeClass(g2)}">${g2}</span></td>
        <td><strong>${avg}</strong></td>
        <td><span class="${getGradeBadgeClass(fGrade)}">${fGrade}</span></td>
      </tr>
    `;
  });

  return `
    <div class="report-card-container">
      <div class="report-card-banner">
        <div style="font-size:0.95rem; color:#475569; font-weight:700;">${appData.schoolInfo.officeName}</div>
        <h2>${appData.schoolInfo.schoolName}</h2>
        <div style="font-size:1.15rem; font-weight:800; color:#1e3a8a; margin-top:0.2rem;">
          वार्षिक प्रगती पुस्तक / गुणपत्रिका (सत्र: ${appData.schoolInfo.session})
        </div>
      </div>

      <div class="student-meta-grid">
        <div><strong>विद्यार्थ्याचे नाव:</strong> ${escapeHtml(student.name)}</div>
        <div><strong>हजेरी क्रमांक:</strong> ${student.roll}</div>
        <div><strong>PEN ID:</strong> ${student.pen ? escapeHtml(student.pen) : '-'}</div>
        <div><strong>इयत्ता:</strong> ${cls.className}${student.section ? ` (${escapeHtml(student.section)})` : ''}</div>
        <div><strong>लिंग:</strong> ${student.gender}</div>
        ${student.motherName ? `<div><strong>आईचे नाव:</strong> ${escapeHtml(student.motherName)}</div>` : `<div><strong>युडायझ क्र.:</strong> ${appData.schoolInfo.udise}</div>`}
        ${student.motherName ? `<div><strong>युडायझ क्र.:</strong> ${appData.schoolInfo.udise}</div>` : `<div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>`}
        ${student.motherName ? `<div><strong>वर्गशिक्षक:</strong> ${teacherName}</div>` : `<div><strong>एकूण कामाचे दिवस:</strong> ${cls.workingDays}</div>`}
        ${student.motherName ? `<div><strong>एकूण कामाचे दिवस:</strong> ${cls.workingDays}</div>` : `<div><strong>विद्यार्थी हजर दिवस:</strong> ${student.presentDays || 0} (${attPct}%)</div>`}
        ${student.motherName ? `<div><strong>विद्यार्थी हजर दिवस:</strong> ${student.presentDays || 0} (${attPct}%)</div>` : (student.socialCategory ? `<div><strong>प्रवर्ग:</strong> ${escapeHtml(student.socialCategory)}</div>` : '')}
        ${student.dob ? `<div><strong>जन्म दिनांक:</strong> ${escapeHtml(formatDobDisplay(student.dob))}</div>` : ''}
        ${student.grNo ? `<div><strong>ज.रजि.क्र. (G.R.No.):</strong> ${escapeHtml(student.grNo)}</div>` : ''}
      </div>

      <div class="table-responsive" style="margin-bottom:1rem;">
        <table class="data-table">
          <thead>
            <tr>
              <th rowspan="2">अ.क्र.</th>
              <th rowspan="2" class="text-left">विषय</th>
              <th colspan="3">प्रथम सत्र</th>
              <th colspan="3">द्वितीय सत्र</th>
              <th colspan="2">वार्षिक निकाल</th>
            </tr>
            <tr>
              <th>कमाल</th>
              <th>प्राप्त</th>
              <th>श्रेणी</th>
              <th>कमाल</th>
              <th>प्राप्त</th>
              <th>श्रेणी</th>
              <th>सरासरी</th>
              <th>अंतिम श्रेणी</th>
            </tr>
          </thead>
          <tbody>
            ${subRows}
            <tr class="row-totals" style="font-size:0.95rem;">
              <td colspan="2" class="text-left"><strong>एकूण गुण:</strong></td>
              <td><strong>${cls.maxMarks}</strong></td>
              <td><strong>${res.s1Total}</strong></td>
              <td>-</td>
              <td><strong>${cls.maxMarks}</strong></td>
              <td><strong>${res.s2Total}</strong></td>
              <td>-</td>
              <td style="color:var(--primary); font-weight:800;">${res.annualAvg}</td>
              <td><span class="${getGradeBadgeClass(res.overallGrade)}">${res.overallGrade}</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Result Summary Footer -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem; margin-bottom:1.5rem; background:#f1f5f9; padding:0.8rem 1rem; border-radius:6px; border:1px solid var(--border);">
        <div>
          <div><strong>वार्षिक टक्केवारी:</strong> <span style="font-size:1.15rem; font-weight:800; color:var(--primary);">${res.percentage}%</span></div>
          <div style="margin-top:0.2rem;"><strong>अंतिम निकाल श्रेणी:</strong> <span class="${getGradeBadgeClass(res.overallGrade)}" style="font-size:0.95rem;">${res.overallGrade}</span></div>
        </div>
        <div>
          <div><strong>निकाल शेरा:</strong> <span style="font-weight:700; color:#166534;">${res.resultStatus}</span></div>
          <div style="margin-top:0.2rem;"><strong>विशेष प्रगती / छंद:</strong> ${escapeHtml(getReportCardHobbySummary(student))}</div>
        </div>
      </div>

      <!-- Signatures -->
      <div class="signatures-container" style="margin-top: 2rem;">
        <div class="signature-box">
          <div class="signature-line"></div>
          पालकाची स्वाक्षरी
        </div>
        <div class="signature-box">
          <div class="signature-line"></div>
          वर्गशिक्षक स्वाक्षरी<br>
          <small>(${teacherName})</small>
        </div>
        <div class="signature-box">
          <div class="signature-line"></div>
          मुख्याध्यापक स्वाक्षरी व शिक्का<br>
          <small>(${appData.schoolInfo.schoolName})</small>
        </div>
      </div>

      <div style="text-align:center; font-size:0.75rem; color:#94a3b8; margin-top:1.5rem; border-top:1px dashed #cbd5e1; padding-top:0.5rem;">
        सॉफ्टवेअर संकल्पना व निर्मिती: <strong>${appData.schoolInfo.creatorName}</strong> (${appData.schoolInfo.creatorContact})
      </div>
    </div>
  `;
}

function changeClassForReportCard(val) {
  currentSelectedClass = Number(val);
  const cls = appData.classesData[currentSelectedClass];
  if (cls && cls.students.length > 0) {
    currentSelectedStudentRoll = cls.students[0].roll;
  } else {
    currentSelectedStudentRoll = null;
  }
  renderReportCardView(document.getElementById('tab-container'));
}

function changeStudentForReportCard(val) {
  currentSelectedStudentRoll = Number(val);
  renderReportCardView(document.getElementById('tab-container'));
}

function openStudentReportCard(classNum, roll) {
  currentSelectedClass = Number(classNum);
  currentSelectedStudentRoll = Number(roll);
  switchTab('report-card');
}

function bulkPrintAllReportCards(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }

  const isBooklet = reportCardFormat === 'booklet';
  const printMode = isBooklet ? 'landscape' : 'portrait';
  const container = document.getElementById('tab-container');
  let fullHtml = `
    <div class="no-print" style="margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <button class="btn btn-secondary" onclick="renderReportCardView(document.getElementById('tab-container'))">
        ⬅️ मागे जा
      </button>
      <div style="font-size:0.88rem; color:var(--text-muted); font-weight:600;">
        ${isBooklet ? `पुस्तिका प्रिव्ह्यू (A4 Landscape Duplex — ${cls.students.length * 2} पृष्ठे)` : `क्लासिक १-पान प्रिव्ह्यू (A4 Portrait — ${cls.students.length} पृष्ठे)`}
      </div>
      <button class="btn btn-primary" onclick="printDocument('${printMode}')">
        🖨️ सर्व ${cls.students.length} प्रगती पुस्तके प्रिंट करा (${isBooklet ? 'A4 Landscape' : 'A4 Portrait'})
      </button>
    </div>
  `;

  if (isBooklet) {
    fullHtml += `<div class="bk-preview-wrap">`;
    cls.students.forEach(st => {
      if (reportCardBookletPage === 'both' || reportCardBookletPage === 'outer') {
        fullHtml += generateBookletOuterSpreadHtml(cls, st, reportCardTheme);
      }
      if (reportCardBookletPage === 'both' || reportCardBookletPage === 'inner') {
        fullHtml += generateBookletInnerSpreadHtml(cls, st, reportCardTheme);
      }
    });
    fullHtml += `</div>`;
  } else {
    cls.students.forEach(st => {
      fullHtml += generateSingleReportCardHtml(cls, st);
    });
  }

  container.innerHTML = fullHtml;
  applyPrintOrientation(printMode);
}

/* ==========================================================================
   MULTI-YEAR ACADEMIC ARCHIVE & PLAN-B STUDENT PROMOTION (1->2 ... 7->8, 8->Graduated)
   ========================================================================== */

function normalizeSessionLabel(str) {
  const s = String(str || '').trim();
  const m = s.match(/^(\d{4})\s*[-–/]\s*(\d{2,4})$/);
  if (!m) return s;
  const y1 = Number(m[1]);
  const y2 = m[2].length === 4 ? m[2].slice(-2) : m[2];
  return `${y1}-${y2}`;
}

function getNextAcademicSession(currentSession) {
  const m = String(currentSession || '').trim().match(/^(\d{4})\s*[-–/]\s*(\d{2,4})$/);
  if (!m) return '2027-28';
  const y1 = Number(m[1]) + 1;
  const y2 = String(y1 + 1).slice(-2);
  return `${y1}-${y2}`;
}

function ensureYearlyArchives() {
  if (!appData.yearlyArchives || typeof appData.yearlyArchives !== 'object' || Array.isArray(appData.yearlyArchives)) {
    appData.yearlyArchives = {};
  }
  return appData.yearlyArchives;
}

function countStudentsInClassesData(classesData) {
  let total = 0;
  if (!classesData || typeof classesData !== 'object') return 0;
  for (let c = 1; c <= 8; c++) {
    const cls = classesData[c];
    if (cls && Array.isArray(cls.students)) total += cls.students.length;
  }
  return total;
}

function snapshotCurrentYear(extraGraduated = null) {
  const info = appData.schoolInfo || {};
  const year = normalizeSessionLabel(info.session || '2026-27') || '2026-27';
  const archives = ensureYearlyArchives();
  const existingGrad = (archives[year] && Array.isArray(archives[year].graduatedStudents))
    ? archives[year].graduatedStudents
    : [];

  archives[year] = {
    session: year,
    archivedAt: Date.now(),
    teachers: JSON.parse(JSON.stringify(info.teachers || {})),
    workingDays: JSON.parse(JSON.stringify(info.workingDays || {})),
    activeClasses: Array.isArray(info.activeClasses) ? info.activeClasses.slice() : [1, 2, 3, 4, 5, 6, 7, 8],
    classSubjectConfigs: JSON.parse(JSON.stringify(appData.classSubjectConfigs || {})),
    cceToolConfigs: JSON.parse(JSON.stringify(appData.cceToolConfigs || {})),
    cceSubjectConfigs: JSON.parse(JSON.stringify(appData.cceSubjectConfigs || {})),
    classesData: JSON.parse(JSON.stringify(appData.classesData || {})),
    graduatedStudents: extraGraduated ? JSON.parse(JSON.stringify(extraGraduated)) : existingGrad
  };
  return archives[year];
}

function getAllAcademicYearsSorted() {
  const archives = ensureYearlyArchives();
  const current = normalizeSessionLabel(appData.schoolInfo && appData.schoolInfo.session || '2026-27') || '2026-27';
  const set = new Set(Object.keys(archives));
  set.add(current);
  return Array.from(set).sort();
}

function cloneStudentProfileForPromotion(st, newRoll) {
  return {
    roll: newRoll,
    name: st.name || '',
    gender: st.gender || 'मुलगा',
    pen: st.pen || '',
    section: st.section || '',
    fatherName: st.fatherName || '',
    motherName: st.motherName || '',
    fatherOccupation: st.fatherOccupation || '',
    motherOccupation: st.motherOccupation || '',
    motherTongue: st.motherTongue || '',
    medium: st.medium || '',
    address: st.address || '',
    phone: st.phone || '',
    bloodGroup: st.bloodGroup || '',
    socialCategory: st.socialCategory || '',
    stateCode: st.stateCode || '',
    apaarId: st.apaarId || '',
    grNo: st.grNo || '',
    dob: st.dob || '',
    // Year-specific fields cleanly reset for the new academic year
    presentDays: 0,
    monthlyAttendance: {},
    health: {},
    sem1Marks: {},
    sem2Marks: {},
    cceMarks: {},
    descriptiveRecords: {}
  };
}

function buildPromotionPreviewSummary() {
  const lines = [];
  let totalPromoted = 0;
  let graduatedCount = 0;
  for (let c = 1; c <= 7; c++) {
    const cnt = (appData.classesData[c] && Array.isArray(appData.classesData[c].students))
      ? appData.classesData[c].students.length
      : 0;
    if (cnt > 0) {
      lines.push(`• इयत्ता ${c} → इयत्ता ${c + 1}: ${cnt} विद्यार्थी`);
      totalPromoted += cnt;
    }
  }
  const c8 = (appData.classesData[8] && Array.isArray(appData.classesData[8].students))
    ? appData.classesData[8].students.length
    : 0;
  if (c8 > 0) {
    lines.push(`• इयत्ता 8 उत्तीर्ण (Archived): ${c8} विद्यार्थी`);
    graduatedCount = c8;
  }
  return { lines, totalPromoted, graduatedCount };
}

function promoteToNextAcademicYear(targetYearInput = null, skipConfirm = false) {
  const currentYear = normalizeSessionLabel(appData.schoolInfo.session || '2026-27') || '2026-27';
  const inputEl = typeof document !== 'undefined' ? document.getElementById('new-academic-year-input') : null;
  const targetYear = normalizeSessionLabel(targetYearInput || (inputEl ? inputEl.value : '') || getNextAcademicSession(currentYear));

  if (!/^\d{4}-\d{2}$/.test(targetYear)) {
    showToast('कृपया अचूक शैक्षणिक वर्ष टाका (उदा. 2027-28)!', 'warning');
    return false;
  }
  if (targetYear === currentYear) {
    showToast(`सध्या "${currentYear}" हेच वर्ष चालू आहे! कृपया पुढील वर्ष निवडा.`, 'warning');
    return false;
  }

  const archives = ensureYearlyArchives();
  if (archives[targetYear] && !skipConfirm) {
    const openExisting = confirm(`"${targetYear}" हे वर्ष आधीच जतन केलेले आहे.\n\nतुम्हाला फक्त "${targetYear}" चा जतन डेटा उघडायचा आहे का? (OK = उघडा | Cancel = रद्द करा)`);
    if (openExisting) return switchAcademicYear(targetYear);
    return false;
  }

  const preview = buildPromotionPreviewSummary();
  if (!skipConfirm) {
    const summaryText = preview.lines.length > 0 ? preview.lines.join('\n') : '(कोणतेही विद्यार्थी सध्या उपलब्ध नाहीत — कोरे वर्ष तयार होईल)';
    const ok = confirm(
      `"${currentYear}" चा सर्व डेटा सुरक्षित जतन करून "${targetYear}" हे नवीन वर्ष सुरू करायचे का?\n\n` +
      `वर्गवाढ (योजना ब: १→२ ... ७→८, इ.८ उत्तीर्ण):\n${summaryText}\n\n` +
      `• नवीन वर्षात इयत्ता १ ली रिकामी असेल (नवीन प्रवेशासाठी).\n` +
      `• सर्व गुण, CCE, हजेरी, आरोग्य व दैनिक नोंदी नवीन वर्षासाठी कोऱ्या राहतील.\n` +
      `• "${currentYear}" चा जुना डेटा कधीही सेटिंग्जमधून परत पाहता येईल!`
    );
    if (!ok) return false;
  }

  // 1. Capture graduated Class 8 students & archive current year completely intact
  const oldClasses = JSON.parse(JSON.stringify(appData.classesData || {}));
  const graduated = (oldClasses[8] && Array.isArray(oldClasses[8].students))
    ? oldClasses[8].students.map(s => ({ ...s, graduatedFromYear: currentYear }))
    : [];
  snapshotCurrentYear(graduated);

  // 2. Build fresh classesData for targetYear with Plan B promotion (1->2 ... 7->8, 1 empty)
  const newClasses = {};
  for (let c = 1; c <= 8; c++) {
    const srcMeta = oldClasses[c] || DEFAULT_APP_DATA.classesData[c];
    const promotedFrom = c === 1 ? [] : ((oldClasses[c - 1] && Array.isArray(oldClasses[c - 1].students)) ? oldClasses[c - 1].students : []);
    const newStudents = promotedFrom.map((st, idx) => cloneStudentProfileForPromotion(st, idx + 1));

    newClasses[c] = {
      classNum: c,
      className: srcMeta ? srcMeta.className : `इयत्ता ${c}`,
      teacher: srcMeta ? (srcMeta.teacher || '') : '',
      workingDays: 220,
      monthlyWorkingDays: {},
      maxMarks: srcMeta ? srcMeta.maxMarks : 600,
      subjects: srcMeta && Array.isArray(srcMeta.subjects) ? srcMeta.subjects.slice() : ['मराठी', 'इंग्रजी', 'गणित'],
      students: newStudents
    };
  }

  // 3. Activate new year & save snapshot immediately
  appData.schoolInfo.session = targetYear;
  appData.schoolInfo.workingDays = { 1: 220, 2: 220, 3: 220, 4: 220, 5: 220, 6: 220, 7: 220, 8: 220 };
  appData.classesData = newClasses;

  // Ensure any newly populated class isn't silently hidden — keep user's activeClasses and notify if needed
  const activeClasses = getActiveClasses();
  const hiddenPromoted = [];
  for (let c = 2; c <= 8; c++) {
    if (newClasses[c].students.length > 0 && !activeClasses.includes(c)) {
      hiddenPromoted.push(c);
    }
  }

  snapshotCurrentYear([]);
  saveDataToStorage(false, { fullReplace: true });
  updateHeaderSchoolInfo();
  renderCurrentTab();

  // Immediately push promoted multi-year data to Firebase if logged in
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
    FirebaseSync.pushDataNow(appData, { fullReplace: true }).then(ok => {
      if (!ok) {
        showToast(`⚠️ नवीन वर्ष लोकल सेव्ह झाले, पण क्लाउड सिंक बाकी: ${FirebaseSync.getLastError() || 'तपासा'}`, 'warning');
      }
    });
  }

  const hiddenMsg = hiddenPromoted.length > 0
    ? ` (टीप: इ. ${hiddenPromoted.join(', ')} पाहण्यासाठी "शाळेतील चालू वर्ग" मध्ये निवडा)`
    : '';
  showToast(`✅ "${currentYear}" जतन करून "${targetYear}" सुरू केले! ${preview.totalPromoted} विद्यार्थी पुढे प्रमोट झाले${preview.graduatedCount ? `, ${preview.graduatedCount} इ.८ उत्तीर्ण` : ''}.${hiddenMsg}`, 'success');
  return true;
}

function switchAcademicYear(targetYear) {
  const cleanTarget = normalizeSessionLabel(targetYear);
  const currentYear = normalizeSessionLabel(appData.schoolInfo.session || '2026-27') || '2026-27';
  if (!cleanTarget || cleanTarget === currentYear) {
    showToast(`सध्या "${currentYear}" हेच वर्ष चालू आहे.`, 'info');
    return false;
  }

  const archives = ensureYearlyArchives();
  if (!archives[cleanTarget]) {
    showToast(`"${cleanTarget}" चा डेटा जतन केलेला नाही! नवीन वर्ष सुरू करण्यासाठी "प्रमोट करून नवीन वर्ष सुरू करा" वापरा.`, 'warning');
    return false;
  }

  // 1. Always save current year cleanly before switching away!
  snapshotCurrentYear();

  // 2. Load target year's complete state
  const targetSnap = archives[cleanTarget];
  appData.schoolInfo.session = cleanTarget;
  if (targetSnap.teachers) appData.schoolInfo.teachers = JSON.parse(JSON.stringify(targetSnap.teachers));
  if (targetSnap.workingDays) appData.schoolInfo.workingDays = JSON.parse(JSON.stringify(targetSnap.workingDays));
  if (Array.isArray(targetSnap.activeClasses) && targetSnap.activeClasses.length > 0) {
    appData.schoolInfo.activeClasses = targetSnap.activeClasses.slice();
  }
  if (targetSnap.classSubjectConfigs) appData.classSubjectConfigs = JSON.parse(JSON.stringify(targetSnap.classSubjectConfigs));
  if (targetSnap.cceToolConfigs) appData.cceToolConfigs = JSON.parse(JSON.stringify(targetSnap.cceToolConfigs));
  if (targetSnap.cceSubjectConfigs) appData.cceSubjectConfigs = JSON.parse(JSON.stringify(targetSnap.cceSubjectConfigs));
  if (targetSnap.classesData) appData.classesData = JSON.parse(JSON.stringify(targetSnap.classesData));

  currentSelectedStudentRoll = null;
  cceSelectedStudentIdx = 0;
  descSelectedStudentIdx = 0;
  hajeriMobileStudentIdx = 0;

  saveDataToStorage(false, { fullReplace: true });
  updateHeaderSchoolInfo();
  renderCurrentTab();

  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
    FirebaseSync.pushDataNow(appData, { fullReplace: true });
  }

  showToast(`✅ शैक्षणिक वर्ष "${cleanTarget}" उघडले! (मागील "${currentYear}" सुरक्षित जतन आहे)`, 'success');
  return true;
}

function buildAcademicYearCardHtml() {
  const currentYear = normalizeSessionLabel(appData.schoolInfo.session || '2026-27') || '2026-27';
  const archives = ensureYearlyArchives();
  const years = getAllAcademicYearsSorted();
  const nextYear = getNextAcademicSession(currentYear);
  const preview = buildPromotionPreviewSummary();
  const curCount = countStudentsInClassesData(appData.classesData);

  const yearOptions = years.map(y => {
    const cnt = y === currentYear ? curCount : countStudentsInClassesData(archives[y] && archives[y].classesData);
    const label = y === currentYear ? `${y} — चालू (${cnt} विद्यार्थी)` : `${y} — जतन (${cnt} विद्यार्थी)`;
    return `<option value="${escapeHtml(y)}" ${y === currentYear ? 'selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');

  const yearBadges = years.map(y => {
    const isCur = y === currentYear;
    const cnt = isCur ? curCount : countStudentsInClassesData(archives[y] && archives[y].classesData);
    const grad = (!isCur && archives[y] && Array.isArray(archives[y].graduatedStudents)) ? archives[y].graduatedStudents.length : 0;
    return `
      <span style="display:inline-flex; align-items:center; gap:0.35rem; padding:0.3rem 0.65rem; border-radius:999px; font-size:0.8rem; font-weight:700; border:1px solid ${isCur ? '#16a34a' : '#94a3b8'}; background:${isCur ? '#dcfce7' : '#f1f5f9'}; color:${isCur ? '#166534' : '#334155'};">
        ${isCur ? '🟢' : '📦'} ${escapeHtml(y)} (${cnt}${grad ? ` | इ.८ उत्तीर्ण: ${grad}` : ''})
      </span>
    `;
  }).join('');

  return `
    <div style="background:#eff6ff; border:1.5px solid #93c5fd; border-radius:8px; padding:1rem; margin-bottom:1.25rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
        <div>
          <h3 style="font-size:1.08rem; color:var(--primary); font-weight:800; margin:0;">
            📅 शैक्षणिक वर्ष व्यवस्थापन व विद्यार्थी वर्गवाढ (Year-Wise Archive & Promotion)
          </h3>
          <div style="font-size:0.82rem; color:#475569; margin-top:0.15rem;">
            मागील वर्षाचा डेटा कायम सुरक्षित ठेवा आणि विद्यार्थ्यांना आपोआप एका इयत्तेने पुढे (१→२ ... ७→८, इ.८ उत्तीर्ण) प्रमोट करा.
          </div>
        </div>
        <span style="background:#1e3a8a; color:#fff; padding:0.3rem 0.75rem; border-radius:999px; font-size:0.82rem; font-weight:800;">
          चालू वर्ष: ${escapeHtml(currentYear)}
        </span>
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.8rem;">
        ${yearBadges}
      </div>

      <div class="form-row" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:0.85rem; align-items:end;">
        <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; padding:0.7rem;">
          <label style="font-weight:700; font-size:0.85rem; display:block; margin-bottom:0.35rem;">🔄 जतन केलेल्या वर्षात जा (Switch Year):</label>
          <div style="display:flex; gap:0.4rem;">
            <select id="switch-academic-year-select" class="form-control" style="flex:1;">
              ${yearOptions}
            </select>
            <button type="button" class="btn btn-primary btn-sm" onclick="switchAcademicYear(document.getElementById('switch-academic-year-select').value)">
              उघडा
            </button>
          </div>
        </div>

        <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; padding:0.7rem;">
          <label style="font-weight:700; font-size:0.85rem; display:block; margin-bottom:0.35rem;">🚀 पुढील वर्ष सुरू करा व वर्गवाढ करा (Plan B):</label>
          <div style="display:flex; gap:0.4rem;">
            <input type="text" id="new-academic-year-input" class="form-control" style="width:120px; font-weight:700;" value="${escapeHtml(nextYear)}" placeholder="2027-28">
            <button type="button" class="btn btn-success btn-sm" style="flex:1;" onclick="promoteToNextAcademicYear()">
              प्रमोट करून नवीन वर्ष सुरू करा
            </button>
          </div>
          <div style="font-size:0.74rem; color:#64748b; margin-top:0.3rem;">
            सध्याचे: ${preview.totalPromoted} विद्यार्थी पुढे प्रमोट होतील${preview.graduatedCount ? `, ${preview.graduatedCount} इ.८ उत्तीर्ण` : ''}; इयत्ता १ ली रिकामी राहील.
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   VIEW 7: शाळा व शिक्षक माहिती सेटिंग्ज (SETTINGS)
   ========================================================================== */

function renderSettingsView(container) {
  const info = appData.schoolInfo;
  const activeClasses = getActiveClasses();

  let teachersInputsHtml = '';
  activeClasses.forEach(c => {
    const tName = info.teachers[c] || '';
    const days = info.workingDays[c] || 220;
    teachersInputsHtml += `
      <div class="form-row" style="margin-bottom:0.75rem;">
        <div class="form-group">
          <label>इयत्ता ${c} वर्गशिक्षक नाव:</label>
          <input type="text" class="form-control" id="teacher-class-${c}" value="${escapeHtml(tName)}">
        </div>
        <div class="form-group">
          <label>इयत्ता ${c} एकूण कामाचे दिवस:</label>
          <input type="number" class="form-control" id="working-days-${c}" value="${days}">
        </div>
      </div>
    `;
  });

  let html = `
    <div class="card" style="max-width:950px; margin:0 auto;">
      <div class="card-header">
        <div class="card-title">
          <span>⚙️</span> शाळा, केंद्र व शिक्षक माहिती सेटिंग्ज
        </div>
        <button class="btn btn-success" onclick="saveSchoolSettings()">
          💾 बदल सेव्ह करा
        </button>
      </div>

      <!-- Academic Year Archive & Student Promotion Card -->
      ${buildAcademicYearCardHtml()}

      <!-- Class selector box inside settings -->
      ${renderClassSelectorBox()}

      <div class="form-group">
        <label>शाळेचे नाव (School Full Name):</label>
        <input type="text" class="form-control" id="input-school-name" value="${escapeHtml(info.schoolName)}">
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>कार्यालय / केंद्र (Office / Kendra):</label>
          <input type="text" class="form-control" id="input-office-name" value="${escapeHtml(info.officeName)}">
        </div>
        <div class="form-group">
          <label>युडायझ क्रमांक (UDISE Code):</label>
          <input type="text" class="form-control" id="input-udise" value="${escapeHtml(info.udise)}" ${(typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) ? 'readonly style="background:#f1f5f9;" title="सुरक्षेसाठी UDISE कोड लॉगिन खात्याशी बांधलेला आहे"' : ''}>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>तालुका (Taluka):</label>
          <input type="text" class="form-control" id="input-taluka" value="${escapeHtml(info.taluka)}">
        </div>
        <div class="form-group">
          <label>जिल्हा (District):</label>
          <input type="text" class="form-control" id="input-district" value="${escapeHtml(info.district)}">
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>शैक्षणिक सत्र / वर्ष (Academic Session):</label>
          <input type="text" class="form-control" id="input-session" value="${escapeHtml(info.session)}">
        </div>
        <div class="form-group">
          <label>मुख्याध्यापकाचे नाव (Headmaster):</label>
          <input type="text" class="form-control" id="input-headmaster" value="${escapeHtml(info.headmasterName)}">
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>प्रकल्प अधिकारी / गटशिक्षणाधिकारी नाव:</label>
          <input type="text" class="form-control" id="input-officer" value="${escapeHtml(info.officerName)}">
        </div>
        <div class="form-group">
          <label>सॉफ्टवेअर निर्माता नाव (Creator):</label>
          <input type="text" class="form-control" id="input-creator" value="${escapeHtml(info.creatorName)}" readonly style="background:#f1f5f9;">
        </div>
      </div>

      <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid var(--border);">
      <h3 style="font-size:1.1rem; color:var(--primary); margin-bottom:1rem; font-weight:700;">
        👨‍🏫 चालू वर्गांचे वर्गशिक्षक व कामाचे दिवस (${getActiveClassesText()})
      </h3>

      ${teachersInputsHtml}

      <div style="text-align:right; margin-top:1.5rem;">
        <button class="btn btn-success" onclick="saveSchoolSettings()">
          💾 बदल सेव्ह करा
        </button>
      </div>
    </div>

    ${(typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) ? `
      <div class="card no-print" style="max-width:950px; margin:1.25rem auto 0 auto;">
        <div class="card-header">
          <div class="card-title">
            <span>☁️</span> क्लाउड सिंक व खाते सुरक्षितता
          </div>
          <button class="btn btn-primary btn-sm" onclick="triggerManualSync()">
            🔄 आता सिंक करा
          </button>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:1rem; background:#f8fafc; padding:0.75rem 1rem; border-radius:6px; border:1px solid var(--border); margin-bottom:1.25rem; font-size:0.9rem;">
          <div><strong>लॉगिन UDISE:</strong> ${escapeHtml(FirebaseSync.getSession().udise)}</div>
          <div><strong>डेटाबेस स्थिती:</strong> ${FirebaseSync.getStatus() === 'live' ? '🟢 लाइव्ह सिंक चालू' : FirebaseSync.getStatus() === 'pending' ? '🟠 सिंक बाकी' : FirebaseSync.getStatus() === 'error' ? '🔴 संरक्षण/त्रुटी' : '⚪ ऑफलाइन'}</div>
          <div><strong>शेवटचे सिंक:</strong> ${FirebaseSync.getLastSyncedAt() ? new Date(FirebaseSync.getLastSyncedAt()).toLocaleString('mr-IN') : 'प्रलंबित'}</div>
        </div>

        ${(() => {
          const sb = FirebaseSync.getSafetyBackup ? FirebaseSync.getSafetyBackup(FirebaseSync.getSession().udise) : null;
          if (sb && sb.richness && sb.richness.students > 0) {
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; background:#ecfdf5; border:1px solid #6ee7b7; border-radius:8px; padding:0.85rem 1rem; margin-bottom:1.25rem;">
                <div style="font-size:0.88rem; color:#065f46;">
                  <strong>🛡️ स्वयंचलित सेफ्टी बॅकअप उपलब्ध:</strong><br>
                  <span>${new Date(sb.savedAt).toLocaleString('mr-IN')} — <strong>${sb.richness.students}</strong> विद्यार्थी, <strong>${sb.richness.dobs}</strong> जन्मदिनांक, <strong>${sb.richness.marks}</strong> गुण, <strong>${sb.richness.descriptive}</strong> नोंदी</span>
                </div>
                <button type="button" class="btn btn-success btn-sm" onclick="restoreSafetyBackup()">
                  🛡️ सेफ्टी बॅकअप परत घ्या
                </button>
              </div>
            `;
          }
          return '';
        })()}

        <h3 style="font-size:1.05rem; color:var(--primary); margin-bottom:0.75rem; font-weight:700;">
          🔑 पासवर्ड बदला (Change Password)
        </h3>
        <div class="form-row" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
          <div class="form-group">
            <label>सध्याचा पासवर्ड:</label>
            <input type="password" class="form-control" id="settings-current-password" placeholder="जुना पासवर्ड">
          </div>
          <div class="form-group">
            <label>नवीन पासवर्ड (किमान ६ अक्षरे):</label>
            <input type="password" class="form-control" id="settings-new-password" placeholder="नवीन पासवर्ड">
          </div>
          <div class="form-group">
            <label>नवीन पासवर्ड पुष्टी:</label>
            <input type="password" class="form-control" id="settings-confirm-password" placeholder="पुन्हा टाका">
          </div>
        </div>
        <div style="text-align:right;">
          <button class="btn btn-warning" onclick="handleChangePasswordSubmit()">
            🔑 पासवर्ड अपडेट करा
          </button>
        </div>
      </div>
    ` : ''}
  `;

  container.innerHTML = html;
}

function restoreSafetyBackup() {
  if (typeof FirebaseSync === 'undefined' || !FirebaseSync.getSafetyBackup) return;
  const sess = FirebaseSync.getSession ? FirebaseSync.getSession() : null;
  if (!sess || !sess.udise) return;
  const sb = FirebaseSync.getSafetyBackup(sess.udise);
  if (!sb || !sb.data) {
    showToast('सध्या कोणताही सेफ्टी बॅकअप उपलब्ध नाही.', 'warning');
    return;
  }
  const r = sb.richness || {};
  if (!confirm(`सेफ्टी बॅकअप (${new Date(sb.savedAt).toLocaleString('mr-IN')}) परत घ्यायचा का?\n\nविद्यार्थी: ${r.students || 0} | जन्मदिनांक: ${r.dobs || 0} | गुण: ${r.marks || 0} | नोंदी: ${r.descriptive || 0}`)) {
    return;
  }
  appData = JSON.parse(JSON.stringify(sb.data));
  if (FirebaseSync.setBaselineSnapshot) FirebaseSync.setBaselineSnapshot(appData);
  saveDataToStorage(false, { fullReplace: true });
  updateHeaderSchoolInfo();
  renderCurrentTab();
  showToast('🛡️ सेफ्टी बॅकअप यशस्वीरीत्या परत घेतला!', 'success');
}

function saveSchoolSettings() {
  const info = appData.schoolInfo;
  const loggedInUdise = (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession())
    ? FirebaseSync.getSession().udise
    : '';
  info.schoolName = document.getElementById('input-school-name').value.trim();
  info.officeName = document.getElementById('input-office-name').value.trim();
  info.udise = loggedInUdise || document.getElementById('input-udise').value.trim();
  info.taluka = document.getElementById('input-taluka').value.trim();
  info.district = document.getElementById('input-district').value.trim();
  info.session = document.getElementById('input-session').value.trim();
  info.headmasterName = document.getElementById('input-headmaster').value.trim();
  info.officerName = document.getElementById('input-officer').value.trim();

  for (let c = 1; c <= 8; c++) {
    const tInput = document.getElementById(`teacher-class-${c}`);
    const dInput = document.getElementById(`working-days-${c}`);
    if (tInput) {
      info.teachers[c] = tInput.value.trim();
      if (appData.classesData[c]) {
        appData.classesData[c].teacher = info.teachers[c];
      }
    }
    if (dInput) {
      info.workingDays[c] = Number(dInput.value) || 220;
      if (appData.classesData[c]) {
        appData.classesData[c].workingDays = info.workingDays[c];
      }
    }
  }

  saveDataToStorage();
  updateHeaderSchoolInfo();

  // Golden Rule: Immediately push critical bulk/school changes to Firebase (no waiting for debounce)
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getSession()) {
    FirebaseSync.pushDataNow(appData).then(ok => {
      if (!ok) {
        showToast(`⚠️ बदल लोकल सेव्ह झाले, पण क्लाउड सिंक बाकी: ${FirebaseSync.getLastError() || 'तपासा'}`, 'warning');
      }
    });
  }
  showToast('शाळा व शिक्षक माहिती यशस्वीरीत्या सेव्ह करण्यात आली!', 'success');
}

/* ==========================================================================
   VIEW 8: माहिती व सूचना (HELP & INSTRUCTIONS)
   ========================================================================== */

function renderInfoView(container) {
  let html = `
    <div class="card" style="max-width: 950px; margin: 0 auto;">
      <div class="card-header">
        <div class="card-title">
          <span>ℹ️</span> सॉफ्टवेअर माहिती व वापर सूचना
        </div>
        <div class="creator-badge">
          ⭐ निर्माता: श्री. गणेश विलास पष्टे
        </div>
      </div>

      <div style="font-size:0.95rem; line-height:1.7;">
        <div style="background:#eff6ff; border-left:4px solid var(--primary); padding:1rem 1.25rem; border-radius:4px; margin-bottom:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div style="flex:1; min-width:240px;">
            <h3 style="color:var(--primary); font-weight:700;">गुरुमाऊलींना सस्नेह नमस्कार</h3>
            <p style="margin-top:0.3rem;">
              सदर <strong>निकाल सॉफ्टवेअर (Result Software)</strong> हे प्राथमिक व उच्च प्राथमिक शाळांमधील (इयत्ता १ ली ते ८ वी) प्रथम सत्र व द्वितीय सत्र संकलित मूल्यमापन एकत्र करून परिपूर्ण वार्षिक निकाल तयार करण्यासाठी बनविलेले आहे.
            </p>
          </div>
          <a href="tutorial.html" target="_blank" class="btn btn-primary" style="text-decoration:none; padding:0.65rem 1.1rem; font-size:0.95rem;">
            🎬 वापर ट्यूटोरियल पहा (बोलणारा गाइड)
          </a>
        </div>

        <h3 style="color:var(--primary); font-weight:700; margin-bottom:0.75rem;">📋 महत्वाच्या सूचना व कार्यपद्धती:</h3>
        <ol style="padding-left:1.5rem; margin-bottom:1.5rem; display:flex; flex-direction:column; gap:0.5rem;">
          <li><strong>स्वयंचलित श्रेणी गणना:</strong> आपण विद्यार्थ्यांचे १०० पैकी गुण प्रविष्ट करताच महाराष्ट्र राज्य शिक्षण मंडळाच्या निकषानुसार (अ१, अ२, ब१, ब२, क१, क२, ड, ई१, ई२) श्रेणी, सरासरी आणि टक्केवारी आपोआप तयार होते.</li>
          <li><strong>गोषवारा निर्मिती:</strong> प्रत्येक वर्गाचा विषयनिहाय श्रेणी गोषवारा (G1 ते G8) आणि संपूर्ण शाळेचा एकत्रित गोषवारा एका क्लिकवर तयार होतो.</li>
          <li><strong>वार्षिक निकालपत्रक नमुना २:</strong> शासकीय नियमानुसार मुद्रणासाठी परिपूर्ण लेआउट उपलब्ध आहे.</li>
          <li><strong>प्रगती पुस्तक (Report Card):</strong> प्रत्येक विद्यार्थ्याचे वैयक्तिक किंवा वर्गातील सर्व विद्यार्थ्यांचे प्रगती पुस्तक एकाच क्लिकवर प्रिंट करता येते.</li>
          <li><strong>ऑफलाइन सपोर्ट व डेटा सुरक्षितता:</strong> हे सॉफ्टवेअर संगणक, लॅपटॉप, टॅब्लेट व मोबाईलवर इंटरनेटशिवाय कार्य करते. सर्व डेटा तुमच्या ब्राउझरमध्ये सुरक्षित सेव्ह राहतो.</li>
          <li><strong>एक्सेल बॅकअप:</strong> संपूर्ण शाळेचा डेटा एका क्लिकवर एक्सेल फाईल (.xlsx) स्वरूपात डाउनलोड करून संगणकावर सुरक्षित ठेवता येतो.</li>
        </ol>

        <div style="background:#fef3c7; border:1px solid #f59e0b; padding:1rem; border-radius:6px; margin-bottom:1.5rem;">
          <h4 style="color:#92400e; font-weight:700; margin-bottom:0.3rem;">श्रेणी विभागणी निकष (शासन निर्णय दि. २० ऑगस्ट २०१० — प्रपत्र अ):</h4>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; font-size:0.85rem;">
            <span class="grade-badge grade-a1">९१ ते १०० : अ-१</span>
            <span class="grade-badge grade-a2">८१ ते ९० : अ-२</span>
            <span class="grade-badge grade-b1">७१ ते ८० : ब-१</span>
            <span class="grade-badge grade-b2">६१ ते ७० : ब-२</span>
            <span class="grade-badge grade-c1">५१ ते ६० : क-१</span>
            <span class="grade-badge grade-c2">४१ ते ५० : क-२</span>
            <span class="grade-badge grade-d">३१ ते ४० : ड</span>
            <span class="grade-badge grade-e1">२१ ते ३० : ई-१</span>
            <span class="grade-badge grade-e2">२० व कमी : ई-२</span>
          </div>
          <p style="font-size:0.8rem; color:#78350f; margin-top:0.45rem;">
            * ड, ई-१ व ई-२ श्रेणीतील विद्यार्थ्यांना अतिरिक्त पूरक मार्गदर्शन करून किमान क-२ श्रेणीपर्यंत आणणे आवश्यक आहे; कोणत्याही परिस्थितीत त्याच इयत्तेत ठेवता येणार नाही.
          </p>
        </div>

        <div style="border-top:1px solid var(--border); padding-top:1.25rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div><strong>सॉफ्टवेअर संकल्पना व निर्मिती:</strong> श्री. गणेश विलास पष्टे (Ganesh Pashte)</div>
            <div style="color:var(--text-muted); font-size:0.85rem;">सहाय्यक शिक्षक, रायगड जिल्हा परिषद शाळा - मोहपाडा, ता. कर्जत, जि. रायगड</div>
          </div>
          <div>
            <button class="btn btn-danger btn-sm" onclick="resetToOriginalData()">
              🔄 मूळ डेटा पूर्ववत करा (Reset to Default)
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

/* ==========================================================================
   STUDENT MANAGEMENT MODALS & HELPERS
   ========================================================================== */

// Helper to strictly sequence students in 1, 2, 3... N order
function autoResequenceClass(classNum) {
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students) return;
  cls.students.forEach((s, idx) => {
    s.roll = idx + 1;
  });
}

function openAddStudentModal() {
  const cls = appData.classesData[currentSelectedClass];
  const nextRoll = (cls.students ? cls.students.length : 0) + 1;

  document.getElementById('modal-student-class').textContent = cls.className;
  document.getElementById('modal-student-roll').value = nextRoll;
  document.getElementById('modal-student-name').value = '';
  document.getElementById('modal-student-gender').value = 'मुलगा';
  document.getElementById('modal-student-pen').value = '';
  document.getElementById('modal-student-blood-group').value = '';
  document.getElementById('modal-student-father').value = '';
  document.getElementById('modal-student-mother').value = '';
  document.getElementById('modal-student-father-occ').value = '';
  document.getElementById('modal-student-mother-occ').value = '';
  document.getElementById('modal-student-phone').value = '';
  document.getElementById('modal-student-section').value = 'A';
  document.getElementById('modal-student-category').value = '';
  document.getElementById('modal-student-grno').value = '';
  document.getElementById('modal-student-dob').value = '';
  document.getElementById('modal-student-w1').value = '';
  document.getElementById('modal-student-h1').value = '';
  document.getElementById('modal-student-w2').value = '';
  document.getElementById('modal-student-h2').value = '';

  document.getElementById('add-student-modal').classList.add('active');
}

function closeAddStudentModal() {
  document.getElementById('add-student-modal').classList.remove('active');
}

function submitNewStudent() {
  const rollInput = document.getElementById('modal-student-roll').value;
  const roll = Number(rollInput) || 0;
  const name = document.getElementById('modal-student-name').value.trim();
  const gender = document.getElementById('modal-student-gender').value;
  const pen = (document.getElementById('modal-student-pen').value || '').trim();
  const bloodGroup = (document.getElementById('modal-student-blood-group').value || '').trim();
  const fatherName = (document.getElementById('modal-student-father').value || '').trim();
  const motherName = (document.getElementById('modal-student-mother').value || '').trim();
  const fatherOccupation = (document.getElementById('modal-student-father-occ').value || '').trim();
  const motherOccupation = (document.getElementById('modal-student-mother-occ').value || '').trim();
  const phone = (document.getElementById('modal-student-phone').value || '').trim();
  const section = (document.getElementById('modal-student-section').value || '').trim();
  const socialCategory = (document.getElementById('modal-student-category').value || '').trim();
  const grNo = (document.getElementById('modal-student-grno').value || '').trim();
  const dob = (document.getElementById('modal-student-dob').value || '').trim();
  const w1 = (document.getElementById('modal-student-w1').value || '').trim();
  const h1 = (document.getElementById('modal-student-h1').value || '').trim();
  const w2 = (document.getElementById('modal-student-w2').value || '').trim();
  const h2 = (document.getElementById('modal-student-h2').value || '').trim();

  if (!name) {
    showToast('कृपया विद्यार्थ्याचे नाव लिहा!', 'warning');
    return;
  }

  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const newStudent = {
    roll: roll || (cls.students.length + 1),
    name,
    gender,
    pen,
    bloodGroup,
    section,
    fatherName,
    motherName,
    fatherOccupation,
    motherOccupation,
    phone,
    socialCategory,
    stateCode: '',
    apaarId: '',
    grNo,
    dob,
    presentDays: 0,
    monthlyAttendance: {},
    health: { w1, h1, w2, h2 },
    sem1Marks: {},
    sem2Marks: {},
    cceMarks: {},
    descriptiveRecords: {}
  };

  // If user specified an existing position (e.g. position 2), insert there
  if (roll > 0 && roll <= cls.students.length) {
    cls.students.splice(roll - 1, 0, newStudent);
  } else {
    cls.students.push(newStudent);
  }

  // Automatically rearrange all roll numbers in sequence 1, 2, 3, 4... N
  autoResequenceClass(currentSelectedClass);

  saveDataToStorage();
  closeAddStudentModal();
  renderCurrentTab();
  showToast(`विद्यार्थी "${name}" अनुक्रमांक ${newStudent.roll} वर जोडला व सर्व क्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'success');
}

function deleteStudent(classNum, roll) {
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  if (confirm(`तुम्हाला खात्री आहे का? विद्यार्थी "${st.name}" (अनुक्रमांक ${roll}) हटवायचा आहे का?\n\nटीप: विद्यार्थी हटवल्यानंतर उर्वरित सर्व विद्यार्थ्यांचे अनुक्रमांक १, २, ३, ४... क्रमाने आपोआप लावले जातील.`)) {
    cls.students = cls.students.filter(s => s.roll !== roll);

    // Automatically rearrange remaining students in sequence 1, 2, 3, 4... N
    autoResequenceClass(classNum);

    if (currentSelectedStudentRoll === roll) {
      currentSelectedStudentRoll = cls.students.length > 0 ? 1 : null;
    } else if (currentSelectedStudentRoll > roll) {
      currentSelectedStudentRoll--;
    }

    saveDataToStorage();
    renderCurrentTab();
    showToast(`विद्यार्थी हटविला व उर्वरित सर्व विद्यार्थ्यांचे अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'warning');
  }
}

function fillDemoStudents(classNum) {
  const cls = appData.classesData[classNum];
  if (cls.students.length > 0) {
    if (!confirm('या वर्गात आधीच विद्यार्थी आहेत. नमुना विद्यार्थी जोडायचे आहेत का?')) {
      return;
    }
  }

  const demoNames = [
    { name: "आरव सचिन पाटील", gender: "मुलगा" },
    { name: "अनुष्का राहुल देशमुख", gender: "मुलगी" },
    { name: "वेदांत संतोष पवार", gender: "मुलगा" },
    { name: "रिया गणेश सावंत", gender: "मुलगी" },
    { name: "साईराज विजय मोहिते", gender: "मुलगा" }
  ];

  demoNames.forEach((d) => {
    const s1 = {};
    const s2 = {};
    cls.subjects.forEach(subj => {
      s1[subj] = Math.floor(Math.random() * 30) + 65; // 65 - 95
      s2[subj] = Math.floor(Math.random() * 30) + 68;
    });

    cls.students.push({
      roll: cls.students.length + 1,
      name: d.name,
      gender: d.gender,
      presentDays: Math.floor(Math.random() * 20) + 200,
      sem1Marks: s1,
      sem2Marks: s2
    });
  });

  // Automatically rearrange all roll numbers in sequence 1, 2, 3, 4... N
  autoResequenceClass(classNum);

  saveDataToStorage();
  renderCurrentTab();
  showToast('५ नमुना विद्यार्थी जोडले व अनुक्रमांक १ ते ' + cls.students.length + ' क्रमाने लावले!', 'success');
}

/* ==========================================================================
   BULK & EDIT STUDENT HELPERS
   ========================================================================== */

function openBulkAddModal() {
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;
  const nextRoll = (cls.students ? cls.students.length : 0) + 1;
  document.getElementById('bulk-modal-class-title').textContent = cls.className;
  document.getElementById('bulk-start-roll').value = nextRoll;
  document.getElementById('bulk-default-gender').value = 'मुलगा';
  document.getElementById('bulk-names-textarea').value = '';
  document.getElementById('bulk-add-student-modal').classList.add('active');
}

function closeBulkAddModal() {
  document.getElementById('bulk-add-student-modal').classList.remove('active');
}

function submitBulkStudents() {
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const defaultGender = document.getElementById('bulk-default-gender').value || 'मुलगा';
  const rawText = document.getElementById('bulk-names-textarea').value;

  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length === 0) {
    showToast('कृपया किमान एका विद्यार्थ्याचे नाव टाका!', 'warning');
    return;
  }

  let addedCount = 0;

  lines.forEach(rawLine => {
    let line = rawLine.trim();
    // remove leading numbering like "1.", "1)", "1 "
    line = line.replace(/^\d+[\.\)\s\-]+/, '').trim();
    if (!line) return;

    let gender = defaultGender;
    if (/मुलगी|girl|स्त्री|female/i.test(line)) {
      gender = 'मुलगी';
      line = line.replace(/[,|\t\-/\\]?\s*(मुलगी|girl|स्त्री|female)/gi, '').trim();
    } else if (/मुलगा|boy|पुरुष|male/i.test(line)) {
      gender = 'मुलगा';
      line = line.replace(/[,|\t\-/\\]?\s*(मुलगा|boy|पुरुष|male)/gi, '').trim();
    }

    line = line.replace(/[,]+$/, '').trim();
    if (!line) return;

    cls.students.push({
      roll: cls.students.length + 1,
      name: line,
      gender: gender,
      presentDays: cls.workingDays || 220,
      sem1Marks: {},
      sem2Marks: {}
    });

    addedCount++;
  });

  if (addedCount > 0) {
    // Automatically rearrange all roll numbers in sequence 1, 2, 3, 4... N
    autoResequenceClass(currentSelectedClass);

    saveDataToStorage();
    closeBulkAddModal();
    renderCurrentTab();
    showToast(`${addedCount} विद्यार्थी जोडले व सर्व अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'success');
  } else {
    showToast('कोणतेही वैध विद्यार्थी नाव आढळले नाही!', 'warning');
  }
}

function openEditStudentModal(classNum, roll) {
  classNum = Number(classNum);
  roll = Number(roll);
  const cls = appData.classesData[classNum];
  if (!cls) return;
  const st = cls.students.find(s => s.roll === roll);
  if (!st) return;

  const stHealth = (st.health && typeof st.health === 'object') ? st.health : {};
  document.getElementById('edit-modal-class-title').textContent = cls.className;
  document.getElementById('edit-original-roll').value = roll;
  document.getElementById('edit-student-roll').value = roll;
  document.getElementById('edit-student-name').value = st.name;
  document.getElementById('edit-student-gender').value = st.gender || 'मुलगा';
  document.getElementById('edit-student-pen').value = st.pen || '';
  document.getElementById('edit-student-blood-group').value = st.bloodGroup || '';
  document.getElementById('edit-student-father').value = st.fatherName || '';
  document.getElementById('edit-student-mother').value = st.motherName || '';
  document.getElementById('edit-student-father-occ').value = st.fatherOccupation || '';
  document.getElementById('edit-student-mother-occ').value = st.motherOccupation || '';
  document.getElementById('edit-student-phone').value = st.phone || '';
  document.getElementById('edit-student-section').value = st.section || '';
  document.getElementById('edit-student-category').value = st.socialCategory || '';
  document.getElementById('edit-student-state-code').value = st.stateCode || '';
  document.getElementById('edit-student-apaar').value = st.apaarId || '';
  document.getElementById('edit-student-grno').value = st.grNo || '';
  document.getElementById('edit-student-dob').value = st.dob || '';
  document.getElementById('edit-student-w1').value = stHealth.w1 || '';
  document.getElementById('edit-student-h1').value = stHealth.h1 || '';
  document.getElementById('edit-student-w2').value = stHealth.w2 || '';
  document.getElementById('edit-student-h2').value = stHealth.h2 || '';

  document.getElementById('edit-student-modal').classList.add('active');
}

function closeEditStudentModal() {
  document.getElementById('edit-student-modal').classList.remove('active');
}

function submitEditStudent() {
  const cls = appData.classesData[currentSelectedClass];
  if (!cls) return;

  const origRoll = Number(document.getElementById('edit-original-roll').value);
  const newRoll = Number(document.getElementById('edit-student-roll').value);
  const name = document.getElementById('edit-student-name').value.trim();
  const gender = document.getElementById('edit-student-gender').value;
  const pen = (document.getElementById('edit-student-pen').value || '').trim();
  const bloodGroup = (document.getElementById('edit-student-blood-group').value || '').trim();
  const fatherName = (document.getElementById('edit-student-father').value || '').trim();
  const motherName = (document.getElementById('edit-student-mother').value || '').trim();
  const fatherOccupation = (document.getElementById('edit-student-father-occ').value || '').trim();
  const motherOccupation = (document.getElementById('edit-student-mother-occ').value || '').trim();
  const phone = (document.getElementById('edit-student-phone').value || '').trim();
  const section = (document.getElementById('edit-student-section').value || '').trim();
  const socialCategory = (document.getElementById('edit-student-category').value || '').trim();
  const stateCode = (document.getElementById('edit-student-state-code').value || '').trim();
  const apaarId = (document.getElementById('edit-student-apaar').value || '').trim();
  const grNo = (document.getElementById('edit-student-grno').value || '').trim();
  const dob = (document.getElementById('edit-student-dob').value || '').trim();
  const w1 = (document.getElementById('edit-student-w1').value || '').trim();
  const h1 = (document.getElementById('edit-student-h1').value || '').trim();
  const w2 = (document.getElementById('edit-student-w2').value || '').trim();
  const h2 = (document.getElementById('edit-student-h2').value || '').trim();

  if (!name) {
    showToast('कृपया विद्यार्थ्याचे नाव लिहा!', 'warning');
    return;
  }

  const stIdx = cls.students.findIndex(s => s.roll === origRoll);
  if (stIdx === -1) {
    showToast('विद्यार्थी सापडला नाही!', 'error');
    return;
  }

  const st = cls.students[stIdx];
  st.name = name;
  st.gender = gender;
  st.pen = pen;
  st.bloodGroup = bloodGroup;
  st.fatherName = fatherName;
  st.motherName = motherName;
  st.fatherOccupation = fatherOccupation;
  st.motherOccupation = motherOccupation;
  st.phone = phone;
  st.section = section;
  st.socialCategory = socialCategory;
  st.stateCode = stateCode;
  st.apaarId = apaarId;
  st.grNo = grNo;
  st.dob = dob;
  st.health = Object.assign({}, (st.health && typeof st.health === 'object') ? st.health : {}, { w1, h1, w2, h2 });
  // NOTE: st.presentDays is intentionally preserved untouched (managed by dedicated हजेरी tab).

  // If user changed roll number, move student to new position in sequence
  if (newRoll && newRoll !== origRoll) {
    cls.students.splice(stIdx, 1);
    const targetIdx = Math.max(0, Math.min(newRoll - 1, cls.students.length));
    cls.students.splice(targetIdx, 0, st);
  }

  // Automatically rearrange all roll numbers in sequence 1, 2, 3, 4... N
  autoResequenceClass(currentSelectedClass);

  saveDataToStorage();
  closeEditStudentModal();
  renderCurrentTab();
  showToast(`विद्यार्थी "${name}" माहिती अद्ययावत केली व अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'success');
}

function moveStudentUp(classNum, roll) {
  classNum = Number(classNum);
  roll = Number(roll);
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students) return;

  const idx = cls.students.findIndex(s => s.roll === roll);
  if (idx <= 0) return;

  const temp = cls.students[idx - 1];
  cls.students[idx - 1] = cls.students[idx];
  cls.students[idx] = temp;

  autoResequenceClass(classNum);
  saveDataToStorage();
  renderCurrentTab();
  showToast(`विद्यार्थी वर हलवला व अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'info');
}

function moveStudentDown(classNum, roll) {
  classNum = Number(classNum);
  roll = Number(roll);
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students) return;

  const idx = cls.students.findIndex(s => s.roll === roll);
  if (idx === -1 || idx >= cls.students.length - 1) return;

  const temp = cls.students[idx + 1];
  cls.students[idx + 1] = cls.students[idx];
  cls.students[idx] = temp;

  autoResequenceClass(classNum);
  saveDataToStorage();
  renderCurrentTab();
  showToast(`विद्यार्थी खाली हलवला व अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'info');
}

function sortStudentsAlphabetically(classNum) {
  classNum = Number(classNum);
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students || cls.students.length === 0) {
    showToast('विद्यार्थी यादी रिक्त आहे!', 'warning');
    return;
  }

  if (!confirm(`तुम्हाला खात्री आहे का? ${cls.className} मधील सर्व विद्यार्थ्यांची नावे अकारविल्हे (A to Z / अ ते ज्ञ) लावून अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावायचे आहेत का?`)) {
    return;
  }

  cls.students.sort((a, b) => a.name.localeCompare(b.name, 'mr'));
  autoResequenceClass(classNum);

  saveDataToStorage();
  renderCurrentTab();
  showToast(`विद्यार्थी अकारविल्हे लावून अनुक्रमांक १ ते ${cls.students.length} क्रमाने लावले!`, 'success');
}

function resequenceRollNumbers(classNum) {
  classNum = Number(classNum);
  const cls = appData.classesData[classNum];
  if (!cls || !cls.students || cls.students.length === 0) {
    showToast('या वर्गात विद्यार्थी नाहीत!', 'warning');
    return;
  }

  cls.students.sort((a, b) => a.roll - b.roll);
  autoResequenceClass(classNum);

  saveDataToStorage();
  renderCurrentTab();
  showToast(`अनुक्रमांक १ ते ${cls.students.length} यशस्वीरीत्या पुनर्गठित केले!`, 'success');
}

async function exportStudentsRosterExcel(classNum) {
  if (typeof XLSX === 'undefined') {
    const loaded = await ensureXlsxLoaded();
    if (!loaded) {
      showToast('Excel लायब्ररी लोड झालेली नाही!', 'error');
      return;
    }
  }

  classNum = Number(classNum);
  const cls = appData.classesData[classNum];
  if (!cls) return;

  const teacherName = cls.teacher || appData.schoolInfo.teachers[classNum] || '';
  const rows = [
    [appData.schoolInfo.schoolName],
    [`विद्यार्थी यादी व हजेरी नोंद - ${cls.className}`, `सत्र: ${appData.schoolInfo.session}`, `वर्गशिक्षक: ${teacherName}`],
    [`युडायझ: ${appData.schoolInfo.udise}`, `एकूण विद्यार्थी: ${cls.students.length}`, `कामाचे दिवस: ${cls.workingDays}`],
    [],
    ['हजेरी क्र.', 'ज.रजि.क्र.', 'PEN ID', 'जन्म दिनांक', 'तुकडी', 'विद्यार्थ्यांचे पूर्ण नाव', 'लिंग', 'वडिलांचे नाव', 'आईचे नाव', 'पालकांचा व्यवसाय', 'आईचा व्यवसाय', 'संपर्क क्रमांक', 'ब्लड ग्रुप', 'वजन सत्र १ (kg)', 'उंची सत्र १ (cm)', 'वजन सत्र २ (kg)', 'उंची सत्र २ (cm)', 'सामाजिक प्रवर्ग', 'स्टेट / सरल कोड', 'APAAR ID', 'हजर दिवस', 'एकूण कामाचे दिवस', 'हजेरी टक्केवारी (%)', 'सत्र १ गुण स्थिती', 'सत्र २ गुण स्थिती', 'शेरा']
  ];

  cls.students.forEach(st => {
    let s1Count = 0;
    let s2Count = 0;
    cls.subjects.forEach(subj => {
      if (st.sem1Marks && st.sem1Marks[subj] !== null && st.sem1Marks[subj] !== undefined && st.sem1Marks[subj] !== '') s1Count++;
      if (st.sem2Marks && st.sem2Marks[subj] !== null && st.sem2Marks[subj] !== undefined && st.sem2Marks[subj] !== '') s2Count++;
    });

    const attPct = cls.workingDays > 0 ? Math.round(((st.presentDays || 0) / cls.workingDays) * 100) : 0;
    const s1Status = s1Count === cls.subjects.length ? 'पूर्ण' : `${s1Count}/${cls.subjects.length}`;
    const s2Status = s2Count === cls.subjects.length ? 'पूर्ण' : `${s2Count}/${cls.subjects.length}`;
    const h = (st.health && typeof st.health === 'object') ? st.health : {};

    rows.push([
      st.roll,
      st.grNo || '',
      st.pen || '',
      st.dob || '',
      st.section || '',
      st.name,
      st.gender,
      st.fatherName || '',
      st.motherName || '',
      st.fatherOccupation || '',
      st.motherOccupation || '',
      st.phone || '',
      st.bloodGroup || '',
      h.w1 || '',
      h.h1 || '',
      h.w2 || '',
      h.h2 || '',
      st.socialCategory || '',
      st.stateCode || '',
      st.apaarId || '',
      st.presentDays || 0,
      cls.workingDays || 220,
      `${attPct}%`,
      s1Status,
      s2Status,
      ''
    ]);
  });

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, `यादी_${cls.className}`);
  const fileName = `विद्यार्थी_यादी_इयत्ता_${classNum}_${appData.schoolInfo.session}.xlsx`;
  XLSX.writeFile(wb, fileName);
  showToast(`विद्यार्थी यादी Excel फाईल डाउनलोड झाली!`, 'success');
}

/* ==========================================================================
   EXCEL EXPORT & BACKUP ENGINE
   ========================================================================== */

async function exportFullExcel() {
  if (typeof XLSX === 'undefined') {
    const loaded = await ensureXlsxLoaded();
    if (!loaded) {
      showToast('Excel लायब्ररी लोड झालेली नाही!', 'error');
      return;
    }
  }

  try {
    const wb = XLSX.utils.book_new();

    const activeClasses = getActiveClasses();

    // 1. Ghoshwara Sheet
    const ghoshRows = [
      ['पंचायत समिती', appData.schoolInfo.officeName],
      ['शाळेचे नाव', appData.schoolInfo.schoolName],
      ['युडायझ क्रमांक', appData.schoolInfo.udise, 'शैक्षणिक सत्र', appData.schoolInfo.session],
      ['शाळेतील वर्ग', getActiveClassesText()],
      [],
      ['अ.क्र.', 'इयत्ता', 'वर्गशिक्षकाचे नाव', 'एकूण पट - मुले', 'एकूण पट - मुली', 'एकूण पट', 'परिक्षेस हजर - मुले', 'परिक्षेस हजर - मुली', 'परिक्षेस हजर - एकूण', 'परिक्षेस गैरहजर - मुले', 'परिक्षेस गैरहजर - मुली', 'परिक्षेस गैरहजर - एकूण', 'शेरा']
    ];

    activeClasses.forEach((c, idx) => {
      const cls = appData.classesData[c];
      const summary = calculateClassSummary(c);
      const teacher = cls.teacher || appData.schoolInfo.teachers[c] || '';
      ghoshRows.push([
        idx + 1,
        cls.className,
        teacher,
        summary.boys,
        summary.girls,
        summary.totalEnrolled,
        summary.appearedBoys,
        summary.appearedGirls,
        summary.appearedTotal,
        summary.absentBoys,
        summary.absentGirls,
        summary.absentTotal,
        'सर्व उत्तीर्ण'
      ]);
    });

    const wsGhosh = XLSX.utils.aoa_to_sheet(ghoshRows);
    XLSX.utils.book_append_sheet(wb, wsGhosh, 'शाळा गोषवारा');

    // 2. Class Marksheet Sheets
    activeClasses.forEach(c => {
      const cls = appData.classesData[c];
      const sheetName = `इयत्ता ${c}`;
      const headerRow1 = ['अ.क्र.', 'PEN ID', 'विद्यार्थ्यांचे नाव', 'लिंग', 'हजर दिवस'];
      const headerRow2 = ['', '', '', '', ''];

      cls.subjects.forEach(subj => {
        headerRow1.push(`प्रथम सत्र - ${subj}`, '');
        headerRow2.push('गुण', 'श्रेणी');
      });

      cls.subjects.forEach(subj => {
        headerRow1.push(`द्वितीय सत्र - ${subj}`, '');
        headerRow2.push('गुण', 'श्रेणी');
      });

      headerRow1.push('प्रथम सत्र एकूण', 'द्वितीय सत्र एकूण', 'वार्षिक सरासरी', 'टक्केवारी (%)', 'एकूण श्रेणी', 'निकाल स्थिती');
      headerRow2.push('', '', '', '', '', '');

      const classRows = [
        [appData.schoolInfo.schoolName],
        [`वार्षिक निकालपत्रक - ${cls.className}`, `सत्र: ${appData.schoolInfo.session}`, `वर्गशिक्षक: ${cls.teacher}`],
        [],
        headerRow1,
        headerRow2
      ];

      cls.students.forEach(st => {
        const res = calculateStudentResults(st, cls.subjects);
        const row = [st.roll, st.pen || '', st.name, st.gender, st.presentDays || 0];

        cls.subjects.forEach(subj => {
          row.push(st.sem1Marks ? st.sem1Marks[subj] : '', res.s1Grades[subj] || '');
        });

        cls.subjects.forEach(subj => {
          row.push(st.sem2Marks ? st.sem2Marks[subj] : '', res.s2Grades[subj] || '');
        });

        row.push(res.s1Total, res.s2Total, res.annualAvg, res.percentage, res.overallGrade, res.resultStatus);
        classRows.push(row);
      });

      const wsClass = XLSX.utils.aoa_to_sheet(classRows);
      XLSX.utils.book_append_sheet(wb, wsClass, sheetName);
    });

    const fileName = `शाळा_निकाल_${appData.schoolInfo.taluka}_${appData.schoolInfo.session}.xlsx`;
    XLSX.writeFile(wb, fileName);
    showToast(`Excel फाईल "${fileName}" डाउनलोड झाली!`, 'success');
  } catch (e) {
    console.error('Excel Export Error:', e);
    showToast('एक्सेल फाईल तयार करताना त्रुटी आली!', 'error');
  }
}

function exportRegisterExcel(classNum) {
  exportFullExcel();
}

function downloadJsonBackup() {
  const jsonStr = JSON.stringify(appData, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `शाळा_निकाल_बॅकअप_${appData.schoolInfo.session}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('JSON बॅकअप फाईल डाउनलोड झाली!', 'success');
}

function triggerImportBackup() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed && parsed.schoolInfo && parsed.classesData) {
          const hasSync = typeof FirebaseSync !== 'undefined';
          const sess = hasSync ? FirebaseSync.getSession() : null;
          const targetUdise = sess ? sess.udise : String(parsed.schoolInfo.udise || '').trim();

          const normalized = hasSync
            ? FirebaseSync.normalizeFirebaseAppData(parsed, targetUdise, () => createBlankSchoolData(targetUdise))
            : parsed;
          if (!normalized.schoolInfo) normalized.schoolInfo = {};
          if (targetUdise) normalized.schoolInfo.udise = targetUdise;
          normalized.updatedAt = Date.now();
          normalized.updatedBy = hasSync ? FirebaseSync.getDeviceId() : 'local';

          appData = normalized;
          saveDataToStorage(true); // save locally immediately without 800ms debounce
          updateHeaderSchoolInfo();
          renderCurrentTab();

          if (sess) {
            if (FirebaseSync.markPendingSync) FirebaseSync.markPendingSync(sess.udise, true);
            const ok = await FirebaseSync.pushDataNow(appData, { fullReplace: true });
            if (ok) {
              showToast(`✅ JSON बॅकअप रिस्टोअर होऊन क्लाउडवर सिंक झाला! (v${appData.version || 1})`, 'success');
            } else {
              const reason = FirebaseSync.getLastError ? FirebaseSync.getLastError() : 'कृपया इंटरनेट व लॉगिन तपासा.';
              showToast(`⚠️ बॅकअप या डिव्हाइसवर सेव्ह झाला, पण क्लाउड सिंक झाले नाही: ${reason}`, 'error');
            }
          } else {
            showToast('बॅकअप यशस्वीरीत्या रिस्टोअर झाला!', 'success');
          }
        } else {
          showToast('अवैध बॅकअप फाईल स्वरूप!', 'error');
        }
      } catch (err) {
        console.error('JSON import error:', err);
        showToast('फाईल वाचताना त्रुटी आली!', 'error');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function resetToOriginalData() {
  if (confirm('तुम्हाला खात्री आहे का? मूळ मोहपाडा शाळेचा २०२४-२५ चा डेटा पूर्ववत करायचा आहे का? चालू बदल निघून जातील.')) {
    localStorage.removeItem(STORAGE_KEY);
    loadDataFromStorage();
    updateHeaderSchoolInfo();
    renderCurrentTab();
    showToast('मूळ डेटा पूर्ववत करण्यात आला!', 'success');
  }
}

/* ==========================================================================
   PRINT ENGINE (A4 Landscape & Portrait Precision Management)
   ========================================================================== */

function applyPrintOrientation(preferredMode = null) {
  let mode = preferredMode;
  if (!mode) {
    if (['annual-register', 'marksheet', 'cce-entry', 'hajeri', 'class-ghoshwara', 'school-ghoshwara'].includes(currentTab)) {
      mode = 'landscape';
    } else if (currentTab === 'report-card' && reportCardFormat === 'booklet') {
      mode = 'landscape';
    } else {
      mode = 'portrait';
    }
  }

  if (typeof document !== 'undefined' && document.body) {
    document.body.setAttribute('data-print-mode', mode);

    let styleEl = document.getElementById('dynamic-print-page-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dynamic-print-page-style';
      if (document.head) document.head.appendChild(styleEl);
    }

    if (styleEl) {
      if (mode === 'landscape') {
        styleEl.innerHTML = `
          @page {
            size: A4 landscape !important;
            margin: 5mm 6mm !important;
          }
        `;
      } else {
        styleEl.innerHTML = `
          @page {
            size: A4 portrait !important;
            margin: 6mm 8mm !important;
          }
        `;
      }
    }
  }
}

function printDocument(orientation = null) {
  applyPrintOrientation(orientation);
  setTimeout(() => {
    window.print();
  }, 60);
}

// Hook browser native print trigger (Ctrl + P or Browser Menu -> Print)
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('beforeprint', () => {
    applyPrintOrientation();
  });
}

/* ==========================================================================
   UTILITY HELPERS
   ========================================================================== */

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : type === 'error' ? '❌' : '⚠️'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Window load trigger
window.addEventListener('DOMContentLoaded', () => {
  initApp();
});

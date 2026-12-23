import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  collection,
  doc,
  getFirestore,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyALS1yim14WVrZx7bJqwp0g_ig1B5XC_fs',
  authDomain: 'tilapia-farm-shaiful.firebaseapp.com',
  projectId: 'tilapia-farm-shaiful',
  storageBucket: 'tilapia-farm-shaiful.firebasestorage.app',
  messagingSenderId: '424179363752',
  appId: '1:424179363752:web:e6f5dbaa8d0952ef7ab79d'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const syncKeys = [
  'fishFarmRecordsV1',
  'tilapiaPondsV1',
  'tilapiaMarketBenchmarksV1',
  'tilapiaVisitsV1',
  'tilapiaFieldVisitsV1',
  'fishWeatherCustomAreas',
  'tilapiaHarvestClosuresV1',
  'tilapiaFinanceBudgetsV1',
  'tilapiaFarmerFinanceActualV1',
  'tilapiaPrivateSeedV1'
];
let activeUser = null;
let member = null;
let syncReady = false;
let stopCloudListener = null;
let refreshAdminList = null;
let registrationInProgress = false;
const writeTimers = new Map();
const originalSetItem = Storage.prototype.setItem;
const originalRemoveItem = Storage.prototype.removeItem;

const style = document.createElement('style');
style.textContent = `
  body.firebase-starting .app { visibility: hidden; }
  #firebaseGate { position: fixed; inset: 0; z-index: 10000; overflow: auto; display: grid; place-items: center; padding: 22px; background: #f4f7f3; color: #17352f; font-family: 'IBM Plex Sans Thai', sans-serif; }
  #firebaseGate * { box-sizing: border-box; }
  .fb-card { width: min(100%, 480px); background: #fff; border: 1px solid #e1e9e2; border-radius: 18px; padding: 28px; box-shadow: 0 12px 38px #17352f14; }
  .fb-card h1 { margin: 0 0 6px; color: #1f6f50; font-size: 25px; }
  .fb-card p { color: #718078; margin: 0 0 16px; line-height: 1.6; }
  .fb-card label { display: block; margin: 12px 0 5px; color: #52645a; font-size: 14px; }
  .fb-card input { width: 100%; border: 1px solid #dbe5dd; border-radius: 9px; padding: 12px; font: inherit; font-size: 16px; color: #17352f; }
  .fb-card input:focus { outline: 2px solid #9ac8ac; border-color: #2b8260; }
  .fb-actions { display: flex; gap: 9px; flex-wrap: wrap; margin-top: 18px; }
  .fb-actions button { border: 0; border-radius: 9px; padding: 11px 16px; font: inherit; font-weight: 600; cursor: pointer; }
  .fb-primary { background: #26785c; color: #fff; }
  .fb-secondary { background: #eff4ef; color: #315946; }
  .fb-error { color: #ad453e !important; margin-top: 12px !important; }
  .fb-note { border-radius: 10px; background: #f1f7f1; padding: 12px; color: #496653; font-size: 14px; line-height: 1.55; }
  .fb-admin { border-top: 1px solid #e7eee9; margin-top: 18px; padding-top: 15px; }
  .fb-pending-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; border: 1px solid #e7eee9; border-radius: 9px; padding: 10px; margin-top: 8px; }
  .fb-pending-row small { display: block; color: #718078; }
  .fb-pending-row button { background: #26785c; color: white; border: 0; border-radius: 7px; padding: 7px 10px; font: inherit; cursor: pointer; }
  .fb-userline { font-size: 13px; color: #74847a; margin-top: 9px; }
`;
document.head.append(style);

const gate = document.createElement('div');
gate.id = 'firebaseGate';
gate.innerHTML = `<section class="fb-card" aria-live="polite"><h1>กำลังเชื่อมต่อระบบฟาร์ม</h1><p>ตรวจสอบบัญชีและสิทธิ์การใช้งาน</p><div id="fbGateBody" class="fb-note">กรุณารอสักครู่…</div></section>`;
document.body.append(gate);

const gateBody = gate.querySelector('#fbGateBody');
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const normalizeUsername = value => value.normalize('NFKC').trim().toLocaleLowerCase();
function authEmail(username) {
  const bytes = new TextEncoder().encode(normalizeUsername(username));
  let binary = '';
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  const encoded = btoa(binary).replace(/=+$/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  return `${encoded}@tilapia-farm-shaiful.firebaseapp.com`;
}
function setError(message) {
  const error = gate.querySelector('#fbError');
  if (error) error.textContent = message;
}
function showLogin(error = '') {
  gateBody.className = '';
  gateBody.innerHTML = `<h1>เข้าสู่ระบบฟาร์ม</h1><p>ใช้ชื่อผู้ใช้และ PIN ของคุณ ข้อมูลฟาร์มจะเปิดให้เฉพาะบัญชีที่แอดมินอนุมัติแล้ว</p>
    <form id="fbLoginForm"><label for="fbLoginName">ชื่อผู้ใช้</label><input id="fbLoginName" autocomplete="username" required maxlength="40">
    <label for="fbLoginPin">PIN (6–8 หลัก)</label><input id="fbLoginPin" type="password" inputmode="numeric" autocomplete="current-password" pattern="[0-9]{6,8}" minlength="6" maxlength="8" required>
    <div id="fbError" class="fb-error">${escapeHtml(error)}</div><div class="fb-actions"><button class="fb-primary" type="submit">เข้าสู่ระบบ</button><button class="fb-secondary" id="fbShowRegister" type="button">สมัครบัญชี</button></div></form>
    <div class="fb-userline">สมัครได้โดยไม่ต้องใช้อีเมล แต่ต้องรอผู้ดูแลอนุมัติก่อนใช้งาน</div>`;
  gate.querySelector('#fbShowRegister').onclick = () => showRegister();
  gate.querySelector('#fbLoginForm').onsubmit = async event => {
    event.preventDefault();
    const username = gate.querySelector('#fbLoginName').value.trim();
    const pin = gate.querySelector('#fbLoginPin').value;
    if (!/^\d{6,8}$/.test(pin)) return setError('กรุณาใส่ PIN ตัวเลข 6–8 หลัก');
    try { await signInWithEmailAndPassword(auth, authEmail(username), pin); }
    catch (error) { setError(friendlyError(error)); }
  };
}
function showRegister(error = '') {
  gateBody.className = '';
  gateBody.innerHTML = `<h1>สมัครขอใช้ระบบ</h1><p>หลังสมัคร บัญชีจะอยู่ในสถานะรออนุมัติ และยังไม่สามารถเข้าถึงข้อมูลฟาร์ม</p>
    <form id="fbRegisterForm"><label for="fbDisplayName">ชื่อที่ใช้แสดง</label><input id="fbDisplayName" autocomplete="name" required maxlength="80">
    <label for="fbRegisterName">ชื่อผู้ใช้</label><input id="fbRegisterName" autocomplete="username" required minlength="3" maxlength="40" pattern="[A-Za-z0-9ก-๙._ -]+">
    <label for="fbRegisterPin">ตั้ง PIN ตัวเลข (6–8 หลัก)</label><input id="fbRegisterPin" type="password" inputmode="numeric" autocomplete="new-password" pattern="[0-9]{6,8}" minlength="6" maxlength="8" required>
    <div id="fbError" class="fb-error">${escapeHtml(error)}</div><div class="fb-actions"><button class="fb-primary" type="submit">ส่งคำขอสมัคร</button><button class="fb-secondary" id="fbBackLogin" type="button">กลับเข้าสู่ระบบ</button></div></form>`;
  gate.querySelector('#fbBackLogin').onclick = () => showLogin();
  gate.querySelector('#fbRegisterForm').onsubmit = async event => {
    event.preventDefault();
    const displayName = gate.querySelector('#fbDisplayName').value.trim();
    const username = gate.querySelector('#fbRegisterName').value.trim();
    const pin = gate.querySelector('#fbRegisterPin').value;
    if (!/^\d{6,8}$/.test(pin)) return setError('PIN ต้องเป็นตัวเลข 6–8 หลัก');
    try {
      registrationInProgress = true;
      const credential = await createUserWithEmailAndPassword(auth, authEmail(username), pin);
      await updateProfile(credential.user, { displayName });
      await setDoc(doc(db, 'members', credential.user.uid), {
        displayName, username, status: 'pending', role: 'worker', createdAt: serverTimestamp()
      });
      registrationInProgress = false;
      activeUser = credential.user;
      member = { displayName, username, status: 'pending', role: 'worker' };
      showPending(member);
    } catch (error) {
      registrationInProgress = false;
      if (auth.currentUser) await signOut(auth);
      setError(friendlyError(error));
    }
  };
}
function friendlyError(error) {
  const code = error?.code || '';
  if (code.includes('email-already-in-use')) return 'ชื่อผู้ใช้นี้มีผู้ใช้แล้ว';
  if (code.includes('invalid-credential') || code.includes('user-not-found') || code.includes('wrong-password')) return 'ชื่อผู้ใช้หรือ PIN ไม่ถูกต้อง';
  if (code.includes('weak-password')) return 'PIN ต้องมีอย่างน้อย 6 หลัก';
  if (code.includes('permission-denied')) return 'ยังเชื่อมกฎ Firestore ไม่ครบ กรุณาลองอีกครั้งหลังตั้งค่ากฎ';
  if (code.includes('network-request-failed')) return 'เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาลองอีกครั้ง';
  return 'ทำรายการไม่สำเร็จ กรุณาตรวจข้อมูลแล้วลองอีกครั้ง';
}
function showPending(profile) {
  gateBody.className = '';
  gateBody.innerHTML = `<h1>คำขอสมัครอยู่ระหว่างอนุมัติ</h1><p>สวัสดี ${escapeHtml(profile.displayName || profile.username)} บัญชีของคุณยังไม่ได้รับอนุมัติจากผู้ดูแล</p><div class="fb-note">เมื่อแอดมินอนุมัติแล้ว ให้เข้าสู่ระบบด้วยชื่อผู้ใช้และ PIN เดิมอีกครั้ง</div><div class="fb-actions"><button class="fb-secondary" id="fbSignOut">ออกจากบัญชี</button></div>`;
  gate.querySelector('#fbSignOut').onclick = () => signOut(auth);
}
function showRejected(profile) {
  gateBody.className = '';
  gateBody.innerHTML = `<h1>ยังไม่สามารถเข้าใช้ระบบ</h1><p>คำขอสมัครของ ${escapeHtml(profile.displayName || profile.username)} ไม่ได้รับอนุมัติ กรุณาติดต่อผู้ดูแลฟาร์ม</p><div class="fb-actions"><button class="fb-secondary" id="fbSignOut">ออกจากบัญชี</button></div>`;
  gate.querySelector('#fbSignOut').onclick = () => signOut(auth);
}
async function renderAdminPanel(container = gateBody) {
  if (!member || !['owner', 'manager'].includes(member.role)) return;
  let pending = [];
  try {
    const snapshot = await getDocs(query(collection(db, 'members'), where('status', '==', 'pending')));
    pending = snapshot.docs.map(item => ({ id: item.id, ...item.data() }));
  } catch { return; }
  let panel = container.querySelector('#fbAdminPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'fbAdminPanel';
    panel.className = 'fb-admin';
    container.append(panel);
  }
  panel.innerHTML = `<strong>คำขอที่รออนุมัติ (${pending.length})</strong>`;
  if (!pending.length) {
    panel.insertAdjacentHTML('beforeend', '<p>ไม่มีคำขอใหม่</p>');
    return;
  }
  for (const request of pending) {
    const row = document.createElement('div');
    row.className = 'fb-pending-row';
    const text = document.createElement('div');
    text.innerHTML = `<b>${escapeHtml(request.displayName || request.username)}</b><small>${escapeHtml(request.username || '')}</small>`;
    const actions = document.createElement('div');
    const approve = document.createElement('button');
    approve.textContent = 'อนุมัติ';
    approve.onclick = async () => {
      approve.disabled = true;
      try {
        await updateDoc(doc(db, 'members', request.id), { status: 'approved', updatedAt: serverTimestamp() });
        await renderAdminPanel();
      } catch {
        approve.disabled = false;
        alert('อนุมัติไม่สำเร็จ ตรวจสอบกฎ Firestore');
      }
    };
    actions.append(approve);
    row.append(text, actions);
    panel.append(row);
  }
}
function installAdminButton() {
  if (!member || !['owner', 'manager'].includes(member.role) || document.getElementById('fbAdminButton')) return;
  const button = document.createElement('button');
  button.id = 'fbAdminButton';
  button.textContent = 'อนุมัติผู้ใช้';
  button.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:9998;border:0;border-radius:999px;background:#26785c;color:#fff;padding:12px 18px;font:600 15px IBM Plex Sans Thai,sans-serif;box-shadow:0 5px 18px #17352f30;cursor:pointer';
  button.onclick = async () => {
    gateBody.className = '';
    gateBody.innerHTML = '<h1>จัดการผู้ใช้และข้อมูลตั้งต้น</h1><p>อนุมัติผู้ใช้ก่อนให้เข้าถึงข้อมูลฟาร์ม</p><div id="fbAdminPanel" class="fb-admin">กำลังโหลด…</div><div class="fb-admin"><strong>นำเข้าข้อมูล Proof</strong><p>เลือกไฟล์ private-data/proof-seed.json เพื่อเก็บชุด Proof/Visiting ใน Firebase โดยไม่รวมไฟล์ข้อมูลไว้ใน GitHub</p><input id="fbSeedFile" type="file" accept="application/json,.json"><div id="fbSeedError" class="fb-error"></div></div><div class="fb-actions"><button class="fb-secondary" id="fbCloseAdmin">ปิด</button></div>';
    document.body.append(gate);
    gate.querySelector('#fbCloseAdmin').onclick = () => gate.remove();
    gate.querySelector('#fbSeedFile').onchange = async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      const status = gate.querySelector('#fbSeedError');
      try {
        const data = JSON.parse(await file.text());
        if (!Array.isArray(data.proofRecords) || !Array.isArray(data.individualReportData)) throw new Error('รูปแบบไฟล์ไม่ถูกต้อง');
        const value = JSON.stringify(data);
        await setDoc(doc(db, 'farmState', 'tilapiaPrivateSeedV1'), { value, updatedBy: activeUser.uid, updatedAt: serverTimestamp() }, { merge: true });
        originalSetItem.call(localStorage, 'tilapiaPrivateSeedV1', value);
        status.textContent = 'นำเข้าข้อมูลสำเร็จ กำลังโหลดข้อมูลจาก Firebase…';
        setTimeout(() => location.reload(), 700);
      } catch (error) {
        status.textContent = error?.message || 'นำเข้าข้อมูลไม่สำเร็จ';
      }
    };
    await renderAdminPanel(gateBody);
  };
  document.body.append(button);
}
async function prepareCloudState() {
  const stateRef = collection(db, 'farmState');
  const snapshot = await getDocs(stateRef);
  let stateChanged = false;
  if (snapshot.empty) {
    for (const key of syncKeys) {
      const value = localStorage.getItem(key);
      if (value !== null) {
        await setDoc(doc(db, 'farmState', key), { value, updatedBy: activeUser.uid, updatedAt: serverTimestamp() });
      }
    }
  } else {
    const cloudKeys = new Set();
    for (const item of snapshot.docs) {
      cloudKeys.add(item.id);
      if (syncKeys.includes(item.id) && typeof item.data().value === 'string') {
        stateChanged ||= localStorage.getItem(item.id) !== item.data().value;
        originalSetItem.call(localStorage, item.id, item.data().value);
      }
    }
    // Keep and upload local data that has not reached Firestore yet. Removing it
    // here made a local save disappear on the next reload when only some keys
    // already existed in the shared farmState collection.
    for (const key of syncKeys) {
      if (cloudKeys.has(key)) continue;
      const value = localStorage.getItem(key);
      if (value !== null) {
        await setDoc(doc(db, 'farmState', key), { value, updatedBy: activeUser.uid, updatedAt: serverTimestamp() });
      }
    }
  }
  syncReady = true;
  if (stopCloudListener) stopCloudListener();
  stopCloudListener = onSnapshot(stateRef, changes => {
    if (!syncReady) return;
    let shouldReload = false;
    for (const change of changes.docChanges()) {
      const data = change.doc.data();
      if (change.type !== 'removed' && data.updatedBy !== activeUser.uid && syncKeys.includes(change.doc.id) && typeof data.value === 'string') {
        originalSetItem.call(localStorage, change.doc.id, data.value);
        shouldReload = true;
      }
    }
    if (shouldReload) location.reload();
  });
  return stateChanged;
}
Storage.prototype.setItem = function (key, value) {
  originalSetItem.call(this, key, value);
  if (this !== localStorage || !syncReady || !activeUser || !syncKeys.includes(String(key))) return;
  clearTimeout(writeTimers.get(key));
  writeTimers.set(key, setTimeout(() => {
    setDoc(doc(db, 'farmState', String(key)), { value: String(value), updatedBy: activeUser.uid, updatedAt: serverTimestamp() }, { merge: true })
      .catch(error => {
        console.warn('Firebase save failed for', key, error);
        const reason = error?.code === 'permission-denied'
          ? 'Firebase ปฏิเสธสิทธิ์บันทึก ตรวจสอบสถานะอนุมัติของบัญชีและ Firestore Rules'
          : 'ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง';
        window.dispatchEvent(new CustomEvent('farm-cloud-save-error', { detail: { key: String(key), reason } }));
      });
  }, 500));
};
Storage.prototype.removeItem = function (key) {
  originalRemoveItem.call(this, key);
  if (this !== localStorage || !syncReady || !activeUser || !syncKeys.includes(String(key))) return;
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js').then(({ deleteDoc }) => deleteDoc(doc(db, 'farmState', String(key)))).catch(() => {});
};

window.addEventListener('farm-cloud-save-error', event => {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = `เก็บข้อมูลไว้ในเครื่องแล้ว แต่ส่งขึ้น Firebase ไม่สำเร็จ (${event.detail?.reason || 'ลองใหม่อีกครั้ง'})`;
  toast.classList.add('show');
  clearTimeout(window.farmCloudSaveToastTimer);
  window.farmCloudSaveToastTimer = setTimeout(() => toast.classList.remove('show'), 6000);
});

onAuthStateChanged(auth, async user => {
  if (registrationInProgress) return;
  activeUser = user;
  member = null;
  window.farmCurrentUser = null;
  syncReady = false;
  if (stopCloudListener) { stopCloudListener(); stopCloudListener = null; }
  if (!user) {
    document.body.classList.remove('firebase-starting');
    showLogin();
    return;
  }
  gateBody.className = 'fb-note';
  gateBody.textContent = 'กำลังตรวจสอบสถานะบัญชี…';
  try {
    const memberRef = doc(db, 'members', user.uid);
    let profileSnap = await getDoc(memberRef);
    if (!profileSnap.exists()) {
      const displayName = user.displayName || 'ผู้ใช้ใหม่';
      await setDoc(memberRef, { displayName, username: user.email?.split('@')[0] || 'user', status: 'pending', role: 'worker', createdAt: serverTimestamp() });
      profileSnap = await getDoc(memberRef);
    }
    member = profileSnap.data();
    window.farmCurrentUser = { uid: user.uid, username: member.username || user.email?.split('@')[0] || '', displayName: member.displayName || member.username || 'ผู้ใช้', role: member.role || 'worker' };
    if (member.status === 'pending') {
      showPending(member);
      return;
    }
    if (member.status !== 'approved') {
      showRejected(member);
      return;
    }
    const stateChanged = await prepareCloudState();
    if (stateChanged) { location.reload(); return; }
    document.body.classList.remove('firebase-starting');
    gate.remove();
    installAdminButton();`r`n    window.dispatchEvent(new Event("farm-auth-ready"));
  } catch (error) {
    gateBody.className = '';
    gateBody.innerHTML = `<h1>เชื่อมต่อ Firebase ไม่สำเร็จ</h1><p>บัญชียังไม่ได้รับสิทธิ์อ่านโปรไฟล์สมาชิก</p><div class="fb-note">${escapeHtml(friendlyError(error))}<br>ฐานข้อมูลยังปิดกั้นการเข้าถึงอยู่ กรุณาติดตั้ง Firestore Rules ก่อนให้ผู้ใช้สมัคร</div><div class="fb-actions"><button class="fb-secondary" id="fbTryAgain">ลองอีกครั้ง</button><button class="fb-secondary" id="fbSignOut">ออกจากบัญชี</button></div>`;
    gate.querySelector('#fbTryAgain').onclick = () => location.reload();
    gate.querySelector('#fbSignOut').onclick = () => signOut(auth);
  }
});

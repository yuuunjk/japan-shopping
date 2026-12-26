/**
 * ══════════════════════════════════════════════════════════════════════
 *  ☁️ 일본 쇼핑 리스트 — 구글 드라이브 자동 백업용 Google Apps Script  v1.0.0
 *  https://yuuunjk.github.io/japan-shopping/
 * ══════════════════════════════════════════════════════════════════════
 *
 *  '일본 쇼핑 리스트'(⚙️ 설정 → ☁️ 구글 드라이브 자동 저장)가 직접 추가한 물건·사진·구매 체크·메모를
 *  내 구글 드라이브에 japan_shopping_backup.json 파일 하나로 백업하고 복원하는 작은 서버예요.
 *  앱을 지웠다 다시 깔아도 이 파일에서 그대로 불러와요.
 *
 *  [설치 순서 · 한 번만 하면 돼요]
 *  1) https://script.google.com/ → [새 프로젝트]
 *  2) 편집기 안의 기본 코드(function myFunction...)를 모두 지우고, 이 파일 내용을 통째로 붙여넣고 저장(Ctrl+S).
 *  3) 오른쪽 위 [배포] → [새 배포] → 유형(톱니) [웹 앱]
 *     · 설명: japan-shopping backup
 *     · 다음 사용자로 실행: 나
 *     · 액세스 권한: 모든 사용자      ← '익명 포함'이어야 폰에서 바로 돼요
 *     → [배포]  (처음이면 권한 승인 창이 뜸 → 허용)
 *  4) 나온 '웹 앱 URL'(https://script.google.com/macros/s/…/exec)을 복사해서
 *     일본 쇼핑 리스트 → ⚙️ 설정 → ☁️ 구글 드라이브 자동 저장 → Apps Script 웹앱 주소에 붙여넣고 [저장].
 *  5) 백업 비밀번호(선택): 앱의 '백업 비밀번호' 칸에 적어 두면 그 값의 해시가 백업 파일에 함께 걸려요.
 *     다른 기기에서 불러올 때 같은 비밀번호를 적어야 열립니다. 비워두면 주소를 아는 사람은 읽을 수 있어요.
 *     (한 번 걸린 비밀번호는 앱에서 바꿀 수 없어요. 바꾸거나 없애려면 편집기에서 resetBackupPassword() 를 한 번 실행하세요.)
 *  ※ 코드를 고친 뒤에는 [배포] → [배포 관리] → 연필(수정) → 버전 [새 버전] → [배포].
 *     (주소는 그대로예요. 새로 배포하면 주소가 바뀝니다)
 *  ※ 이 스크립트 URL(/exec)을 아는 사람은 백업을 읽을 수 있어요(비밀번호를 걸면 비밀번호를 아는 사람만).
 *     주소를 카톡·메모에 그대로 남기지 말아 주세요.
 *
 *  [드라이브에 만들어지는 것]
 *   · 폴더: japan-shopping-backup
 *   · 파일: japan_shopping_backup.json
 *     { app:'japan-shopping', schema:1, pw:'sha256:…', savedAt:1766…, savedAtIso:'…',
 *       data:{ checks:{id:true}, memos:{id:'메모'}, userItems:[{id,cat,name,…,img:'data:image/jpeg;base64,…'}] } }
 *
 *  [동작]
 *   GET  ?action=ping[&pw=…][&callback=…]    → 연결 확인 · 백업 유무 · 비밀번호 필요 여부
 *   GET  ?action=pull[&pw=…][&callback=…]    → 백업 가져오기 (비밀번호 검증)
 *   POST { action:'push', pw, savedAt, data } → 백업 저장 (비밀번호 검증 · 잠금)
 *   callback 이 있으면 JSONP(callback({...}))로 돌려줍니다.
 * ══════════════════════════════════════════════════════════════════════
 */

var APP_NAME = 'japan-shopping';
var SCRIPT_VERSION = '1.0.0';
var FOLDER_NAME = 'japan-shopping-backup';
var FILE_NAME = 'japan_shopping_backup.json';
var MAX_TEXT = 12 * 1024 * 1024;   // 12MB — 사진(base64)을 여러 장 넣어도 여유

/* ── 웹 앱 진입점 ───────────────────────────────────────────── */
function doGet(e){
  var p = (e && e.parameter) || {};
  var out;
  try{ out = handleGet_(p); }
  catch(err){ out = { ok:false, error:'server', message:String((err && err.message) || err) }; }
  return reply_(out, p.callback);
}

function doPost(e){
  var cb = (e && e.parameter && e.parameter.callback) || '';
  var raw = (e && e.postData && e.postData.contents) || '{}';
  if(raw.length > MAX_TEXT){
    return reply_({ ok:false, error:'too_big', message:'백업이 너무 커요.' }, cb);
  }
  var body = {};
  try{ body = JSON.parse(raw) || {}; }catch(err){ body = {}; }
  var out;
  try{ out = handlePost_(body); }
  catch(err){ out = { ok:false, error:'server', message:String((err && err.message) || err) }; }
  return reply_(out, cb);
}

function reply_(obj, cb){
  var text = JSON.stringify(obj);
  var name = String(cb || '');
  if(/^[A-Za-z_$][A-Za-z0-9_$.]*$/.test(name)){
    return ContentService.createTextOutput(name + '(' + text + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON);
}

/* ── 읽기 (ping · pull) ─────────────────────────────────────── */
function handleGet_(p){
  var action = String(p.action || 'ping');
  var given = normPw_(p.pw);
  var st = readBackup_();
  var stored = st ? normPw_(st.pw) : '';
  var authorized = !stored || stored === given;

  if(action === 'ping'){
    return {
      ok:true, app:APP_NAME, version:SCRIPT_VERSION,
      hasBackup: !!st,
      savedAt: st ? Number(st.savedAt || 0) : 0,
      pwRequired: !!stored,
      authorized: authorized,
      items: (st && st.data && st.data.userItems && st.data.userItems.length) ? st.data.userItems.length : 0
    };
  }
  if(action === 'pull'){
    if(!st) return { ok:true, app:APP_NAME, hasBackup:false };
    if(!authorized) return { ok:false, error:'password', message:'백업 비밀번호가 맞지 않아요.' };
    return {
      ok:true, app:APP_NAME, hasBackup:true,
      savedAt: Number(st.savedAt || 0), savedAtIso: String(st.savedAtIso || ''),
      data: st.data || {}
    };
  }
  return { ok:false, error:'unknown_action' };
}

/* ── 쓰기 (push) ────────────────────────────────────────────── */
function handlePost_(b){
  if(String(b.action || '') !== 'push') return { ok:false, error:'unknown_action' };
  var lock = LockService.getScriptLock();
  if(!lock.tryLock(25000)) return { ok:false, error:'busy', message:'다른 저장이 진행 중이에요. 잠시 뒤 다시 해 주세요.' };
  try{
    var st = readBackup_();
    var stored = st ? normPw_(st.pw) : '';
    var given = normPw_(b.pw);
    if(stored && stored !== given) return { ok:false, error:'password', message:'백업 비밀번호가 맞지 않아요.' };

    var data = (b.data && typeof b.data === 'object') ? b.data : {};
    var savedAt = Number(b.savedAt || 0) || (new Date()).getTime();
    var out = {
      app: APP_NAME, schema: 1,
      pw: given,                       /* 첫 저장 때 걸린 비밀번호(해시). 이후 저장은 같은 비밀번호여야 통과 */
      savedAt: savedAt,
      savedAtIso: new Date(savedAt).toISOString(),
      data: data
    };
    var text = JSON.stringify(out);
    if(text.length > MAX_TEXT) return { ok:false, error:'too_big', message:'백업이 너무 커요.' };
    writeBackup_(text);
    return { ok:true, app:APP_NAME, version:SCRIPT_VERSION, savedAt:savedAt };
  } finally {
    try{ lock.releaseLock(); }catch(e){}
  }
}

/* ── 드라이브 파일 읽고 쓰기 ────────────────────────────────── */
function appFolder_(){
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  if(it.hasNext()) return it.next();
  return DriveApp.createFolder(FOLDER_NAME);
}

function findBackupFile_(){
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  if(!it.hasNext()) return null;
  var files = it.next().getFilesByName(FILE_NAME);
  return files.hasNext() ? files.next() : null;
}

function readBackup_(){
  var f = findBackupFile_();
  if(!f) return null;
  try{
    var text = f.getBlob().getDataAsString('UTF-8');
    var o = JSON.parse(text);
    if(!o || typeof o !== 'object') return null;
    return o;
  }catch(err){
    return null;
  }
}

function writeBackup_(text){
  var folder = appFolder_();
  var files = folder.getFilesByName(FILE_NAME);
  if(files.hasNext()){
    files.next().setContent(text);
  } else {
    folder.createFile(FILE_NAME, text, 'application/json');
  }
}

function normPw_(v){
  return String(v || '').replace(/^\s+|\s+$/g, '').slice(0, 200);
}

/* ── 확인용 (편집기에서 한 번 실행해 보세요) ──────────────────
   실행 로그에 백업 상태가 찍힙니다. */
function checkBackup(){
  var st = readBackup_();
  Logger.log('앱: ' + APP_NAME + ' · 스크립트 ' + SCRIPT_VERSION);
  Logger.log('백업 파일: ' + (st ? '있음' : '아직 없음'));
  if(st){
    Logger.log('마지막 저장: ' + new Date(Number(st.savedAt || 0)));
    Logger.log('비밀번호 걸림: ' + (st.pw ? '예' : '아니요'));
    Logger.log('추가한 물건: ' + ((st.data && st.data.userItems) ? st.data.userItems.length : 0) + '개');
  }
}

/* 비밀번호를 잊었거나 바꾸고 싶을 때 — 편집기에서 이 함수를 한 번 실행하면
   백업 파일의 비밀번호(pw)를 지워요. 그 뒤 앱 설정에서 새 비밀번호를 넣고 저장하면 그 값이 새로 걸립니다.
   (백업 내용·사진은 그대로 남아요) */
function resetBackupPassword(){
  var st = readBackup_();
  if(!st){ Logger.log('백업 파일이 아직 없어요.'); return; }
  st.pw = '';
  writeBackup_(JSON.stringify(st));
  Logger.log('백업 비밀번호를 지웠어요. 이제 앱 설정에서 새 비밀번호를 넣고 저장하세요. (백업 내용은 그대로)');
}

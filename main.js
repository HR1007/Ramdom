const TASK_BRIEFS = {
  A1: {
    title: '【A1 任務：考生資訊維護】',
    situation: '您目前擔任 OSCE 考站的管理人員，獲反饋某考生報名資訊有誤，需立即在系統中更正，您需要確認系統介面在當前光線下的舒適度，並修正一位考生的基本資料。',
    goals: [
      { label: '介面調整', text: '登入系統後，查看「胰島素藥用藥諮詢」之測驗資料夾是否存在。' },
      { label: '資料修正', text: '點選「胰島素藥用藥諮詢」之測驗資料夾，進入測驗總覽列表「第一筆測驗」中，尋找該測驗之目標考生資料，請將其學號修改為「A12345678」。' },
      { label: '確認提交', text: '請留意系統的回饋資訊，確認修改成功後，即可結束本項任務。' },
    ]
  },
  A2: {
    title: '【A2 任務：作答紀錄管理】',
    situation: '您目前擔任 OSCE 考站的管理人員，考試結束後，您在整理後台數據時發現有一筆重複錄入的無效紀錄需要清除，以確保統計結果的正確性。',
    goals: [
      { label: '介面調整', text: '登入系統後，查看「胰島素藥用藥諮詢」之測驗資料夾是否存在。' },
      { label: '刪除紀錄', text: '點選「胰島素藥用藥諮詢」之測驗資料夾，查找測驗總覽列表「第一筆測驗」，並執行「刪除」動作，移除該筆測驗。' },
      { label: '決策確認', text: '請留意系統的回饋資訊，確認資料已成功移除後，即可結束本項任務。' },
    ]
  },
  B1: {
    title: '【B1 任務：考生資訊維護】',
    situation: '您目前擔任 OSCE 考站的管理人員，獲反饋某考生報名資訊有誤，需立即在系統中更正，您需要確認系統介面在當前光線下的舒適度，並修正一位考生的基本資料。',
    goals: [
      { label: '介面調整', text: '請先嘗試使用「忘記密碼」之功能，完成後登入系統後，請先切換至「深色模式」（或您偏好的視覺模式），查看「胰島素藥用藥諮詢」之測驗資料夾是否存在。' },
      { label: '資料修正', text: '點選「胰島素藥用藥諮詢」之測驗資料夾，進入測驗總覽列表「第一筆測驗(test)」中，尋找該測驗之目標考生資料，請將其學號修改為「A12345678」。' },
      { label: '確認提交', text: '請留意系統的回饋資訊，確認修改成功後，最後查看「系統日誌」，閱讀「密碼輸入錯誤」之日誌內容，即可結束本項任務。' },
    ]
  },
  B2: {
    title: '【B2 任務：作答紀錄管理】',
    situation: '您目前擔任 OSCE 考站的管理人員，考試結束後，您在整理後台數據時發現有一筆重複錄入的無效紀錄需要清除，以確保統計結果的正確性。',
    goals: [
      { label: '介面調整', text: '請先嘗試使用「忘記密碼」之功能，完成後登入系統後，請先切換至「深色模式」（或您偏好的視覺模式），查看「胰島素藥用藥諮詢」之測驗資料夾是否存在。' },
      { label: '刪除紀錄', text: '點選「胰島素藥用藥諮詢」之測驗資料夾，查找測驗總覽列表「第一筆測驗(test)」，並執行「刪除」動作，移除該筆測驗。' },
      { label: '決策確認', text: '請留意系統的回饋資訊，確認資料已成功移除後，最後查看「系統日誌」，閱讀「密碼輸入錯誤」之日誌內容，即可結束本項任務。' },
    ]
  }
};

let TASKS = [
  { id:'A1', label:'A1 任務', desc:'考生資訊維護', group:'a', max:8 },
  { id:'A2', label:'A2 任務', desc:'作答紀錄管理', group:'a', max:7 },
  { id:'B1', label:'B1 任務', desc:'考生資訊維護', group:'b', max:8 },
  { id:'B2', label:'B2 任務', desc:'作答紀錄管理', group:'b', max:8 },
];
const SETTINGS_KEY = 'osce_task_settings';
function totalMax(){ return TASKS.reduce((s,t)=>s+t.max,0); }
const STORAGE_KEY = 'osce_task_randomizer_state';
let state = { counts:{A1:0,A2:0,B1:0,B2:0}, history:[], counter:1 };

function save(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){} }
function load(){ try{ const r = localStorage.getItem(STORAGE_KEY); if(r) state = JSON.parse(r); }catch(e){} }

function availableTasks(){ return TASKS.filter(t => state.counts[t.id] < t.max); }

function assign(){
  const avail = availableTasks();
  if(!avail.length){ alert('所有任務已額滿！'); return; }
  const task = avail[Math.floor(Math.random() * avail.length)];
  const raw = document.getElementById('name-input').value.trim();
  const name = raw || ('受測者 ' + String(state.counter).padStart(2,'0'));
  const now = new Date();
  const time = (now.getMonth()+1).toString().padStart(2,'0') + '/' + now.getDate().toString().padStart(2,'0') + ' ' + now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  state.counts[task.id]++;
  state.history.unshift({ name, taskId:task.id, taskDesc:task.desc, time, group:task.group });
  state.counter++;
  document.getElementById('name-input').value = '';
  save(); renderAll(); showResult(name, task); showModal(task);
}

function showResult(name, task){
  const box = document.getElementById('result-box');
  const isB = task.group === 'b';
  box.className = 'result-box show' + (isB ? ' group-b' : '');
  document.getElementById('result-task-id').className = 'result-task' + (isB ? ' group-b' : '');
  document.getElementById('result-task-id').textContent = task.id;
  document.getElementById('result-name').textContent = name + ' 已分配至';
  document.getElementById('result-desc').textContent = task.label + '：' + task.desc;
}

function showModal(task){
  const brief = TASK_BRIEFS[task.id];
  const goalsHtml = brief.goals.map((g,i)=>`<li><b>${g.label}：</b>${g.text}</li>`).join('');
  document.getElementById('modal-content').innerHTML = `
    <div class="modal-card">
      <div class="modal-card-title">${brief.title}</div>
      <ul class="modal-bullet">
        <li><b>情境描述：</b>${brief.situation}</li>
        <li><b>您的目標任務：</b>
          <ol class="modal-sublist">${goalsHtml}</ol>
        </li>
      </ul>
    </div>`;
  document.getElementById('modal-overlay').classList.add('show');
}

function closeModal(e){
  if(e.target===document.getElementById('modal-overlay'))
    document.getElementById('modal-overlay').classList.remove('show');
}

function resetAll(){
  if(!confirm('確定要重置所有分配紀錄嗎？')) return;
  state = { counts:{A1:0,A2:0,B1:0,B2:0}, history:[], counter:1 };
  document.getElementById('result-box').className = 'result-box';
  save(); renderAll();
}

function renderAll(){ renderCards(); renderHistory(); renderStats(); document.getElementById('btn-assign').disabled = !availableTasks().length; }

function renderCards(){
  const grid = document.getElementById('task-grid');
  grid.innerHTML = '';
  TASKS.forEach(t => {
    const cnt = state.counts[t.id], full = cnt >= t.max, pct = Math.round((cnt/t.max)*100), isB = t.group==='b';
    const members = state.history.filter(h => h.taskId===t.id).map(h=>h.name);
    const card = document.createElement('div');
    card.className = 'task-card' + (full?' full':'');
    card.innerHTML = `
      <div class="task-header">
        <span class="tc-badge${isB?' group-b':''}">${t.id}</span>
        <span class="tc-count"><span>${cnt}</span> / ${t.max}</span>
      </div>
      <div class="tc-label">${t.desc}${full?' · 已額滿':''}</div>
      <div class="tc-bar"><div class="tc-bar-fill${full?' full':''}" style="width:${pct}%"></div></div>
      <div class="pill-row">${members.map(m=>`<span class="pill${isB?' group-b':''}">${m}</span>`).join('')}</div>`;
    grid.appendChild(card);
  });
}

function renderHistory(){
  const list = document.getElementById('history-list');
  if(!state.history.length){ list.innerHTML='<div class="empty-state">尚未分配任何受測者</div>'; return; }
  list.innerHTML = state.history.map((h,i)=>`
    <div class="h-item">
      <span class="h-num">#${state.history.length-i}</span>
      <span class="h-name" contenteditable="true" data-idx="${i}" onblur="renamePerson(this)">${h.name}</span>
      <span class="h-task${h.group==='b'?' group-b':''}" onclick="viewTaskBrief('${h.taskId}')" style="cursor:pointer">${h.taskId}</span>
      <span class="h-time">${h.time}</span>
      <button class="btn-del-item" onclick="deleteItem(${i})" title="刪除">✕</button>
    </div>`).join('');
}

function deleteItem(idx){
  const item = state.history[idx];
  state.counts[item.taskId]--;
  state.history.splice(idx, 1);
  save(); renderAll();
}

function viewTaskBrief(taskId){
  const task = TASKS.find(t => t.id === taskId);
  if(task) showModal(task);
}

function renamePerson(el){
  const idx = parseInt(el.dataset.idx);
  const newName = el.textContent.trim();
  if(!newName){ el.textContent = state.history[idx].name; return; }
  state.history[idx].name = newName;
  save();
  renderCards();
}

function renderStats(){
  const total = Object.values(state.counts).reduce((a,b)=>a+b,0);
  const full = TASKS.filter(t => state.counts[t.id] >= t.max).length;
  document.getElementById('st-total').textContent = total;
  document.getElementById('st-remain').textContent = totalMax()-total;
  document.getElementById('st-full').textContent = full+' / 4';
}

/* ── Settings ── */
function loadSettings(){
  try{
    const s = localStorage.getItem(SETTINGS_KEY);
    if(s) TASKS = JSON.parse(s);
  }catch(e){}
}

function saveSettings(){
  try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(TASKS)); }catch(e){}
}

function openSettings(){
  const tbody = document.getElementById('settings-tbody');
  tbody.innerHTML = '';
  TASKS.forEach(t => addSettingRow(t));
  updateSettingsTotal();
  document.getElementById('settings-title-input').value = document.getElementById('header-title').textContent;
  document.getElementById('settings-overlay').classList.add('show');
}

function closeSettings(){
  document.getElementById('settings-overlay').classList.remove('show');
}

function addSettingRow(t){
  t = t || { id:'', label:'', desc:'', group:'a', max:7 };
  const tbody = document.getElementById('settings-tbody');
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input class="st-input" value="${t.id}" placeholder="A1" maxlength="6"/></td>
    <td><input class="st-input" value="${t.label}" placeholder="A1 任務"/></td>
    <td><input class="st-input" value="${t.desc}" placeholder="考生資訊維護"/></td>
    <td><select class="st-select">
      <option value="a"${t.group==='a'?' selected':''}>A 組</option>
      <option value="b"${t.group==='b'?' selected':''}>B 組</option>
    </select></td>
    <td><input class="st-num" type="number" min="1" max="99" value="${t.max}" oninput="updateSettingsTotal()"/></td>
    <td><button class="btn-del-row" onclick="deleteSettingRow(this)">✕</button></td>`;
  tbody.appendChild(tr);
}

function deleteSettingRow(btn){
  const rows = document.querySelectorAll('#settings-tbody tr');
  if(rows.length <= 1){ alert('至少需要保留一項任務'); return; }
  btn.closest('tr').remove();
  updateSettingsTotal();
}

function updateSettingsTotal(){
  const nums = document.querySelectorAll('.st-num');
  const sum = Array.from(nums).reduce((s,n)=>s+(parseInt(n.value)||0),0);
  document.getElementById('settings-total').textContent = sum;
}

function applySettings(){
  const rows = document.querySelectorAll('#settings-tbody tr');
  const newTasks = Array.from(rows).map(tr=>{
    const inputs = tr.querySelectorAll('.st-input');
    const sel = tr.querySelector('.st-select');
    const num = tr.querySelector('.st-num');
    return {
      id: inputs[0].value.trim(),
      label: inputs[1].value.trim() || inputs[0].value.trim()+' 任務',
      desc: inputs[2].value.trim(),
      group: sel.value,
      max: Math.max(1, parseInt(num.value)||1),
    };
  }).filter(t=>t.id);

  if(!newTasks.length){ alert('請至少設定一項任務'); return; }

  // preserve existing counts for tasks that still exist
  const newCounts = {};
  newTasks.forEach(t=>{ newCounts[t.id] = state.counts[t.id] || 0; });
  state.counts = newCounts;

  TASKS = newTasks;
  saveSettings();

  const titleVal = document.getElementById('settings-title-input').value.trim();
  if(titleVal){
    document.getElementById('header-title').textContent = titleVal;
    document.title = titleVal;
    try{ localStorage.setItem('osce_page_title', titleVal); }catch(e){}
  }

  closeSettings();
  document.getElementById('subtitle').textContent = `共 ${totalMax()} 名受測者`;

  renderAll();
}

function closeSettingsOverlay(e){
  if(e.target===document.getElementById('settings-overlay')) closeSettings();
}

/* ── Excel Export ── */
function exportExcel(){
  if(!state.history.length){ alert('尚無分配紀錄可匯出'); return; }
  const rows = state.history.slice().reverse().map((h,i)=>({
    '編號': i+1,
    '受測者姓名': h.name,
    '任務代號': h.taskId,
    '任務名稱': h.taskDesc,
    '分配時間': h.time,
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '分配紀錄');
  const now = new Date();
  const stamp = now.getFullYear() + ('0'+(now.getMonth()+1)).slice(-2) + ('0'+now.getDate()).slice(-2);
  XLSX.writeFile(wb, `OSCE_分配紀錄_${stamp}.xlsx`);
}

document.getElementById('name-input').addEventListener('keydown', e=>{ if(e.key==='Enter') assign(); });
load(); loadSettings(); renderAll();
(function(){
  try{
    const t = localStorage.getItem('osce_page_title');
    if(t){ document.getElementById('header-title').textContent = t; document.title = t; }
  }catch(e){}
})();
document.getElementById('subtitle').textContent = `共 ${totalMax()} 名受測者`;

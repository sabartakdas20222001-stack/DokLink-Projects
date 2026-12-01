const wards = [
  {name:'General Ward',occupied:98,total:140,color:'#6d8ce6'},
  {name:'ICU',occupied:32,total:40,color:'#9278dc'},
  {name:'Emergency',occupied:45,total:55,color:'#e6a36e'},
  {name:'Maternity',occupied:28,total:35,color:'#48b093'},
  {name:'Pediatrics',occupied:43,total:50,color:'#69b5d4'}
];
const patients = [
  {id:'PT-2048',ward:'General Ward',date:'01 Dec 2026',status:'Admitted'},
  {id:'PT-2047',ward:'ICU',date:'01 Dec 2026',status:'Pending'},
  {id:'PT-2046',ward:'Emergency',date:'30 Nov 2026',status:'Admitted'},
  {id:'PT-2045',ward:'Maternity',date:'30 Nov 2026',status:'Discharged'},
  {id:'PT-2044',ward:'Pediatrics',date:'29 Nov 2026',status:'Admitted'},
  {id:'PT-2043',ward:'General Ward',date:'29 Nov 2026',status:'Discharged'},
  {id:'PT-2042',ward:'ICU',date:'28 Nov 2026',status:'Admitted'},
  {id:'PT-2041',ward:'Emergency',date:'28 Nov 2026',status:'Pending'},
  {id:'PT-2040',ward:'General Ward',date:'27 Nov 2026',status:'Admitted'},
  {id:'PT-2039',ward:'Pediatrics',date:'27 Nov 2026',status:'Discharged'},
  {id:'PT-2038',ward:'Maternity',date:'26 Nov 2026',status:'Admitted'},
  {id:'PT-2037',ward:'Emergency',date:'26 Nov 2026',status:'Admitted'}
];
const trend = [22,29,24,34,27,32,37];
const total = wards.reduce((a,w)=>a+w.total,0), occupied = wards.reduce((a,w)=>a+w.occupied,0), available=total-occupied, rate=occupied/total*100;
document.getElementById('totalBeds').textContent=total;
document.getElementById('occupiedBeds').textContent=occupied;
document.getElementById('availableBeds').textContent=available;
document.getElementById('occupancyRate').textContent=rate.toFixed(1);
document.getElementById('donutPercent').textContent=rate.toFixed(1)+'%';
document.getElementById('legendOccupied').textContent=occupied;
document.getElementById('legendAvailable').textContent=available;
document.querySelectorAll('.donut-fill').forEach(el=>{const circumference=2*Math.PI*70;el.style.strokeDasharray=circumference;el.style.strokeDashoffset=circumference*(1-rate/100)});
function wardMarkup(w){const pct=w.occupied/w.total*100;return `<div class="ward-row"><div class="ward-name">${w.name}</div><div><div class="ward-meta"><span>${w.occupied} occupied</span><strong>${pct.toFixed(0)}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${w.color}"></div></div></div><div class="ward-status"><strong>${w.total-w.occupied}</strong> / ${w.total} available</div></div>`}
document.getElementById('wardList').innerHTML=wards.map(wardMarkup).join('');document.getElementById('wardListFull').innerHTML=wards.map(wardMarkup).join('');document.getElementById('wardAnalytics').innerHTML=wards.map(wardMarkup).join('');
function patientMarkup(p){return `<tr><td>${p.id}</td><td>${p.ward}</td><td>${p.date}</td><td><span class="status-badge ${p.status.toLowerCase()}">${p.status}</span></td></tr>`}
function renderPatients(query='',status='all',target='patientRows',countTarget='tableCount',limit=6){const filtered=patients.filter(p=>(p.id.toLowerCase().includes(query.toLowerCase())||p.ward.toLowerCase().includes(query.toLowerCase()))&&(status==='all'||p.status===status));document.getElementById(target).innerHTML=filtered.slice(0,limit).map(patientMarkup).join('')||`<tr><td colspan="4" style="text-align:center;padding:28px;color:#9aa6b6">No records found. Try a different search.</td></tr>`;const countEl=document.getElementById(countTarget);if(countEl)countEl.textContent=`Showing ${Math.min(filtered.length,limit)} of ${filtered.length} records`;return filtered.length}
renderPatients();renderPatients('','all','patientRowsFull','tableCountFull',patients.length);
function drawChart(lineId,areaId,dotsId){const svg=document.getElementById(lineId);if(!svg)return;const points=trend.map((v,i)=>({x:18+i*94,y:196-(v/40)*184}));const path=points.map((p,i)=>`${i?'L':'M'}${p.x},${p.y}`).join(' ');svg.setAttribute('d',path);if(areaId){const area=document.getElementById(areaId);area.setAttribute('d',path+` L${points.at(-1).x},196 L${points[0].x},196 Z`)}if(dotsId){const dots=document.getElementById(dotsId);dots.innerHTML=points.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#6887e7" stroke="#fff" stroke-width="2"/>`).join('')}}
drawChart('chartLine','chartArea','chartDots');drawChart('chartLineAnalytics',null,null);
const navBtns=document.querySelectorAll('.nav-item');const pages=['dashboard','patients','wards','analytics'];function setPage(page){pages.forEach(p=>document.getElementById(p+'Page').classList.toggle('hidden',p!==page));navBtns.forEach(b=>b.classList.toggle('active',b.dataset.page===page));const names={dashboard:'Dashboard',patients:'Patients',wards:'Ward capacity',analytics:'Analytics'};document.getElementById('breadcrumbPage').textContent=names[page];document.getElementById('pageTitle').textContent=page==='dashboard'?'Hospital overview':names[page];document.getElementById('pageSubtitle').textContent=page==='dashboard'?'A real-time snapshot of hospital operations.':page==='patients'?'Manage and review fictional patient admissions.':page==='wards'?'Review bed capacity and utilization across departments.':'Explore sample hospital operational metrics.';document.getElementById('pageEyebrow').textContent='TUESDAY, DECEMBER 1, 2026';document.getElementById('sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'})}navBtns.forEach(b=>b.addEventListener('click',()=>setPage(b.dataset.page)));document.querySelectorAll('[data-page-link]').forEach(b=>b.addEventListener('click',()=>setPage(b.dataset.pageLink)));
document.getElementById('mobileMenu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
const q1=document.getElementById('patientSearch'),s1=document.getElementById('statusFilter');q1.addEventListener('input',()=>renderPatients(q1.value,s1.value));s1.addEventListener('change',()=>renderPatients(q1.value,s1.value));const q2=document.getElementById('patientSearchFull'),s2=document.getElementById('statusFilterFull');q2.addEventListener('input',()=>renderPatients(q2.value,s2.value,'patientRowsFull','tableCountFull',patients.length));s2.addEventListener('change',()=>renderPatients(q2.value,s2.value,'patientRowsFull','tableCountFull',patients.length));
const toast=document.getElementById('toast');let toastTimer;function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
document.getElementById('exportBtn').addEventListener('click',()=>{const rows=[['Patient ID','Ward','Admission Date','Status'],...patients.map(p=>[p.id,p.ward,p.date,p.status])];const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='carepulse-demo-admissions.csv';a.click();URL.revokeObjectURL(a.href);showToast('Sample admissions report exported')});
document.getElementById('helpBtn').addEventListener('click',()=>document.getElementById('guideModal').classList.remove('hidden'));document.getElementById('closeModal').addEventListener('click',()=>document.getElementById('guideModal').classList.add('hidden'));document.getElementById('modalOk').addEventListener('click',()=>document.getElementById('guideModal').classList.add('hidden'));document.getElementById('guideModal').addEventListener('click',e=>{if(e.target.id==='guideModal')e.target.classList.add('hidden')});

/* 그림·실험 자료 26종. 엔진이 window.VIZ를 합쳐서 씀 */
(function(){
const V=window.VIZ={W:{},I:{},A:{},PLACE:{
 c01:{1:['keyb']},c02:{2:['drag'],3:['trash']},c03:{0:['settings']},c04:{3:['units']},
 c05:{0:['cpu'],2:['disk'],3:['pyramid']},c06:{1:['compile']},c07:{0:['topo'],2:['ipv'],3:['mail']},
 c08:{3:['pixel']},c10:{2:['threat'],3:['phish']},
 e01:{0:['xlwin'],2:['freeze']},e03:{1:['fmt']},e06:{3:['vlook']},e07:{0:['sortv']},
 e08:{0:['subt'],1:['pivot']},e09:{1:['charts']},e10:{0:['setup'],3:['macro']}
}};
const C=()=>window.CH||{};
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wg=(t,body,id)=>`<div class="wg"${id?` data-w="${id}"`:''}><div class="wt">${t}</div>${body}</div>`;
const st=document.createElement('style');
st.textContent=`
.kb rect{fill:var(--card);stroke:var(--line);stroke-width:1.5;rx:6}
.kb .on rect{fill:var(--yel);stroke:#111}
.kb .on text{fill:#111!important}
.kb text{font-size:13px;font-weight:700;text-anchor:middle}
.kb text.kr{font-size:10px;font-weight:500;fill:var(--red)!important}
.big2{font-family:'Black Han Sans',sans-serif;font-size:24px;color:var(--red)}
.vrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.vbox{border:2px solid var(--line);border-radius:14px;padding:10px;background:var(--bg);min-height:64px}
.vbox h5{margin:0 0 6px;font-size:14px}
.fileic{display:inline-flex;align-items:center;gap:4px;background:var(--yel);color:#111;border-radius:8px;padding:4px 8px;font-weight:700;font-size:14px;animation:popin .4s}
.fileic.ghost{background:transparent;border:2px dashed var(--mut);color:var(--mut)}
.fileic.sc::before{content:'↗';font-weight:900;color:var(--red)}
@keyframes popin{from{transform:scale(.4);opacity:0}}
.flow{display:grid;gap:6px}
.flow .st{border-radius:12px;padding:10px 12px;font-weight:700;font-size:15px;text-align:center}
.flow .ar{text-align:center;font-size:13px;color:var(--mut);font-weight:700}
.st.y{background:var(--yel);color:#111}.st.b{background:var(--blue);color:#fff}.st.r{background:var(--red);color:#fff}.st.g{background:var(--grn);color:#fff}.st.n{background:var(--card)}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.setw{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:8px}
.setw .menu button{display:block;width:100%;text-align:left;min-height:40px;border:0;border-radius:10px;background:transparent;padding:6px 10px;font-size:14px;font-weight:700}
.setw .menu button.on{background:var(--blue);color:#fff}
.setw .pane{background:var(--card);border-radius:12px;padding:10px 12px;font-size:14.5px}
.setw .pane li{margin:4px 0}
.ustair{display:grid;gap:4px}
.ustair div{border-radius:8px;padding:6px 10px;font-weight:700;font-size:14px;color:#fff;background:var(--acc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cpubox{border:3px solid var(--ink);border-radius:16px;padding:10px}
.cpubox h5{margin:0 0 6px;font-size:15px}
.regs{display:flex;flex-wrap:wrap;gap:6px}
.regs button{min-height:40px;border-radius:10px;border:2px solid var(--line);background:var(--card);font-weight:700;font-size:13.5px;padding:4px 10px}
.regs button.on{background:var(--yel);color:#111;border-color:#111}
.busbar{display:flex;justify-content:space-around;margin:6px 0;font-size:13px;font-weight:700;color:var(--mut)}
.lane{display:grid;grid-template-columns:5.5em minmax(0,1fr);gap:8px;align-items:center;margin:6px 0}
.lane .ln2{display:flex;gap:4px;flex-wrap:wrap}
.lane .ln2 span{border-radius:8px;padding:6px 8px;background:var(--card);font-size:13px;font-weight:700;transition:background .2s}
.lane .ln2 span.t{background:var(--yel);color:#111}.lane .ln2 span.x{background:var(--grn);color:#fff}
.ipb{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-family:ui-monospace,Consolas,monospace}
.ipb span{border-radius:8px;padding:6px 6px;background:var(--card);font-weight:700;text-align:center;font-size:14px}
.ipb span small{display:block;font-size:10.5px;color:var(--mut);font-family:'Noto Sans KR',sans-serif}
.ipb i{font-style:normal;font-weight:900;color:var(--red);font-size:18px}
.xlw{border:2px solid var(--ink);border-radius:12px;overflow:hidden;font-size:12.5px;background:var(--bg)}
.xlw>div{border-bottom:1px solid var(--line);padding:5px 8px;transition:background .2s}
.xlw .hl,.xlw td.hl,.xlw th.hl{background:var(--yel)!important;color:#111}
.xlw table{border-collapse:collapse;width:100%}
.xlw td,.xlw th{border:1px solid var(--line);padding:3px 4px;text-align:center;min-width:2.2em;height:22px}
.xlw th{background:var(--card);font-weight:700}
.xlw td.sel{outline:3px solid var(--grn);outline-offset:-3px}
.fz td,.fz th{border:1px solid var(--line);width:14%;height:26px;text-align:center;font-size:12.5px}
.fz{border-collapse:collapse;width:100%}
.fz .fx2{background:color-mix(in srgb,var(--acc) 22%,transparent)}
.fz .bR{border-right:4px solid var(--red)}.fz .bB{border-bottom:4px solid var(--red)}
.fz .sR{border-right:8px solid var(--mut)}.fz .sB{border-bottom:8px solid var(--mut)}
.mtc td.hit2{background:var(--yel);color:#111;font-weight:700}
.mtc td.scan{background:color-mix(in srgb,var(--acc) 25%,transparent)}
.mtc td.res{background:var(--grn);color:#fff;font-weight:900}
.mtc tr.sub td{font-weight:700;background:color-mix(in srgb,var(--acc) 14%,transparent)}
.mtc tr.tot td{font-weight:900;background:var(--yel);color:#111}
.olv{display:flex;gap:6px;margin-bottom:6px}
.olv button{width:44px;height:40px;border-radius:8px;border:2px solid var(--line);background:var(--card);font-weight:900}
.olv button.on{background:var(--ink);color:var(--bg)}
.chartg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.chartg button{border:2px solid var(--line);border-radius:12px;background:var(--bg);padding:6px 4px;font-size:12.5px;font-weight:700;min-height:44px}
.chartg button.on{border-color:var(--red);background:color-mix(in srgb,var(--red) 10%,transparent)}
.chartg svg{width:100%;height:auto;display:block;margin-bottom:2px}
.dlg{border:2px solid var(--ink);border-radius:12px;background:var(--bg);overflow:hidden}
.dlg .tb{background:var(--ink);color:var(--bg);font-weight:700;padding:6px 10px;font-size:14px}
.dlg .tabs{display:flex;border-bottom:2px solid var(--line);overflow-x:auto}
.dlg .tabs button{flex:none;border:0;background:transparent;padding:8px 10px;font-weight:700;font-size:13.5px;border-bottom:3px solid transparent;min-height:40px}
.dlg .tabs button.on{border-bottom-color:var(--red);color:var(--red)}
.dlg .bd{padding:10px 12px;font-size:14.5px}
.dlg .fld{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:8px;align-items:center;margin:6px 0}
.dlg .fld input{min-height:42px;font-size:16px;border-radius:8px;border:2px solid var(--line);background:var(--bg);color:var(--ink);padding:0 10px;width:100%}
.ok2{color:var(--grn);font-weight:900}.ng2{color:var(--red);font-weight:900}
.sortrow{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:6px 0}
.sortrow span{border-radius:8px;padding:5px 9px;font-weight:700;font-size:13.5px;background:var(--card)}
.sortrow span.e{background:var(--mut);color:var(--bg)}
.sortrow b{color:var(--red)}
.tri4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tri4 div{border:2px solid var(--line);border-radius:12px;padding:6px;text-align:center;font-size:13px}
.tri4 b{display:block;font-size:15px}
.tri4 svg{width:100%;height:auto}
.tri4 svg text{font-size:12px}
`;
document.head.appendChild(st);

/* 1. 키보드 */
const K=[];const add=(id,l,x,y,w,kr)=>K.push({id,l,x,y,w:w||40,kr});
add('Esc','Esc',6,6,44,'이에스씨');['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'].forEach((f,i)=>add(f,f,56+i*44,6,40));add('Delete','Del',584,6,34,'딜리트');
add('Tab','Tab',6,54,60,'탭');'QWERTYUIOP'.split('').forEach((c,i)=>add(c,c,70+i*44,54));
add('Caps','Caps',6,98,70,'캡스');'ASDFGHJKL'.split('').forEach((c,i)=>add(c,c,80+i*44,98));add(';',';',476,98);add('Enter','Enter',520,98,98,'엔터');
add('Shift','Shift',6,142,92,'시프트');'ZXCVBNM'.split('').forEach((c,i)=>add(c,c,102+i*44,142));add(',',',',410,142);add('.','.',454,142);add('Shift2','Shift',498,142,120,'시프트');
add('Ctrl','Ctrl',6,186,60,'컨트롤');add('Win','Win',70,186,50,'윈');add('Alt','Alt',124,186,50,'알트');add('Space','Space',178,186,250,'스페이스');add('Alt2','Alt',432,186,56,'알트');add('PrtSc','PrtSc',492,186,60,'프린트스크린');add('Ctrl2','Ctrl',556,186,62,'컨트롤');
const SC=[['Win+D',['Win','D'],'바탕 화면 보기 ↔ 복원','D = 데스크톱(바탕 화면)'],['Win+E',['Win','E'],'파일 탐색기','E = 익스플로러(탐색기)'],['Win+R',['Win','R'],'실행 창','R = 런(달려라 = 실행)'],['Win+I',['Win','I'],'설정','I = 톱니바퀴 아이콘'],['Win+L',['Win','L'],'PC 잠금','L = 락(잠금)'],['Win+X',['Win','X'],'빠른 링크 메뉴','시작 단추 오른쪽 클릭 메뉴'],['Win+V',['Win','V'],'클립보드 기록','V = 붙여넣기(Ctrl+V)'],['Win+Z',['Win','Z'],'스냅 레이아웃','Z = 지그재그 창 배치'],['Win+A',['Win','A'],'빠른 설정','와이파이·볼륨·밝기'],['Win+N',['Win','N'],'알림 센터','N = 노티(알림)'],['Win+W',['Win','W'],'위젯','W = 위젯'],['Win+Tab',['Win','Tab'],'작업 보기·가상 데스크톱',''],['Win+Shift+S',['Win','Shift','S'],'화면 일부 캡처','S = 스크린샷'],['Win+Ctrl+D',['Win','Ctrl','D'],'가상 데스크톱 추가','D = 데스크톱 하나 더'],['Alt+Tab',['Alt','Tab'],'창 전환',''],['Alt+F4',['Alt','F4'],'창 닫기 / 시스템 종료',''],['Alt+Enter',['Alt','Enter'],'속성 보기','알려줘(Alt) 정보'],['Alt+PrtSc',['Alt','PrtSc'],'활성 창만 캡처',''],['Ctrl+Shift+Esc',['Ctrl','Shift','Esc'],'작업 관리자','왼손 세 손가락 비상 탈출'],['Shift+Delete',['Shift','Delete'],'영구 삭제 (휴지통 X)','쉽게 지우면 복구도 X'],['F2',['F2'],'이름 바꾸기',''],['F5',['F5'],'새로 고침','']];
V.W.keyb=()=>wg('실험: 키보드에서 눌러보기',`<svg class="kb" viewBox="0 0 622 234" role="img" aria-label="키보드 그림">${K.map(k=>`<g data-k="${esc(k.id)}"><rect x="${k.x}" y="${k.y}" width="${k.w}" height="40" rx="6"/><text x="${k.x+k.w/2}" y="${k.y+(k.kr?19:26)}">${esc(k.l)}</text>${k.kr?`<text class="kr" x="${k.x+k.w/2}" y="${k.y+34}">${k.kr}</text>`:''}</g>`).join('')}</svg><div class="chips">${SC.map((s,i)=>`<button data-act="kbs" data-i="${i}" class="${i?'':'on'}">${esc(s[0])}</button>`).join('')}</div><div class="out" id="kbo"></div>`);
V.I.keyb=()=>V.A.kbs({dataset:{i:0},parentNode:null});
V.A.kbs=b=>{const s=SC[+b.dataset.i];$$('.kb g').forEach(g=>g.classList.toggle('on',s[1].includes(g.dataset.k)));if(b.parentNode)b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const o=$('#kbo');if(o)o.innerHTML=`<span class="big2">${esc(s[0])}</span> → <b>${s[2]}</b>${s[3]?`<br><span style="color:var(--mut)">외우기: ${s[3]}</span>`:''}`;if(b.parentNode&&C().ding)C().ding();};

/* 2. 끌기 규칙 */
let dT=0,dM=0;
const DT=['같은 드라이브로','다른 드라이브로'],DM=['그냥 끌기','Ctrl + 끌기','Shift + 끌기','Alt + 끌기'];
V.W.drag=()=>wg('실험: 파일을 끌어다 놓으면?',`<div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))" id="dgT">${DT.map((t,i)=>`<button data-act="dgt" data-i="${i}" class="${i?'':'on'}">${t}</button>`).join('')}</div><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))" id="dgM">${DM.map((t,i)=>`<button data-act="dgm" data-i="${i}" class="${i?'':'on'}">${t}</button>`).join('')}</div><div id="dgv" style="margin-top:10px"></div>`);
function dgDraw(){const r=dM===1?'copy':dM===2?'move':dM===3?'sc':(dT===0?'move':'copy');const tgt=dT===0?'C: 드라이브 · 사진 폴더':'D: 드라이브(USB)';const res={copy:['복사','원본이 그대로 남고, 똑같은 파일이 하나 더 생김','g'],move:['이동','원본 자리에서 사라지고 새 위치로 옮겨짐','b'],sc:['바로 가기 만들기','원본은 그대로, 새 위치엔 화살표 달린 바로 가기','y']}[r];
 $('#dgv').innerHTML=`<div class="two"><div class="vbox"><h5>C: 드라이브 · 문서 폴더 (원래 위치)</h5>${r==='move'?'<span class="fileic ghost">보고서.xlsx</span>':'<span class="fileic">보고서.xlsx</span>'}</div><div class="vbox"><h5>${tgt}</h5><span class="fileic ${r==='sc'?'sc':''}">${r==='sc'?'보고서.xlsx - 바로 가기':'보고서.xlsx'}</span></div></div><div class="flow" style="margin-top:8px"><div class="st ${res[2]}">결과: ${res[0]}</div><div class="ar">${res[1]}</div></div>`;}
V.I.drag=()=>{dT=0;dM=0;dgDraw();};
V.A.dgt=b=>{dT=+b.dataset.i;$$('#dgT button').forEach(x=>x.classList.toggle('on',x===b));dgDraw();C().ding&&C().ding();};
V.A.dgm=b=>{dM=+b.dataset.i;$$('#dgM button').forEach(x=>x.classList.toggle('on',x===b));dgDraw();C().ding&&C().ding();};

/* 3. 휴지통 흐름 */
V.W.trash=()=>wg('그림: 휴지통 가는 길 vs 바로 사라지는 길',`<div class="two"><div class="flow"><div class="st n">파일 선택</div><div class="ar">↓ Delete 키</div><div class="st y">휴지통 (임시 보관)</div><div class="ar">↓ 복원하면</div><div class="st g">원래 위치로 돌아옴</div><div class="ar">↓ 휴지통 비우기</div><div class="st r">영구 삭제</div></div><div class="flow"><div class="st n">이렇게 지우면</div><div class="st r" style="font-size:14px">Shift + Delete<br>USB·메모리 카드<br>네트워크 드라이브<br>명령 프롬프트(DOS)<br>휴지통보다 큰 파일</div><div class="ar">↓ 휴지통을 건너뜀</div><div class="st r">바로 영구 삭제<br>복원 불가</div></div></div>`);

/* 4. 설정 앱 */
const SET=[['시스템','디스플레이(해상도·배율·야간 모드), 소리, 알림, 집중, 전원, 저장소(저장소 센스), 멀티태스킹, 클립보드, 정보(CPU·RAM·64비트), 복구'],['Bluetooth 및 장치','블루투스 연결, 프린터 및 스캐너, 마우스(왼손잡이 설정), 터치패드, 자동 실행, USB'],['네트워크 및 인터넷','Wi-Fi, 이더넷(IP 수동 설정), VPN, 모바일 핫스팟, 비행기 모드, 프록시'],['개인 설정','배경, 색(다크 모드), 테마(바탕 화면 아이콘), 잠금 화면, 시작, 작업 표시줄, 글꼴'],['앱','설치된 앱(제거), 기본 앱(연결 프로그램), 시작 프로그램, 선택적 기능'],['계정','내 정보, 로그인 옵션(PIN·얼굴·지문), 가족, 다른 사용자 추가'],['시간 및 언어','날짜 및 시간, 표준 시간대, 언어 및 지역, 입력(키보드)'],['게임','게임 모드, Xbox Game Bar(Win+G), 캡처'],['접근성','텍스트 크기, 돋보기, 색 필터, 대비 테마, 내레이터, 고정 키·필터 키·토글 키, 화상 키보드'],['개인 정보 및 보안','Windows 보안(백신·방화벽), 내 장치 찾기, 앱 사용 권한(위치·카메라·마이크), Windows 검색'],['Windows 업데이트','업데이트 확인, 일시 중지, 업데이트 기록(제거), 사용 시간']];
V.W.settings=()=>wg('그림: Windows 11 설정 앱 (Win+I) 눌러보기',`<div class="setw"><div class="menu">${SET.map((s,i)=>`<button data-act="setm" data-i="${i}" class="${i?'':'on'}">${s[0]}</button>`).join('')}</div><div class="pane" id="setp"></div></div>`);
V.I.settings=()=>{const p=$('#setp');if(p)p.innerHTML=`<b>${SET[0][0]}</b><ul>${SET[0][1].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul>`;};
V.A.setm=b=>{const s=SET[+b.dataset.i];b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#setp').innerHTML=`<b>${s[0]}</b><ul>${s[1].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul>`;if(window.CH&&window.CH.ann)window.CH.ann($('#setp'));};

/* 5. 자료 단위 계단 */
const UN=[['비트','0 또는 1',8],['니블','비트 4개',16],['바이트','비트 8개 = 글자 1개',26],['워드','CPU가 한 번에 처리',38],['필드','항목 하나 (이름)',50],['레코드','한 사람 정보 (한 줄)',64],['파일','레코드 묶음',80],['데이터베이스','파일 묶음',100]];
V.W.units=()=>wg('그림: 작은 단위 → 큰 단위 계단',`<div class="ustair">${UN.map((u,i)=>`<div style="width:${u[2]}%;opacity:${.55+i*.06}">${u[0]} · ${u[1]}</div>`).join('')}</div>`);

/* 6. CPU */
const REG=[['프로그램 카운터(PC)','다음에 실행할 명령어의 주소','c'],['명령 레지스터(IR)','지금 실행 중인 명령어','c'],['명령 해독기','명령어를 해독(풀이)','c'],['부호기','해독한 명령을 신호로 바꿔 각 장치에 보냄','c'],['MAR','읽거나 쓸 메모리 주소','c'],['MBR','메모리에서 읽거나 쓸 데이터','c'],['누산기','계산 결과를 잠깐 저장','a'],['가산기','덧셈','a'],['보수기','뺄셈용으로 보수 만들기','a'],['상태 레지스터','부호·자리올림·오버플로 상태','a']];
V.W.cpu=()=>wg('그림: CPU 안을 들여다보기 (눌러봐)',`<div class="cpubox"><h5>CPU (중앙처리장치)</h5><div class="two"><div class="vbox"><h5>제어장치 = 지휘자</h5><div class="regs">${REG.map((r,i)=>r[2]==='c'?`<button data-act="reg" data-i="${i}">${r[0]}</button>`:'').join('')}</div></div><div class="vbox"><h5>연산장치(ALU) = 계산기</h5><div class="regs">${REG.map((r,i)=>r[2]==='a'?`<button data-act="reg" data-i="${i}">${r[0]}</button>`:'').join('')}</div></div></div></div><div class="busbar"><span>↕ 주소 버스</span><span>↕ 데이터 버스</span><span>↕ 제어 버스</span></div><div class="st n" style="border-radius:12px;padding:10px;text-align:center;font-weight:700;background:var(--card)">주기억장치 (RAM)</div><div class="out" id="rego" style="margin-top:8px">레지스터 이름을 눌러봐.</div>`);
V.A.reg=b=>{const r=REG[+b.dataset.i];$$('.regs button').forEach(x=>x.classList.toggle('on',x===b));$('#rego').innerHTML=`<span class="big2">${r[0]}</span><br>${r[1]}`;C().ding&&C().ding();};

/* 7. 메모리 피라미드 */
V.W.pyramid=()=>wg('그림: 기억장치 피라미드',`<svg viewBox="0 0 360 230" role="img" aria-label="위로 갈수록 빠르고 비싸고 작은 기억장치 피라미드">${[['레지스터',0,'#ff3b5c'],['캐시 메모리',1,'#ff8a3d'],['주기억장치 (RAM)',2,'#ffe500'],['SSD',3,'#00b863'],['HDD · 광디스크 · 테이프',4,'#2340ff']].map(([t,i,c])=>{const y=10+i*42,h=40,w1=60+i*56,w2=60+(i+1)*56;const x1=180-w1/2,x2=180+w1/2,x3=180+w2/2,x4=180-w2/2;return `<path d="M${x1} ${y} L${x2} ${y} L${x3} ${y+h} L${x4} ${y+h} Z" fill="${c}" opacity=".9"/><text x="180" y="${y+26}" text-anchor="middle" font-size="14" font-weight="700" style="fill:${i===2?'#111':'#fff'}">${t}</text>`;}).join('')}<text x="12" y="30" font-size="13" font-weight="700">빠름 ▲</text><text x="12" y="48" font-size="12">비쌈·작음</text><text x="292" y="200" font-size="13" font-weight="700">느림 ▼</text><text x="292" y="218" font-size="12">쌈·큼</text></svg>`);

/* 8. 하드디스크 */
V.W.disk=()=>wg('그림: 하드디스크 원판',`<svg viewBox="0 0 360 230" role="img" aria-label="하드디스크 원판의 트랙, 섹터, 헤드"><circle cx="150" cy="115" r="105" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>${[90,75,60,45,30].map(r=>`<circle cx="150" cy="115" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`).join('')}<circle cx="150" cy="115" r="75" fill="none" stroke="var(--red)" stroke-width="7" opacity=".85"/><path d="M150 115 L${150+105*Math.cos(-0.5)} ${115+105*Math.sin(-0.5)} A105 105 0 0 1 ${150+105*Math.cos(-0.15)} ${115+105*Math.sin(-0.15)} Z" fill="var(--yel)" opacity=".8"/><circle cx="150" cy="115" r="10" fill="var(--ink)"/><line x1="340" y1="215" x2="${150+60*Math.cos(0.6)}" y2="${115+60*Math.sin(0.6)}" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/><circle cx="${150+60*Math.cos(0.6)}" cy="${115+60*Math.sin(0.6)}" r="6" fill="var(--grn)"/><text x="262" y="40" font-size="14" font-weight="700">섹터(노랑)</text><text x="262" y="58" font-size="12">트랙을 나눈 칸</text><text x="12" y="20" font-size="14" font-weight="700" style="fill:var(--red)">트랙(빨강)</text><text x="12" y="36" font-size="12">동심원 길</text><text x="250" y="190" font-size="14" font-weight="700">헤드(팔)</text></svg><p class="note" style="font-size:14px;color:var(--ink)"><b>접근 시간</b> = ① 헤드가 트랙으로 이동(<b>탐색 시간</b>) + ② 원판이 돌아 섹터가 오기까지(<b>회전 지연</b>) + ③ 데이터 읽기(<b>전송 시간</b>). 여러 원판의 같은 트랙 묶음 = <b>실린더</b>.</p>`);

/* 9. 컴파일러 vs 인터프리터 */
V.W.compile=()=>wg('실험: 번역 방식 비교',`<div class="lane"><b>컴파일러</b><div class="ln2" id="cpA">${[1,2,3,4].map(i=>`<span>${i}줄</span>`).join('')}<span>실행</span></div></div><div class="lane"><b>인터프리터</b><div class="ln2" id="cpB">${[1,2,3,4].map(i=>`<span>${i}줄</span>`).join('')}</div></div><button class="btn y big" data-act="cmp" style="margin-top:8px">▶ 비교 재생</button><p class="note">노랑 = 번역, 초록 = 실행. 컴파일러는 <b>다 번역한 뒤</b> 한 번에 실행, 인터프리터는 <b>한 줄 번역하고 바로 실행</b>.</p>`);
V.A.cmp=()=>{const A=$$('#cpA span'),B=$$('#cpB span');A.concat(B).forEach(s=>s.className='');let t=0;const at=(f,d)=>setTimeout(f,t+=d);for(let i=0;i<4;i++){at(()=>{A[i].className='t';B[i].className='t';},450);at(()=>{B[i].className='x';},300);}at(()=>{A.slice(0,4).forEach(s=>s.className='x');A[4].className='x';C().ding&&C().ding();},400);};

/* 10. 망 구성 형태 */
const TP={star:['성형(스타형)','가운데 허브에 다 연결. 관리 쉬움, 가운데 고장 나면 전체 마비'],ring:['링형(환형)','이웃끼리 동그랗게. 한 곳 끊기면 전체에 영향'],bus:['버스형','한 줄 회선에 매달림. 추가·제거 쉬움, 한 대 고장은 다른 데 영향 없음'],mesh:['망형(메시형)','모두가 서로 연결. 제일 튼튼(신뢰성 최고), 회선이 많이 필요'],tree:['계층형(트리형)','나뭇가지처럼 위에서 아래로. 위가 고장 나면 아래가 끊김']};
let tpK='star',tpF=false;
function tpSVG(k,f){const R='var(--red)',L='var(--mut)';let s='',n=[];const node=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="13" fill="${c||'var(--acc)'}" stroke="var(--bg)" stroke-width="3"/>`;const ln=(a,b,c,dash)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c||L}" stroke-width="3"${dash?' stroke-dasharray="5 5"':''}/>`;
 if(k==='star'){const c=[160,100];n=[0,1,2,3,4,5].map(i=>[160+80*Math.cos(i*1.047),100+75*Math.sin(i*1.047)]);s+=n.map(p=>ln(c,p,f?R:L,f)).join('')+n.map(p=>node(p[0],p[1],f?'var(--line)':'')).join('')+node(c[0],c[1],f?R:'var(--yel)')+`<text x="160" y="105" text-anchor="middle" font-size="11" font-weight="700" style="fill:#111">허브</text>`;}
 if(k==='ring'){n=[0,1,2,3,4,5].map(i=>[160+85*Math.cos(i*1.047),100+75*Math.sin(i*1.047)]);s+=n.map((p,i)=>ln(p,n[(i+1)%6],f&&i===0?R:L,f&&i===0)).join('')+n.map((p,i)=>node(p[0],p[1],f&&i<2?R:'')).join('');}
 if(k==='bus'){s+=ln([20,100],[300,100],'var(--ink)');n=[50,110,170,230,280].map((x,i)=>[x,i%2?150:50]);s+=n.map((p,i)=>ln([p[0],100],p,f&&i===2?R:L,f&&i===2)).join('')+n.map((p,i)=>node(p[0],p[1],f&&i===2?R:'')).join('');}
 if(k==='mesh'){n=[0,1,2,3,4].map(i=>[160+85*Math.cos(i*1.2566-1.57),105+80*Math.sin(i*1.2566-1.57)]);for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)s+=ln(n[i],n[j],f&&i===0&&j===1?R:L,f&&i===0&&j===1);s+=n.map(p=>node(p[0],p[1])).join('');}
 if(k==='tree'){const r=[160,30],a=[90,95],b=[230,95],kids=[[50,165],[125,165],[195,165],[270,165]];s+=ln(r,a)+ln(r,b)+ln(a,kids[0],f?R:L,f)+ln(a,kids[1],f?R:L,f)+ln(b,kids[2])+ln(b,kids[3]);s+=node(r[0],r[1])+node(a[0],a[1],f?R:'')+node(b[0],b[1])+kids.map((p,i)=>node(p[0],p[1],f&&i<2?'var(--line)':'')).join('');}
 return `<svg viewBox="0 0 320 200" role="img" aria-label="${TP[k][0]} 그림">${s}</svg>`;}
V.W.topo=()=>wg('실험: 망 구성 형태',`<div class="chips">${Object.keys(TP).map((k,i)=>`<button data-act="tpk" data-k="${k}" class="${i?'':'on'}">${TP[k][0]}</button>`).join('')}</div><div id="tpv"></div><button class="btn g" data-act="tpf" style="width:100%;margin-top:6px">고장 내보기</button><div class="out" id="tpo" style="margin-top:8px"></div>`);
function tpDraw(){$('#tpv').innerHTML=tpSVG(tpK,tpF);$('#tpo').innerHTML=`<b>${TP[tpK][0]}</b>: ${TP[tpK][1]}${tpF?'<br><span class="ng2">빨간 곳이 고장 → '+({star:'허브가 죽어서 전부 통신 불가',ring:'고리가 끊겨 전체에 영향',bus:'고장 난 한 대만 빠지고 나머지는 정상',mesh:'다른 길로 돌아가서 정상 통신',tree:'그 아래 가지가 모두 끊김'})[tpK]+'</span>':''}`;}
V.I.topo=()=>{tpK='star';tpF=false;tpDraw();};
V.A.tpk=b=>{tpK=b.dataset.k;tpF=false;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));tpDraw();};
V.A.tpf=()=>{tpF=!tpF;tpDraw();if(tpF&&C().buzz)C().buzz();};

/* 11. IPv4 vs IPv6 */
V.W.ipv=()=>wg('그림: IP 주소 생김새 비교',`<p style="margin:0 0 4px;font-weight:700">IPv4 = 32비트 = 8비트 × 4칸, 점(.)으로, 0~255 숫자</p><div class="ipb">${['192','168','0','1'].map((x,i)=>`${i?'<i>.</i>':''}<span>${x}<small>8비트</small></span>`).join('')}</div><p style="margin:12px 0 4px;font-weight:700">IPv6 = 128비트 = 16비트 × 8칸, 콜론(:)으로, 16진수</p><div class="ipb">${['2001','0db8','0000','0000','0000','0000','0000','0001'].map((x,i)=>`${i?'<i>:</i>':''}<span>${x}<small>16비트</small></span>`).join('')}</div>`);

/* 12. 메일 흐름 */
V.W.mail=()=>wg('그림: 메일이 가는 길',`<div class="flow"><div class="st n">내 폰·PC (메일 쓰기)</div><div class="ar">↓ <b style="color:var(--red)">SMTP</b> = 보내기</div><div class="st b">메일 서버</div><div class="two"><div class="flow"><div class="ar">↓ <b style="color:var(--red)">POP3</b> = 내 기기로 내려받기</div><div class="st n">친구 PC 한 대에 저장</div></div><div class="flow"><div class="ar">↓ <b style="color:var(--red)">IMAP</b> = 서버에 둔 채로 보기</div><div class="st n">폰·PC·태블릿 어디서나 같게</div></div></div><div class="ar">사진·동영상 첨부를 가능하게 하는 형식 = <b style="color:var(--red)">MIME</b></div></div>`);

/* 13. 비트맵 vs 벡터 */
const PX=[];for(let j=0;j<12;j++)for(let i=0;i<12;i++){const dx=i+.5-6,dy=j+.5-6;if(dx*dx+dy*dy<=30)PX.push([i,j]);}
V.W.pixel=()=>wg('실험: 확대해서 비교하기',`<svg viewBox="0 0 340 170" role="img" aria-label="비트맵 원과 벡터 원 확대 비교"><defs><clipPath id="pxA"><rect x="5" y="5" width="150" height="150" rx="10"/></clipPath><clipPath id="pxB"><rect x="185" y="5" width="150" height="150" rx="10"/></clipPath></defs><rect x="5" y="5" width="150" height="150" rx="10" fill="var(--card)"/><rect x="185" y="5" width="150" height="150" rx="10" fill="var(--card)"/><g clip-path="url(#pxA)"><g id="pxa" shape-rendering="crispEdges">${PX.map(([i,j])=>`<rect x="${i*10}" y="${j*10}" width="10" height="10" fill="var(--red)"/>`).join('')}</g></g><g clip-path="url(#pxB)"><g id="pxb"><circle cx="60" cy="60" r="55" fill="var(--acc)"/></g></g></svg><div class="two" style="text-align:center;font-weight:700"><span>비트맵 (점의 모음)</span><span>벡터 (수학 공식)</span></div><label class="note" for="pxz" style="display:block;margin-top:8px">확대 배율</label><input id="pxz" type="range" min="1" max="6" step=".1" value="1" style="width:100%;min-height:44px"><p class="note" id="pxo">밀어서 확대해 봐. 비트맵은 계단처럼 깨지고, 벡터는 계속 매끈해.</p>`);
V.I.pixel=()=>{const z=$('#pxz');if(!z)return;const f=()=>{const v=+z.value;$('#pxa').setAttribute('transform',`translate(80 80) scale(${v*1.1}) translate(-60 -60)`);$('#pxb').setAttribute('transform',`translate(260 80) scale(${v*1.1}) translate(-60 -60)`);};z.oninput=f;f();};

/* 14. 보안 위협 4가지 */
const TH=[['가로막기','가용성 침해','block'],['가로채기','기밀성 침해','tap'],['수정','무결성 침해','mid'],['위조','무결성 침해','fake']];
function thSVG(k){const A=[30,40],B=[170,40],Cc=[100,95];const nd=(p,t,c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${c}"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle" font-weight="700" style="fill:#fff">${t}</text>`;const ar=(a,b,c,d)=>`<line x1="${a[0]+18}" y1="${a[1]}" x2="${b[0]-18}" y2="${b[1]}" stroke="${c}" stroke-width="3"${d?' stroke-dasharray="5 4"':''} marker-end="url(#ah)"/>`;
 let s=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--ink)"/></marker></defs>`;
 if(k==='block')s+=`<line x1="48" y1="40" x2="95" y2="40" stroke="var(--ink)" stroke-width="3"/><text x="100" y="47" text-anchor="middle" font-size="22" font-weight="900" style="fill:var(--red)">✕</text>`+nd(A,'A','var(--acc)')+nd(B,'B','var(--mut)');
 if(k==='tap')s+=ar(A,B,'var(--ink)')+`<line x1="100" y1="40" x2="100" y2="78" stroke="var(--red)" stroke-width="3" stroke-dasharray="4 4"/>`+nd(A,'A','var(--acc)')+nd(B,'B','var(--acc)')+nd(Cc,'C','var(--red)');
 if(k==='mid')s+=`<line x1="46" y1="48" x2="86" y2="84" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah)"/><line x1="114" y1="84" x2="154" y2="48" stroke="var(--red)" stroke-width="3" marker-end="url(#ah)"/>`+nd(A,'A','var(--acc)')+nd(B,'B','var(--acc)')+nd(Cc,'C','var(--red)');
 if(k==='fake')s+=`<line x1="114" y1="84" x2="154" y2="48" stroke="var(--red)" stroke-width="3" marker-end="url(#ah)"/><text x="150" y="88" font-size="11" font-weight="700" style="fill:var(--red)">"나 A야"</text>`+nd(A,'A','var(--line)')+nd(B,'B','var(--acc)')+nd(Cc,'C','var(--red)');
 return `<svg viewBox="0 0 200 115">${s}</svg>`;}
V.W.threat=()=>wg('그림: 보안 위협 4가지 (A가 B에게 보낼 때, C는 공격자)',`<div class="tri4">${TH.map(t=>`<div>${thSVG(t[2])}<b>${t[0]}</b><span class="ng2">${t[1]}</span></div>`).join('')}</div>`);

/* 15. 피싱·스미싱·파밍 */
V.W.phish=()=>wg('그림: 피싱 · 스미싱 · 파밍 구별',`<div class="flow" style="gap:10px"><div class="vbox"><h5>피싱 (가짜 메일·사이트)</h5><div class="sortrow"><span>은행 사칭 메일</span><b>→</b><span>링크 클릭</span><b>→</b><span class="e">가짜 사이트에 비밀번호 입력</span></div></div><div class="vbox"><h5>스미싱 (문자 메시지)</h5><div class="sortrow"><span>"택배 확인" 문자</span><b>→</b><span>링크 클릭</span><b>→</b><span class="e">악성 앱 설치·소액 결제</span></div></div><div class="vbox"><h5>파밍 (PC 감염)</h5><div class="sortrow"><span>PC가 악성코드 감염</span><b>→</b><span>진짜 주소를 직접 입력해도</span><b>→</b><span class="e">가짜 사이트로 연결</span></div></div></div>`);

/* 16. 엑셀 화면 */
const XP=[['qa','빠른 실행 도구 모음','자주 쓰는 명령 단추(저장, 실행 취소)'],['rb','리본 메뉴','탭 → 그룹 → 명령. Ctrl+F1로 접기'],['nb','이름 상자','지금 셀 주소(C3) 표시, 주소 쳐서 이동'],['fx','수식 입력줄','셀에 든 내용·수식 보기/고치기'],['ch','열 머리글','A ~ XFD (16,384열)'],['rh','행 머리글','1 ~ 1,048,576행'],['cp','셀 포인터','지금 선택한 셀 (초록 테두리)'],['tb','시트 탭','Sheet1, Sheet2… 눌러서 시트 이동'],['sb','상태 표시줄','선택 범위 평균·개수·합계, 확대/축소']];
V.W.xlwin=()=>wg('그림: 엑셀 화면 구성 (이름을 눌러봐)',`<div class="xlw"><div data-p="qa">[저장] [취소] <b>통합 문서1 - Excel</b></div><div data-p="rb"><b>파일 홈 삽입 페이지 레이아웃 수식 데이터 검토 보기</b></div><div style="display:flex;gap:6px;padding:4px 8px"><span data-p="nb" style="border:1px solid var(--line);padding:2px 8px;border-radius:4px">C3</span><span data-p="fx" style="flex:1;border:1px solid var(--line);padding:2px 8px;border-radius:4px">fx =SUM(A1:A2)</span></div><div style="padding:0"><table><tr><th></th>${['A','B','C','D'].map(c=>`<th data-p="ch">${c}</th>`).join('')}</tr>${[1,2,3,4].map(r=>`<tr><th data-p="rh">${r}</th>${['A','B','C','D'].map(c=>`<td${r===3&&c==='C'?' class="sel" data-p="cp"':''}>${r===1&&c==='A'?'10':r===2&&c==='A'?'20':r===3&&c==='C'?'30':''}</td>`).join('')}</tr>`).join('')}</table></div><div data-p="tb"><b style="border-bottom:3px solid var(--grn)">Sheet1</b> Sheet2 ⊕</div><div data-p="sb">평균: 15 · 개수: 2 · 합계: 30 &nbsp;&nbsp; − ▬ + 100%</div></div><div class="chips">${XP.map((p,i)=>`<button data-act="xlp" data-i="${i}">${p[1]}</button>`).join('')}</div><div class="out" id="xlo">이름을 누르면 그 부분이 노랗게 표시돼.</div>`);
V.A.xlp=b=>{const p=XP[+b.dataset.i];b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$$('.xlw [data-p]').forEach(e=>e.classList.toggle('hl',e.dataset.p===p[0]));$('#xlo').innerHTML=`<b>${p[1]}</b>: ${p[2]}`;C().ding&&C().ding();};

/* 17. 틀 고정 vs 창 나누기 */
let fzM=0;
V.W.freeze=()=>wg('실험: 셀 포인터가 C3일 때',`<div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))" id="fzs"><button data-act="fzm" data-m="0" class="on">틀 고정</button><button data-act="fzm" data-m="1">창 나누기</button></div><div class="tw" style="margin-top:8px"><table class="fz" id="fzt"></table></div><p class="note" id="fzo" style="font-size:14px;color:var(--ink)"></p>`);
function fzDraw(){const cols=['','A','B','C','D','E'];let h='';for(let r=0;r<6;r++){h+='<tr>';for(let c=0;c<6;c++){const tag=r===0||c===0?'th':'td';let cls=[];if(r>0&&c>0&&r<3||c>0&&c<3&&r>0)if(fzM===0)cls.push('fx2');if(c===2)cls.push(fzM?'sR':'bR');if(r===2)cls.push(fzM?'sB':'bB');const txt=r===0?cols[c]:c===0?r:(r===3&&c===3?'★':'');h+=`<${tag} class="${cls.join(' ')}">${txt}</${tag}>`;}h+='</tr>';}$('#fzt').innerHTML=h;$('#fzo').innerHTML=fzM?'<b>창 나누기</b>: C3의 위·왼쪽 기준으로 화면이 <b>4개 창</b>으로 나뉘어. 회색 막대를 끌어 조정, 더블클릭하면 해제.':'<b>틀 고정</b>: C3의 <b>위쪽 1~2행</b>과 <b>왼쪽 A~B열</b>(파란 부분)이 고정돼. 아래·오른쪽으로 스크롤해도 계속 보여.';}
V.I.freeze=()=>{fzM=0;fzDraw();};
V.A.fzm=b=>{fzM=+b.dataset.m;$$('#fzs button').forEach(x=>x.classList.toggle('on',x===b));fzDraw();C().ding&&C().ding();};

/* 18. 사용자 지정 서식 실험실 */
const FMT=[['1234.5','#,##0','1,235','# 자리는 있는 숫자만, 소수 없으니 반올림'],['1234.5','#,##0.00','1,234.50','0 자리는 빈자리를 0으로'],['0.5','#.##','.5','# 은 쓸데없는 0을 안 보여줌 (앞의 0도)'],['0.5','0.00','0.50','0 은 빈자리를 0으로 채움'],['7','000','007','세 자리 맞추기'],['7','###','7','# 은 빈자리를 안 채움'],['1234567','#,##0,','1,235','끝 쉼표 하나 = 천으로 나눔(반올림)'],['1234567','#,##0,,"백만"','1백만','쉼표 두 개 = 백만으로 나눔'],['0.256','0.0%','25.6%','% = ×100 하고 % 붙임'],['3000','#,##0"원"','3,000원','따옴표 안 글자는 그대로'],['홍길동','@"님"','홍길동님','@ = 입력한 글자 자리'],['-500','#,##0;[빨강](#,##0)','(500)','두 번째 칸(음수) 적용, 빨간색'],['0','#,##0;-#,##0;"없음"','없음','세 번째 칸(0) 적용'],['85','[>=80]"합격";"불합격"','합격','대괄호 안이 조건'],['2027-03-05','yyyy-mm-dd (aaa)','2027-03-05 (금)','aaa = 한글 요일 한 글자'],['2027-03-05','mmm d, yyyy','Mar 5, 2027','mmm = 영어 월 3글자'],['30:15','[h]:mm','30:15','[h] = 24시간 넘어도 그대로']];
V.W.fmt=()=>wg('실험: 서식 코드 실험실 (값 + 서식 → 결과)',`<div class="chips">${FMT.map((f,i)=>`<button data-act="fmt" data-i="${i}">${esc(f[1])}</button>`).join('')}</div><div class="out" id="fmto">서식 코드를 눌러봐.</div>`);
V.A.fmt=b=>{const f=FMT[+b.dataset.i];b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#fmto').innerHTML=`값 <b>${esc(f[0])}</b> + 서식 <span class="mono">${esc(f[1])}</span><br>→ <span class="big2">${esc(f[2])}</span><br>${esc(f[3])}`;C().ding&&C().ding();};

/* 19. VLOOKUP 단계 재생 */
const VL=[['코드','상품','가격'],['K-101','키보드','25000'],['M-205','마우스','12000'],['S-310','스피커','38000'],['T-415','태블릿','450000']];
const VS=[{t:'=VLOOKUP("S-310", A1:C5, 3, FALSE) 시작! 첫 번째 열(A열)에서 S-310을 찾을 거야.',c:[]},{t:'A2: K-101? 아니야.',c:[[1,0,'scan']]},{t:'A3: M-205? 아니야.',c:[[2,0,'scan']]},{t:'A4: S-310! 찾았다. 4행이야.',c:[[3,0,'hit2']]},{t:'같은 행에서 오른쪽으로 3번째 열(C열)로 이동.',c:[[3,0,'hit2'],[3,1,'scan'],[3,2,'scan']]},{t:'결과 = 38000. FALSE라서 정확히 같은 값만 찾았어.',c:[[3,0,'hit2'],[3,2,'res']]}];
let vlI=0;
V.W.vlook=()=>wg('실험: VLOOKUP이 값을 찾는 순서',`<div class="tw"><table class="mt mtc" id="vlt"></table></div><div class="out" id="vlo"></div><div class="nav2" style="margin-top:8px"><button class="btn g" data-act="vl0">처음부터</button><button class="btn y" data-act="vl1">다음 단계 ▶</button></div>`);
function vlDraw(){const s=VS[vlI];$('#vlt').innerHTML='<tr><th></th><th>A</th><th>B</th><th>C</th></tr>'+VL.map((r,i)=>`<tr><th>${i+1}</th>${r.map((v,j)=>{const m=s.c.find(x=>x[0]===i&&x[1]===j);return `<td class="${m?m[2]:''}">${v}</td>`;}).join('')}</tr>`).join('');$('#vlo').innerHTML=`<b>${vlI+1}/${VS.length}</b> ${esc(s.t)}`;}
V.I.vlook=()=>{vlI=0;vlDraw();};
V.A.vl0=()=>{vlI=0;vlDraw();};
V.A.vl1=()=>{if(vlI<VS.length-1){vlI++;vlDraw();if(vlI===VS.length-1){C().ding&&C().ding();C().banner&&C().banner('38000!');}}};

/* 20. 정렬 순서 */
V.W.sortv=()=>wg('그림: 정렬 순서',`<p style="margin:0;font-weight:700">오름차순 ↑</p><div class="sortrow"><span>숫자 1→9</span><b>→</b><span>문자 (기호→영어→한글)</span><b>→</b><span>FALSE→TRUE</span><b>→</b><span>오류값</span><b>→</b><span class="e">빈 셀</span></div><p style="margin:8px 0 0;font-weight:700">내림차순 ↓</p><div class="sortrow"><span>오류값</span><b>→</b><span>TRUE→FALSE</span><b>→</b><span>문자 (한글→영어→기호)</span><b>→</b><span>숫자 9→1</span><b>→</b><span class="e">빈 셀</span></div><p class="note">회색 빈 셀은 어느 쪽이든 <b>항상 맨 끝</b>.</p>`);

/* 21. 부분합 윤곽 */
let sbL=3,sbU=false;
const SBD=[['영업','김민수',50],['영업','박서준',80],['기획','이지은',70],['기획','최유나',40]];
const SBU=[['영업','김민수',50],['기획','이지은',70],['영업','박서준',80],['기획','최유나',40]];
V.W.subt=()=>wg('실험: 부분합 윤곽 기호 1 · 2 · 3',`<div class="olv" id="sbl">${[1,2,3].map(l=>`<button data-act="sbl" data-l="${l}" class="${l===3?'on':''}">${l}</button>`).join('')}</div><div class="tw"><table class="mt mtc" id="sbt"></table></div><button class="btn g" data-act="sbu" id="sbub" style="width:100%;margin-top:6px">정렬 안 하고 부분합하면?</button><p class="note" id="sbo"></p>`);
function sbDraw(){const src=sbU?SBU:SBD;let rows=[],cur=null,sum=0,tot=0;src.forEach((r,i)=>{if(cur!==null&&r[0]!==cur){rows.push(['sub',cur+' 요약','',sum]);sum=0;}cur=r[0];rows.push(['d',r[0],r[1],r[2]]);sum+=r[2];tot+=r[2];});rows.push(['sub',cur+' 요약','',sum]);rows.push(['tot','총합계','',tot]);
 const vis=rows.filter(r=>sbL===3||(sbL===2&&r[0]!=='d')||(sbL===1&&r[0]==='tot'));$('#sbt').innerHTML='<tr><th>부서</th><th>이름</th><th>매출</th></tr>'+vis.map(r=>`<tr class="${r[0]}"><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('');
 $('#sbo').innerHTML=sbU?'<span class="ng2">정렬을 안 하면 "영업 요약"이 여러 번 쪼개져 나와.</span> 그래서 부서 기준으로 <b>먼저 정렬</b>해야 해.':`수준 <b>${sbL}</b>: ${['','총합계만','부서별 요약 + 총합계','모든 데이터'][sbL]}. 부서로 먼저 정렬했기 때문에 요약이 부서마다 한 번씩.`;$('#sbub').textContent=sbU?'다시 정렬된 상태로':'정렬 안 하고 부분합하면?';}
V.I.subt=()=>{sbL=3;sbU=false;sbDraw();};
V.A.sbl=b=>{sbL=+b.dataset.l;$$('#sbl button').forEach(x=>x.classList.toggle('on',x===b));sbDraw();};
V.A.sbu=()=>{sbU=!sbU;sbL=3;$$('#sbl button').forEach(x=>x.classList.toggle('on',x.dataset.l==='3'));sbDraw();if(sbU&&C().buzz)C().buzz();};

/* 22. 피벗 테이블 */
V.W.pivot=()=>wg('그림: 피벗 테이블 4개 영역',`<div class="two"><div class="st n" style="border-radius:12px;padding:8px;text-align:center;font-weight:700;background:var(--card)">필터<br><small>지역</small></div><div class="st b" style="border-radius:12px;padding:8px;text-align:center;font-weight:700">열<br><small>분기</small></div><div class="st y" style="border-radius:12px;padding:8px;text-align:center;font-weight:700">행<br><small>부서</small></div><div class="st g" style="border-radius:12px;padding:8px;text-align:center;font-weight:700">값(Σ)<br><small>합계: 매출</small></div></div><p class="note" style="margin-top:8px">↓ 이렇게 놓으면 이런 요약표가 나와</p><div class="tw"><table class="mt"><tr><th>합계: 매출</th><th>1분기</th><th>2분기</th><th>총합계</th></tr><tr><td>영업</td><td>130</td><td>90</td><td>220</td></tr><tr><td>기획</td><td>110</td><td>60</td><td>170</td></tr><tr><td>총합계</td><td>240</td><td>150</td><td>390</td></tr></table></div><p class="note">원본이 바뀌면 <b>새로 고침(Alt+F5)</b>을 눌러야 표에 반영돼.</p>`);

/* 23. 차트 종류 */
const CT=[['세로 막대형','항목끼리 크기 비교','<rect x="8" y="30" width="12" height="25" fill="var(--acc)"/><rect x="26" y="15" width="12" height="40" fill="var(--acc)"/><rect x="44" y="24" width="12" height="31" fill="var(--acc)"/><rect x="62" y="8" width="12" height="47" fill="var(--acc)"/>'],['꺾은선형','시간에 따른 추세','<polyline points="6,45 24,30 42,36 60,16 76,10" fill="none" stroke="var(--red)" stroke-width="3"/>'],['원형','전체 중 비율 (계열 1개만)','<circle cx="40" cy="32" r="24" fill="var(--acc)"/><path d="M40 32 L40 8 A24 24 0 0 1 63 38 Z" fill="var(--red)"/><path d="M40 32 L63 38 A24 24 0 0 1 30 54 Z" fill="var(--yel)"/>'],['분산형(XY)','두 값의 관계 (점 찍기)','<circle cx="12" cy="45" r="3" fill="var(--acc)"/><circle cx="24" cy="38" r="3" fill="var(--acc)"/><circle cx="34" cy="40" r="3" fill="var(--acc)"/><circle cx="46" cy="26" r="3" fill="var(--acc)"/><circle cx="58" cy="22" r="3" fill="var(--acc)"/><circle cx="70" cy="12" r="3" fill="var(--acc)"/>'],['영역형','변화량·합계 강조','<polygon points="6,55 6,40 24,28 42,34 60,16 76,12 76,55" fill="var(--grn)" opacity=".8"/>'],['방사형','여러 항목 비교 (거미줄)','<polygon points="40,8 64,26 55,52 25,52 16,26" fill="none" stroke="var(--line)" stroke-width="1.5"/><polygon points="40,16 58,28 48,46 30,48 24,28" fill="var(--red)" opacity=".7"/>'],['거품형','값 3개 (X, Y, 크기)','<circle cx="18" cy="40" r="7" fill="var(--acc)" opacity=".8"/><circle cx="40" cy="28" r="12" fill="var(--red)" opacity=".8"/><circle cx="64" cy="16" r="9" fill="var(--grn)" opacity=".8"/>'],['도넛형','비율, 계열 여러 개 OK','<circle cx="40" cy="32" r="22" fill="none" stroke="var(--acc)" stroke-width="10"/><circle cx="40" cy="32" r="22" fill="none" stroke="var(--red)" stroke-width="10" stroke-dasharray="40 200"/>']];
V.W.charts=()=>wg('그림: 차트 종류 (눌러서 용도 보기)',`<div class="chartg">${CT.map((c,i)=>`<button data-act="cht" data-i="${i}"><svg viewBox="0 0 80 60">${c[2]}</svg>${c[0]}</button>`).join('')}</div><div class="out" id="chto" style="margin-top:8px">차트를 눌러봐.</div>`);
V.A.cht=b=>{const c=CT[+b.dataset.i];b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#chto').innerHTML=`<b>${c[0]}</b>: ${c[1]}${['원형','도넛형','방사형'].includes(c[0])?'<br><span class="ng2">추세선 추가 불가</span>':''}`;C().ding&&C().ding();};

/* 24. 페이지 설정 */
const PS=[['페이지','용지 방향(세로/가로), 배율 10~400%, 자동 맞춤(n페이지에 맞추기), 용지 크기, 인쇄 품질, 시작 페이지 번호'],['여백','위·아래·왼쪽·오른쪽 여백, 머리글·바닥글 여백, 페이지 가운데 맞춤(가로·세로)'],['머리글/바닥글','&[페이지 번호], &[전체 페이지 수], &[날짜], &[시간], &[파일], &[탭]=시트 이름, 짝수·홀수 페이지 다르게, 첫 페이지 다르게'],['시트','인쇄 영역, 반복할 행($1:$3)·열, 눈금선, 흑백으로, 간단하게 인쇄, 행/열 머리글, 메모 인쇄 위치, 셀 오류 표시, 페이지 순서']];
V.W.setup=()=>wg('그림: [페이지 설정] 대화 상자',`<div class="dlg"><div class="tb">페이지 설정</div><div class="tabs">${PS.map((p,i)=>`<button data-act="pst" data-i="${i}" class="${i?'':'on'}">${p[0]}</button>`).join('')}</div><div class="bd" id="psb"></div></div>`);
const psDraw=i=>{$('#psb').innerHTML=`<ul style="margin:0;padding-left:20px">${PS[i][1].split(', ').map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;if(window.CH&&window.CH.ann)window.CH.ann($('#psb'));};
V.I.setup=()=>psDraw(0);
V.A.pst=b=>{b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));psDraw(+b.dataset.i);};

/* 25. 매크로 이름 검사기 */
V.W.macro=()=>wg('실험: 매크로 기록 창 · 이름 검사기',`<div class="dlg"><div class="tb">매크로 기록</div><div class="bd"><div class="fld"><label for="mcn">매크로 이름</label><input id="mcn" value="성적 계산" autocomplete="off"></div><div class="fld"><label for="mck">바로 가기 키</label><div class="vrow"><b>Ctrl +</b><input id="mck" value="k" maxlength="1" style="width:3.5em" autocomplete="off"></div></div><div class="fld"><span>저장 위치</span><span class="vbox" style="min-height:0;padding:6px 10px">현재 통합 문서 ▾</span></div><div class="out" id="mco"></div></div></div><p class="note">이름과 단축키를 바꿔 쳐봐. 규칙에 맞는지 바로 알려줘.</p>`);
V.I.macro=()=>{const n=$('#mcn'),k=$('#mck');if(!n)return;const f=()=>{const v=n.value.trim(),c=k.value;let r;if(!v)r=['ng','이름이 비었어'];else if(/\s/.test(v))r=['ng','띄어쓰기(공백) 불가 → 밑줄(_)로 바꿔'];else if(!/^[A-Za-z가-힣]/.test(v))r=['ng','첫 글자는 반드시 문자'];else if(/[^A-Za-z0-9_가-힣]/.test(v))r=['ng','밑줄(_) 말고 다른 특수문자 불가'];else if(/^[A-Za-z]{1,3}\d+$/.test(v))r=['ng','A1 같은 셀 주소 모양 불가'];else r=['ok','사용 가능한 이름'];let s;if(!c)s=['ok','단축키 없음(선택 사항)'];else if(/[A-Z]/.test(c))s=['ok','대문자 → Ctrl + Shift + '+c];else if(/[a-z]/.test(c))s=['ok','Ctrl + '+c+' (엑셀 단축키와 겹치면 매크로가 우선)'];else s=['ng','숫자·특수문자는 단축키 불가'];$('#mco').innerHTML=`이름: <span class="${r[0]}2">${r[0]==='ok'?'✓':'✗'} ${esc(r[1])}</span><br>단축키: <span class="${s[0]}2">${s[0]==='ok'?'✓':'✗'} ${esc(s[1])}</span>`;};n.oninput=f;k.oninput=f;f();};
})();

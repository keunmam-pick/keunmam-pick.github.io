/* 메뉴 PICK 공통 엔진 (made by J.G). 메뉴·문구·추천 규칙은 data.js에서 고칩니다.
   흐름: 첫 화면 → 질문(Q) 한 단계씩 → 조합 확인(눌러서 고치기) → 추천 결과 → 다른 조합 보기 */
{
const C=PICK,{M,Q,SD,STAFF,SUBS,HEAT,T}=C,by=Object.fromEntries(M.map(x=>[x.id,x]));
const $=s=>document.querySelector(s),app=$('#app'),won=n=>n.toLocaleString('ko-KR')+'원';
const ic={fries:'<path d="M14 21h20l-3 21H17z"/><path d="M17 21l-2-13M22 21V6M27 21l2-13M31 21l3-9"/>',ball:'<circle cx="16" cy="30" r="7.5"/><circle cx="32" cy="30" r="7.5"/><circle cx="24" cy="17" r="7.5"/>',tteok:'<path d="M7 25h34a17 14 0 0 1-34 0z"/><path d="M15 21l5-9M23 20l2-10M30 21l4-8"/>',rice:'<path d="M7 25h34a17 14 0 0 1-34 0z"/><path d="M13 25c0-7 5-11 11-11s11 4 11 11"/>',drum:'<path d="M28 6c7 0 13 6 13 13 0 8-8 13-15 11l-7 7a4 4 0 1 1-5-5l7-7C19 18 21 6 28 6z"/>',sun:'<circle cx="24" cy="24" r="8"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3"/>',
moon:'<path d="M36 29A15 15 0 0 1 20 11a14 14 0 1 0 16 18zM30 9h8l-8 9h8"/>',
cup:'<path d="M9 19h24v11a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 30zM33 22h4a5 5 0 0 1 0 11h-4M17 13c-2-3 2-4 0-7M25 13c-2-3 2-4 0-7"/>',
user1:'<circle cx="24" cy="15" r="7"/><path d="M11 41c0-8 6-13 13-13s13 5 13 13"/>',
user2:'<circle cx="17" cy="16" r="6"/><path d="M5 40c0-7 5-11 12-11s12 4 12 11"/><circle cx="32" cy="14" r="5"/><path d="M31 27c7 0 12 4 12 11"/>',
user3:'<circle cx="24" cy="13" r="5.5"/><circle cx="11" cy="18" r="4.5"/><circle cx="37" cy="18" r="4.5"/><path d="M14 41c0-7 4-12 10-12s10 5 10 12M3 39c0-6 3-10 8-10M45 39c0-6-3-10-8-10"/>',
beer:'<path d="M12 15h20v23a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4zM32 20h4a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4M12 15c-1-4 3-7 7-6 2-3 7-3 9 0 4-1 7 2 4 6M18 23v13M26 23v13"/>',
family:'<circle cx="17" cy="12" r="6"/><path d="M6 42V31c0-6 5-10 11-10s11 4 11 10v11"/><circle cx="35" cy="22" r="4.5"/><path d="M28 42v-6c0-4 3-7 7-7s7 3 7 7v6"/>',
pepper:'<path d="M30 11c-1-3 0-5 2-6M31 13c6 1 9 6 7 12-3 9-13 16-24 18-3 1-4-2-2-4 8-5 12-11 13-20 1-4 3-6 6-6z"/>'};
const fresh=()=>({v:'home',i:0,a:{},r:null,rk:[],part:null,add:[],f:'all',wc:null,st:null,from:''});
let S=fresh(),talk=false,big=false,bip=window.__bip||null;
const heat=x=>`<span class="heat h${x.heat}">${HEAT[x.heat]}</span>`,nw=x=>x.nw?' <span class="new">NEW</span>':'';
const pic=(x,l)=>`<span class="ph"><img src="img/${x.id}${l?'':'_s'}.webp" alt="" class="${x.lo?'lo':''}"></span>`;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const opt=(x,k)=>x.p.find(o=>o[0]===k)||x.p[0];
const topT=x=>Object.entries(x.t).filter(e=>e[0]!=='new').sort((p,q)=>q[1]-p[1])[0][0];
// 점수는 data.js의 score가 정하고, 약간의 무작위로 할 때마다 다른 후보도 나오게 합니다.
const rank=a=>M.map(x=>[C.score(x,a)+Math.random()*5,x.id]).sort((p,q)=>q[0]-p[0]).map(p=>p[1]);
function say(t){if(!talk||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.95;gainTo(DUCK);u.onend=u.onerror=()=>gainTo(VOL);speechSynthesis.speak(u)}catch(e){}}
const road=(n,tot,h,p)=>`<div class="route" aria-hidden="true"><i></i><b>도착</b><img src="img/${C.guide.move}.webp" alt="" style="left:${7+n/tot*76}%"></div><div class="board"><h2 tabindex="-1">${h}</h2><p>${p}</p></div>`;
const duo=(a,k)=>`<div class="duel">${a.map(id=>{const x=by[id];return `<button ${k}="${id}">${pic(x)}<span><strong>${x.n}</strong><em>${x.e}</em><span>${heat(x)}${nw(x)}</span></span></button>`}).join('')}</div>`;
const tog=k=>`<button class="side" data-side="${k}" aria-pressed="${S.add.includes(k)}"><b>${SD[k][0]}<small>${SD[k][1]}</small></b><u>+${won(SD[k][2])}</u></button>`;
const order=x=>[x.n+' '+opt(x,S.part)[2],...S.add.map(k=>SD[k][4]||SD[k][0]+' 하나'),...(S.drink?[S.drink+' 하나']:[])].join(', ')+' 주세요';
const memo=x=>C.memo(x,S.a,opt(x,S.part),S.add);
// 첫 화면 음식 위: '뭘 고를까?' 느낌의 물음표 세 개 (갈색·빨강·흰색, 따로따로 통통 움직임)
const pin='<svg class="qm" viewBox="0 0 132 78" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(24 48) rotate(-16) scale(0.82)"><g class="q"><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#3a1d0f" stroke-width="12"/><circle cx=".5" cy="14.5" r="6.2" fill="#3a1d0f"/><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#865d39" stroke-width="6.5"/><circle cx=".5" cy="14.5" r="3.6" fill="#865d39"/></g></g><g transform="translate(66 38) rotate(5) scale(1.18)"><g class="q"><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#3a1d0f" stroke-width="12"/><circle cx=".5" cy="14.5" r="6.2" fill="#3a1d0f"/><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#d3281c" stroke-width="6.5"/><circle cx=".5" cy="14.5" r="3.6" fill="#d3281c"/></g></g><g transform="translate(108 50) rotate(17) scale(0.92)"><g class="q"><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#3a1d0f" stroke-width="12"/><circle cx=".5" cy="14.5" r="6.2" fill="#3a1d0f"/><path d="M-9.5-10C-9.5-17-4.5-21 1-21C7-21 11-17 11-11.5C11-5 4-3.5 1.5 1C.7 2.5.5 4 .5 6" stroke="#fff" stroke-width="6.5"/><circle cx=".5" cy="14.5" r="3.6" fill="#fff"/></g></g></svg>';
const icon=o=>ic[o[3]]?`<svg viewBox="0 0 48 48" aria-hidden="true">${ic[o[3]]}</svg>`:o[3]?pic(by[o[3]]):'';

const V={
home:()=>C.home?C.home():`<section class="duo"><div class="a"><h1 tabindex="-1">${C.title}</h1><p>${C.subtitle}</p><div class="scene"><img class="me" src="img/${C.guide.home}.webp" alt="${C.guide.alt}"><div class="goal">${pin}<img src="img/${C.goal}_s.webp" alt=""></div></div></div>
<div class="b"><h2>${C.lead[0]}</h2><p>${C.lead[1]}</p><button class="btn hot" data-go="quiz">안내 시작</button><div class="two"><button class="btn" data-go="cup">맛 월드컵</button><button class="btn" data-go="menu">메뉴 한눈에</button></div>${C.roul?'<button class="btn roulgo" data-go="roul">친구끼리 왔다면? 복불복 룰렛</button>':''}</div></section>
<div class="inst float" id="inst" hidden><button class="ib" data-inst><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v7m-3-3 3 3 3-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 18.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><i class="t"><b>핸드폰에 바로 설치</b><small>홈 화면에 앱 아이콘이 생겨요</small></i><span>설치</span></button><button class="ix" data-instx aria-label="설치 안내 닫기">×</button></div>`,
quiz(){const q=Q[S.i];return road(S.i,Q.length,q.h,q.g)+`<div class="opts">${q.o.map(o=>`<button class="sign" data-pick="${o[0]}" aria-pressed="${S.a[q.k]===o[0]}">${icon(o)}<span><strong>${o[1]}</strong><small>${o[2]}</small></span></button>`).join('')}</div>`},
confirm:()=>road(Q.length,Q.length,'이 조합이 맞나요?','바꾸고 싶은 건 눌러서 고치세요.')+`<div class="pickset">${Q.map(q=>`<div class="grp"><h3>${q.lab}</h3><div class="chips">${q.o.map(o=>`<button data-set="${q.k}|${o[0]}" aria-pressed="${S.a[q.k]===o[0]}">${o[1]}</button>`).join('')}</div></div>`).join('')}</div><button class="btn go wide cta" data-run>${C.cta}</button>`,
roul(){const R=C.roul,r=S.rl,done=r.res&&!r.spin;
  return `<div class="board"><h2 tabindex="-1">${R.title}</h2><p>${R.lead}</p></div>
<div class="slot${r.spin?' spin':''}"><div class="lamps" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="reels">${['main','side','drink'].map((k,i)=>`<div class="reel"><b>${(R.labels||['메인','사이드','음료'])[i]}</b><div class="win"><ul class="strip" data-reel="${k}">${r.res?ritem(k,r.res[k]):'<li class="q">?</li>'}</ul></div></div>`).join('')}</div>
<button class="btn hot wide lever" data-spin ${r.spin||(r.res&&r.left<1)?'disabled':''}>${r.spin?'두구두구...':!r.res?'룰렛 돌리기!':r.left>0?`다시 돌리기 찬스 (${r.left}번 남음)`:'이제는 승복할 시간!'}</button>${r.res?'':`<button class="chip" data-mild aria-pressed="${r.mild}">${R.mild}</button>`}</div>
${done?verdict():`<p class="rule">룰은 딱 하나, <b>결과에 승복하기!</b><br>다시 돌리기 찬스는 한 번뿐이에요.</p>`}`},
cup(){const w=S.wc,n=w.cur.length;return road(w.done,7,n===2?'결승전이에요':`${n}강 ${w.k/2+1}번째 대결`,'더 먹고 싶은 쪽을 누르세요.')+duo(w.cur.slice(w.k,w.k+2),'data-cup')},
result(){const x=by[S.r],o=opt(x,S.part),pl=C.plan(x,S.a,o[0]),L=C.LUCK[S.a[C.luckKey]]||C.LUCK.none,tk=(S.a[C.tasteKey]&&x.t[S.a[C.tasteKey]])?S.a[C.tasteKey]:topT(x);
  const tot=o[3]+S.add.reduce((s,k)=>s+SD[k][2],0),len=Math.max(...x.n.split(' ').map(w=>w.length)),pair=(pl.sides||[])[0]||(pl.sauces||[])[0];
  return `<article class="res"><div class="arr"><span class="hi"><img src="img/${C.guide.done}.webp" alt="" class="${C.guide.round?'r':''}">${S.from==='menu'?'이런 메뉴예요':'목적지에 도착했습니다!'}</span><div class="food"><img class="${x.lo?'lo':''}" src="img/${x.id}.webp" alt="${x.n} 사진"></div></div>
<div class="nm"><h2 tabindex="-1" style="--n:${Math.min(23,80/len*C.wide,150/x.n.replace(/ /g,'').length*C.wide).toFixed(1)}vw">${x.n}</h2><p>${x.e}</p>${heat(x)}${nw(x)}</div>
${persona(tk)}
<div class="box"><p>${x.d}</p>${x.p.length>1?`<div class="seg">${x.p.map(p=>`<button data-part="${p[0]}" aria-pressed="${p===o}">${p[1]}<br>${won(p[3])}</button>`).join('')}</div>`:''}${pl.note?`<p class="tip">${pl.note}</p>`:''}</div>
${pl.sauces?`<div class="box"><h3>소스</h3>${pl.inc?`<p class="inc">기본 포함 · ${pl.inc}</p>`:''}${pl.sauces.map(tog).join('')}</div>`:''}
<div class="box"><h3>${pl.sideTitle}</h3>${pl.sides.map(tog).join('')}${pl.more&&pl.more.length?`<p class="sub2">함께 추가하면 좋아요</p>${pl.more.map(tog).join('')}`:''}</div>
${S.from==='menu'?'':C.saju?saju(x,L,tk,pair):`<div class="box luck"><h3>${C.luckTitle}</h3><p>${L[0]}</p><dl><dt>행운의 맛</dt><dd>${T[tk]}</dd>${pair?`<dt>행운의 짝꿍</dt><dd>${SD[pair][0]}</dd>`:''}<dt>피할 것</dt><dd>${L[1]}</dd></dl></div>`}
${pl.tips.length?`<div class="box tips"><h3>${pl.tipTitle}</h3><ul>${pl.tips.map(t=>`<li><b>${t[0]}</b>${t[1]}</li>`).join('')}</ul></div>`:''}
<div class="box"><h3>주문할 때 이렇게 말씀하세요</h3><p class="say">“${order(x)}”</p><div class="sum"><span>예상 금액</span><b>${won(tot)}</b></div>
${C.app?`<div class="appbox"><a class="btn hot wide app" href="${x.app||C.app.link}"${live?'':' target="_blank" rel="noopener"'} data-app>${C.app.label}</a><p class="sm">${C.app.note}</p>${C.app.stores?`<p class="sm stores">앱이 안 열리면 ${[!android&&['App Store','ios'],!ios&&['Google Play','android']].filter(Boolean).map(([n,k])=>`<a href="${C.app.stores[k]}" data-app${live?'':' target="_blank" rel="noopener"'}>${n}에서 bhc 앱 받기</a>`).join(' · ')}</p>`:''}<p class="sub2">앱에서 담을 것</p><ol class="cart"><li>${x.n} · ${o[1]}</li>${S.add.map(k=>`<li>${SD[k][0]}</li>`).join('')}${S.drink?`<li>${S.drink} (음료)</li>`:''}</ol></div>`:''}<button class="btn go wide" data-copy="memo">주문 메모 복사</button><p class="memo">${memo(x)}</p><button class="btn wide plain" data-copy="name">메뉴명 복사</button></div>${stk(x)}</article>
<div class="acts">${S.from==='quiz'?'<button class="btn" data-next>다른 조합 보기</button>':S.from==='menu'?'<button class="btn" data-go="menu">메뉴로 돌아가기</button>':S.from==='roul'?'<button class="btn" data-go="roul">룰렛 다시</button>':'<button class="btn" data-go="cup">월드컵 다시</button>'}<button class="btn" data-go="quiz">${S.from==='quiz'?'처음부터 다시':'30초 PICK 받기'}</button>${C.site?`<a class="btn wide" href="${C.site[1]}" target="_blank" rel="noopener">${C.site[0]}</a>`:''}</div>
<p class="note">${C.note}</p>`},
menu(){const l=M.filter(x=>S.f==='all'||(x.t[S.f]||0)>=2);
  return `<div class="board" style="margin-bottom:14px"><h2 tabindex="-1">맛으로 찾는 메뉴</h2><p>원하는 맛을 누르세요.</p></div><div class="chips">${[['all','전체'],...Object.entries(T)].map(([k,v])=>`<button data-f="${k}" aria-pressed="${S.f===k}">${v}</button>`).join('')}</div>
<div class="list">${l.map(x=>`<button class="row" data-see="${x.id}">${pic(x)}<span><strong>${x.n}</strong>${x.e}<b>${won(x.p[0][3])}${x.p.length>1?'부터':''}</b>${heat(x)}${nw(x)}</span></button>`).join('')}</div>
${SUBS.map(([h,r,n])=>`<section class="sub"><h3>${h}</h3>${n?`<p>${n}</p>`:''}<ul>${r.map(i=>`<li><span>${i[0]}</span><b>${typeof i[1]==='number'?won(i[1]):i[1]}</b></li>`).join('')}</ul></section>`).join('')}
<p class="note">${C.note}</p><button class="btn wide" data-go="staff" style="margin-top:10px">직원용 응대 연습</button>`},
staff(){const s=S.st;if(s.i>=s.q.length){const p=s.ok*20;return `<p class="mk">made by J.G</p><div class="board"><h2 tabindex="-1">응대 연습 결과</h2><p>5문제를 모두 풀었어요.</p></div><div class="fb"><p class="score">${p}점</p><p style="text-align:center;font-weight:700">${p===100?'완벽해요! 오늘 바로 손님께 안내해 보세요.':p>=60?'잘하셨어요. 한 번 더 하면 만점이에요.':'메뉴판의 쉬운 이름을 보고 다시 도전해 보세요.'}</p><button class="btn go" data-go="staff">다시 연습하기</button><button class="btn plain" data-go="menu">메뉴 한눈에 보기</button></div>`}
  const q=STAFF[s.q[s.i]];return `<p class="mk">made by J.G</p><div class="board"><p>손님이 이렇게 물어요 (${s.i+1}/5)</p><h2 tabindex="-1">“${q[0]}”</h2></div>${s.p?`<div class="fb"><h3>${s.p===q[1]?'정답이에요! +20점':`정답은 ‘${by[q[1]].n}’입니다`}</h3><p>이렇게 말해 보세요.</p><p class="say">“${q[3]}”</p><button class="btn go" data-nq>${s.i<4?'다음 손님':'결과 보기'}</button></div>`:`<div class="list q">${s.o.map(k=>`<button class="row" data-ans="${k}">${pic(by[k])}<span><strong>${by[k].n}</strong></span></button>`).join('')}</div>`}`}
};
function draw(top=true){app.className='v-'+S.v;document.body.dataset.v=S.v;app.innerHTML=V[S.v]();const b=$('#back'),h=S.v==='home';b.textContent=S.v==='quiz'&&S.i>0||S.v==='confirm'?'이전':'처음으로';b.hidden=h;$('#brand').hidden=!h;instShow();
  if(S.v==='result'){sajuWatch();stkPrep();setTimeout(prepCard,600)}if(top){scrollTo(0,0);app.querySelector('h1,h2')?.focus({preventScroll:true});voiceNow();if(S.v==='result'&&S.from!=='menu')sprinkle()}}
// 결과가 나올 때의 연출 (data.js의 reveal이 있을 때만, 움직임 줄이기 설정이면 건너뜀)
// bhc: 캐릭터가 내려와 마법가루를 뿌림 / 큰맘(type:'steam'): 그릇에서 김이 모락모락 오르고 고양이가 인사
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function sprinkle(){const R=C.reveal,host=app.querySelector('.arr'),x=by[S.r];if(!R||!host||RM())return;
  if(R.type==='steam')return x.cold?0:steam(R,host);
  const dust=()=>{if(!host.isConnected)return;const me=new Image(),bub=document.createElement('span');me.className='sprinkler';me.alt='';me.src=`img/${R.img}.webp`;bub.className='bub';bub.textContent=R.text;
  powder(host,R.colors,(add,t,W)=>{if(t>250&&t<1450)for(let i=0;i<7;i++){const top=Math.random()<.35;add(top?Math.random()*W:W/2+(Math.random()-.5)*110,top?-6:150+Math.random()*10,Math.random()<.16)}},2900,[me,bub])};
  R.smoke?smoke(host,dust):dust()}
// 연기 속에서 치킨 등장: 연기가 음식 자리를 덮었다가 '두-둥'에 맞춰 흩어지며 치킨과 이름이 나타남, 그다음 마법가루
function smoke(host,then){const food=host.querySelector('.food img'),nm=host.parentElement.querySelector('.nm');if(!food)return then();host.classList.add('smk');let on=0;
  const run=()=>{if(on++||!host.isConnected)return;sfx();
    const cv=document.createElement('canvas');cv.className='dust smoke';host.append(cv);
    const W=host.clientWidth,H=host.clientHeight,dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');cv.width=W*dpr;cv.height=H*dpr;g.scale(dpr,dpr);
    const hr=host.getBoundingClientRect(),fd=food.parentElement.getBoundingClientRect(),cx=fd.left-hr.left+fd.width/2,cy=fd.top-hr.top+fd.height*.55,R0=Math.min(fd.width,fd.height)*.32;
    const sp=(c0,c1)=>{const o=document.createElement('canvas');o.width=o.height=64;const q=o.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c0);r.addColorStop(.5,c1);r.addColorStop(1,c1.replace(/[\d.]+\)$/,'0)'));q.fillStyle=r;q.fillRect(0,0,64,64);return o};
    const white=sp('rgba(255,255,255,1)','rgba(255,252,242,.65)');
    const P=[],t0=performance.now(),GO=900,END=2500;let last=t0,blown=0;
    function frame(now){if(!cv.isConnected)return;const t=now-t0,dt=Math.min(3,(now-last)/16.7);last=now;
      if(t<700)for(let i=0;i<5;i++){const a=Math.random()*Math.PI*2,r=Math.random()*R0;P.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r*.8,vx:Math.cos(a)*(.3+Math.random()*.6),vy:Math.sin(a)*.4-.25-Math.random()*.3,s:16+Math.random()*16,gr:.5+Math.random()*.5,a:0,pk:.42+Math.random()*.33,sp:(Math.random()-.5)*.02,ph:Math.random()*6})}
      if(t>=GO&&!blown){blown=1;for(const p of P){const dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy)||1;p.vx+=dx/d*(3+Math.random()*3);p.vy+=dy/d*(2+Math.random()*2)-1}}
      g.clearRect(0,0,W,H);
      for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=(p.vx+Math.sin(t/300+p.ph)*.25)*dt;p.y+=p.vy*dt;p.vx*=.985;p.vy*=.985;p.s+=p.gr*dt*(blown?1.8:1);
        p.a=blown?p.a-.017*dt:Math.min(p.pk,p.a+.06*dt);if(p.a<=0&&blown){P.splice(i,1);continue}
        g.globalAlpha=p.a*.9;g.drawImage(white,p.x-p.s,p.y-p.s,p.s*2,p.s*2)}
      g.globalAlpha=1;if(t<END)requestAnimationFrame(frame);else cv.remove()}
    requestAnimationFrame(frame);
    setTimeout(()=>{host.classList.add('smk-go','smk-shake')},GO);
    setTimeout(()=>{nm&&nm.classList.add('dudung')},GO+300);
    setTimeout(then,GO+450);
    setTimeout(()=>{host.classList.remove('smk','smk-go','smk-shake');nm&&nm.classList.remove('dudung')},GO+1300)};
  food.complete&&food.naturalWidth?run():(food.addEventListener('load',run,{once:true}),setTimeout(run,900))}
// 효과음 (앱 안에서 직접 만든 소리, 배경음이 켜져 있을 때만): 슈욱(연기) → 두-둥(북) → 반짝(마법)
function sfx(){try{if(!music||!ctx||ctx.state!=='running')return;const t=ctx.currentTime,out=ctx.createGain();out.gain.value=.85;out.connect(ctx.destination);gainTo(DUCK);setTimeout(()=>gainTo(VOL),2300);
  const len=ctx.sampleRate*1.3|0,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();n.buffer=buf;bp.type='bandpass';bp.Q.value=1.1;bp.frequency.setValueAtTime(350,t);bp.frequency.exponentialRampToValueAtTime(2600,t+.85);
  ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(.2,t+.3);ng.gain.exponentialRampToValueAtTime(.001,t+1.05);n.connect(bp).connect(ng).connect(out);n.start(t);n.stop(t+1.1);
  const drum=(at,f0,f1,v)=>{[[f0,f1,v],[f0*2,f1*2,v*.45]].forEach(([a,b,vv])=>{const o=ctx.createOscillator(),gg=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(a,at);o.frequency.exponentialRampToValueAtTime(b,at+.3);gg.gain.setValueAtTime(0,at);gg.gain.linearRampToValueAtTime(vv,at+.006);gg.gain.exponentialRampToValueAtTime(.001,at+.6);o.connect(gg).connect(out);o.start(at);o.stop(at+.65)});
    const s=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),sg=ctx.createGain();s.buffer=buf;lp.type='lowpass';lp.frequency.value=1200;sg.gain.setValueAtTime(v*.6,at);sg.gain.exponentialRampToValueAtTime(.001,at+.08);s.connect(lp).connect(sg).connect(out);s.start(at,.2);s.stop(at+.1)};
  drum(t+.9,170,60,.5);drum(t+1.2,150,48,.65);
  [1046.5,1318.5,1568,2093,2637,3136].forEach((f,i)=>{const at=t+1.3+i*.06,o=ctx.createOscillator(),gg=ctx.createGain();o.type='triangle';o.frequency.value=f;gg.gain.setValueAtTime(0,at);gg.gain.linearRampToValueAtTime(.07,at+.01);gg.gain.exponentialRampToValueAtTime(.0005,at+.7);o.connect(gg).connect(out);o.start(at);o.stop(at+.75)})}catch(e){}}
// 가루 입자 공통 엔진: host 위에 canvas를 깔고 emit(add,t,W,H)로 입자를 만들고, dur(ms) 뒤에 함께 붙인 요소까지 정리
function powder(host,colors,emit,dur,extra=[]){const cv=document.createElement('canvas');cv.className='dust';host.append(cv,...extra);
  const W=host.clientWidth,H=host.clientHeight,dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');cv.width=W*dpr;cv.height=H*dpr;g.scale(dpr,dpr);
  const P=[],t0=performance.now();let last=t0;
  const add=(x,y,star,vx,vy)=>P.push({x,y,vx:vx??(Math.random()-.5)*(star?1.6:3.2),vy:vy??Math.random()*1.5+(star?.3:1),s:star?4+Math.random()*5:1.2+Math.random()*2.6,c:colors[Math.random()*colors.length|0],a:1,star,ph:Math.random()*6});
  function frame(now){if(!cv.isConnected)return;const t=now-t0,dt=Math.min(3,(now-last)/16.7);last=now;emit(add,t,W,H);
    g.clearRect(0,0,W,H);
    for(const p of P){p.vy+=.045*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.99;if(t>dur-1400)p.a-=.012*dt;if(p.a<=0)continue;g.globalAlpha=Math.max(0,p.a);g.fillStyle=g.strokeStyle=p.c;
      if(p.star){const k=p.s*(.6+.4*Math.sin(t/90+p.ph));g.lineWidth=1.6;g.beginPath();g.moveTo(p.x-k,p.y);g.lineTo(p.x+k,p.y);g.moveTo(p.x,p.y-k);g.lineTo(p.x,p.y+k);g.stroke()}
      else{g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill()}}
    g.globalAlpha=1;if(t<dur)requestAnimationFrame(frame);else{cv.remove();extra.forEach(e=>e.remove())}}
  requestAnimationFrame(frame)}
// 사주풀이 운세 카드 (data.js의 saju가 있을 때). 화면에 보이면 1.5초쯤 '운세 보는 중' 뒤에 툭 튀어나오며 가루가 터짐
function saju(x,L,tk,pair){const J=C.saju,d=new Date(),day=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`,
  h=[...(d.toDateString()+x.id+(S.a[C.luckKey]||''))].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),sc=82+h%18,lv=i=>.6+((h>>>(i*4+3))%5)/10,open=S.fo===S.r||RM();
  return `<section class="box luck saju${open?' open':''}" data-saju aria-live="polite">
<div class="sj-wait"><img src="img/${J.seer}.webp" alt=""><span class="orb"></span><p>${J.wait}<i>.</i><i>.</i><i>.</i></p></div>
<div class="sj-card"><div class="sj-hd"><img class="seer" src="img/${J.seer}.webp" alt=""><div><small>${J.who}</small><h3>${J.title}</h3><span class="day">${day}</span></div><b class="stamp" role="img" aria-label="${J.stampLabel}">${J.stamp}<small>${J.stampSub}</small></b></div>
<p class="sj-say">${L[0]}</p>
<div class="pil"><div><i aria-hidden="true">味</i><b>행운의 맛</b><span>${J.tmap&&J.tmap[S.a[J.tkey]]||T[tk]}</span></div><div><i aria-hidden="true">伴</i><b>행운의 짝꿍</b><span>${pair?SD[pair][0]:J.pairDef}</span></div><div><i aria-hidden="true">時</i><b>먹기 좋은 때</b><span>${L[2]||'지금 바로'}</span></div></div>
<p class="ki"><i aria-hidden="true">忌</i><b>피할 것</b><span>${L[1]}</span></p>
<div class="sco"><div class="num"><small>${J.score||'오늘의 맛운'}</small><b data-n="${sc}">${sc}</b>점</div><ul>${J.bars.map((n,i)=>`<li><span>${n}</span><em style="--v:${lv(i)}"></em></li>`).join('')}</ul></div>
<p class="fine">${J.fine}</p></div></section>`}
function sajuWatch(){const el=app.querySelector('[data-saju]');if(!el||el.classList.contains('open'))return;const go=()=>setTimeout(()=>sajuOpen(el),1500);
  if(!window.IntersectionObserver)return go();const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();go()}},{threshold:.5});io.observe(el)}
function sajuOpen(el){if(!el.isConnected||el.classList.contains('open'))return;S.fo=S.r;const r0=el.getBoundingClientRect();el.classList.add('open','pop');if(r0.bottom<80&&!(window.CSS&&CSS.supports('overflow-anchor','auto')))scrollBy(0,el.getBoundingClientRect().bottom-r0.bottom);chime();
  const n=el.querySelector('[data-n]'),N=+n.dataset.n,t0=performance.now()+1100;n.textContent='0';
  (function up(now){const k=Math.min(1,Math.max(0,(now-t0)/800));n.textContent=Math.round(N*(1-(1-k)**3));if(k<1&&n.isConnected)requestAnimationFrame(up)})(t0);
  const cols=C.saju.colors||(C.reveal&&C.reveal.colors)||['#fff','#ffe27a','#fac600'];
  powder(el,cols,(add,t,W)=>{if(t<40)for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*5;add(W/2+(Math.random()-.5)*60,90,Math.random()<.2,Math.cos(a)*v,Math.sin(a)*v-2.5)}
    if(t>80&&t<1000)for(let i=0;i<3;i++)add(Math.random()*W,-6,Math.random()<.2)},2700);
  say(`${C.saju.title}. ${el.querySelector('.sj-say').textContent}`)}
// MBTI처럼 보는 치킨 성향 카드 (data.js의 persona가 있을 때, 질문·월드컵으로 고른 결과에만)
const tkOf=x=>(S.a[C.tasteKey]&&x.t[S.a[C.tasteKey]])?S.a[C.tasteKey]:topT(x);
const ptags=tk=>{const G=C.persona.tags;return Object.keys(G).map(k=>k==='tk'?G.tk[tk]:G[k][S.a[k]]).filter(Boolean).join(' ')};
function pinfo(tk){const P=C.persona,p=P[tk]||P[P.def];return {name:p[0],roast:p[2][S.a[P.rk]]||p[2].none,match:P[p[1]][0]}}
function persona(tk){if(!C.persona||!(S.from==='quiz'||S.from==='cup'))return'';const P=C.persona,i=pinfo(tk);
  return `<section class="ptype"><p class="pt-k">[${P.tag}]</p><h3>${i.name}</h3><p class="pt-roast">${i.roast}</p><p class="pt-tags">${ptags(tk)}</p><p class="pt-match">찰떡궁합 <b>${i.match}</b></p><div class="pt-btns"><button class="btn" data-card="save">이미지 저장</button><button class="btn insta" data-card="story">인스타 스토리 공유</button></div><p class="pt-tip">공유하면 <b>@${P.ig}</b> 태그와 <b>${P.htags[2]}</b> 문구가 같이 복사돼요.<br>같이 온 친구도 해 보고 궁합을 맞춰 보세요!</p></section>`}
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrapT(g,t,mw){const out=[];let line='';for(const w of t.split(' ')){const s=line?line+' '+w:w;if(g.measureText(s).width<=mw){line=s;continue}if(line)out.push(line);line=w;while(g.measureText(line).width>mw){let k=line.length;while(k>1&&g.measureText(line.slice(0,k)).width>mw)k--;out.push(line.slice(0,k));line=line.slice(k)}}if(line)out.push(line);return out}
function pillT(g,cx,cy,t,px,wt,fg,bg,r=-1){g.font=`${wt} ${px}px Pretendard`;const w=g.measureText(t).width+px*1.5,h=px*1.75;rr(g,cx-w/2,cy-h/2,w,h,r<0?h/2:r);g.fillStyle=bg;g.fill();g.fillStyle=fg;g.textBaseline='middle';g.fillText(t,cx,cy+px*.06);g.textBaseline='alphabetic'}
// 인스타 스토리 크기(1080×1920) 카드 그림. 위·아래 250px쯤은 스토리 화면 글자에 가려서 중요한 내용은 가운데에 둠
async function makeCard(){const P=C.persona,K=P.card,x=by[S.r],tk=tkOf(x),i=pinfo(tk),W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  try{await Promise.all([document.fonts.load(`${K.nw||''}100px ${K.nf}`,i.name),document.fonts.load('800 50px Pretendard',i.roast)])}catch(e){}
  const [me,food,qr,bgi]=await Promise.all([loadImg(`img/${K.me}.webp`),loadImg(`img/${x.id}.webp`),loadImg('img/qr.png'),K.bgImg?loadImg(`img/${K.bgImg}.webp`):null]);
  g.fillStyle=K.bg;g.fillRect(0,0,W,H);g.textAlign='center';
  rr(g,60,180,960,1010,K.r);if(bgi){g.save();g.clip();const s=Math.max(960/bgi.width,1010/bgi.height);g.drawImage(bgi,W/2-bgi.width*s/2,685-bgi.height*s/2,bgi.width*s,bgi.height*s);g.restore();g.globalAlpha=.88}g.fillStyle=K.panel;g.fill();g.globalAlpha=1;
  g.fillStyle=K.pt;g.font=K.tf;g.fillText(K.title,W/2,298);
  pillT(g,W/2,372,P.ask,38,800,K.pill[0],K.pill[1],K.pr);
  g.fillStyle=K.psub;g.font='800 44px Pretendard';g.fillText(`[${P.tag}]`,W/2,480);
  let px=108,ls;do{g.font=`${K.nw||''}${px}px ${K.nf}`;ls=wrapT(g,i.name,W-190);px-=6}while(ls.length>2&&px>60);
  g.fillStyle=K.pt;ls.forEach((l,k)=>g.fillText(l,W/2,592+k*(px+18)));
  if(food){const s=Math.min(600/food.width,275/food.height),w=food.width*s,h=food.height*s;g.drawImage(food,W/2-w/2+60,1020-h,w,h)}
  if(me){const h=250,w=me.width*h/me.height;g.drawImage(me,92,1180-h,w,h)}
  pillT(g,W/2+80,1090,`내 PICK · ${x.n}`,44,900,K.menu[0],K.menu[1],K.pr);
  pillT(g,W/2,1262,'팩폭 한 줄',32,900,K.rp[0],K.rp[1],K.pr);
  g.fillStyle=K.ink;g.font='800 50px Pretendard';const rl=wrapT(g,i.roast,W-200).slice(0,3);rl.forEach((l,k)=>g.fillText(l,W/2,1345+k*68));let y=1345+(rl.length-1)*68+80;
  g.fillStyle=K.sub;g.font='800 40px Pretendard';const tl=wrapT(g,ptags(tk),W-200).slice(0,2);tl.forEach((l,k)=>g.fillText(l,W/2,y+k*52));y+=(tl.length-1)*52;
  g.fillStyle=K.ink;g.font='700 36px Pretendard';g.fillText(`찰떡궁합 · ${i.match}`,W/2,y+58);
  y=Math.min(y+94,1570);rr(g,90,y,900,168,K.pr<0?28:K.pr);g.fillStyle='#fff';g.fill();
  if(qr)g.drawImage(qr,106,y+16,136,136);g.textAlign='left';g.fillStyle=K.ink;g.font='900 40px Pretendard';g.fillText(P.cta,266,y+56);
  g.fillStyle=K.tagc||K.sub;g.font='900 34px Pretendard';g.fillText(`@${P.ig}  ${P.htags[2]}`,266,y+102);g.fillStyle=K.sub;g.font='700 30px Pretendard';g.fillText(P.url,266,y+144);
  return new Promise(r=>cv.toBlob(r,'image/png'))}
// 인스타에 붙여 넣을 문구: 공식 계정 @태그 + 해시태그 (스토리 글자 도구나 피드 문구란에 붙여 넣으면 태그가 걸림)
function caption(){const P=C.persona,x=by[S.r],tk=tkOf(x),i=pinfo(tk),h=[...P.htags,P.tags.tk[tk],'#'+x.n.replace(/\s+/g,'')].filter((t,k,a)=>t&&a.indexOf(t)===k);
  return `나의 ${P.tag}은 "${i.name}"\n${i.roast}\n나도 해 보기: https://${P.url}\n\n@${P.ig}\n${h.join(' ')}`}
// 카드 그림은 결과가 뜰 때 미리 만들어 둠 (누르자마자 공유 창이 떠야 휴대폰에서 막히지 않음)
let CARD=null;const ckey=()=>S.r+JSON.stringify(S.a);
function prepCard(){if(!C.persona||!app.querySelector('.ptype'))return;const k=ckey();if(CARD&&CARD.k===k)return;CARD={k,b:null};const me=CARD;makeCard().then(b=>{me.b=b}).catch(()=>{})}
// 이미지 저장 / 인스타 스토리 공유: 휴대폰 공유 창이 되면 바로 공유, 안 되면 이미지를 띄워 길게 눌러 저장하게 안내
async function cardGo(kind,b){const cap=caption();try{navigator.clipboard&&navigator.clipboard.writeText(cap).catch(()=>{})}catch(e){}
  const l=b.textContent;let blob=CARD&&CARD.k===ckey()&&CARD.b;
  try{if(!blob){b.disabled=true;b.textContent='카드 만드는 중...';blob=await makeCard()}const file=new File([blob],C.persona.file,{type:'image/png'});
    if((kind==='story'||ios)&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share(kind==='story'?{files:[file],text:cap}:{files:[file]});toast(kind==='story'?`문구가 복사돼 있어요. 인스타 스토리 글자 도구에 붙여 넣으면 @${C.persona.ig} 태그가 걸려요!`:`사진에 저장했다면 인스타에 바로 올려 보세요. @${C.persona.ig} 태그 문구도 복사돼 있어요!`);return}catch(e){if(e.name==='AbortError')return}}
    sheet(URL.createObjectURL(blob),kind,cap)}catch(e){alert('이미지를 만들지 못했어요. 화면을 캡처해서 올려 주세요.')}finally{b.disabled=false;b.textContent=l}}
function toast(t){const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),5200)}
function sheet(url,kind,cap){const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',C.persona.ask);
  d.innerHTML=`<div class="sh-in"><img src="${url}" alt="${C.persona.tag} 카드"><p>${kind==='story'?'① 아래 버튼으로 이미지를 저장하고<br>② 인스타그램 스토리에서 방금 저장한 사진을 올린 뒤<br>③ 글자(Aa) 도구에 문구를 붙여 넣어 주세요.':'이미지를 길게 눌러 저장하거나<br>아래 버튼을 눌러 주세요.'}</p><div class="cap"><b>올릴 때 붙여 넣을 문구 · 복사됐어요</b><pre>${cap.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/([@#][^\s]+)/g,'<span class="nw">$1</span>')}</pre><small>붙여 넣으면 @${C.persona.ig} 공식 계정 태그와 해시태그가 함께 걸려요.</small></div><button class="btn wide go" data-cap>문구 다시 복사</button><a class="btn hot wide" href="${url}" download="${C.persona.file}">이미지 저장</a>${kind==='story'?'<a class="btn wide insta" href="instagram://story-camera">인스타그램 열기</a>':''}<button class="btn wide plain" data-close>닫기</button></div>`;
  const close=()=>{d.remove();removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};d.querySelector('[data-cap]').onclick=e=>{const t=e.currentTarget;(navigator.clipboard?navigator.clipboard.writeText(cap):Promise.reject()).then(()=>{t.textContent='복사했어요'},()=>{t.textContent='위 문구를 길게 눌러 복사해 주세요'})};
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))close()});addEventListener('keydown',esc);document.body.append(d);d.querySelector('[data-close]').focus()}
// 메뉴별 움직이는 스티커 (data.js의 stk가 있을 때, stk/메뉴id.gif). 결과가 뜰 때 한 번만 받아 두고 화면과 공유에 같이 씀
const STK={};
const stk=x=>C.stk?`<section class="stk"><h3>${C.stk.title}</h3><p>${C.stk.lead}</p><img data-stkimg alt="${x.n} 움직이는 스티커" width="400" height="440"${STK[x.id]&&STK[x.id].u?` src="${STK[x.id].u}"`:''}><button class="btn wide talk" data-stk>카톡으로 보내기</button></section>`:'';
function stkGet(id){const s=STK[id]||(STK[id]={});return s.p||(s.p=fetch(C.stk.dir+id+'.gif').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{s.b=new Blob([b],{type:'image/gif'});s.u=URL.createObjectURL(s.b);return s}).catch(e=>{s.p=null;throw e}))}
function stkPrep(){const el=app.querySelector('[data-stkimg]');if(!el||el.getAttribute('src'))return;stkGet(S.r).then(s=>{el.src=s.u}).catch(()=>{})}
async function stkGo(b){const id=S.r,l=b.textContent;let s=STK[id];
  if(!s||!s.b){b.disabled=true;b.textContent='스티커 준비 중...';try{s=await stkGet(id)}catch(e){toast('스티커를 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.');return}finally{b.disabled=false;b.textContent=l}}
  const file=new File([s.b],C.stk.file,{type:'image/gif'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
  stkSheet(s.u,b)}
// 공유 창이 안 되는 곳(카카오톡 안, 컴퓨터 등): 저장해서 사진으로 보내게 안내
function stkSheet(u,from){const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',C.stk.title);
  d.innerHTML=`<div class="sh-in"><img src="${u}" alt="${C.stk.title}"><p>① 스티커를 길게 누르거나 아래 버튼으로 저장하고<br>② 카톡 채팅방에서 사진으로 보내 주세요.</p><a class="btn talk wide" href="${u}" download="${C.stk.file}">스티커 저장</a><button class="btn wide plain" data-close>닫기</button></div>`;
  const close=()=>{d.remove();removeEventListener('keydown',esc);from.isConnected&&from.focus({preventScroll:true})},esc=e=>{if(e.key==='Escape')close()};
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))close()});addEventListener('keydown',esc);document.body.append(d);d.querySelector('[data-close]').focus()}
// 복불복 룰렛: 메인·사이드·음료 세 칸이 차례로 멈추고, 승복 도장 + 오늘의 미션
const ICON={plate:'<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="27" rx="17" ry="7" fill="#fff" stroke="#111" stroke-width="2.2"/><circle cx="13" cy="22" r="5" fill="#5b2e1a" stroke="#2b140b" stroke-width="1.5"/><circle cx="20" cy="19" r="5" fill="#6d3820" stroke="#2b140b" stroke-width="1.5"/><circle cx="27" cy="22" r="5" fill="#5b2e1a" stroke="#2b140b" stroke-width="1.5"/><path d="M10 26h20" stroke="#e56900" stroke-width="2" stroke-linecap="round"/></svg>',side:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 17h22l-3 19H12z" fill="#d3281c"/><path d="M12 17 10 5h3l2 12m3 0V3h3v14m3 0 2-12 3 1-2 11m3 0 3-8 3 1-3 7" fill="#fac600" stroke="#c98c00" stroke-width="1.2"/></svg>',drink:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 12h18l-2 24H13z" fill="#fff" stroke="#3a1d0f" stroke-width="2.5"/><path d="M12.6 19h14.8l-1.3 15H13.9z" fill="#5a2d16"/><path d="m21 12 5-9" stroke="#d3281c" stroke-width="2.6" stroke-linecap="round"/><rect x="9" y="9" width="22" height="4.5" rx="2" fill="#3a1d0f"/></svg>'};
function ritem(k,v){const R=C.roul;if(k==='main'){const x=by[v];return `<li><img src="img/${x.id}_s.webp" alt=""><span>${x.n}</span></li>`}
  const bust=k==='side'?v===R.bust:!!R.drinks[v][2],t=k==='side'?(bust?R.bustLabel:SD[v][0]):R.drinks[v][0];return `<li class="${bust?'bust':''}"><i>${bust?'꽝':ICON[k==='side'&&R.icon||k]}</i><span>${t}</span></li>`}
function verdict(){const r=S.rl,R=C.roul,x=by[r.res.main],sd=r.res.side,dr=R.drinks[r.res.drink];
  return `<section class="verdict${r.pop?' pop':''}" aria-live="polite"><b class="stamp" role="img" aria-label="결과에 승복">승복<small>확정</small></b><p class="vk">오늘의 복불복 결과</p><h3>${x.n}<small>+ ${sd===R.bust?R.bustName:SD[sd][0]} + ${dr[0]}</small></h3><p class="mission"><b>오늘의 미션</b>${r.mission}</p><p class="vq">“결과에 승복합니다!” 다 같이 외치고 시작하기</p><button class="btn go wide" data-roulgo>이 조합으로 주문 보기</button><button class="btn wide plain" data-roulnew>새 판 시작하기</button><p class="sm">${R.note}</p></section>`}
function spin(){const R=C.roul,r=S.rl;if(r.spin||(r.res&&r.left<1))return;if(r.res)r.left--;
  const pick=a=>a[Math.random()*a.length|0],pool=M.filter(x=>!x.side&&(!r.mild||x.heat<2)).map(x=>x.id),dk=R.drinks.map((_,j)=>j),bustD=dk.filter(j=>R.drinks[j][2]),okD=dk.filter(j=>!R.drinks[j][2]);
  r.res={main:pick(pool),side:pick(R.sides),drink:bustD.length&&Math.random()<.1?pick(bustD):pick(okD)};r.mission=pick(R.missions);r.spin=true;r.pop=false;draw(false);
  const T=RM()?[0,0,0]:[1700,2300,2900];
  if(T[2]){['main','side','drink'].forEach((k,i)=>{const ul=app.querySelector(`[data-reel="${k}"]`),src=k==='main'?pool:k==='side'?R.sides:dk,seq=[...Array(16+i*6)].map(()=>pick(src));seq.push(r.res[k]);ul.innerHTML=seq.map(v=>ritem(k,v)).join('');
      const h=ul.parentElement.clientHeight;ul.style.transition='none';ul.style.transform='translateY(0)';ul.offsetHeight;ul.style.transition=`transform ${T[i]}ms cubic-bezier(.15,.7,.2,1)`;ul.style.transform=`translateY(${-(seq.length-1)*h}px)`;setTimeout(()=>tick(1),T[i])});
    let dl=55;const t0=performance.now();(function loop(){if(performance.now()-t0>T[2]-150)return;tick(0);dl*=1.06;setTimeout(loop,dl)})()}
  setTimeout(()=>{r.spin=false;r.pop=true;draw(false);const v=app.querySelector('.verdict');if(v){v.scrollIntoView({behavior:RM()?'auto':'smooth',block:'center'});chime();if(!RM())powder(v,(C.reveal&&C.reveal.colors)||['#fff','#fac600'],(add,t,W)=>{if(t<40)for(let n=0;n<60;n++){const a=Math.random()*Math.PI*2,s=2+Math.random()*5;add(W-60,50,Math.random()<.2,Math.cos(a)*s,Math.sin(a)*s-2)}},2400);say(`오늘의 복불복 결과. ${v.querySelector('h3').textContent}. 결과에 승복하세요!`)}setTimeout(()=>{r.pop=false},1600)},T[2]+250)}
function tick(big){try{if(!music||!ctx||ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain();o.type='triangle';o.frequency.value=big?330:1100;v.gain.setValueAtTime(big?.06:.025,t);v.gain.exponentialRampToValueAtTime(.0001,t+(big?.12:.04));o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+.15)}catch(e){}}
// 운세가 나올 때 '띠링' 짧은 소리 (배경음이 켜져 있을 때만, 아주 작게)
function chime(){try{if(!music||!ctx||ctx.state!=='running')return;const t=ctx.currentTime;[[1318.5,0],[1760,.11]].forEach(([f,d])=>{const o=ctx.createOscillator(),v=ctx.createGain();o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,t+d);v.gain.linearRampToValueAtTime(.07,t+d+.01);v.gain.exponentialRampToValueAtTime(.0001,t+d+.6);o.connect(v).connect(ctx.destination);o.start(t+d);o.stop(t+d+.65)})}catch(e){}}
// 김 연출: 그릇 윗면의 몇 줄기에서 부드러운 김 덩어리가 물결치듯 올라가며 퍼지고 사라짐 (사진이 다 뜬 뒤 위치를 잼)
function steam(R,host){const food=host.querySelector('.food img');if(!food)return;let on=0;
  const run=()=>{if(on++||!food.isConnected)return;
  const cv=document.createElement('canvas'),me=new Image(),bub=document.createElement('span');cv.className='dust steam';me.className='steamer';me.alt='';me.src=`img/${R.img}.webp`;bub.className='bub sb';bub.textContent=R.text;host.append(cv,me,bub);
  const W=host.clientWidth,H=host.clientHeight,dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');cv.width=W*dpr;cv.height=H*dpr;g.scale(dpr,dpr);
  const hr=host.getBoundingClientRect(),fr=food.getBoundingClientRect(),fx=fr.left-hr.left,fy=fr.top-hr.top,fw=fr.width,fh=fr.height||W*.5;
  const sp=(c0,c1)=>{const o=document.createElement('canvas');o.width=o.height=64;const q=o.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c0);r.addColorStop(.45,c1);r.addColorStop(1,c1.replace(/[\d.]+\)$/,'0)'));q.fillStyle=r;q.fillRect(0,0,64,64);return o};
  const white=sp('rgba(255,255,255,1)','rgba(255,255,255,.45)'),shade=sp('rgba(120,90,60,.5)','rgba(120,90,60,.14)');
  const n=Math.max(3,Math.min(5,Math.round(fw/70))),cols=[...Array(n)].map((_,i)=>({x:fx+fw*(.22+.56*(i+.5)/n)+(Math.random()-.5)*14,y:fy+fh*(.2+Math.random()*.1),w:2.2+Math.random()*1.2,ph:Math.random()*6,a:8+Math.random()*8}));
  const P=[],t0=performance.now(),END=4300;let last=t0,acc=0;
  function frame(now){if(!cv.isConnected)return;const t=now-t0,dt=Math.min(50,now-last);last=now;
    if(t>120&&t<3000){acc+=dt*.07;while(acc>=1){acc--;const c=cols[Math.random()*n|0];P.push({c,te:t,x0:c.x+(Math.random()-.5)*16,y0:c.y+(Math.random()-.5)*8,life:1800+Math.random()*900,v:.06+Math.random()*.03,s0:6+Math.random()*6,gr:.02+Math.random()*.016,pk:.2+Math.random()*.16})}}
    g.clearRect(0,0,W,H);const fade=t>3200?Math.max(0,1-(t-3200)/1000):1;
    for(let i=P.length-1;i>=0;i--){const p=P[i],age=t-p.te;if(age>p.life){P.splice(i,1);continue}
      const k=age/p.life,s=p.s0+age*p.gr,y=p.y0-age*p.v,x=p.x0+p.c.a*(.25+k)*Math.sin(p.c.w*t/1000-age/260+p.c.ph),al=Math.sin(Math.PI*k)**1.4*p.pk*fade;
      if(y<fy+fh*.12){g.globalAlpha=al*.22*Math.min(1,(fy+fh*.12-y)/40);g.drawImage(shade,x-s*1.1,y-s*1.1+3,s*2.2,s*2.2)}
      g.globalAlpha=al;g.drawImage(white,x-s,y-s,s*2,s*2)}
    g.globalAlpha=1;if(t<END)requestAnimationFrame(frame);else{cv.remove();me.remove();bub.remove()}}
  requestAnimationFrame(frame)};
  food.complete&&food.naturalWidth?run():(food.addEventListener('load',run,{once:true}),setTimeout(run,900))}
function voiceNow(){const x=by[S.r];say(S.v==='home'?C.hello:S.v==='quiz'?Q[S.i].g+' '+Q[S.i].h:S.v==='result'?`목적지에 도착했습니다. ${x.n}, ${x.e} 입니다.`:app.querySelector('h2')?.textContent||'')}
function go(v){const f=S.f;S=fresh();S.v=v;if(v==='menu')S.f=f;
  if(v==='roul')S.rl={res:null,left:1,mild:false,spin:false};
  if(v==='cup')S.wc={cur:shuf(M.filter(x=>!x.nocup).map(x=>x.id)).slice(0,8),k:0,win:[],done:0};
  if(v==='staff'){S.st={q:shuf(STAFF.map((_,i)=>i)).slice(0,5),i:0,ok:0,p:null};S.st.o=shuf(STAFF[S.st.q[0]][2])}
  const h=v==='menu'||v==='staff'?'#'+v:'';if(location.hash!==h)try{history.replaceState(null,'',h||location.pathname+location.search)}catch(e){}
  draw()}
function arrive(id,from){S.r=id;S.from=from;S.v='result';S.part=C.pickOpt(by[id],S.a);const au=from==='quiz'&&C.plan(by[id],S.a,S.part).auto;S.add=au?[au]:[];draw()}
function setBig(b){big=b;document.documentElement.classList.toggle('big',b);$('#big').setAttribute('aria-pressed',b)}
const keep=(s,d)=>{draw(false);app.querySelector(`[data-${s}="${d}"]`)?.focus({preventScroll:true})};
// 앱으로 주문: 주문 메모를 먼저 복사한 뒤 앱 연결 링크로 이동 (앱이 없으면 설치 화면으로)
app.addEventListener('click',e=>{const a=e.target.closest('a[data-app]');if(!a)return;const t=memo(by[S.r]);
  const w=navigator.clipboard?navigator.clipboard.writeText(t).catch(()=>{}):Promise.resolve();
  if(!live)return;e.preventDefault();let gone=false;const goApp=()=>{if(!gone){gone=true;location.href=a.href}};w.then(goApp);setTimeout(goApp,700)});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go)go(d.go);
  else if(d.pick){S.a[Q[S.i].k]=d.pick;if(S.i<Q.length-1)S.i++;else S.v='confirm';draw()}
  else if(d.set){const[k,v]=d.set.split('|');S.a[k]=v;keep('set',d.set)}
  else if('run'in d){if(Q.some(q=>!S.a[q.k]))return;S.rk=rank(S.a);arrive(S.rk[0],'quiz')}
  else if('next'in d){const p=S.rk.slice(0,6);arrive(p[(p.indexOf(S.r)+1)%p.length],'quiz')}
  else if(d.cup){const w=S.wc;w.win.push(d.cup);w.k+=2;w.done++;if(w.k>=w.cur.length){w.cur=w.win;w.win=[];w.k=0}if(w.cur.length===1)arrive(w.cur[0],'cup');else draw()}
  else if('spin'in d)spin();
  else if('mild'in d){S.rl.mild=!S.rl.mild;draw(false);app.querySelector('[data-mild]')?.focus()}
  else if('roulnew'in d){S.rl={res:null,left:1,mild:S.rl.mild,spin:false};draw()}
  else if('roulgo'in d){const r=S.rl,dr=C.roul.drinks[r.res.drink];S.r=r.res.main;S.from='roul';S.v='result';S.a={};S.part=C.pickOpt(by[S.r],S.a);S.add=[r.res.side];S.drink=dr[2]?'':dr[0];draw()}
  else if(d.card)cardGo(d.card,b);
  else if('stk'in d)stkGo(b);
  else if(d.part){S.part=d.part;keep('part',d.part)}
  else if(d.side){const g=SD[d.side][3];S.add=S.add.includes(d.side)?S.add.filter(k=>k!==d.side):[...S.add.filter(k=>!g||SD[k][3]!==g),d.side];keep('side',d.side)}
  else if(d.f){S.f=d.f;keep('f',d.f)}
  else if(d.see)arrive(d.see,'menu');
  else if(d.ans){S.st.p=d.ans;if(d.ans===STAFF[S.st.q[S.st.i]][1])S.st.ok++;draw()}
  else if('nq'in d){const s=S.st;s.i++;s.p=null;if(s.i<5)s.o=shuf(STAFF[s.q[s.i]][2]);draw()}
  else if(d.copy){const t=d.copy==='memo'?memo(by[S.r]):by[S.r].n,l=b.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='복사했어요';setTimeout(()=>b.textContent=l,1600)},()=>b.textContent='글자를 길게 눌러 복사해 주세요')}
  else if('instx'in d){try{sessionStorage.setItem('inst-x','1')}catch(e){}instShow()}
  else if('inst'in d)install()
});
$('#back').onclick=()=>{if(S.v==='confirm'){S.v='quiz';S.i=Q.length-1;draw()}else if(S.v==='quiz'&&S.i>0){S.i--;draw()}else go('home')};
$('#big').onclick=()=>setBig(!big);
$('#voice').onclick=()=>{talk=!talk;$('#voice').setAttribute('aria-pressed',talk);if(talk)voiceNow();else{window.speechSynthesis?.cancel();gainTo(VOL)}};

// 배경음: 휴대폰은 첫 터치 전에는 소리를 낼 수 없어서, 처음 누를 때 작게 시작합니다.
// 아이폰은 음량 조절이 소리 장치(Web Audio)로만 되므로 그쪽을 먼저 씁니다. 음성 안내가 나올 때는 더 작게 줄입니다.
const VOL=.55,DUCK=.15,bgm=new Audio('bgm.mp3'),mb=$('#bgm');bgm.loop=true;bgm.preload='none';
let music=true,ctx=null,gain=null;try{music=localStorage.getItem('pick-bgm')!=='off'}catch(e){}
function gainTo(v){if(gain)gain.gain.setTargetAtTime(v,ctx.currentTime,.2);else bgm.volume=v}
function play(){if(!music||document.hidden)return;
  try{if(!ctx&&window.AudioContext){ctx=new AudioContext();gain=ctx.createGain();gain.gain.value=VOL;ctx.createMediaElementSource(bgm).connect(gain).connect(ctx.destination)}if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){ctx=gain=null;bgm.volume=VOL}
  if(!gain)bgm.volume=VOL;bgm.play().catch(()=>{})}
mb.setAttribute('aria-pressed',music);
mb.onclick=()=>{music=!music;mb.setAttribute('aria-pressed',music);try{localStorage.setItem('pick-bgm',music?'on':'off')}catch(e){}music?play():bgm.pause()};
addEventListener('click',e=>{if(!e.target.closest('#bgm'))play()},true);
addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')play()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)bgm.pause();else if(!bgm.paused||bgm.currentTime>0)play()});
if(!window.speechSynthesis)$('#voice').hidden=true;

// 앱 설치: 공개 주소(github.io)에서만. 안드로이드는 버튼 한 번, 아이폰은 방법 안내, 카톡 안에서는 바깥 브라우저로.
// 기기 구분: 아이폰·아이패드(새 아이패드는 Mac처럼 보임), 안드로이드, 카톡·인스타·네이버 등 앱 안 브라우저
const live=/\.github\.io$/.test(location.hostname),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/Android/i.test(ua),kakao=/KAKAOTALK/i.test(ua),inapp=/Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|everytimeApp|; wv\)/i.test(ua),iosOther=/CriOS|FxiOS|EdgiOS|Whale/i.test(ua);
const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;
const instX=()=>{try{return sessionStorage.getItem('inst-x')}catch(e){}};
function instShow(){const h=!live||alone()||!(bip||ios||android);document.querySelectorAll('#inst,[data-inst]').forEach(b=>b.hidden=h||!!(b.closest('.float')&&instX()))}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;instShow()});addEventListener('appinstalled',()=>{bip=null;document.querySelectorAll('#inst,[data-inst]').forEach(b=>b.hidden=true)});
function install(){if(bip){bip.prompt();return}
  if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);return}
  if(android&&inapp){location.href=`intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`;return}
  const st=ios&&inapp?['오른쪽 위(또는 아래)의 <b>··· 메뉴</b>를 누르세요','<b>Safari로 열기</b>(기본 브라우저로 열기)를 누르세요','Safari에서 <b>공유</b> → <b>홈 화면에 추가</b>를 누르면 끝!']
    :ios&&iosOther?['주소창 옆의 <b>공유</b> 버튼(네모에서 화살표가 나온 모양)을 누르세요','<b>홈 화면에 추가</b>를 누르세요','오른쪽 위 <b>추가</b>를 누르면 끝!']
    :ios?['화면 아래 <b>공유</b> 버튼(네모에서 화살표가 나온 모양)을 누르세요','<b>홈 화면에 추가</b>를 누르세요','오른쪽 위 <b>추가</b>를 누르면 끝!']
    :['브라우저의 <b>메뉴</b> 버튼(점 세 개 또는 줄 세 개)을 누르세요','<b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르세요','<b>설치</b>를 누르면 끝!'];
  $('#howto').innerHTML=st.map(t=>`<li>${t}</li>`).join('');const d=$('#dlg');d.showModal?d.showModal():d.setAttribute('open','')}
$('#dlgx').onclick=()=>{const d=$('#dlg');d.close?d.close():d.removeAttribute('open')};
if(live&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((h==='menu'||h==='staff')&&S.v!==h)go(h)});
const start=d=>{if(d&&d.S&&V[d.S.v]){S=d.S;setBig(!!d.big);draw()}else{const h=location.hash.slice(1);go(h==='menu'||h==='staff'?h:'home')}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,big}));hot?.ready?hot.ready(start):start(hot?.data);
PICK.rank=rank;
}

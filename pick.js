/* 메뉴 PICK 공통 엔진 (made by J.G). 메뉴·문구·추천 규칙은 data.js에서 고칩니다.
   흐름: 첫 화면 → 질문(Q) 한 단계씩 → 조합 확인(눌러서 고치기) → 추천 결과 → 다른 조합 보기 */
{
const C=PICK,{M,Q,SD,STAFF,SUBS,HEAT,T}=C,by=Object.fromEntries(M.map(x=>[x.id,x]));
const $=s=>document.querySelector(s),app=$('#app'),won=n=>n.toLocaleString('ko-KR')+'원';
const ic={sun:'<circle cx="24" cy="24" r="8"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3"/>',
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
const order=x=>[x.n+' '+opt(x,S.part)[2],...S.add.map(k=>SD[k][4]||SD[k][0]+' 하나')].join(', ')+' 주세요';
const memo=x=>C.memo(x,S.a,opt(x,S.part),S.add);
const pin='<svg viewBox="0 0 44 56" aria-hidden="true"><path d="M22 54C10 38 3 30 3 20a19 19 0 0 1 38 0c0 10-7 18-19 34z" fill="var(--red)"/><circle cx="22" cy="20" r="8" fill="#fff"/></svg>';
const icon=o=>ic[o[3]]?`<svg viewBox="0 0 48 48" aria-hidden="true">${ic[o[3]]}</svg>`:o[3]?pic(by[o[3]]):'';

const V={
home:()=>C.home?C.home():`<section class="duo"><div class="a"><h1 tabindex="-1">${C.title}</h1><p>${C.subtitle}</p><div class="scene"><img class="me" src="img/${C.guide.home}.webp" alt="${C.guide.alt}"><div class="goal">${pin}<img src="img/${C.goal}_s.webp" alt=""></div></div></div>
<div class="b"><h2>${C.lead[0]}</h2><p>${C.lead[1]}</p><button class="btn hot" data-go="quiz">안내 시작</button><div class="two"><button class="btn" data-go="cup">맛 월드컵</button><button class="btn" data-go="menu">메뉴 한눈에</button></div></div></section>
<button class="inst" id="inst" data-inst hidden><b>홈 화면에 앱으로 두기</b><span>설치</span></button>`,
quiz(){const q=Q[S.i];return road(S.i,Q.length,q.h,q.g)+`<div class="opts">${q.o.map(o=>`<button class="sign" data-pick="${o[0]}" aria-pressed="${S.a[q.k]===o[0]}">${icon(o)}<span><strong>${o[1]}</strong><small>${o[2]}</small></span></button>`).join('')}</div>`},
confirm:()=>road(Q.length,Q.length,'이 조합이 맞나요?','바꾸고 싶은 건 눌러서 고치세요.')+`<div class="pickset">${Q.map(q=>`<div class="grp"><h3>${q.lab}</h3><div class="chips">${q.o.map(o=>`<button data-set="${q.k}|${o[0]}" aria-pressed="${S.a[q.k]===o[0]}">${o[1]}</button>`).join('')}</div></div>`).join('')}</div><button class="btn go wide cta" data-run>${C.cta}</button>`,
cup(){const w=S.wc,n=w.cur.length;return road(w.done,7,n===2?'결승전이에요':`${n}강 ${w.k/2+1}번째 대결`,'더 먹고 싶은 쪽을 누르세요.')+duo(w.cur.slice(w.k,w.k+2),'data-cup')},
result(){const x=by[S.r],o=opt(x,S.part),pl=C.plan(x,S.a,o[0]),L=C.LUCK[S.a[C.luckKey]]||C.LUCK.none,tk=(S.a[C.tasteKey]&&x.t[S.a[C.tasteKey]])?S.a[C.tasteKey]:topT(x);
  const tot=o[3]+S.add.reduce((s,k)=>s+SD[k][2],0),len=Math.max(...x.n.split(' ').map(w=>w.length)),pair=(pl.sides||[])[0]||(pl.sauces||[])[0];
  return `<article class="res"><div class="arr"><span class="hi"><img src="img/${C.guide.done}.webp" alt="" class="${C.guide.round?'r':''}">${S.from==='menu'?'이런 메뉴예요':'목적지에 도착했습니다!'}</span><div class="food"><img class="${x.lo?'lo':''}" src="img/${x.id}.webp" alt="${x.n} 사진"></div></div>
<div class="nm"><h2 tabindex="-1" style="--n:${Math.min(23,80/len*C.wide,150/x.n.replace(/ /g,'').length*C.wide).toFixed(1)}vw">${x.n}</h2><p>${x.e}</p>${heat(x)}${nw(x)}</div>
<div class="box"><p>${x.d}</p>${x.p.length>1?`<div class="seg">${x.p.map(p=>`<button data-part="${p[0]}" aria-pressed="${p===o}">${p[1]}<br>${won(p[3])}</button>`).join('')}</div>`:''}${pl.note?`<p class="tip">${pl.note}</p>`:''}</div>
${pl.sauces?`<div class="box"><h3>소스</h3>${pl.inc?`<p class="inc">기본 포함 · ${pl.inc}</p>`:''}${pl.sauces.map(tog).join('')}</div>`:''}
<div class="box"><h3>${pl.sideTitle}</h3>${pl.sides.map(tog).join('')}${pl.more&&pl.more.length?`<p class="sub2">함께 추가하면 좋아요</p>${pl.more.map(tog).join('')}`:''}</div>
${pl.tips.length?`<div class="box tips"><h3>${pl.tipTitle}</h3><ul>${pl.tips.map(t=>`<li><b>${t[0]}</b>${t[1]}</li>`).join('')}</ul></div>`:''}
<div class="box"><h3>주문할 때 이렇게 말씀하세요</h3><p class="say">“${order(x)}”</p><div class="sum"><span>예상 금액</span><b>${won(tot)}</b></div>
${C.app?`<div class="appbox"><a class="btn hot wide app" href="${x.app||C.app.link}"${live?'':' target="_blank" rel="noopener"'} data-app>${C.app.label}</a><p class="sm">${C.app.note}</p><p class="sub2">앱에서 담을 것</p><ol class="cart"><li>${x.n} · ${o[1]}</li>${S.add.map(k=>`<li>${SD[k][0]}</li>`).join('')}</ol></div>`:''}<button class="btn go wide" data-copy="memo">주문 메모 복사</button><p class="memo">${memo(x)}</p><button class="btn wide plain" data-copy="name">메뉴명 복사</button></div>
${S.from==='menu'?'':`<div class="box luck"><h3>${C.luckTitle}</h3><p>${L[0]}</p><dl><dt>행운의 맛</dt><dd>${T[tk]}</dd>${pair?`<dt>행운의 짝꿍</dt><dd>${SD[pair][0]}</dd>`:''}<dt>피할 것</dt><dd>${L[1]}</dd></dl></div>`}</article>
<div class="acts">${S.from==='quiz'?'<button class="btn" data-next>다른 조합 보기</button>':S.from==='menu'?'<button class="btn" data-go="menu">메뉴로 돌아가기</button>':'<button class="btn" data-go="cup">월드컵 다시</button>'}<button class="btn" data-go="quiz">${S.from==='quiz'?'처음부터 다시':'30초 PICK 받기'}</button>${C.site?`<a class="btn wide" href="${C.site[1]}" target="_blank" rel="noopener">${C.site[0]}</a>`:''}</div>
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
  if(top){scrollTo(0,0);app.querySelector('h1,h2')?.focus({preventScroll:true});voiceNow();if(S.v==='result'&&S.from!=='menu')sprinkle()}}
// 결과가 나올 때 캐릭터가 내려와 마법가루를 뿌리는 연출 (data.js의 reveal이 있을 때만, 움직임 줄이기 설정이면 건너뜀)
function sprinkle(){const R=C.reveal,host=app.querySelector('.arr');if(!R||!host||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.createElement('canvas'),me=new Image(),bub=document.createElement('span');cv.className='dust';me.className='sprinkler';me.alt='';me.src=`img/${R.img}.webp`;bub.className='bub';bub.textContent=R.text;host.append(cv,me,bub);
  const W=host.clientWidth,H=host.clientHeight,dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');cv.width=W*dpr;cv.height=H*dpr;g.scale(dpr,dpr);
  const P=[],t0=performance.now();let last=t0;
  const add=(x,y,star)=>P.push({x,y,vx:(Math.random()-.5)*(star?1.6:3.2),vy:Math.random()*1.5+(star?.3:1),s:star?4+Math.random()*5:1.2+Math.random()*2.6,c:R.colors[Math.random()*R.colors.length|0],a:1,star,ph:Math.random()*6});
  function frame(now){if(!cv.isConnected)return;const t=now-t0,dt=Math.min(3,(now-last)/16.7);last=now;
    if(t>250&&t<1450)for(let i=0;i<7;i++){const top=Math.random()<.35;add(top?Math.random()*W:W/2+(Math.random()-.5)*110,top?-6:150+Math.random()*10,Math.random()<.16)}
    g.clearRect(0,0,W,H);
    for(const p of P){p.vy+=.045*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.995;if(t>1500)p.a-=.012*dt;if(p.a<=0)continue;g.globalAlpha=Math.max(0,p.a);g.fillStyle=g.strokeStyle=p.c;
      if(p.star){const k=p.s*(.6+.4*Math.sin(t/90+p.ph));g.lineWidth=1.6;g.beginPath();g.moveTo(p.x-k,p.y);g.lineTo(p.x+k,p.y);g.moveTo(p.x,p.y-k);g.lineTo(p.x,p.y+k);g.stroke()}
      else{g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill()}}
    g.globalAlpha=1;if(t<2900)requestAnimationFrame(frame);else{cv.remove();me.remove();bub.remove()}}
  requestAnimationFrame(frame)}
function voiceNow(){const x=by[S.r];say(S.v==='home'?C.hello:S.v==='quiz'?Q[S.i].g+' '+Q[S.i].h:S.v==='result'?`목적지에 도착했습니다. ${x.n}, ${x.e} 입니다.`:app.querySelector('h2')?.textContent||'')}
function go(v){const f=S.f;S=fresh();S.v=v;if(v==='menu')S.f=f;
  if(v==='cup')S.wc={cur:shuf(M.filter(x=>!x.nocup).map(x=>x.id)).slice(0,8),k:0,win:[],done:0};
  if(v==='staff'){S.st={q:shuf(STAFF.map((_,i)=>i)).slice(0,5),i:0,ok:0,p:null};S.st.o=shuf(STAFF[S.st.q[0]][2])}
  const h=v==='menu'||v==='staff'?'#'+v:'';if(location.hash!==h)try{history.replaceState(null,'',h||location.pathname+location.search)}catch(e){}
  draw()}
function arrive(id,from){S.r=id;S.from=from;S.v='result';S.add=[];S.part=C.pickOpt(by[id],S.a);draw()}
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
  else if(d.part){S.part=d.part;keep('part',d.part)}
  else if(d.side){const g=SD[d.side][3];S.add=S.add.includes(d.side)?S.add.filter(k=>k!==d.side):[...S.add.filter(k=>!g||SD[k][3]!==g),d.side];keep('side',d.side)}
  else if(d.f){S.f=d.f;keep('f',d.f)}
  else if(d.see)arrive(d.see,'menu');
  else if(d.ans){S.st.p=d.ans;if(d.ans===STAFF[S.st.q[S.st.i]][1])S.st.ok++;draw()}
  else if('nq'in d){const s=S.st;s.i++;s.p=null;if(s.i<5)s.o=shuf(STAFF[s.q[s.i]][2]);draw()}
  else if(d.copy){const t=d.copy==='memo'?memo(by[S.r]):by[S.r].n,l=b.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='복사했어요';setTimeout(()=>b.textContent=l,1600)},()=>b.textContent='글자를 길게 눌러 복사해 주세요')}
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
const live=/\.github\.io$/.test(location.hostname),ua=navigator.userAgent,ios=/iPhone|iPad/.test(ua),kakao=/KAKAOTALK/i.test(ua);
const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;
function instShow(){const b=$('#inst');if(b)b.hidden=!live||alone()||!(bip||/Mobi|Android/.test(ua))}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;instShow()});addEventListener('appinstalled',()=>{bip=null;const b=$('#inst');if(b)b.hidden=true});
function install(){if(bip){bip.prompt();return}
  if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);return}
  $('#howto').innerHTML=(ios?['화면 아래 <b>공유</b> 버튼(네모에서 화살표가 나온 모양)을 누르세요','<b>홈 화면에 추가</b>를 누르세요','오른쪽 위 <b>추가</b>를 누르면 끝!']:['브라우저의 <b>메뉴</b> 버튼(점 세 개 또는 줄 세 개)을 누르세요','<b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르세요','<b>설치</b>를 누르면 끝!']).map(t=>`<li>${t}</li>`).join('');$('#dlg').showModal()}
$('#dlgx').onclick=()=>$('#dlg').close();
if(live&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((h==='menu'||h==='staff')&&S.v!==h)go(h)});
const start=d=>{if(d&&d.S&&V[d.S.v]){S=d.S;setBig(!!d.big);draw()}else{const h=location.hash.slice(1);go(h==='menu'||h==='staff'?h:'home')}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,big}));hot?.ready?hot.ready(start):start(hot?.data);
PICK.rank=rank;
}

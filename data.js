/* 큰맘할매순대국 메뉴 자료 (보내주신 A3 메뉴판 기준). 메뉴·가격·문구·추천 규칙은 이 파일만 고치면 됩니다.
   n 메뉴 이름 / e 쉬운 이름 / d 설명 / p 구성 [키, 화면 이름, 주문할 때 말, 가격] / heat 0 안 매움 1 살짝 2 얼큰
   t 목적 점수 (hang 해장·얼큰, meal 든든한 한 끼, share 반주·안주, pack 포장·쟁여두기, new 신메뉴)
   f 호불호 (offal 내장 무난하게, meat 고기 위주, sundae 순대·식감 중심)
   soup 다대기·새우젓을 쓰는 국밥 / broth 그 밖의 국물 / g 나눠 먹는 메뉴 / side 곁들임에 가까운 메뉴 / lo 작은 사진 */
const one=w=>[['b','한 그릇','하나',w]],ml=(m,l)=>[['mid','중','중 하나',m],['big','대','대 하나',l]];
const SDV=w=>[['b','기본','기본 하나',w],['s','순대만','순대만 하나',w],['m','고기만','고기만 하나',w],['a','모둠','모둠 하나',w+1000],['l','특 (큰 그릇)','특 하나',w+2000]];
const PICK={
home:()=>`<section class="kh">
<div class="kl"><h1 tabindex="-1">오늘의<br>큰맘 PICK</h1><hr><p class="en">MENU NAVIGATION</p><p class="tx">해장·든든함·호불호 여부만 누르면<br>국밥·전골·곁들임 세팅을 맞춰드려요.</p>
<button class="btn go" data-go="quiz">안내 시작</button><div class="two"><button class="btn ln" data-go="cup">맛 월드컵</button><button class="btn ln" data-go="menu">메뉴 한눈에</button></div><button class="btn roulgo" data-go="roul">친구끼리 왔다면? 복불복 룰렛</button></div>
<div class="kc"><img src="img/logo_v.webp" alt="큰맘할매순대국"></div>
<div class="kr"><div class="in"><p class="h">국밥·전골·곁들임까지<br>한 번에 세팅</p><hr><p class="en">NAVIGATION</p></div><img class="bowl" src="img/tomato.webp" alt=""><img class="me" src="img/k_guide.webp" alt="길을 안내하는 큰맘할매순대국 캐릭터"></div></section>
<button class="inst" id="inst" data-inst hidden><b>홈 화면에 앱으로 두기</b><span>설치</span></button>`,
guide:{home:'k_guide',move:'k_guide_s',done:'k_head',round:1,alt:'길을 안내하는 큰맘할매순대국 캐릭터'},goal:'sundae',wide:1,site:null,
hello:'오늘의 큰맘 픽. 안내 시작을 눌러 주세요.',cta:'오늘 한 그릇 추천',tasteKey:'goal',luckKey:'goal',luckTitle:'재미로 보는 오늘의 밥상 운세',
saju:{seer:'k_head',who:'큰맘 고양이 도사가 풀어 본',title:'오늘의 밥상 운세',wait:'고양이 도사가 오늘의 밥상 운세를 보는 중',stamp:'大吉',stampSub:'밥운',stampLabel:'밥운 대길',bars:['든든운','해장운','웃음운'],fine:'재미로 보는 운세예요',score:'오늘의 밥운',pairDef:'김치 한 접시',tkey:'spice',tmap:{mild:'담백·순한 맛',hot:'칼칼·얼큰한 맛'},colors:['#ffffff','#ffe2b0','#f3c26b','#e56900','#925801']},
persona:{tag:'국밥 성향',ask:'나의 국밥 성향은?',
 hang:['어제의 나를 국물로 용서하는 해장 장인','share',{offal:'해장한다면서 내장 추가할까 고민하는 진정한 국밥러.',meat:'속 풀러 왔다더니 고기부터 건져 먹는 중.',sundae:'순대 한 점에 국물 한 숟갈, 해장 루틴이 이미 완성됐어요.',none:'‘다신 안 마신다’는 다짐은 국물 첫 숟갈에 녹아 없어져요.'}],
 meal:['밥심으로 하루를 버티는 든든 원칙파','pack',{offal:'밥 한 공기로는 부족하다는 걸 이미 알고 있는 표정.',meat:'국밥은 고기 반 국물 반, 타협은 없습니다.',sundae:'순대만 골라 먹고 밥은 국물에 말아 마무리하는 정석파.',none:'점심 메뉴 고민 시간 0초, 결국 국밥으로 돌아오는 회귀 본능.'}],
 share:['전골 하나로 분위기 띄우는 상차림 반장','hang',{offal:'곱창 익는 타이밍은 내가 정한다, 집게 담당 확정.',meat:'수육 시켜 놓고 “많이 먹어” 하면서 제일 많이 먹는 타입.',sundae:'볶음밥까지 먹어야 끝나는 철판 마무리 장인.',none:'“하나 더 시킬까?”를 제일 먼저 말하는 분위기 메이커.'}],
 pack:['소파 위 국밥이 최고인 집밥 수호자','meal',{offal:'포장 국밥에 다대기 따로, 집에서도 디테일은 못 놓쳐요.',meat:'포장해 놓고 집 도착 전에 이미 머릿속으로 다 먹은 사람.',sundae:'TV 앞 국밥 한 그릇이 세상에서 제일 편한 외식.',none:'식당 분위기보다 내 소파가 더 맛있는 집밥 수호자.'}],
 tags:{tk:{hang:'#해장_장인',meal:'#밥심_충전',share:'#상차림_반장',pack:'#집콕_국밥'},pref:{offal:'#내장_진심',meat:'#고기_우선',sundae:'#순대_러버'},spice:{mild:'#순한맛',hot:'#칼칼파'}},
 cta:'나의 국밥 성향은? 너도 해 봐!',url:'keunmam-pick.github.io',ig:'keunmam_official',htags:['#큰맘할매순대국','#큰맘','#오늘의큰맘PICK','#국밥성향테스트'],file:'큰맘 국밥성향.png',rk:'pref',def:'meal',
 card:{bg:'#f3f0eb',panel:'#925801',bgImg:'bg',r:0,title:'오늘의 큰맘 PICK',tf:'900 70px Pretendard',nf:'Pretendard',nw:'900 ',pt:'#fff',psub:'#ffe2b0',ink:'#111',sub:'#925801',pill:['#111','#fff'],menu:['#fff','#111'],rp:['#fff','#e56900'],pr:0,me:'k_guide',tagc:'#e56900'}},
roul:{title:'오늘의 복불복 룰렛',lead:'결정장애 친구들 모여라! 한 번 돌리면 국밥·곁들임·음료가 한꺼번에 정해져요.',labels:['메인','곁들임','음료'],icon:'plate',
 sides:['setb','setp','modumM','pyeonM','msuyuk','jeyuk','rice'],bust:'rice',bustLabel:'꽝! 공깃밥만',bustName:'공깃밥 (꽝)',mild:'얼큰한 메뉴 빼고 돌리기',
 drinks:[['콜라','톡 쏘는 기본'],['사이다','깔끔하게'],['제로콜라','죄책감 덜기'],['꽝! 물','오늘은 물로 버티기',1]],
 missions:['마지막 순대 한 점은 룰렛 돌린 사람에게!','첫 숟갈은 다 같이 “잘 먹겠습니다!” 외치고','다 먹을 때까지 휴대폰 뒤집어 두기','새우젓 간은 막내가 맞춰 주기','다음 메뉴 결정권은 꽝 걸린 사람에게','국물 한 방울도 남기지 않기 도전'],
 note:'음료 종류는 매장마다 다를 수 있어요.'},
reveal:{type:'steam',img:'k_guide_s',text:'모락모락~ 뜨끈하게 나왔어요!'},
note:'매장별 조리 구성·원산지·재고 상황에 따라 일부 메뉴나 곁들임 제공이 다를 수 있습니다. 메뉴 사진은 연출된 이미지입니다. 알레르기가 있으면 주문 전에 매장에 확인해 주세요.',
HEAT:['안 매운 편','살짝 얼큰','얼큰해요'],
T:{hang:'해장·얼큰',meal:'든든한 한 끼',share:'반주·안주',pack:'포장·쟁여두기',new:'신메뉴'},
Q:[
{k:'goal',lab:'목적',h:'오늘은 어떤 한 그릇이 필요해요?',g:'출발할게요! 먼저 목적부터 골라 주세요.',o:[['hang','해장·얼큰','속 풀리는 국물','keunmam'],['meal','든든한 한 끼','배부르게 제대로','bossam'],['share','반주·안주','한잔 곁들여서','garlic'],['pack','포장·쟁여두기','집에서 데워 먹게','sundae']]},
{k:'pref',lab:'호불호',h:'어떤 쪽이 좋으세요?',g:'좋아요! 호불호를 알려 주시면 길을 좁힐게요.',o:[['offal','내장 무난하게','내장도 잘 먹어요','naejang'],['meat','고기 위주','살코기가 좋아요','suyuk'],['sundae','순대·식감 중심','쫀득한 순대가 좋아요','modum']]},
{k:'spice',lab:'맵기/간',h:'맵기와 간은 어떻게 할까요?',g:'거의 다 왔어요. 입맛에 맞춰 드릴게요.',o:[['mild','순한맛','다대기 별도','cup'],['hot','칼칼하게','얼큰한 국물로','pepper']]},
{k:'ppl',lab:'인원',h:'몇 분이 드세요?',g:'마지막이에요. 인원에 맞춰 곁들임을 골라 드려요.',o:[['one','혼자','한 그릇 든든하게','user1'],['two','둘이서','식사도 안주도','user2'],['many','셋 이상','나눠 먹기 좋게','user3']]}],
score(x,a){let s=x.t[a.goal]?x.t[a.goal]*8:-99;
  const fi=x.f.split(' ').indexOf(a.pref);s+=fi===0?5:fi>0?2:0;
  s+=a.spice==='mild'?-x.heat*6:x.heat*2;
  if(a.ppl==='one'&&x.g)s-=8;if(a.ppl==='many'&&x.g)s+=6;
  if(x.side&&a.goal!=='pack')s-=6;return s},
pickOpt(x,a){if(x.p[0][0]==='b'&&x.p.length>2)return a.pref==='sundae'?'s':a.pref==='meat'?'m':a.pref==='offal'?'a':'b';
  if(x.p[0][0]==='mid')return a.ppl==='many'?'big':'mid';return x.p[0][0]},
plan(x,a){const ppl=a.ppl||(x.g?'two':'one'),meat=a.pref==='meat';
  const note=x.p.length>2?'기본·순대만·고기만은 같은 값이에요. 고기 위주면 ‘고기만’, 순대를 좋아하면 ‘순대만’을 고르세요.':x.p[0][0]==='mid'?'인원이 많으면 대를 고르세요.':'';
  const sides=x.side?['jeyuk']:ppl==='one'?(x.soup||x.broth?[meat?'setp':'setb']:['rice']):ppl==='two'?[meat?'pyeonM':'modumM']:[x.id==='modumsuyuk'?'modumL':'msuyuk'];
  const more=x.g&&x.id!=='jeongol'&&x.id!=='modumsuyuk'?['fried','ramen']:x.id==='jeongol'?['ramen','rice']:x.id==='ppyeo'?['boneadd']:x.id==='seonji'?['seonjiadd']:[];
  const guide=x.soup?['처음 드시거나 호불호를 줄이려면 다대기·청양은 따로 요청해 간을 맞추는 걸 추천해요.','국물 맛을 먼저 본 뒤 새우젓으로 염도를 잡고, 칼칼함이 필요할 때 다대기를 푸세요.']:x.tip?[x.tip]:[];
  const tips=guide.map(t=>['세팅 가이드',t]);
  if(x.soup||x.broth||x.id==='jeongol')tips.push(['포장·배달','육수와 건더기를 나눠 포장했다면 끓는 물·냄비에 한소끔 끓여 드실 때 가장 좋습니다.']);
  return {note,sideTitle:`곁들임 추천 · ${{one:'혼자',two:'둘이서',many:'셋 이상'}[ppl]} 맞춤`,sides,more,tipTitle:'드시기 전에 알아 두세요',tips}},
// 주문 메모: [큰맘 PICK] {메인} + {곁들임} / 요청메모: {다대기·새우젓·포장 팁}
memo(x,a,o,add){const SD=PICK.SD,s=add.map(k=>SD[k][0]),req=[];
  if(x.soup){if(a.spice==='hot')req.push('다대기 넣어 칼칼하게 부탁드려요');else req.push('다대기·청양은 따로 주세요','새우젓 함께 부탁드려요')}
  if(a.goal==='pack'&&(x.soup||x.broth||x.id==='jeongol'))req.push('육수와 건더기 따로 포장 부탁드려요');
  return `[큰맘 PICK] ${x.n}${x.p.length>1?` (${o[1]})`:''}${s.length?' + '+s.join(', '):''}${req.length?' / 요청메모: '+req.join(', '):''}`},
M:[
{id:'tomato',nw:1,soup:1,n:'큰맘 해장 토마토 순대국',e:'토마토 넣은 새콤 얼큰한 순대국',d:'토마토를 넣어 더 깊고 이색적인 해장 순대국이에요.',p:one(12000),heat:1,t:{hang:3,new:3,meal:1},f:'sundae'},
{id:'jeyuk',lo:1,nw:1,nocup:1,n:'큰맘 제육볶음',e:'매콤달콤한 돼지고기 볶음',d:'순대국에 곁들이거나 밥반찬으로 좋은 새 메뉴예요.',p:one(9500),heat:1,t:{new:3,meal:2,share:2},f:'meat',tip:'순대국·식사류와 함께 주문하면 반찬처럼 나눠 먹기 좋아요.'},
{id:'ojing',nw:1,g:1,n:'순대 오징어 철판볶음',e:'오징어와 순대를 매콤달콤하게',d:'오징어와 순대를 한 번에 즐기는 철판볶음이에요.',p:ml(28000,39000),heat:2,t:{share:3,new:3},f:'sundae',tip:'다 드신 뒤 남은 양념에 볶음밥(3,000원)을 추가하면 마무리까지 든든해요.'},
{id:'sundae',soup:1,n:'순대국',e:'뽀얗고 담백한 기본 순대국',d:'큰맘의 대표 메뉴예요. 모둠에는 순대, 머릿고기, 모둠내장이 들어가요.',p:SDV(9000),heat:0,t:{meal:3,pack:3,hang:1},f:'offal sundae meat'},
{id:'keunmam',soup:1,n:'큰맘순대국',e:'빨갛고 얼큰한 순대국',d:'순대국의 얼큰한 버전이에요. 모둠에는 순대, 머릿고기, 모둠내장이 들어가요.',p:SDV(10000),heat:2,t:{hang:3,pack:2,meal:1},f:'offal sundae meat'},
{id:'siraegi',lo:1,soup:1,n:'시래기순대국',e:'구수한 시래기 순대국',d:'시래기를 넣어 국물이 구수해요.',p:one(11000),heat:1,t:{hang:2,meal:2,pack:2},f:'sundae'},
{id:'suyuk',lo:1,soup:1,n:'수육국밥',e:'고기 듬뿍 맑은 국밥',d:'삶은 돼지고기와 부추를 올린 국밥이에요.',p:one(9000),heat:0,t:{meal:3,pack:2},f:'meat'},
{id:'bossam',lo:1,n:'보쌈정식',e:'보쌈 고기에 국물과 밥까지',d:'오겹살보쌈, 순대국 육수, 밥, 반찬이 한 상에 나와요.',p:[['b','한 상','하나',12000]],heat:0,t:{meal:3,share:2},f:'meat',tip:'함께 나오는 순대국 육수는 간을 본 뒤 새우젓으로 맞춰 드세요.'},
{id:'seonji',lo:1,broth:1,n:'양선지해장국',e:'양과 선지가 든 해장국',d:'소 양과 선지가 듬뿍 들어 속풀이에 좋아요.',p:one(12000),heat:1,t:{hang:3,meal:1},f:'offal',tip:'선지가 더 필요하면 선지 추가(3,000원)를 주문할 수 있어요.'},
{id:'naejang',lo:1,soup:1,n:'큰맘내장국밥',e:'얼큰한 돼지내장 국밥',d:'쫄깃한 내장을 얼큰하게 끓였어요.',p:one(11000),heat:2,t:{hang:3,meal:2,pack:1},f:'offal'},
{id:'ppyeo',lo:1,broth:1,n:'뼈해장국',e:'살 발라 먹는 얼큰한 뼈 국물',d:'돼지 등뼈의 살을 발라 먹는 해장국이에요.',p:one(10000),heat:1,t:{hang:3,meal:3,pack:2},f:'meat',tip:'더 넉넉하게 드시려면 뼈추가(4,500원)를 주문할 수 있어요.'},
{id:'samgye',lo:1,broth:1,n:'누룽지 녹두 삼계탕',e:'누룽지와 녹두 넣은 닭 한 마리',d:'구수한 누룽지와 녹두를 넣은 보양식이에요.',p:one(16000),heat:0,t:{meal:3},f:'meat'},
{id:'hwangtae',lo:1,broth:1,n:'황태해장국',e:'맑고 시원한 황태 국물',d:'맵지 않고 시원한 해장국이에요.',p:one(8000),heat:0,t:{hang:3,pack:2},f:''},
{id:'sonaejang',lo:1,broth:1,n:'소내장탕',e:'얼큰한 소내장 국물',d:'소내장을 넣어 진하게 끓였어요.',p:one(11000),heat:2,t:{hang:3,share:1},f:'offal'},
{id:'galbi',lo:1,broth:1,n:'소갈비탕',e:'맑은 국물에 소갈비',d:'소갈비를 넣은 맑고 든든한 탕이에요.',p:one(13000),heat:0,t:{meal:3,pack:2},f:'meat'},
{id:'kimchi',lo:1,n:'돼지고기김치찜',e:'푹 익힌 김치와 돼지고기',d:'밥 한 공기가 금방 없어지는 김치찜이에요.',p:one(10000),heat:1,t:{meal:3,share:1},f:'meat',tip:'밥과 함께 드시면 좋아요. 공깃밥은 1,000원에 추가할 수 있어요.'},
{id:'baek',g:1,n:'부추 백순대 철판볶음',e:'안 매운 하얀 순대볶음',d:'부추를 넣어 담백하게 볶았어요.',p:ml(25000,36000),heat:0,t:{share:3},f:'sundae',tip:'다 드신 뒤 남은 양념에 볶음밥(3,000원)을 추가하면 마무리까지 든든해요.'},
{id:'garlic',g:1,n:'통마늘 양념 순대 철판볶음',e:'통마늘 넣은 매콤한 순대볶음',d:'통마늘과 특제 양념으로 볶았어요.',p:ml(25000,36000),heat:2,t:{share:3},f:'sundae',tip:'다 드신 뒤 남은 양념에 볶음밥(3,000원)을 추가하면 마무리까지 든든해요.'},
{id:'modumsuyuk',g:1,n:'순대모둠수육',e:'순대와 수육을 한 접시에',d:'순대와 삶은 돼지고기를 푸짐하게 담았어요.',p:[['b','한 접시','하나',25000]],heat:0,t:{share:3,meal:1,pack:2},f:'meat sundae'},
{id:'jeongol',g:1,n:'순대소곱창전골',e:'순대와 소곱창 얼큰한 전골',d:'순대, 소곱창, 버섯, 채소를 끓여 가며 먹어요.',p:[['b','한 냄비','하나',28000]],heat:2,t:{share:3,hang:2},f:'offal',tip:'끓여 가며 드시다가 라면사리(2,000원)를 넣어 보세요.'},
{id:'modum',side:1,nocup:1,n:'모둠순대',e:'두 가지 순대를 한 접시에',d:'토종순대와 부추고기순대를 함께 담았어요.',p:ml(9000,13000),heat:0,t:{share:2,pack:3},f:'sundae'},
{id:'buchu',side:1,nocup:1,n:'부추고기순대',e:'부추와 고기로 채운 순대',d:'부추와 고기가 들어 담백해요.',p:ml(9000,12000),heat:0,t:{share:1,pack:2},f:'sundae'},
{id:'tojong',side:1,nocup:1,n:'토종순대',e:'속이 꽉 찬 전통 순대',d:'진한 맛의 전통 순대예요.',p:ml(8000,11000),heat:0,t:{share:1,pack:2},f:'sundae'},
{id:'pyeon',side:1,nocup:1,cold:1,n:'편육',e:'얇게 썬 차가운 돼지고기',d:'쫀득하게 눌러 얇게 썬 고기예요.',p:ml(8000,11000),heat:0,t:{share:1,pack:2},f:'meat'}],
// 곁들임: [이름, 설명, 가격, 묶음(같은 묶음은 하나만), 주문할 때 말]
SD:{setb:['정식세트 · 부추고기순대','식사에 순대 8조각을 더해요',5000,'set','정식세트로 부추고기순대 추가'],setp:['정식세트 · 편육','식사에 편육 10조각을 더해요',5000,'set','정식세트로 편육 추가'],
 modumM:['모둠순대 (중)','토종순대와 부추고기순대',9000,'','모둠순대 중 하나'],modumL:['모둠순대 (대)','토종순대와 부추고기순대',13000,'','모둠순대 대 하나'],pyeonM:['편육 (중)','얇게 썬 돼지고기',8000,'','편육 중 하나'],msuyuk:['순대모둠수육','순대와 수육을 한 접시에',25000,'','순대모둠수육 하나'],
 jeyuk:['큰맘 제육볶음','매콤달콤 돼지고기 볶음',9500],rice:['공깃밥','한 공기 더',1000],ramen:['라면사리','국물과 양념에 넣어서',2000,'','라면사리 추가'],fried:['볶음밥','남은 양념에 볶아서',3000,'','볶음밥 추가'],seonjiadd:['선지 추가','선지를 더 넉넉하게',3000,'','선지 추가'],boneadd:['뼈추가','뼈를 더 넉넉하게',4500,'','뼈추가']},
LUCK:{hang:['막혔던 일도 속도 시원하게 풀리는 날입니다.','급하게 먹다 입천장 데기','느지막한 아침'],meal:['잘 먹은 한 끼가 기운을 채워 주는 날입니다. 밥 한 공기 추가가 길합니다.','밥 거르고 일하기','점심 12시'],share:['좋은 사람과 나눠 먹으면 복이 두 배가 되는 날입니다.','마지막 한 점을 두고 눈치 보기','퇴근 후 저녁'],pack:['집에서 먹는 따뜻한 한 그릇이 하루를 든든하게 마무리해 줍니다.','데우지 않고 식은 채로 먹기','집 도착 직후'],none:['직접 고른 맛이 최고의 행운입니다. 오늘 선택은 틀림없습니다.','고른 뒤에 또 고민하기','지금 바로']},
STAFF:[
['순대국은 처음인데 뭐가 제일 순해요?','sundae',['sundae','keunmam','naejang'],'뽀얀 순대국이 가장 기본이에요. 내장이 부담스러우시면 순대만, 고기만으로도 됩니다.'],
['얼큰한 순대국 주세요.','keunmam',['keunmam','sundae','suyuk'],'빨간 국물의 큰맘순대국이에요. 5천 원 더하시면 순대나 편육이 나오는 정식세트도 됩니다.'],
['안 맵고 시원한 해장국 있어요?','hwangtae',['hwangtae','ppyeo','naejang'],'황태해장국이 맑고 시원해요. 맵지 않아서 편하게 드실 수 있어요.'],
['새로 나온 순대국이 있다던데요?','tomato',['tomato','siraegi','sundae'],'큰맘 해장 토마토 순대국이에요. 토마토가 들어가 깊고 색다른 맛이에요. 제육볶음도 함께 드려 볼까요?'],
['부모님 몸보신할 만한 게 뭐예요?','samgye',['samgye','kimchi','jeyuk'],'누룽지 녹두 삼계탕 추천드려요. 누룽지와 녹두가 들어가 구수해요.'],
['국물 말고 고기 한 상 있어요?','bossam',['bossam','hwangtae','sonaejang'],'보쌈정식이요. 오겹살보쌈에 순대국 육수, 밥, 반찬까지 한 상에 나와요.'],
['안 매운 순대볶음 있나요?','baek',['baek','garlic','ojing'],'부추 백순대 철판볶음이에요. 담백하게 볶았어요. 볶음밥도 추가하실 수 있어요.'],
['오징어랑 순대 같이 먹을 수 있어요?','ojing',['ojing','baek','modumsuyuk'],'순대 오징어 철판볶음이 새로 나왔어요. 매콤달콤해요. 마무리로 볶음밥 어떠세요?'],
['셋이서 국물에 한잔하려고요.','jeongol',['jeongol','bossam','hwangtae'],'순대소곱창전골이 좋아요. 끓여 가며 드시고 라면사리도 추가해 보세요.'],
['뼈에 붙은 고기 발라 먹는 거요.','ppyeo',['ppyeo','galbi','suyuk'],'뼈해장국이에요. 더 넉넉하게 드시려면 뼈추가도 됩니다.']],
SUBS:[
['정식세트',[['부추고기순대 8조각 또는 편육 10조각','+5,000원']],'순대국·식사류에 더해서 주문해요.'],
['추가사리',[['공깃밥',1000],['라면',2000],['순대',8000],['선지',3000],['뼈추가',4500],['볶음밥',3000]],'메뉴를 주문할 때 추가할 수 있어요.'],
['주류·음료',[['소주','매장 문의'],['막걸리','매장 문의'],['맥주','매장 문의'],['음료수','매장 문의']]]]
};

var C=document.getElementById('c');
var X=C.getContext('2d',{alpha:false});
if(!X){throw new Error('canvas 초기화 실패')}
var T=32,MW=1000,MH=48,CW=(MW+3)>>2,CH=(MH+3)>>2;
var CF=0.55,W=960,H=544,WH=544,FH=544,CY0=0,MY=90,sc=1,vw=960,vh=544,por=0,sal=0,sar=0,sat=0,sab=0,oyo=0;
var G=new Uint8Array(MW*MH),GH=new Int8Array(MW),ZO=new Uint8Array(MW),EX=new Uint8Array(CW*CH);
var K={},E=[],FB=[],MO=[];
var ng=0,ptm=0,dth=0,kil=0,clr=0,st=0,sT=0,tm=0,camx=0,camy=0,lko=0,lkc=0,shake=0,hs=0,bi=-1,geo=0,nd=1,mh=5,zn=-1,bn='',bt=0,fid=0;
var hasDash=0,hasDbl=0,hasWall=0,bk=0,mapOK=0,dl=null,di=0,dc=0,dn=0,lgx=0,lgy=0,th='',tt=0;
var pk=null,pm=0,hf=0,cs=0,sel=0,mute=0,ms=0,tc=0,hasSave=0,exl=null;
var ow=[0,0,0,0,0],eq=[0,0,0,0,0];
var wcs='',wcm=0,wcl=[''];
var AC=null,MG=null,NB=null,last=0,acc=0;
var sh=0,hintT=720,fsTried=0,hpFx=0,wsT=0,tpd=0,hpShow=5,hpC=0;
var SK='ash_sewer_save_v7',slot=0,ts=0,tconf=0,SI=[null,null,null],SL1=['','',''],SL2=['','',''],migr=0,tp=0,tmi=0,tcs=0,TMI=['냄새 찾으러 가기','설정','조작법'],OP={v:1,ps:1,po:1,l:0},CKS=['이동  ← → ↑ ↓ (평상: ↑ 앉기 → I 비법)','점프  Z (길게 누르면 높이 점프)','공격  X (↑↓: 위/아래 · 꾹: 강베기 · 대시 중: 돌진베기)','대시  C (미끄럼 슬리퍼 필요)','분사/향기탄  A (꾹: 치유 · 탭: 향기 · 공중 ↓+A: 급강하)','귀 기울이기  D (NPC의 속마음)','대화/평상  ↑','벽 점프  벽에 붙은 채 Z','지도 Tab · 비법 I · 음소거 M · 전체화면 F','아무 키나 눌러 돌아가기'];
function sk(i){return SK+'_s'+i}
var BN=[56,100,262,312,420,470,536,600,690,782,915];
var ZS=[0,88,280,480,700,966];
var ZN=['우리 동네','골목 하수구','빗물 통로','설거지물 저수조','이끼 낀 배관실','냄새의 근원'];
var ZCV=[0,1,1,1,1,1],ZB=[0,16,15,15,16,15];
var ZC=[['#2a3a7a','#5a7ac8','#4a5a8a','#9ac0f0'],['#1e4a3a','#3a7a5a','#3a6a54','#8ae0a0'],['#1e4a6a','#3a7aa0','#3a6484','#8ad0f0'],['#4a3a6a','#7a5aa0','#5e4c84','#c89af0'],['#3a4a2e','#66804a','#566a44','#b8d880'],['#6a3a2e','#a86a4a','#84503c','#ffb07a']];
var BNM=['삼 년 묵은 양말','삼 년 묵은 양말'];
var AXL=[968,968],AXR=[996,996],AGR=[40,40],AT=[972,972];
var CHN=['손목 스냅','향기 모으기','긴 손잡이','두꺼운 장갑','공병 줍기 달인'];
var CHD=['공격 속도 증가','타격 시 향기 획득량 증가','뚫어뻥 사거리 증가','피격 후 무적 시간 증가','공병 획득량 50% 증가'];
var SC=[0,3,5,7,10,12];
var PROF=[[0,9],[88,9],[88,20],[120,20],[150,24],[166,24],[166,15],[192,15],[192,23],[230,23],[246,26],[272,26],[280,26],[280,32],[330,32],[340,34],[378,34],[392,31],[430,31],[446,33],[480,33],[540,33],[552,36],[664,36],[664,24],[716,24],[716,36],[760,36],[772,39],[830,39],[846,40],[1000,40],[1000,40]];
var PL=[[576,31,3],[650,31,3],[657,26,3],[514,29,3],[519,24,3],[514,19,12]];
var SPK=[[212,4],[400,6],[456,6],[572,11],[800,6],[900,6]];
var NSK=[[346,380],[508,534],[624,668],[714,724],[850,902]];
var DN=24,DX=new Float32Array(DN),DY=new Float32Array(DN),DV=new Int16Array(DN),DL=new Int16Array(DN),DK=new Uint8Array(DN),dnc=0;
var RN=16,RX=new Float32Array(RN),RY=new Float32Array(RN),RR=new Float32Array(RN),RM=new Float32Array(RN),RL=new Int16Array(RN),RK=new Uint8Array(RN),rnc=0;
var SZ=[[26,18],[22,20],[30,38],[0,0],[26,34],[0,0],[26,22],[28,22],[28,24],[22,22],[28,24],[22,22],[44,52]];
var HPB=[3,2,6,0,4,0,4,3,5,2,4,3,26],GVB=[2,3,6,0,5,0,4,5,6,4,5,5,40];
var NP=[
{x:66,v:1,n:'통장님',c:'#8a9aa8',th:'…우리 집에서 나는 냄새는 아니야. 진짜야…',l:['아유, 드디어 나왔네! 이 냄새 어디서 나는 거야?','동네 사람들이 삼 년째 서로 의심만 하고 있어.','내 코로는 하수구 저 안쪽이야. 근데 무서워서 못 들어가겠어.','가다 보면 미끄럼 슬리퍼랑 통통 장화가 떨어져 있을 거야.','넓은 유리 조각은 슬리퍼로, 높은 데는 장화로 넘어가. 초록색 끈적한 벽은 만지지 마. 나도 뭔지 몰라.','평상에 앉으면 코가 회복되고, 비법도 바꿀 수 있어.','맨 안쪽 앞에 철물점 사장님이 계셔. 공병을 가져가면 뚫어뻥을 고쳐 줄 거야.']},
{x:931,v:1,n:'철물점 사장님',c:'#a8785a',th:'…좋은 뚫어뻥은 고무부터 다르지…',l:['냄새의 근원을 찾으러 가나? 그 뚫어뻥으로는 어림없어.','공병을 모아 왔으면 뚫어뻥을 손봐 주지. 현금은 안 받아.','[1] 키로 뚫어뻥을 강화한다. 공병은 아래에 표시된다.','끝나면 Z 키를 누르게. 숨은 입으로 쉬고.']}
];
var PU=[{x:292,t:0,g:0,n:'미끄럼 슬리퍼',d:'C 키로 순식간에 앞으로 대시한다. 대시 중에는 공격을 피할 수 있다.'},{x:492,t:1,g:0,n:'통통 장화',d:'공중에서 Z 키를 한 번 더 눌러 두 번째 점프를 할 수 있다.'},{x:135,t:8,g:0,n:'동네 하수구 지도',d:'Tab 키로 지금까지 걸은 길을 확인할 수 있다.'},{x:250,t:3,g:0,n:'비법 - 손목 스냅',d:'공격 속도가 빨라진다.'},{x:366,t:4,g:0,n:'비법 - 향기 모으기',d:'적을 때릴 때 더 많은 향기를 얻는다.'},{x:600,t:5,g:0,n:'비법 - 긴 손잡이',d:'뚫어뻥이 더 멀리 닿는다.'},{x:700,t:6,g:0,n:'비법 - 두꺼운 장갑',d:'피격 후 무적 시간이 길어진다.'},{x:902,t:7,g:0,n:'비법 - 공병 줍기 달인',d:'공병을 50% 더 얻는다.'},{x:504,t:9,g:0,n:'새 마스크',d:'버틸 수 있는 코가 하나 늘어난다.'},{x:179,t:10,v:40,r:15,g:0,n:'공병 무더기',d:'높은 길 끝에 누가 공병을 모아 뒀다.'},{x:368,t:9,r:46,g:0,n:'새 마스크',d:'버틸 수 있는 코가 하나 늘어난다.'},{x:520,t:10,v:100,r:19,g:0,n:'공병 무더기',d:'통통 장화로 올라온 사람만 찾는 자루.'},{x:684,t:10,v:60,r:46,g:0,n:'공병 무더기',d:'지하 통로 한가운데 숨겨진 자루.'}];
var EP=['냄새의 근원은 통장님이 삼 년 전에 잃어버린 양말이었다.','온 동네가 처음으로 창문을 활짝 열었다.','양말은 원래 두 짝이다. 아무도 그 이야기는 꺼내지 않았다.','- 끝 -'];
var P={x:0,y:0,w:18,h:28,vx:0,vy:0,g:0,f:1,hp:5,inv:0,at:0,aid:0,ad:0,dt:0,dc:0,co:0,jb:0,kb:0,soul:0,wall:0,j2:1,ah:0,fo:0,fc:0,sit:0,am:14,da:1,ac:0,dp:0,pg:0,ab:0,wc:0,wd:0,xc:0,cs:0,dv:0,dmx:1};
var B={x:0,y:0,w:56,h:64,vx:0,vy:0,hp:40,mx:40,st:0,t:60,f:-1,act:0,g:0,fl:0,lid:-1,lf:-1,wall:0,rt:0,dp:99999,n:0};
var HB={x:0,y:0,w:0,h:0};
var GN=64,GX=new Float32Array(GN),GY=new Float32Array(GN),GVX=new Float32Array(GN),GVY=new Float32Array(GN),GVL=new Uint8Array(GN),GLF=new Int16Array(GN),GAG=new Int16Array(GN),gc=0;
var PN=320,PX=new Float32Array(PN),PY=new Float32Array(PN),PVX=new Float32Array(PN),PVY=new Float32Array(PN),PLF=new Int16Array(PN),PCI=new Uint8Array(PN),pc=0;
var PCOL=['#fff','#9ff','#fc6','#a8b','#fa6','#556','#cef','#f66'];
var BNO=[];
for(var bo=0;bo<BN.length;bo++){BNO.push({x:BN[bo]})}
var mapC=document.createElement('canvas');
mapC.width=MW*3;mapC.height=MH*3;
var MX=mapC.getContext('2d');
if(!MX){throw new Error('map 초기화 실패')}
function mkGlow(r,g,b){
var c=document.createElement('canvas');c.width=64;c.height=64;
var x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
gr.addColorStop(0,'rgba('+r+','+g+','+b+',1)');gr.addColorStop(1,'rgba('+r+','+g+','+b+',0)');
x.fillStyle=gr;x.fillRect(0,0,64,64);return c}
var GS=[mkGlow(255,220,140),mkGlow(160,240,255),mkGlow(255,110,90),mkGlow(255,150,230)];
var BG=[],vg=null;
for(var mi=0;mi<60;mi++){MO.push({x:Math.random()*960,y:Math.random()*544,s:Math.random()*0.5+0.2,r:Math.random()*1.6+0.4})}
try{OP=Object.assign(OP,JSON.parse(localStorage.getItem('ash_sewer_opt')||'{}'));mute=OP.m?1:0}catch(e){}
function saveOP(){OP.m=mute?1:0;if(MG){MG.gain.value=mute?0:0.5*OP.v}try{localStorage.setItem('ash_sewer_opt',JSON.stringify(OP))}catch(e){}}
var TB=[],TP={};
function addB(c,l,vf){TB.push({c:c,l:l,x:0,y:0,r:30,n:0,vf:vf||0})}
addB('ArrowLeft','◀');addB('ArrowRight','▶');addB('ArrowUp','▲');addB('ArrowDown','▼');
addB('KeyZ','점프');addB('KeyX','공격');addB('KeyC','대시');addB('KeyA','분사');addB('KeyD','귀');
addB('Escape','Ⅱ');addB('Tab','지도');addB('KeyI','비법');addB('KeyF','전체');
addB('Digit1','1',1);addB('Digit2','2',2);
var SPB=document.createElement('div');
SPB.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
document.body.appendChild(SPB);

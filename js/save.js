function nUsed(){var n=0;for(var i=0;i<5;i++){if(eq[i]){n++}}return n}
function init(){
E.length=0;FB.length=0;pc=0;gc=0;dnc=0;rnc=0;
setBoss();doors();spawnAll();spawnHaz();sp(12,878);
var gy=GH[bi>=0?BN[bi]:4]*T;
P.x=bi>=0?BN[bi]*T+16-P.w/2:4*T;P.y=gy-P.h;P.vx=0;P.vy=0;P.hp=mh;hpShow=mh;P.inv=60;P.at=0;P.xc=0;P.dv=0;P.cs=0;P.dmx=1;P.dt=0;P.dc=0;P.kb=0;P.jb=0;P.f=1;P.soul=0;P.sit=0;P.fo=0;P.fc=0;P.ab=0;P.pg=0;
lgx=P.x;lgy=P.y;
camx=clamp(P.x+P.w/2-W/2,0,MW*T-W);camy=clamp(P.y-WH*CF,CY0,MH*T-FH);lko=0;lkc=0;zn=-1}
function save(nx){
var pg=[],i;
for(i=0;i<PU.length;i++){pg.push(nx&&PU[i].t===10?0:PU[i].g)}
try{localStorage.setItem(sk(slot),JSON.stringify({a:hasDash,b:hasDbl,c:hasWall,k:nx?0:bk,h:mh,n:nd,g:geo,i:nx?-1:bi,o:ow,q:eq,p:pg,m:mapOK,x:EX.join(''),t:nx?0:ptm,d:nx?0:dth,v:nx?0:kil,l:clr,r:nx?ng+1:ng}));hasSave=1}catch(e){}}
function load(){
try{
var s=localStorage.getItem(sk(slot));
if(!s){return}
var o=JSON.parse(s),i;
hasDash=o.a|0;hasDbl=o.b|0;hasWall=1;bk=o.k?1:0;mh=clamp(o.h|0,5,12);nd=clamp(o.n|0,1,4);geo=Math.max(0,o.g|0);bi=clamp((o.i===undefined?-1:o.i)|0,-1,BN.length-1);mapOK=o.m|0;
for(i=0;i<5;i++){ow[i]=o.o[i]|0;eq[i]=o.q[i]|0}
for(i=0;i<PU.length;i++){PU[i].g=o.p[i]|0}
ptm=o.t|0;dth=o.d|0;kil=o.v|0;clr=o.l|0;ng=o.r|0;exl=o.x;hasSave=1
}catch(e){hasSave=0}}
function resetState(){
ng=0;ptm=0;dth=0;kil=0;clr=0;hasDash=0;hasDbl=0;hasWall=1;bk=0;mh=5;nd=1;geo=0;bi=-1;mapOK=0;hasSave=0;exl=null;
for(var i=0;i<5;i++){ow[i]=0;eq[i]=0}
for(var j=0;j<PU.length;j++){PU[j].g=0}
EX.fill(0);MX.clearRect(0,0,mapC.width,mapC.height)}
function applyExl(){
if(exl){for(var ei=0;ei<exl.length;ei++){if(exl.charCodeAt(ei)===49){reveal(ei%CW,Math.floor(ei/CW))}}}}
function readSlots(){
try{
if(!migr){migr=1;var old=localStorage.getItem(SK);if(old&&!localStorage.getItem(sk(0))){localStorage.setItem(sk(0),old)}}
}catch(e){}
for(var i=0;i<3;i++){
var o=null;
try{var t=localStorage.getItem(sk(i));if(t){o=JSON.parse(t)}}catch(e){o=null}
SI[i]=o;
if(o){
var bb=clamp((o.i===undefined?-1:o.i)|0,-1,BN.length-1);
SL1[i]=(bb<0?ZN[0]:ZN[zoneOf(BN[bb])])+(o.k?'  ·  클리어':'');
SL2[i]=((o.r|0)?((o.r|0)+1)+'회차  ·  ':'')+((o.l|0)?'클리어 '+((o.l/3600)|0)+'분 '+(((o.l/60)|0)%60)+'초  ·  ':'')+'공병 '+Math.max(0,o.g|0)+'  ·  생명 '+clamp(o.h|0,5,12)+'  ·  공격력 '+clamp(o.n|0,1,4)+((o.a|0)?'  ·  대시':'')+((o.b|0)?'  ·  이단 점프':'')}
else{SL1[i]='새 게임';SL2[i]='우리 동네에서 시작'}}}
function delSlot(i){try{localStorage.removeItem(sk(i))}catch(e){}readSlots()}
function startSlot(i){
slot=i;resetState();
var had=SI[i]?1:0;
if(had){load();applyExl()}
init();st=1;hintT=had?0:720;tconf=0;
if(!had){save()}else{banner('저장된 평상에서 이어합니다')}}
function toTitle(){
if(st===6){save(1)}else{save()}readSlots();ts=slot;tconf=0;tp=0;tmi=0;tcs=0;
resetState();init();st=0;sT=0}

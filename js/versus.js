var DHP=12,DTIME=7200;
var Q=null,QF=[],dT=0,qtx=0,qty=0,qAi=null;
var DPL=[[974,36,4],[988,36,4],[981,33,4]];
function dArena(on){
for(var i=0;i<DPL.length;i++){setT(DPL[i][0],DPL[i][1],DPL[i][2],1,on?2:0)}
setT(967,AGR[0]-9,1,9,on?1:0)}
function dBar(){
var l=Math.max(0,Math.ceil((DTIME-dT)/60));
Duel.set('나 '+Math.max(0,P.hp),(Duel.ai?'AI ':'상대 ')+Math.max(0,Q.hp),Math.floor(l/60)+':'+('0'+l%60).slice(-2))}
function dPlace(o,s){
o.x=(s?992:974)*T;o.y=AGR[0]*T-o.h;o.vx=0;o.vy=0;o.f=s?-1:1;o.hp=DHP;
o.inv=0;o.at=0;o.dt=0;o.dc=0;o.ac=0;o.kb=0;o.jb=0;o.fo=0;o.fc=0;o.ah=0;o.xc=0;o.dv=0;o.cs=0;o.ad=0;o.aid=0;o.dmx=1;o.sit=0;o.g=1;o.j2=1;o.da=1;o.am=14;o.ab=0;o.pg=0;o.dp=0;o.soul=33}
function qDie(){burst(Q.x+Q.w/2,Q.y+Q.h/2,50,0);snd('kill');shake=10}
function qHit(d){
if(!Duel.ai){Duel.send({k:d,x:Math.round(P.x)});Q.inv=12;return}
Q.hp-=d;Q.inv=[46,62,78][Duel.m.level];Q.kb=12;Q.vy=-6;Q.vx=(Q.x>P.x?1:-1)*5;Q.wu=0;
dBar();
if(Q.hp<=0){qDie();Duel.decide(true)}}
function qAttack(){
if(Q.inv>0||Q.dt>0){return}
Q.t=99;Q.d=Q.f;
var h=Q.hp,kv=Q.kv;
if(P.at>0&&hitE(Q)){Q.hp=h;Q.kv=kv;Q.kb=0;qHit(P.dmx>1?2:1);return}
for(var i=0;i<FB.length;i++){
if(FB[i].l>0&&ov(FB[i].x,FB[i].y,28,20,Q.x,Q.y,Q.w,Q.h)){FB[i].l=0;addDN(Q.x+Q.w/2,Q.y,2,1);snd('hit');qHit(2);return}}}
function qBox(){
if(Q.ad===1){HB.x=Q.x-14;HB.y=Q.y-46;HB.w=46;HB.h=48}
else{HB.x=Q.f>0?Q.x+Q.w:Q.x-50;HB.y=Q.y-2;HB.w=50;HB.h=34}}
function dAi(){
var lv=Duel.m.level,dx=P.x-Q.x,dy=P.y-Q.y,ad=Math.abs(dx),dir=dx>0?1:-1,go=0;
if(Q.kb>0){Q.kb--;Q.vx*=0.9}
else if(Q.dt>0){Q.dt--;Q.vx=Q.f*11;Q.vy=0;if((tm&1)===0){burst(Q.x+9,Q.y+14,1,5)}}
else{
if(P.at===P.am-2&&ad<120&&Q.dc<=0&&qAi()<[0.12,0.35,0.6][lv]){Q.f=qAi()<0.5?-dir:dir;Q.dt=9;Q.dc=70;Q.inv=Math.max(Q.inv,10);snd('dsh')}
else{
if(Q.wu>0){
Q.wu--;Q.f=dir;Q.xc=26;
if(Q.wu===0){Q.xc=0;
if(Q.wk){QF.push({x:Q.x+(Q.f>0?Q.w:-28),y:Q.y+4,vx:Q.f*8,l:70});snd('cast')}
else{Q.at=14;Q.am=14;Q.ad=dy<-34?1:0;Q.cs=0;Q.aid++;Q.hitP=0;snd('atk')}}}
else if(Q.at<=0){
go=ad>46?dir:(Q.ac>20&&ad<90?-dir:0);
if(Q.back>0){Q.back--;go=-dir}
else if(Q.ac>0&&qAi()<0.01){Q.back=30}
if(Q.ac<=0&&ad<74&&Math.abs(dy)<60){Q.wu=[28,18,11][lv];Q.wk=0;Q.ac=[110,64,38][lv]}
else if(Q.sh<=0&&ad>190&&Math.abs(dy)<50){Q.wu=[40,30,20][lv];Q.wk=1;Q.sh=[380,260,180][lv]}}
if(Q.g&&((dy<-50&&qAi()<0.05)||qAi()<[0.004,0.008,0.012][lv])){Q.vy=-11.5}
if(Q.g&&dy>50&&qAi()<0.04){Q.dp=14;Q.y+=3}
if(!Q.g&&Q.j2&&Q.vy>1&&dy<-40){Q.j2=0;Q.vy=-10.5;snd('djmp')}
if(go){Q.f=Q.at>0?Q.f:go}else if(Q.at<=0){Q.f=dir}
Q.vx+=(go*[2.6,3.4,4.1][lv]-Q.vx)*0.3}}
if(Q.dt<=0){Q.vy=Math.min(Q.vy+0.58,13)}
if(Q.g){Q.j2=1}
mv(Q);
if(Q.at>0){Q.at--;if(Q.at>6&&!Q.hitP){qBox();if(ov(HB.x,HB.y,HB.w,HB.h,P.x,P.y,P.w,P.h)&&P.inv<=0&&P.dt<=0){Q.hitP=1;hurt(Q)}}}
if(Q.ac>0){Q.ac--}if(Q.dc>0){Q.dc--}if(Q.sh>0){Q.sh--}if(Q.inv>0){Q.inv--}if(Q.dp>0){Q.dp--}}
function stepDuel(){
dT++;
if(Duel.ai){dAi()}
else{
Q.x+=(qtx-Q.x)*0.4;Q.y+=(qty-Q.y)*0.4;
if(Q.at>0){Q.at--}if(Q.inv>0){Q.inv--}if(Q.dt>0){Q.dt--}
if(dT%3===0){Duel.send({p:[Math.round(P.x),Math.round(P.y),Math.round(P.vx*10)/10,Math.round(P.vy*10)/10,P.f,P.g?1:0,P.at,P.am,P.ad,P.cs,P.aid,P.inv,P.dt,P.dv,P.xc>99?99:P.xc,P.fo?1:0,P.fc],h:P.hp})}}
if(!Duel.live){return}
qAttack();
for(var i=0;i<FB.length;i++){if(!FB[i].sent){FB[i].sent=1;Duel.send({b:[Math.round(FB[i].x),Math.round(FB[i].y),FB[i].vx]})}}
for(var j=QF.length-1;j>=0;j--){
var q=QF[j];q.x+=q.vx;q.l--;
var hp=ov(q.x,q.y,28,20,P.x,P.y,P.w,P.h);
if(hp&&Duel.ai&&P.inv<=0&&P.dt<=0){hurt({x:q.x,w:28,dmg:2});q.l=0}
if(q.l<=0||(hp&&P.dt<=0&&!Duel.ai)||sol(Math.floor((q.x+14)/T),Math.floor((q.y+10)/T))){burst(q.x+14,q.y+10,8,4);QF[j]=QF[QF.length-1];QF.pop()}}
if(dT%20===0){dBar()}
if(dT>=DTIME&&Duel.m.host){Duel.decide(P.hp===Q.hp?null:P.hp>Q.hp)}}
function drawFoe(){
if(!Q||Q.hp<=0){return}
var me=P,i;
P=Q;
glow(P.x+P.w/2,P.y+P.h/2,46,2,0.55);
if(!(P.inv>0&&((tm>>2)&1))){drawP()}
if(P.at>0){if(P.ad===3){drawDive()}else{drawSw()}}
P=me;
txt(Duel.ai?'AI':'상대',Q.x+Q.w/2,Q.y-22,14,'#ffb3a8');
for(i=0;i<QF.length;i++){glow(QF[i].x+14,QF[i].y+10,26,2,0.8);X.fillStyle='#fc9';X.beginPath();X.ellipse(QF[i].x+14,QF[i].y+10,14,9,0,0,6.2832);X.fill()}}
Duel.setup({
game:'Mini_LanternKnight',title:'뚫어뻥 결투',desc:'냄새의 근원을 두고 겨룹니다. 생명 12칸을 먼저 비우면 이깁니다. 모은 향기는 A로 분사합니다.',top:8,topTall:120,
theme:{accent:'#b8f05a',accentInk:'#1c2036',bg:'#1c2036',ink:'#f2fbe6',line:'#b8f05a'},
launcher:{text:'대전하기',css:'left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(env(safe-area-inset-top,0px) + 12px)',when:function(){return !DPSettings.isOpen&&st===0&&!tcs}},
prepare:function(m){
clearKeys();resetState();
bk=1;hasDash=1;hasDbl=1;hasWall=1;mh=DHP;
for(var i=0;i<PU.length;i++){PU[i].g=1}
init();
E.length=0;QF.length=0;B.act=0;
dArena(1);
dPlace(P,m.me);
Q=Object.assign({},P);
dPlace(Q,1-m.me);
Q.lid=-1;Q.lf=-1;Q.wu=0;Q.wk=0;Q.sh=120;Q.back=0;Q.hitP=0;
qtx=Q.x;qty=Q.y;
qAi=DPMulti.makeRand(m.seed^0x1177);
lgx=P.x;lgy=P.y;hpShow=mh;
camx=clamp(P.x+P.w/2-W/2,0,MW*T-W);camy=clamp(P.y-WH*CF,CY0,MH*T-FH);
dT=0;hintT=0;st=1;sT=0;hs=0;hf=0;shake=0;
dBar()},
start:function(){snd('roar')},
data:function(d){
if(Array.isArray(d.p)&&d.p.length===17&&d.p.every(Number.isFinite)){
var a=d.p;
qtx=a[0];qty=a[1];
if(Math.abs(qtx-Q.x)>160||Math.abs(qty-Q.y)>160){Q.x=qtx;Q.y=qty}
Q.vx=a[2];Q.vy=a[3];Q.f=a[4]<0?-1:1;Q.g=a[5];
if(a[10]!==Q.aid&&a[6]>0){snd('atk')}
Q.at=a[6];Q.am=Math.max(1,a[7]);Q.ad=a[8];Q.cs=a[9];Q.aid=a[10];Q.inv=a[11];Q.dt=a[12];Q.dv=a[13];Q.xc=a[14];Q.fo=a[15];Q.fc=a[16];
if(Number.isFinite(d.h)&&d.h!==Q.hp){Q.hp=d.h;dBar()}}
else if(d.k===1||d.k===2){if(Number.isFinite(d.x)){hurt({x:d.x,w:18,dmg:d.k});Duel.send({h2:P.hp})}}
else if(Number.isFinite(d.h2)){Q.hp=d.h2;dBar()}
else if(Array.isArray(d.b)&&d.b.length===3&&d.b.every(Number.isFinite)){QF.push({x:d.b[0],y:d.b[1],vx:d.b[2],l:60});snd('cast')}},
end:function(r){if(r.win){qDie();snd('vic')}else{snd('dead')}},
exit:function(){
dArena(0);Q=null;QF.length=0;
clearKeys();resetState();readSlots();init();
tp=0;tmi=0;tcs=0;tconf=0;st=0;sT=0}
});
DPRotate.button({css:'left:122px;top:15px',when:function(){return !DPSettings.isOpen&&!Duel.on&&!Duel.menu&&st===0&&!tcs}});

function hsh(n){n=Math.imul(n^61,2654435761);n^=n>>>15;n=Math.imul(n,2246822519);n^=n>>>13;return (n>>>0)%1000/1000}
function setT(x,y,w,h,v){for(var j=y;j<y+h;j++){for(var i=x;i<x+w;i++){if(i>=0&&i<MW&&j>=0&&j<MH){G[j*MW+i]=v}}}}
function sol(x,y){if(x<0||x>=MW||y<0){return 1}if(y>=MH){return 0}var v=G[y*MW+x];return v===1||v===5?1:0}
function hw(x,y,w,h){
var x0=Math.floor(x/T),x1=Math.floor((x+w-1)/T),y0=Math.floor(y/T),y1=Math.floor((y+h-1)/T);
for(var j=y0;j<=y1;j++){for(var i=x0;i<=x1;i++){if(i<0||i>=MW||j<0||(j<MH&&G[j*MW+i]===1)){return 1}}}
return 0}
function gnd(x,y){if(x<0||x>=MW||y<0||y>=MH){return 0}var v=G[y*MW+x];return v===1||v===2||v===5}
function hit(x,y,w,h){
var x0=Math.floor(x/T),x1=Math.floor((x+w-1)/T),y0=Math.floor(y/T),y1=Math.floor((y+h-1)/T);
for(var j=y0;j<=y1;j++){for(var i=x0;i<=x1;i++){if(sol(i,j)){return 1}}}
return 0}
function ov(ax,ay,aw,ah,bx,by,bw,bh){return ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by}
function zoneOf(tx){for(var i=5;i>0;i--){if(tx>=ZS[i]){return i}}return 0}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function mv(o){
o.wall=0;o.x+=o.vx;
if(o.vx!==0&&hit(o.x,o.y,o.w,o.h)){var s=o.vx>0?1:-1;o.x-=o.vx;while(!hit(o.x+s,o.y,o.w,o.h)){o.x+=s}o.vx=0;o.wall=1}
o.g=0;o.y+=o.vy;
if(o.vy!==0&&hit(o.x,o.y,o.w,o.h)){var q=o.vy>0?1:-1;o.y-=o.vy;while(!hit(o.x,o.y+q,o.w,o.h)){o.y+=q}if(q>0){o.g=1}o.vy=0}
else if(o.vy>=0&&!(o.dp>0)){var pb=o.y+o.h-o.vy,by=Math.floor((o.y+o.h)/T),bx0=Math.floor(o.x/T),bx1=Math.floor((o.x+o.w-1)/T);if(by<MH&&by>=0){for(var i2=bx0;i2<=bx1;i2++){if(G[by*MW+i2]===2&&pb<=by*T+1&&o.y+o.h>by*T){o.y=by*T-o.h;o.vy=0;o.g=1;break}}}}}
function fly(o){
var nx=o.x+o.vx;if(hit(nx,o.y,o.w,o.h)){o.vx*=-0.4}else{o.x=nx}
var ny=o.y+o.vy;if(hit(o.x,ny,o.w,o.h)){o.vy*=-0.4}else{o.y=ny}}
function reveal(cx,cy){
if(cx<0||cx>=CW||cy<0||cy>=CH||EX[cy*CW+cx]){return}
EX[cy*CW+cx]=1;
MX.fillStyle='#0c1620';MX.fillRect(cx*12,cy*12,12,12);
MX.fillStyle='#3a6a8a';
for(var j=cy*4;j<cy*4+4&&j<MH;j++){for(var i=cx*4;i<cx*4+4&&i<MW;i++){if(G[j*MW+i]){MX.fillRect(i*3,j*3,3,3)}}}}
function shaft(x,g0,top){
var c=Math.max(1,top-8);
setT(x-2,0,2,g0-2,1);
setT(x,0,3,c,1);
setT(x,c,3,g0-c,0);
setT(x+3,0,2,c,1);
setT(x+3,c,2,top-c,0);
setT(x+3,top,2,MH-top,1)}
function buildMap(){
var i,j,k,q,sm,g,zz,c;
G.fill(0);
for(i=0;i<MW;i++){GH[i]=9}
for(k=0;k<PROF.length-1;k++){
var xa=PROF[k][0],ra=PROF[k][1],xb=PROF[k+1][0],rb=PROF[k+1][1];
for(i=xa;i<xb;i++){GH[i]=ra===rb?ra:(rb>ra?Math.min(rb,ra+Math.floor((i-xa)/2)):Math.max(rb,ra-Math.floor((i-xa)/2)))}}
for(i=0;i<MW;i++){ZO[i]=zoneOf(i)}
for(k=0;k<SPK.length;k++){for(i=0;i<SPK[k][1];i++){GH[SPK[k][0]+i]=GH[SPK[k][0]-1]+2}}
for(i=0;i<MW;i++){
g=GH[i];
for(j=g;j<MH;j++){G[j*MW+i]=1}
zz=ZO[i];
if(ZCV[zz]){
sm=0;for(q=-6;q<=6;q++){sm+=GH[clamp(i+q,0,MW-1)]}sm/=13;
c=Math.round(sm-ZB[zz]+2.4*Math.sin(i*0.07+zz*1.9)+1.6*Math.sin(i*0.21+zz));
if(c>g-6){c=g-6}
if(c<1){c=1}
for(j=0;j<c;j++){G[j*MW+i]=1}}}
setT(0,0,MW,1,1);setT(0,0,1,MH,1);setT(MW-1,0,1,MH,1);
setT(966,0,34,AGR[0]-9,1);
setT(644,12,20,24,0);for(j=24;j<36;j++){G[j*MW+664]=5}
setT(852,0,26,35,1);
setT(511,11,22,22,0);
setT(350,34,3,7,0);setT(374,34,3,7,0);setT(350,41,27,5,0);setT(358,45,6,1,3);
setT(628,36,3,5,0);setT(720,36,3,5,0);setT(628,41,95,5,0);setT(668,45,6,1,3);setT(696,45,6,1,3);
for(k=0;k<PL.length;k++){setT(PL[k][0],PL[k][1],PL[k][2],1,2)}
for(k=0;k<SPK.length;k++){setT(SPK[k][0],GH[SPK[k][0]]-1,SPK[k][1],1,3);for(j=GH[SPK[k][0]-1];j<GH[SPK[k][0]];j++){G[j*MW+SPK[k][0]-1]=5;G[j*MW+SPK[k][0]+SPK[k][1]]=5}}}
function doors(){
var a0=B.act&&B.hp>0;
setT(967,AGR[0]-9,1,9,(bk===0&&a0)?1:0)}
function sp(t,tx){
var g=GH[tx],w=SZ[t][0],h=SZ[t][1],fl=t===1||t===7||t===9||t===11,y=fl?(g-5-(tx%3))*T:g*T-h;
if(fl&&hit(tx*T,y,w,h)){return}
var hv=Math.ceil((HPB[t]+(ZO[tx]>=3?1:0)+(ZO[tx]>=4?1:0))*(1+ng*0.5));
E.push({t:t,x:tx*T,y:y,w:w,h:h,vx:0,vy:0,hp:hv,mx:hv,d:(tx&1)?1:-1,fl:0,lid:-1,lf:-1,g:0,wall:0,by:y,bx:tx*T,cd:60+(tx%40),kb:0,kv:0,dp:0,st:0,stt:0})}
function spawnHaz(){
for(var tx=120;tx<925;tx+=9){
var sk0=0,q;
for(q=0;q<NSK.length;q++){if(tx>=NSK[q][0]-6&&tx<=NSK[q][1]+6){sk0=1}}
if(sk0){continue}
var g=GH[tx];
if(GH[tx-3]!==g||GH[tx+3]!==g||GH[tx-1]!==g||GH[tx+1]!==g){continue}
var ok=1;
for(q=0;q<SPK.length;q++){if(tx>=SPK[q][0]-10&&tx<=SPK[q][0]+SPK[q][1]+10){ok=0;break}}
for(q=0;q<BN.length&&ok;q++){if(Math.abs(tx-BN[q])<7){ok=0}}
for(q=0;q<PU.length&&ok;q++){if(Math.abs(tx-PU[q].x)<5){ok=0}}
if(!ok){continue}
var z=ZO[tx],r=hsh(tx*13+5);
if(z<2){continue}
if(r<0.5){
var cy=g-1;while(cy>0&&!sol(tx,cy)){cy--}
if(g-cy<8||g-cy>18){continue}
E.push({t:13,x:tx*T+6,y:(cy+1)*T,w:20,h:28,vx:0,vy:0,hp:99,mx:0,d:1,fl:0,lid:-1,lf:-1,g:0,wall:0,by:(cy+1)*T,bx:tx*T,cd:0,kb:0,kv:0,dp:0,st:0,stt:0})}
else if(z>=3&&r<0.85){
E.push({t:14,x:tx*T,y:g*T-30,w:28,h:28,vx:0,vy:0,hp:99,mx:0,d:1,fl:0,lid:-1,lf:-1,g:0,wall:0,by:g*T-30,bx:tx*T,cd:0,kb:0,kv:0,dp:0,st:0,stt:0})}}}
function spawnAll(){
for(var tx=108;tx<925;tx+=4){
var sk0=0;for(var sq=0;sq<NSK.length;sq++){if(tx>=NSK[sq][0]&&tx<=NSK[sq][1]){sk0=1}}
if(sk0){continue}
var g=GH[tx];
if(GH[tx-2]!==g||GH[tx+2]!==g||GH[tx-4]!==g||GH[tx+4]!==g){continue}
var ok=1,q;
for(q=0;q<SPK.length;q++){if(tx>=SPK[q][0]-8&&tx<=SPK[q][0]+SPK[q][1]+8){ok=0;break}}
for(q=0;q<BN.length&&ok;q++){if(Math.abs(tx-BN[q])<8){ok=0}}
for(q=0;q<PU.length&&ok;q++){if(Math.abs(tx-PU[q].x)<4){ok=0}}
if(!ok){continue}
var z=ZO[tx],r=hsh(tx*7+3),t;
if(z===1){t=r<0.55?0:r<0.8?1:6}
else if(z===2){t=r<0.3?0:r<0.45?6:r<0.6?1:r<0.78?2:r<0.9?8:10}
else if(z===3){t=r<0.18?0:r<0.34?2:r<0.5?4:r<0.62?8:r<0.74?10:r<0.84?9:r<0.92?1:6}
else{t=r<0.14?2:r<0.28?4:r<0.4?7:r<0.5?6:r<0.62?8:r<0.74?9:r<0.86?11:r<0.93?10:1}
sp(t,tx)}}
function setBoss(){
B.w=60;B.h=68;B.mx=Math.ceil(80*(1+ng*0.5));B.hp=B.mx;
B.x=990*T;B.p2=0;B.y=AGR[0]*T-B.h;
B.vx=0;B.vy=0;B.st=0;B.t=60;B.f=-1;B.act=0;B.fl=0;B.lid=-1;B.lf=-1;B.rt=0;B.n=0}

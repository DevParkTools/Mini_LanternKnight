function txt(s,x,y,sz,c,a){
X.font='bold '+sz+'px DP,sans-serif';X.textAlign=a||'center';
X.fillStyle='rgba(0,0,0,0.8)';X.fillText(s,x+1,y+2);
X.fillStyle=c;X.fillText(s,x,y)}
function txtO(s,x,y,sz,c){X.font='bold '+sz+'px DP,sans-serif';X.textAlign='center';X.lineJoin='round';X.lineWidth=sz*0.22;X.strokeStyle='#1c2036';X.strokeText(s,x,y);X.fillStyle=c;X.fillText(s,x,y)}
function wrapT(s,mw){
if(s===wcs&&mw===wcm){return wcl}
X.font='bold 19px DP,sans-serif';
var out=[],ln='',ws=s.split(' ');
for(var i=0;i<ws.length;i++){var t2=ln?ln+' '+ws[i]:ws[i];if(X.measureText(t2).width>mw&&ln){out.push(ln);ln=ws[i]}else{ln=t2}}
out.push(ln);wcs=s;wcm=mw;wcl=out;return out}
var AIM={},ATL=null,ATW=null,AOK=0,CAP=[],DRIP=[],PLK=[],ARC=[],FAR=[],MID=null,HNG=[],ACH=[];
var AN={run:['p_run0','p_run1','p_run2','p_run3','p_run4','p_run5'],idle:['p_idle0','p_idle1'],
e:[['e0_0','e0_1'],['e1_0','e1_1'],['e2_0','e2_1'],null,['e4_0','e4_1'],null,['e6_0','e6_1'],['e7_0','e7_1'],['e8_0','e8_1'],['e9_0','e9_1'],['e10_0','e10_1'],['e11_0','e11_1'],['e12_0','e12_1','e12_2']],
boss:[['boss_00','boss_01'],['boss_10','boss_11']],npc:[['npc0_0','npc0_1'],['npc1_0','npc1_1']],item:['item0','item1','item2','item3','item4','item5','item6']};
var EOY=[0,0,-1,0,-2,0,0,0,-1,0,-2,0,-1.5],ITM=[0,1,2,3,3,3,3,3,5,4,6];
function spr(n,x,y,flip,img){
var p=ARTP[n],k=p[6],w=p[2]/k,h=p[3]/k;
if(!AOK){return}
if(flip){X.save();X.translate(x,y);X.scale(-1,1);X.drawImage(img||ATL,p[0],p[1],p[2],p[3],-p[4],-p[5],w,h);X.restore()}
else{X.drawImage(img||ATL,p[0],p[1],p[2],p[3],x-p[4],y-p[5],w,h)}}
function mulc(c,k){var v=hx(c);return 'rgb('+Math.min(255,v[0]*k|0)+','+Math.min(255,v[1]*k|0)+','+Math.min(255,v[2]*k|0)+')'}
function tint(img,x,y,w,h,col,op){
var c=document.createElement('canvas'),q;c.width=w;c.height=h;q=c.getContext('2d');
q.drawImage(img,x,y,w,h,0,0,w,h);
q.globalCompositeOperation=op||'multiply';q.fillStyle=col;q.fillRect(0,0,w,h);
q.globalCompositeOperation='destination-in';q.drawImage(img,x,y,w,h,0,0,w,h);
return c}
function tintS(n,col){var p=ARTP[n];return tint(ATL,p[0],p[1],p[2],p[3],col)}
function tintI(n,col){var im=AIM[n];return tint(im,0,0,im.width,im.height,col)}
function buildArt(){
var z,v,c3,c2;
if(!AOK){return}
for(z=0;z<6;z++){
c2=ZC[z][2];c3=ZC[z][3];TA[z]=[];CAP[z]=[];DRIP[z]=[];
for(v=0;v<4;v++){var tl=tintS('tile'+v,mulc(c2,2.1)),tq=tl.getContext('2d');tq.globalCompositeOperation='source-over';tq.globalAlpha=0.55;tq.fillStyle=c2;tq.fillRect(0,0,tl.width,tl.height);TA[z][v]=tl}
for(v=0;v<2;v++){CAP[z][v]=tintS((z<3?'capg':'caps')+v,mulc(c3,1.15));DRIP[z][v]=tintS('drip'+v,mulc(c3,0.75))}
PLK[z]=tintS('plank',mulc(c3,0.85));
ARC[z]=tintI('arches',mulc(c2,1.9));
FAR[z]=tintI(z===0?'mount':'rocks',mulc(ZC[z][1],1.2));
HNG[z]=tintI('hang',mulc(c2,1.35));
ACH[z]=tintI('chain',mulc(ZC[z][1],1.9))}
MID=tintI('rocks',mulc(ZC[0][2],1.35))}
function artLoad(done){
var keys=Object.keys(ARTD),left=keys.length;
keys.forEach(function(key){
var im=new Image();AIM[key]=im;
im.onload=im.onerror=function(){
left--;
if(left===0){
ATL=AIM.atlas;
if(ATL.width){AOK=1;ATW=tint(ATL,0,0,ATL.width,ATL.height,'#fff','source-atop');buildArt()}
done()}};
im.src=ARTD[key]})}
function strip(cv,spd,y,h){
var x=-(((camx*spd)%640)+640)%640;
if(!AOK){return}
for(;x<W;x+=640){X.drawImage(cv,x,y,640,h)}}
function icon(t,x,y,s){
X.save();X.translate(x,y);X.scale(s,s);
spr(AN.item[ITM[t]],0,0);
X.restore()}
var TA=[],FGC=null,SHC=null;
function hx(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function buildTex(){
var z,v,i,j,c,k,r,g,b,cv,q,bx,by,off,bw,sd,n;
TA.length=0;
for(z=0;z<6;z++){
c=hx(ZC[z][2]);var hi=hx(ZC[z][3]);TA[z]=[];
for(v=0;v<4;v++){
cv=document.createElement('canvas');cv.width=T;cv.height=T;q=cv.getContext('2d');
q.fillStyle=ZC[z][2];q.fillRect(0,0,T,T);
for(j=0;j<2;j++){
off=(j+v)%2?8:0;
for(i=-1;i<3;i++){
sd=hsh(z*977+v*131+j*17+i*7);
bx=i*16+off;by=j*16;
n=(sd-0.5)*22;
q.fillStyle='rgb('+Math.max(0,Math.min(255,c[0]+n))+','+Math.max(0,Math.min(255,c[1]+n))+','+Math.max(0,Math.min(255,c[2]+n))+')';
q.fillRect(bx+1,by+1,14,14);
q.fillStyle='rgba(255,255,255,0.06)';q.fillRect(bx+1,by+1,14,2);
q.fillStyle='rgba(0,0,0,0.18)';q.fillRect(bx+1,by+13,14,2);q.fillRect(bx+13,by+1,2,14)}}
q.fillStyle='rgba(0,0,0,0.38)';
for(j=0;j<3;j++){q.fillRect(0,j*16,T,1)}
for(k=0;k<14;k++){
r=hsh(z*53+v*29+k*7);g=hsh(z*31+v*13+k*11);
q.fillStyle=k%3===0?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.12)';
q.fillRect(Math.floor(r*30),Math.floor(g*30),1+(k&1),1+(k&1))}
if(v===1){q.strokeStyle='rgba(0,0,0,0.35)';q.lineWidth=1;q.beginPath();q.moveTo(6,4);q.lineTo(10,12);q.lineTo(8,18);q.lineTo(13,27);q.stroke()}
if(v===2&&z>0){q.fillStyle='rgba('+hi[0]+','+hi[1]+','+hi[2]+',0.14)';q.fillRect(2,24,12,5);q.fillRect(6,21,6,4)}
TA[z].push(cv)}}
FGC=document.createElement('canvas');FGC.width=512;FGC.height=96;q=FGC.getContext('2d');
g=q.createLinearGradient(0,0,0,96);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.5,'rgba(255,255,255,0.5)');g.addColorStop(1,'rgba(255,255,255,0)');
q.fillStyle=g;
for(i=0;i<9;i++){q.beginPath();q.ellipse(40+i*60+hsh(i*5)*30,48,70+hsh(i*3)*50,14+hsh(i*9)*22,0,0,6.2832);q.fill()}
SHC=document.createElement('canvas');SHC.width=64;SHC.height=256;q=SHC.getContext('2d');
g=q.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,255,255,0.55)');g.addColorStop(1,'rgba(255,255,255,0)');
q.fillStyle=g;q.beginPath();q.moveTo(20,0);q.lineTo(44,0);q.lineTo(64,256);q.lineTo(0,256);q.fill();
buildArt()}
function buildBG(){
BG.length=0;
for(var i=0;i<6;i++){var g=X.createLinearGradient(0,0,0,WH);g.addColorStop(0,ZC[i][0]);g.addColorStop(1,ZC[i][1]);BG.push(g)}
vg=X.createRadialGradient(0,0,170,0,0,620);
vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(8,10,30,0.42)')}

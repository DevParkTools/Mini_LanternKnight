var dashRb=new DPFx.Ribbon(16);
function stink(a){
if(!DPFx.ok){return}
for(var i=0;i<4;i++){
var w=W*0.42+(i%3)*90,sp2=W+w,x=((i*W*0.37+tm*(0.16+i*0.07)-camx*(0.35+i*0.1))%sp2+sp2)%sp2-w;
X.globalAlpha=a*(0.75+0.25*Math.sin(tm*0.011+i*2));
X.drawImage(DPFx.cloud(i,'#d9f59a','#4c7a4a'),x,WH-w*0.3-(i%2)*46+Math.sin(tm*0.009+i)*8,w,w*0.47)}
X.globalAlpha=1}
function drawP(){
var cx=P.x+P.w/2,cy=P.y+P.h/2+(P.sit?8:0),fy=P.y+P.h,sx=1,sy=1,n;
if(P.dt>0){sx=1.12;sy=0.9}else if(!P.g&&P.vy<-2){sx=0.95;sy=1.07}else if(!P.g&&P.vy>6){sx=0.95;sy=1.05}
if(P.dt>0){n='p_dash'}else if(P.sit){n='p_sit'}else if(!P.g){n=P.vy<0?'p_jump':'p_fall'}else if(P.at>0&&P.ad===0){n='p_atk'}else if(Math.abs(P.vx)>0.6){n=AN.run[(tm>>2)%6]}else{n=AN.idle[(tm>>5)&1]}
glow(cx+P.f*7,fy-9,26,0,0.2);
X.save();
X.translate(cx,fy);X.scale(sx,sy);if(P.at>0&&P.ad===0){X.rotate(P.f*0.12*Math.min(1,P.at/(P.am*0.6)))}
X.scale(1.2,1.2);
spr(n,0,0,P.f<0);
X.restore();
if(P.fo){X.strokeStyle='rgba(160,255,255,'+(0.3+P.fc/100)+')';X.lineWidth=2;X.beginPath();X.arc(cx,cy,20+P.fc/4,0,6.2832);X.stroke();glow(cx,cy,40+P.fc/3,1,0.25+P.fc/200)}
dashRb.push(cx,cy,P.dt>0?1:0);dashRb.draw(X,22,'#bfe6ff',0.6);
if(P.xc>8){glow(cx,cy,24+Math.min(P.xc,26)*1.4,1,P.xc>=26?0.55:0.2+P.xc/90)}}
function crs(R,th,ct){
var ta=0.95,tx=R*Math.cos(ta),ty=R*Math.sin(ta);
X.beginPath();X.arc(0,0,R,-ta,ta);X.quadraticCurveTo(R*ct,0,tx,-ty);X.closePath()}
function drawSw(){
var ap=1-P.at/P.am,L=(eq[2]?64:50)*(P.cs===1?1.7:P.cs===2?1.2:1),al=ap<0.28?1:Math.max(0,1-(ap-0.28)/0.72),sc2=0.62+0.38*Math.min(1,ap*3.2),tl=(P.aid&1)?0.3:-0.3,sw=(ap-0.5)*0.45*((P.aid&1)?1:-1);
X.save();X.translate(P.x+P.w/2,P.y+14);
if(P.ad===0){X.scale(P.f,1)}else if(P.ad===1){X.rotate(-1.5708)}else{X.rotate(1.5708)}
X.translate(P.ad===0?4:0,0);X.rotate(tl+sw);X.scale(sc2,sc2*0.92);X.translate(-L*0.4,0);
X.globalAlpha=al*0.35;X.fillStyle='#bfe6ff';crs(L*1.14,0.95,0.6);X.fill();
X.globalAlpha=al*0.9;X.fillStyle='#e9f6ff';crs(L,0.95,0.7);X.fill();
X.globalAlpha=al;X.fillStyle='#ffffff';X.save();X.translate(L*0.08,0);crs(L*0.92,0.95,0.86);X.fill();X.restore();
X.globalAlpha=al*0.7;X.strokeStyle='#ffffff';X.lineWidth=2;X.beginPath();X.arc(0,0,L,-0.62,0.62);X.stroke();
X.restore();X.globalAlpha=1;
glow(P.x+P.w/2+(P.ad===0?P.f*L*0.5:0),P.y+14+(P.ad===1?-L*0.5:P.ad===2?L*0.5:0),L*1.1,1,al*0.35)}
function drawDive(){
var cx=P.x+P.w/2;
if(P.dv){X.fillStyle='rgba(190,230,255,0.5)';X.beginPath();X.moveTo(cx-9,P.y+8);X.lineTo(cx,P.y-48);X.lineTo(cx+9,P.y+8);X.fill();glow(cx,P.y+P.h,36,1,0.45)}
else{var ap=1-P.at/P.am;X.globalAlpha=Math.max(0,1-ap);X.fillStyle='#e9f6ff';X.beginPath();X.ellipse(cx,P.y+P.h-2,90*(0.4+ap),14,0,0,6.2832);X.fill();X.globalAlpha=1;glow(cx,P.y+P.h,100,1,0.4*Math.max(0,1-ap))}}
function drawNPC(i){
var o=NP[i],cx=o.x*T+16,gy=GH[o.x]*T;
X.fillStyle='rgba(0,0,0,0.3)';X.beginPath();X.ellipse(cx,gy,14,3,0,0,6.2832);X.fill();
if(i===0){glow(cx+(P.x+P.w/2>cx?10:-10),gy-30,30,0,0.3)}
X.save();X.translate(cx,gy);X.scale(1.18,1.18);spr(AN.npc[i===0?0:1][((tm>>5)+i)&1],0,0,P.x+P.w/2<cx);X.restore()}
function drawE(o){
var cx=o.x+o.w/2,cy=o.y+o.h/2,f=o.fl>0,t=o.t,fr,flip,img;
if(t===5){
if(o.wv){X.fillStyle='rgba(255,170,100,0.85)';X.beginPath();X.moveTo(o.x+(o.vx>0?0:o.w),o.y+o.h);X.quadraticCurveTo(o.x+o.w/2,o.y-6,o.x+(o.vx>0?o.w:0),o.y+o.h);X.fill()}
else{glow(cx,cy,16,2,0.7);X.fillStyle=o.gy?'#9d6':'#fa6';X.beginPath();X.arc(cx,cy,5,0,6.2832);X.fill()}
return}
if(t===3){spr('stal',cx,o.y);return}
if(t===13){
if(o.st===3){return}
spr('stal',cx+(o.st===1?(Math.random()-0.5)*3:0),o.y);return}
if(t===14){
X.strokeStyle='rgba(120,130,145,0.35)';X.lineWidth=2;X.beginPath();X.moveTo(o.bx-5*T+14,o.y+14);X.lineTo(o.bx+5*T+14,o.y+14);X.stroke();
X.save();X.translate(cx,cy);X.rotate(tm*0.3);spr('saw',0,0);X.restore();
return}
flip=o.d<0;
if(t===2){fr=o.st===1?1:0}else if(t===12){fr=o.st===1?2:(tm>>4)&1}else if(t===10){fr=o.stt>0?1:0}else if(t===1||t===7||t===9){fr=(tm>>2)&1}else{fr=((tm>>3)+(o.bx>>5))&1}
img=(f||(t===9&&o.stt>0&&((tm>>1)&1)))&&ATW?ATW:ATL;
if(t===9){glow(cx,cy+4,o.stt>0?20+(36-o.stt)*1.6:22,2,o.stt>0?0.6:0.3)}
else if(t===11){glow(cx,cy,30,1,0.5)}
else if(t===2&&o.st===1){glow(cx,cy,36,2,0.5)}
else if(t===4&&o.cd<18){glow(cx+(flip?-8:8),cy,24,2,0.6)}
else if(t===7&&o.cd<20){glow(cx+(flip?-6:6),cy,26,2,0.6)}
else if(t===12&&o.st===1){glow(cx,cy,60,2,0.5)}
if(t===11){X.globalAlpha=0.9}
X.save();X.translate(cx,o.y+o.h);X.scale(1.18,1.18);X.translate(-cx,-o.y-o.h);
if(t===6&&!o.g){X.save();X.translate(cx,cy);X.scale(0.92,1.12);spr(AN.e[t][fr],0,0,flip,img);X.restore()}
else{spr(AN.e[t][fr],cx,cy+EOY[t],flip,img)}
X.restore();
X.globalAlpha=1;
if(o.mx&&o.hp<o.mx){X.fillStyle='rgba(0,0,0,0.75)';X.fillRect(o.x-2,o.y-11,o.w+4,6);X.fillStyle='#e65';X.fillRect(o.x,o.y-10,o.w*Math.max(0,o.hp)/o.mx,4)}}
function drawBoss(){
var cx=B.x+B.w/2,cy=B.y+B.h/2,f=B.fl>0,p2=B.hp<B.mx/2?1:0,wv=Math.sin(tm*0.08)*7;
X.save();X.translate(cx,cy);
glow(0,0,p2?120:90,2,p2?0.5:0.3);
if(B.st===1||B.st===5){X.strokeStyle='rgba(255,90,90,'+Math.max(0.1,0.9-B.t/40)+')';X.lineWidth=3;X.beginPath();X.arc(0,0,20+Math.abs(B.t%40)*1.6,0,6.2832);X.stroke()}
spr(AN.boss[p2][(tm>>3)&1],0,Math.sin(tm*0.06)*1.5,B.f<0,f&&ATW?ATW:ATL);
X.scale(B.f,1);
X.translate(B.w/2+6,6);X.rotate(B.st===2?-0.9:B.st===1?-1.3+(22-B.t)*0.02:0.5+wv*0.01);
spr('sword',0,0,0,f&&ATW?ATW:ATL);
X.restore()}
function chains(spd,sp,seed,cv){
var off=camx*spd,i0=Math.floor(off/sp),xo=i0*sp-off,n=Math.ceil(W/sp)+2,i,hh;
for(i=-1;i<n;i++){
hh=hsh(i0+i+seed);if(hh<0.45){continue}
X.drawImage(cv,xo+i*sp+hh*sp*0.5-9,60+hh*150-242,18,252)}}
function drawBG(){
var ct=clamp(Math.floor((camx+W/2)/T),0,MW-1);
var zl=ZO[Math.max(0,ct-6)],zr=ZO[Math.min(MW-1,ct+6)],z=ZO[ct],i;
X.fillStyle=BG[zl];X.fillRect(0,0,W,WH);
if(zl!==zr){X.globalAlpha=clamp((ct-(ZS[zr]-6))/12,0,1);X.fillStyle=BG[zr];X.fillRect(0,0,W,WH);X.globalAlpha=1}
var zc=ZC[z];
if(z===0){X.fillStyle='#dfe8f0';X.beginPath();X.arc(W*0.82-camx*0.03,MY,26,0,6.2832);X.fill();X.fillStyle='rgba(255,255,255,0.05)';X.beginPath();X.arc(W*0.82-camx*0.03,MY,60,0,6.2832);X.fill()}
if(z>=6){
for(i=0;i<3;i++){X.fillStyle='rgba(140,255,220,'+(0.05+Math.sin(tm*0.01+i)*0.02)+')';X.fillRect(0,40+i*50-camy*0.05,W,28)}}
var oy=camy*0.063,top=WH*0.62-170-oy;
strip(FAR[z],0.18,top,WH-top+8);
if(z===0){top=WH*0.78-150-camy*0.12;strip(MID,0.35,top,WH-top+8)}
else if(AOK){
var ax0=-(((camx*0.3)%560)+560)%560,ay0=WH-330-camy*0.105;
for(;ax0<W;ax0+=560){X.drawImage(ARC[z],ax0,ay0,560,440)}
chains(0.42,140,19,ACH[z])}
if(ZCV[z]){strip(HNG[z],0.3,-12-camy*0.05,150)}
if(z>=1&&z<=3){X.globalAlpha=0.05+Math.sin(tm*0.01)*0.015;for(i=0;i<3;i++){X.drawImage(SHC,((i*340+60-camx*0.12)%(W+200)+W+200)%(W+200)-100,0,120+i*30,WH*0.9)}X.globalAlpha=1}
X.fillStyle='rgba(180,220,255,0.35)';
for(i=0;i<MO.length;i++){
var o=MO[i];
if(z>=6){o.y+=o.s*1.2;if(o.y>WH){o.y=0}}else{o.y-=o.s*0.3;if(o.y<0){o.y=WH}}
X.fillRect(((o.x*W/960-camx*o.s*0.6)%W+W)%W,o.y%WH,o.r,o.r)}}
function drawWorld(){
var c0=Math.max(0,Math.floor(camx/T)),c1=Math.min(MW-1,Math.floor((camx+W)/T)+1),r0=Math.max(0,Math.floor(camy/T)),r1=Math.min(MH-1,Math.floor((camy+WH)/T)+1),i,j,o;
for(i=c0;i<=c1;i++){
var zi=ZO[i],zc=ZC[zi];
for(j=r0;j<=r1;j++){
var gv=G[j*MW+i];
if(!gv||(CY0<0&&j===0&&zi===0&&G[MW+i]!==1)){continue}
var x0=i*T,y0=j*T;
if(gv===1||gv===5){
var hh=hsh(i*131+j*7919);
X.drawImage(TA[zi][(hh*4)|0],x0,y0,T,T);
if(gv===5){X.fillStyle='rgba(80,200,120,0.4)';X.fillRect(x0,y0,T,T);X.fillStyle='rgba(170,255,190,0.55)';X.fillRect(x0+4,y0+((tm>>1)+i*7+j*5)%T,T-8,3)}
var up=sol(i,j-1);
if(up){X.globalAlpha=clamp(0.04+(j-GH[i])*0.05,0,0.5);X.fillStyle='#000';X.fillRect(x0,y0,T,T);X.globalAlpha=1}
if(!up&&AOK){
var cv=CAP[zi][(hh*2)|0],cm=ARTP[zi<3?((hh*2)<1?'capg0':'capg1'):((hh*2)<1?'caps0':'caps1')];X.drawImage(cv,x0-cm[4],y0-cm[5],cv.width/2,cv.height/2);
if(zi===5&&hh>0.78){spr('crystal',x0+16,y0);glow(x0+16,y0-10,24,3,0.35)}}
if(!sol(i,j+1)&&j+1<MH){X.fillStyle='rgba(0,0,0,0.35)';X.fillRect(x0,y0+T-3,T,3)}
if(!sol(i,j+1)&&j+1<MH&&hh>0.55&&AOK){var dv=DRIP[zi][(hh*97|0)&1];X.drawImage(dv,x0+16-dv.width/4,y0+T-2,dv.width/2,dv.height/2*(0.4+(hh-0.55)*1.3))}
if(!sol(i-1,j)){X.fillStyle='rgba(255,255,255,0.07)';X.fillRect(x0,y0,2,T)}
if(!sol(i+1,j)){X.fillStyle='rgba(0,0,0,0.25)';X.fillRect(x0+T-2,y0,2,T)}}
else if(gv===2){
if(AOK){var pl=PLK[zi],pm0=ARTP.plank;X.drawImage(pl,x0-pm0[4],y0-pm0[5],pl.width/2,pl.height/2)}}
else if(gv===3){spr('spikes',x0,y0+T)}}
if(zi>0&&G[i]===1){for(j=Math.floor(camy/T);j<0;j++){X.drawImage(TA[zi][(hsh(i*131+(j+99)*7919)*4)|0],i*T,j*T,T,T);X.fillStyle='rgba(0,0,0,0.5)';X.fillRect(i*T,j*T,T,T)}}
for(j=MH;j*T<camy+WH;j++){if(G[(MH-1)*MW+i]===1){X.drawImage(TA[zi][(hsh(i*131+j*7919)*4)|0],i*T,j*T,T,T);X.fillStyle='rgba(0,0,0,0.5)';X.fillRect(i*T,j*T,T,T)}}}
for(i=0;i<BN.length;i++){
if(BN[i]*T<camx-80||BN[i]*T>camx+W+80){continue}
var by=GH[BN[i]]*T,bx=BN[i]*T;
spr('bench',bx+16,by);glow(bx+16,by-14,24,1,0.22);
glow(bx+16,by-16,26,1,0.2+Math.sin(tm*0.06+i)*0.06)}
for(i=0;i<4;i++){
var lx=(11+i*6)*T+16,ly=GH[11+i*6]*T;
spr('lamp',lx,ly);
glow(lx,ly-62,46,0,0.3+Math.sin(tm*0.07+i)*0.05)}
if(camx<110*T){
var gh0=GH[60]*T;
for(i=0;i<2;i++){var hxx=(50+i*28)*T;spr(i?'house1':'house0',hxx,gh0);glow(hxx+21,gh0-51,34,0,0.3);glow(hxx+75,gh0-51,34,0,0.3)}
spr('sign',84*T,gh0);txt('하수구 ▶',84*T+24,gh0-57,12,'#ffe9c4')}
for(i=0;i<NP.length;i++){if(NP[i].v){drawNPC(i)}}
for(i=0;i<PU.length;i++){
o=PU[i];
if(!o.g){
var px0=o.x*T+16,gy=(o.r||GH[o.x])*T,py0=gy-32+Math.sin(tm*0.05)*4;
glow(px0,py0,44,o.t>2?0:1,0.4+Math.sin(tm*0.1)*0.15);
spr('pedestal',px0,gy);
icon(o.t,px0,py0,0.42);
if(st!==8&&Math.abs(P.x+P.w/2-px0)<170){txt(o.n,px0,py0-36,14,'#fff')}}}
for(i=0;i<gc;i++){
if(GX[i]<camx-20||GX[i]>camx+W+20||(GLF[i]<120&&(tm&4)))continue;
spr('coin',GX[i],GY[i])}
for(i=0;i<E.length;i++){
o=E[i];
if(o.x<camx-120||o.x>camx+W+120){continue}
drawE(o)}
drawFx();
if(B.act&&B.hp>0){drawBoss()}else if(st===6&&sT<110&&B.act){X.globalAlpha=1-sT/110;drawBoss();X.globalAlpha=1}
if(Duel.on){drawFoe()}
if(st!==2&&!(P.inv>0&&((tm>>2)&1))){drawP()}
if(P.at>0&&st===1){if(P.ad===3){drawDive()}else{drawSw()}}
for(i=0;i<FB.length;i++){glow(FB[i].x+14,FB[i].y+10,26,1,0.8);X.fillStyle='#bff';X.beginPath();X.ellipse(FB[i].x+14,FB[i].y+10,14,9,0,0,6.2832);X.fill()}
for(i=0;i<pc;i++){X.globalAlpha=Math.min(1,PLF[i]/30);X.fillStyle=PCOL[PCI[i]];X.fillRect(PX[i],PY[i],3,3)}
X.globalAlpha=1;
var nn=near(NP,60);
if(st===1&&nn>=0){txt(NP[nn].n,NP[nn].x*T+16,GH[NP[nn].x]*T-66,13,'#9fd');txt('↑ 대화',NP[nn].x*T+16,GH[NP[nn].x]*T-50,13,'#fff')}
else if(st===1&&P.g&&near(BNO,50)>=0&&!P.sit){txt('↑ 앉기',P.x+9,P.y-34,13,'#fff')}
else if(st===1&&P.sit){txt('I : 비법 변경',P.x+9,P.y-34,13,'#9ff')}
if(tt>0){txt(th,P.x+9,P.y-52,14,'rgba(200,180,255,'+Math.min(1,tt/40)+')')}}
function drawHUD(){
var i,hx=22+sal;
X.save();X.translate(0,sat);
var vcx=hx+34,vcy=54,vr=30;
X.save();
X.beginPath();X.arc(vcx,vcy,vr-2,0,6.2832);X.clip();
X.fillStyle='#070d14';X.fillRect(vcx-vr,vcy-vr,vr*2,vr*2);
var ly=vcy+vr-6-P.soul/99*(vr*2-12);
X.fillStyle=P.soul>=33?'#eefaff':'#a9c9d8';
X.beginPath();X.moveTo(vcx-vr,vcy+vr);X.lineTo(vcx-vr,ly);
for(var wx=vcx-vr;wx<=vcx+vr;wx+=5){X.lineTo(wx,ly+Math.sin(tm*0.1+wx*0.3)*2)}
X.lineTo(vcx+vr,vcy+vr);X.fill();
X.fillStyle='rgba(255,255,255,0.18)';X.beginPath();X.ellipse(vcx-10,vcy-12,6,12,0.6,0,6.2832);X.fill();
X.restore();
spr('vessel',vcx,vcy);
for(i=0;i<mh;i++){
X.save();X.translate(hx+84+i*28,vcy-18);if(i===hpShow-1&&hpFx>0){var hs2=1+hpFx*0.025;X.scale(hs2,hs2)}
spr(i<hpShow?'mask1':'mask0',0,0);
if(i===hpShow-1&&hpFx>0){X.strokeStyle='rgba(190,240,255,'+hpFx/24+')';X.lineWidth=2;X.beginPath();X.arc(0,0,14+(24-hpFx)*0.8,0,6.2832);X.stroke()}
X.restore()}
X.save();X.translate(hx+92,vcy+34);
X.scale(1.25,1.25);spr('coin',0,0);
X.restore();
txt(''+geo,hx+106,vcy+40,16,'#f2f7f9','left');
if(ng){txt((ng+1)+'회차',hx+92,vcy+58,12,'#ffd070','left')}
if(mapOK){
var mx=W-134-sar,msx=clamp(P.x/T*3-60,0,MW*3-120),msy=clamp(P.y/T*3-25,0,MH*3-51);
X.fillStyle='rgba(0,0,0,0.6)';X.fillRect(mx-2,10,124,55);
X.drawImage(mapC,msx,msy,120,51,mx,12,120,51);
X.fillStyle=(tm>>4)&1?'#fff':'#f66';X.fillRect(mx+P.x/T*3-msx-1,12+P.y/T*3-msy-1,3,3)}
X.restore();
var ax=24+sal,ay=FH-26;
if(hasDash){icon(0,ax,ay,0.3);ax+=34}
if(hasDbl){icon(1,ax,ay,0.3);ax+=34}
if(hasWall){icon(2,ax,ay,0.3)}
if(B.act&&B.hp>0){
var bw=Math.min(400,W-60),bx=W/2-bw/2-12,by=FH-(W<700?104:68);
X.fillStyle='rgba(0,0,0,0.65)';X.fillRect(bx,by,bw+24,36);
X.strokeStyle='rgba(232,242,245,0.7)';X.lineWidth=1;X.strokeRect(bx,by,bw+24,36);
txt(BNM[bk],W/2,by+16,14,'#e8f2f5');
X.fillStyle='#2a1218';X.fillRect(bx+12,by+24,bw,8);
X.fillStyle=B.fl>0?'#fff':'#d44';X.fillRect(bx+12,by+24,bw*B.hp/B.mx,8);X.fillStyle='rgba(255,255,255,0.5)';X.fillRect(bx+12+bw/2-1,by+22,2,12)}
if(bt>0&&!Duel.on){
var ba=Math.max(0,Math.min(1,bt/40,(150-bt)/20)),by2=Math.round(WH*(por?0.2:0.28));
txt(bn,W/2,by2,30,'rgba(232,242,245,'+ba+')');
X.fillStyle='rgba(232,242,245,'+ba*0.6+')';X.fillRect(W/2-130,by2+16,260,1);X.fillRect(W/2-4,by2+13,8,7)}}
function drawTouch(){
if(!tc){return}
for(var i=0;i<TB.length;i++){
var b=TB[i];
if(!bvis(b)){continue}
X.globalAlpha=(b.n>0?0.55:0.24)*OP.po;
X.fillStyle='#cfe6f2';X.beginPath();X.arc(b.x,b.y,b.r,0,6.2832);X.fill();
X.globalAlpha=0.7*OP.po;X.strokeStyle='#e8f2f5';X.lineWidth=2;X.stroke();
X.globalAlpha=OP.po;
txt(b.l,b.x,b.y+5,b.r>=34?16:12,'#fff');X.globalAlpha=1}}
function drawTitleBG(){
var WH=H,i,im=AIM.title;
X.fillStyle='#04070c';X.fillRect(0,0,W,WH);
if(AOK){var k=Math.max(W/1280,WH/720)*1.02;if(W<WH){im=AIM.titlep;k=Math.max(W/720,WH/1400);X.drawImage(im,(W-720*k)/2,WH-1400*k,720*k,1400*k)}else{X.drawImage(im,(W-1280*k)/2,(WH-720*k)/2,1280*k,720*k)}}
glow(W/2,WH*0.3,Math.min(W,WH)*0.6,1,0.08+Math.sin(tm*0.02)*0.03);
X.fillStyle='rgba(180,220,255,0.35)';
for(i=0;i<MO.length;i++){var o=MO[i];o.y-=o.s*0.3;if(o.y<0){o.y=WH}X.fillRect(((o.x*W/960-tm*o.s*0.4)%W+W)%W,o.y%WH,o.r,o.r)}
X.globalAlpha=0.13;var fo=(tm*0.3)%512,fy=WH-130;
X.drawImage(FGC,-fo,fy,512,96);X.drawImage(FGC,512-fo,fy,512,96);X.drawImage(FGC,1024-fo,fy,512,96);
X.drawImage(FGC,-fo*1.4,fy+50,640,80);X.drawImage(FGC,640-fo*1.4,fy+50,640,80);X.drawImage(FGC,1280-fo*1.4,fy+50,640,80);
X.globalAlpha=1;
var v=X.createRadialGradient(W/2,WH*0.42,Math.min(W,WH)*0.25,W/2,WH*0.42,Math.max(W,WH)*0.75);
v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,12,40,0.3)');X.fillStyle=v;X.fillRect(0,0,W,WH)}
function draw(){
X.setTransform(sc,0,0,sc,0,0);
X.fillStyle='#05080d';X.fillRect(0,0,W,H);
var i;
X.save();
if(WH<H&&st!==0){X.beginPath();X.rect(0,0,W,WH);X.clip()}
if(st===0){drawTitleBG()}else{
drawBG();
var sx=shake>4?(Math.random()-0.5)*shake*0.3:0,sy=shake>4?(Math.random()-0.5)*shake*0.3:0;
X.save();
X.translate(-Math.floor(camx)+sx,-Math.floor(camy)+sy);
drawWorld();
X.restore();
X.save();
X.translate(P.x+P.w/2-Math.floor(camx),P.y+P.h/2-Math.floor(camy));
X.fillStyle=vg;X.fillRect(-W,-H,W*2,H*2);
X.restore()}
if(ZO[clamp(Math.floor((camx+W/2)/T),0,MW-1)]>=1){X.globalAlpha=0.09;var fo=(tm*0.25+camx*0.5)%512;X.drawImage(FGC,-fo,WH-110,512,96);X.drawImage(FGC,512-fo,WH-110,512,96);if(W>1000){X.drawImage(FGC,1024-fo,WH-110,512,96)}X.drawImage(FGC,-fo*1.3,WH-60,640,70);X.drawImage(FGC,640-fo*1.3,WH-60,640,70);X.globalAlpha=1}
if(st===0){stink(0.2)}else{if(ZO[clamp(Math.floor((camx+W/2)/T),0,MW-1)]>=1){stink(0.13)}else{DPFx.flare(X,W*0.82-camx*0.03,MY,W,WH,Math.min(W,WH)*0.2,0.32)}}
if(hf>0){X.fillStyle='rgba(160,10,10,'+hf/100+')';X.fillRect(0,0,W,WH)}
X.restore();
if(WH<H&&st!==0){X.fillStyle='#070c14';X.fillRect(0,WH,W,H-WH);X.fillStyle='rgba(232,242,245,0.15)';X.fillRect(0,WH,W,1)}
if(st!==0){drawHUD()}
if(st===3){
var dw=W-60;
X.fillStyle='rgba(5,8,13,0.9)';X.fillRect(30,FH-170,dw,140);
X.fillStyle='rgba(232,242,245,0.5)';X.fillRect(30,FH-170,dw,1);X.fillRect(30,FH-31,dw,1);
txt('◆ '+NP[dn].n+' ◆',W/2,FH-146,16,'#9fd');
var lines=wrapT(dl[di],dw-40),rem=Math.floor(dc);
for(i=0;i<lines.length;i++){
var sl=lines[i].slice(0,Math.max(0,rem));rem-=lines[i].length;
txt(sl,W/2,FH-112+i*26,19,'#e8f2f5')}
if(dc>=dl[di].length){txt('▼',W-52,FH-44,14,'#9bb8c8')}
if(sh){txt('공병 '+geo+'  ·  다음 강화: '+(nd>=4?'최대':[30,70,120][nd-1]+' 공병')+'  ·  공격력 '+nd,W/2,FH-184,15,'#e8c35a')}}
if(st!==1&&st!==3&&st!==0&&st!==2&&st!==6){X.fillStyle=st===8?'rgba(0,0,0,'+0.88*Math.min(1,sT/30)+')':'rgba(0,0,0,0.86)';X.fillRect(0,0,W,H)}
X.save();X.translate(0,oyo);
if(st===4){
txt('일시정지',W/2,110,34,'#e8f2f5');
X.fillStyle='rgba(232,242,245,0.5)';X.fillRect(W/2-140,126,280,1);
if(cs){
var ks=CKS;
for(i=0;i<ks.length;i++){txt(ks[i],W/2,170+i*30,Math.min(18,W/26),'#9bb8c8')}}
else{
var pi=['게임으로 돌아가기','설정','조작법 보기','타이틀로'];
for(i=0;i<4;i++){txt((i===pm?'◆ ':'')+pi[i],W/2,190+i*46,24,i===pm?'#fff':'#7f95a4')}
txt('↑↓ 선택 · Z 확인 · Esc 닫기',W/2,440,14,'#6a8090')}}
if(st===5){
txt('하수구 지도',W/2,90,30,'#e8f2f5');
var s2=(W-60)/(MW/2),rh=MH*s2,half=MW*1.5,r,ry;
for(r=0;r<2;r++){
ry=120+r*(rh+30);
X.drawImage(mapC,r*half,0,half,MH*3,30,ry,half/3*s2,rh)}
X.fillStyle='#9ff';
for(i=0;i<BN.length;i++){
if(EX[Math.floor(GH[BN[i]]/4)*CW+Math.floor(BN[i]/4)]){
r=BN[i]>=MW/2?1:0;
X.fillRect(30+(BN[i]-r*MW/2)*s2-2,120+r*(rh+30)+GH[BN[i]]*s2-6,5,5)}}
var pr=P.x/T>=MW/2?1:0;
X.fillStyle=(tm>>4)&1?'#fff':'#f66';
X.fillRect(30+(P.x/T-pr*MW/2)*s2-3,120+pr*(rh+30)+P.y/T*s2-3,6,6);
txt('청록 점: 평상   Tab: 닫기',W/2,120+2*(rh+30)+10,15,'#9bb8c8')}
if(st===8&&pk){
var ma=Math.min(1,sT/30);
glow(W/2,230,150+Math.sin(tm*0.05)*10,1,0.25*ma);
icon(pk.t,W/2,230,1.2*Math.min(1,0.5+sT/30));
txt(pk.n,W/2,360,Math.min(34,W/14),'rgba(232,242,245,'+ma+')');
var pl2=wrapT(pk.d,W-60),pj;
for(pj=0;pj<pl2.length;pj++){txt(pl2[pj],W/2,402+pj*26,18,'rgba(155,184,200,'+ma+')')}
txt(pk.t<3?'조작: '+['C 키','공중에서 Z 키 한 번 더','벽에 붙은 채 Z 키'][pk.t]:(pk.t===8?'Tab 키로 지도 열기':pk.t===9?'최대 체력 +1':pk.t===10?'공병 +'+pk.v:'평상에서 I 키로 착용할 수 있다'),W/2,402+pl2.length*26+14,16,'#9fd');
if(sT>45){txt('Z 키로 계속',W/2,Math.max(480,402+pl2.length*26+56),15,'#e8f2f5')}}
if(st===7){
txt('비법 (평상)',W/2,100,34,'#e8f2f5');
txt('칸 '+nUsed()+' / 3',W/2,138,18,'#9ff');
var ab=[hasDash,hasDbl,hasWall],spc=Math.min(150,(W-40)/5),bs=spc*0.72;
for(i=0;i<3;i++){if(ab[i]){icon(i,W/2-100+i*100,505,0.35)}}
for(i=0;i<5;i++){
var bx2=W/2-spc*2.5+i*spc+(spc-bs)/2;
X.strokeStyle=i===sel?'#fff':'#4a5a66';X.lineWidth=i===sel?3:1;X.strokeRect(bx2,190,bs,bs);
X.fillStyle=ow[i]?(eq[i]?'#9ff':'#8a9aa8'):'#222c36';X.beginPath();X.arc(bx2+bs/2,190+bs/2,bs*0.24,0,6.2832);X.fill();
txt(ow[i]?CHN[i]:'???',bx2+bs/2,190+bs+24,Math.min(16,spc/7),'#e8f2f5');
if(eq[i]){txt('장착',bx2+bs/2,180,14,'#9ff')}}
txt(ow[sel]?CHD[sel]:'아직 발견하지 못했다',W/2,190+bs+70,18,'#9bb8c8');
txt('← → 선택 · Z 장착/해제 · I 닫기',W/2,190+bs+110,15,'#9bb8c8')}
if(st===2){
X.restore();X.fillStyle='rgba(0,0,0,'+Math.min(0.8,sT/60)+')';X.fillRect(0,0,W,H);X.save();X.translate(0,oyo);
txt('냄새에 기절했다…',W/2,260,44,'#e8f2f5');
if(sT>50){txt(tc?'마지막 평상에서 다시 시작':'아무 키나 눌러 마지막 평상에서 재시작',W/2,320,20,'#9bb8c8')}}
else if(st===6){
X.restore();X.fillStyle='rgba(0,0,0,'+Math.min(0.92,sT/90)+')';X.fillRect(0,0,W,H);X.save();X.translate(0,oyo);
for(i=0;i<EP.length;i++){if(sT>90+i*120){txt(EP[i],W/2,200+i*44,i===3?36:Math.min(22,W/26),'rgba(232,242,245,'+Math.min(1,(sT-90-i*120)/60)+')')}}
if(sT>90+EP.length*120){
var ra=Math.min(1,(sT-90-EP.length*120)/60),ry=200+EP.length*44,pc2=0,ps=ptm/60|0;
for(i=0;i<PU.length;i++){if(PU[i].g){pc2++}}
X.fillStyle='rgba(232,242,245,'+ra*0.5+')';X.fillRect(W/2-120,ry-18,240,1);
txt('플레이 시간  '+((ps/3600)|0)+':'+('0'+(((ps/60)|0)%60)).slice(-2)+':'+('0'+(ps%60)).slice(-2),W/2,ry+8,16,'rgba(232,242,245,'+ra+')');
txt('치운 냄새  '+kil,W/2,ry+34,16,'rgba(232,242,245,'+ra+')');
txt('기절한 횟수  '+dth,W/2,ry+60,16,'rgba(232,242,245,'+ra+')');
txt('수집률  '+Math.round(pc2/PU.length*100)+'%',W/2,ry+86,16,'rgba(232,242,245,'+ra+')');
txt('이어하면 '+(ng+2)+'회차 · 적이 더 단단해진다',W/2,ry+114,14,'rgba(255,208,112,'+ra+')')}
if(sT>700){txt(tc?'타이틀로 돌아가기':'아무 키나 눌러 타이틀로',W/2,H-24-oyo,16,'#9bb8c8')}}
else if(st===0){
X.restore();X.save();X.translate(0,oyo);
var L=tlay(),ty=Math.round(L.cy*0.48),pu=0.5+Math.sin(tm*0.05)*0.5,tw=Math.min(W-60,320);
var ts0=Math.min(72,W/7.4),ty0=por?ty+10:78;
if(tp===0){
txtO('이 냄새',W/2-ts0*0.7,ty0,ts0,'#ffffff');
txtO('어디서 나요',W/2+ts0*0.15,ty0+ts0*1.08,ts0*1.12,'#b8f05a')}
else{txtO('이 냄새 어디서 나요',W/2,Math.max(54,ty),Math.min(40,W/12),'#b8f05a')}
if(tp===0){
if(tcs){
X.fillStyle='rgba(2,4,8,0.9)';X.fillRect(0,0,W,H);
txt('조작법',W/2,110,30,'#e8f2f5');
for(i=0;i<CKS.length;i++){txt(CKS[i],W/2,170+i*30,Math.min(18,W/26),'#9bb8c8')}}
else{
var my=tml();
for(i=0;i<3;i++){
var sl0=i===tmi,lb=TMI[i],yy0=my+i*46;
X.fillStyle='#1c2036';X.fillRect(W/2-124,yy0-27,248,40);X.fillStyle=sl0?'#ffd23c':'#3a4690';X.fillRect(W/2-121,yy0-24,242,34);X.font='bold 20px DP,sans-serif';X.textAlign='center';X.fillStyle=sl0?'#1c2036':'#fff';X.fillText(lb,W/2,yy0);}
txt(tc?'항목을 눌러 선택':'↑↓ 선택  ·  Z 확인',W/2,Math.min(H-40-oyo,my+3*46+20),14,'#e8f2f5')}}
else{
txt('저장 파일 선택',W/2,L.cy-18,17,'#e8f2f5');
for(i=0;i<3;i++){
var yy=L.cy+i*(L.ch+L.gp),sl=i===ts;
X.fillStyle=sl?'rgba(60,90,110,0.85)':'rgba(10,16,24,0.82)';X.fillRect(L.cx,yy,L.cw,L.ch);
X.strokeStyle=sl?'#e8f2f5':'rgba(232,242,245,0.3)';X.lineWidth=sl?2:1;X.strokeRect(L.cx,yy,L.cw,L.ch);
txt('슬롯 '+(i+1),L.cx+16,yy+22,13,sl?'#9fd':'#6a8090','left');
if(tconf&&sl){
txt('이 슬롯을 삭제할까요?',W/2,yy+34,18,'#f2c8c0');
txt(tc?'◀ 삭제          취소 ▶':'Z 삭제  ·  다른 키 취소',W/2,yy+62,14,'#9bb8c8')}
else{
txt(SL1[i],L.cx+16,yy+46,20,SI[i]?'#e8f2f5':'#9bb8c8','left');
txt(SL2[i],L.cx+16,yy+68,13,'#9bb8c8','left');
if(SI[i]){txt('삭제',L.cx+L.cw-34,yy+L.ch/2,14,'#c88')}}}
txt(tc?'슬롯을 눌러 시작  ·  아래를 눌러 뒤로':'↑↓ 선택  ·  Z 시작  ·  X 삭제  ·  Esc 뒤로',W/2,Math.min(H-40-oyo,L.cy+3*(L.ch+L.gp)+22),14,'#7f95a4')}}
X.restore();
if(hintT>0&&st===1&&!tc){X.globalAlpha=Math.min(1,hintT/60);txt('←→ 이동 · Z 점프 · X 공격 · C 대시 · A 분사 · ↑ 대화/평상 · I 비법(평상에서) · Tab 지도 · Esc 정지',W/2,FH-16,Math.min(14,W/46),'#9bb8c8');X.globalAlpha=1}
drawTouch()}

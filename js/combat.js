function hurt(o){
if(P.inv>0||P.dt>0||st!==1){return}
P.hp-=o.dmg||1;P.dv=0;P.inv=70+(eq[3]?40:0);P.kb=12;P.vy=-6;P.pg=1;P.fo=0;P.fc=0;
P.vx=(P.x+P.w/2<o.x+o.w/2?-1:1)*5;
shake=8;hs=6;hf=14;snd('hurt');burst(P.x+P.w/2,P.y+P.h/2,14,0);
if(Duel.on){dBar();if(P.hp<=0){Duel.decide(false)}return}
if(P.hp<=0){st=2;sT=0}}
function hitE(o){
if(P.at>6&&o.lid!==P.aid&&ov(HB.x,HB.y,HB.w,HB.h,o.x,o.y,o.w,o.h)){
if(o!==B&&(o.t===8||o.t===12)&&P.ad!==2&&o.st<2&&P.cs!==1&&P.cs!==3&&((P.x+P.w/2>o.x+o.w/2)===(o.d>0))){o.lid=P.aid;snd('clink');burst(o.x+(o.d>0?o.w:0),o.y+o.h/2,6,7);if(P.ad===0){P.vx=-P.f*3}shake=2;return 0}
o.lid=P.aid;o.hp-=nd*P.dmx;o.fl=6;hs=(P.cs===1||P.cs===3)?6:3;addDN(o.x+o.w/2,o.y,nd*P.dmx,P.dmx>1?1:0);addRing(o.x+o.w/2,o.y+o.h/2,P.dmx>1?34:20,12,0);
P.soul=Math.min(99,P.soul+(eq[1]?17:11));snd('hit');
if(P.ad===2){P.vy=-9;P.pg=1;P.dc=0;P.j2=1;P.da=1}else if(P.ad===0&&o!==B){P.vx=-P.f*3}
if(o!==B){o.kb=12;o.kv=(P.ad===0?P.f:(o.x+o.w/2>P.x+P.w/2?1:-1))*7}
burst(o.x+o.w/2,o.y+o.h/2,8,1);shake=3;return 1}
return 0}
function canAtk(){return P.at<=0&&P.ac<=0&&!P.fo&&!P.sit&&P.dt<=0}
function dashAtk(){P.dt=0;P.kb=6;P.vx=P.f*9;P.vy=0;P.inv=Math.max(P.inv,10);P.am=12;P.at=12;P.ac=18;P.aid++;snd('atk');P.ad=0;P.ab=0;P.cs=2;P.dmx=2;burst(P.x+P.w/2,P.y+P.h/2,8,5)}
function chargeAtk(){P.am=18;P.at=18;P.ac=26;P.aid++;snd('cslash');P.ad=0;P.ab=0;P.cs=1;P.dmx=3;shake=4;P.xc=0;burst(P.x+P.w/2,P.y+P.h/2,16,1)}
function doAtk(){P.cs=0;P.dmx=1;P.am=eq[0]?11:14;P.at=P.am;P.ac=eq[0]?16:24;P.aid++;snd('atk');P.ad=(K.ArrowDown&&!P.g)?2:(K.ArrowUp?1:0);P.ab=0}
function updP(){
if(P.sit){P.vx=0;P.vy=0;P.hp=mh;P.soul=99;if((tm&7)===0){burst(P.x+P.w/2,P.y+P.h,1,1)}return}
var d=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),i;
if(K.KeyA){P.ah++}
if(K.KeyX&&canAtk()&&st===1){if(P.xc<255){P.xc++}if(P.xc===26){snd('chg');burst(P.x+P.w/2,P.y+P.h/2,10,1)}}else if(!K.KeyX){P.xc=0}
if(K.KeyA&&P.ah>=15&&P.g&&P.soul>=33&&P.hp<mh&&P.kb<=0){
P.fo=1;P.fc++;P.vx*=0.5;
if((tm&7)===0){burst(P.x+P.w/2,P.y+4,2,1)}
if(P.fc>=70){P.fc=0;P.soul-=33;P.hp++;hpFx=24;snd('heal');burst(P.x+P.w/2,P.y+10,20,0)}
}else{P.fo=0;P.fc=0}
if(P.kb>0){P.kb--;P.vx*=0.9}
else if(P.dt>0){P.vx=P.f*11;P.vy=0;P.dt--;if((tm&1)===0){burst(P.x+P.w/2,P.y+P.h/2,1,5)}}
else if(P.fo){P.vx=0}
else{var tv=d*4.3;P.vx=P.g?tv:P.vx+(tv-P.vx)*0.45;if(d){P.f=d}}
if(P.dt<=0){P.vy=Math.min(P.vy+(Math.abs(P.vy)<1.2&&K.KeyZ&&!P.g?0.3:0.58),13)}
var wl=0;
if(hasWall&&!P.g&&!P.dv&&P.kb<=0&&P.dt<=0&&P.vy>-2){if(K.ArrowLeft&&hw(P.x-2,P.y,P.w,P.h)){wl=-1}else if(K.ArrowRight&&hw(P.x+2,P.y,P.w,P.h)){wl=1}}
if(wl){P.vy=Math.min(P.vy,2.2);P.f=wl;P.j2=1;P.wc=6;P.wd=wl;if((tm&5)===0){burst(P.x+(wl>0?P.w:0),P.y+P.h*0.6,1,3)}if(!wsT){wsT=1;snd('wall')}}else{wsT=0;if(P.wc>0){P.wc--}}
if(P.g){P.co=6;P.j2=1;P.da=1}else if(P.co>0){P.co--}
if(P.jb>0){
P.jb--;
if((wl||P.wc>0)&&!P.g){var wj=wl||P.wd;P.vy=-11;P.vx=-wj*6;P.kb=7;P.f=-wj;P.jb=0;P.j2=1;P.wc=0;snd('wjmp');burst(P.x+(wj>0?P.w:0),P.y+P.h/2,10,3)}
else if(P.co>0){P.vy=-11.5;P.co=0;P.jb=0;P.g=0;snd('jmp')}
else if(hasDbl&&P.j2){P.vy=-10.5;P.j2=0;P.jb=0;snd('djmp');burst(P.x+P.w/2,P.y+P.h,18,6)}}
if(P.dv){P.vy=15;P.vx=0;P.at=9;P.ad=3;P.cs=3;P.dmx=3;P.am=10;P.ac=20}
if(P.vy>=0||P.g){P.pg=0}
if(!K.KeyZ&&P.vy<-3&&!P.pg){P.vy=-3}
if(P.g&&P.vx!==0&&P.dt<=0&&P.kb<=0&&hit(P.x+P.vx,P.y,P.w,P.h)&&!hit(P.x+P.vx,P.y-T,P.w,P.h)&&!hit(P.x,P.y-T,P.w,P.h)){P.y-=T}
var pv=P.vy;
mv(P);
if(P.dv&&P.g){P.dv=0;P.aid++;P.at=10;P.ad=3;P.cs=3;P.dmx=3;P.am=10;P.ac=20;shake=12;snd('slam');burst(P.x+P.w/2,P.y+P.h,30,3);burst(P.x+P.w/2,P.y+P.h,12,1)}
if(P.g&&pv>7){burst(P.x+P.w/2,P.y+P.h,6,3)}
if(P.g&&pv>4.5){snd('land');burst(P.x+P.w/2,P.y+P.h,5,3)}
else if(P.g&&Math.abs(P.vx)>1&&P.kb<=0&&P.dt<=0){if(tm%18===0){snd('step')}if(tm%10===0){burst(P.x+P.w/2,P.y+P.h,1,3)}}
if(P.ab>0){P.ab--;if(canAtk()){doAtk()}}
if(P.at>0){
P.at--;
if(P.ad===1){HB.x=P.x-14;HB.y=P.y-46;HB.w=46;HB.h=48}
else if(P.ad===2){HB.x=P.x-14;HB.y=P.y+P.h-4;HB.w=46;HB.h=44}
else if(P.ad===3){if(P.dv){HB.x=P.x-6;HB.y=P.y+P.h-4;HB.w=P.w+12;HB.h=40}else{HB.x=P.x-80;HB.y=P.y+P.h-34;HB.w=P.w+160;HB.h=44}}
else{var lw=(P.cs===1?104:50)+(eq[2]?18:0);HB.x=P.f>0?P.x+P.w:P.x-lw;HB.y=P.y-(P.cs===1?10:2);HB.w=lw;HB.h=P.cs===1?54:34}}
if(P.dc>0){P.dc--}
if(P.ac>0){P.ac--}
if(P.dp>0){P.dp--}
if(P.inv>0){P.inv--}
if(P.g&&P.dt<=0&&(tm&7)===0){
var bx0=Math.floor(P.x/T),bx1=Math.floor((P.x+P.w)/T),by=Math.floor((P.y+P.h+1)/T);
if(gnd(bx0,by)&&gnd(bx1,by)){lgx=P.x;lgy=P.y}}
if(P.y>MH*T){
P.hp--;P.x=lgx;P.y=lgy;P.vx=0;P.vy=0;P.inv=60;hf=14;snd('hurt');
if(P.hp<=0){st=2;sT=0}}
var spx=Math.floor((P.x+P.w/2)/T),spy=Math.floor((P.y+P.h-3)/T);
if(spy>=0&&spy<MH&&G[spy*MW+spx]===3&&P.inv<=0&&P.dt<=0){P.hp--;P.x=lgx;P.y=lgy;P.vx=0;P.vy=0;P.inv=70;hf=14;hs=4;snd('hurt');if(P.hp<=0){st=2;sT=0}}
var cx=Math.floor(P.x/T/4),cy=Math.floor(P.y/T/4);
for(i=-1;i<=1;i++){for(var j=-1;j<=1;j++){reveal(cx+i,cy+j)}}
var z=ZO[clamp(Math.floor((P.x+P.w/2)/T),0,MW-1)];
if(z!==zn){zn=z;banner(ZN[z]);snd('zone')}
for(var k=0;k<PU.length;k++){
var u=PU[k];
if(!u.g&&ov(P.x,P.y,P.w,P.h,u.x*T,(u.r||GH[u.x])*T-2*T,T,T*2)){u.g=1;if(u.t===10){geo+=u.v}else if(u.t===0){hasDash=1}else if(u.t===1){hasDbl=1}else if(u.t===8){mapOK=1}else if(u.t===9){mh++;P.hp=mh;hpFx=30}else{ow[u.t-3]=1}pk=u;st=8;sT=0;snd('pick');burst(u.x*T+16,(u.r||GH[u.x])*T-32,40,0);shake=6;save()}}
if(!B.act&&bk===0&&P.x>AT[0]*T&&P.y>(AGR[0]-10)*T){B.act=1;doors();shake=10;snd('roar');snd('door');B.t=90;banner(BNM[bk])}
if(P.g&&!d&&(K.ArrowUp||K.ArrowDown)){lkc++}else{lkc=0}}
function lob(o,vx,vy){E.push({t:5,x:o.x+o.w/2-6,y:o.y-4,w:12,h:12,vx:vx,vy:vy,hp:1,fl:0,lid:-1,lf:-1,l:140,wv:0,gy:0.28})}
function shoot(o,vx,vy,l){E.push({t:5,x:o.x+o.w/2-6,y:o.y+o.h/2-6,w:12,h:12,vx:vx,vy:vy,hp:1,fl:0,lid:-1,lf:-1,l:l,wv:0})}
function wave(x,d){E.push({t:5,x:x-14,y:AGR[bk]*T-20,w:28,h:20,vx:d*4.5,vy:0,hp:1,fl:0,lid:-1,lf:-1,l:100,wv:1})}
function rock(x){E.push({t:3,x:x,y:(AGR[bk]-9)*T,w:22,h:22,vx:0,vy:1,hp:1,fl:0,lid:-1,lf:-1})}
function dropGeo(x,y,v){
var n=v<5?v:5,per=Math.floor(v/n),rem=v-per*n;
for(var q=0;q<n&&gc<GN;q++){
GX[gc]=x;GY[gc]=y;GVX[gc]=(Math.random()-0.5)*5;GVY[gc]=-4-Math.random()*3;GVL[gc]=per+(q===0?rem:0);GLF[gc]=1800;GAG[gc]=0;gc++}}
function updG(){
for(var q=gc-1;q>=0;q--){
GAG[q]++;GLF[q]--;
var dx=P.x+P.w/2-GX[q],dy=P.y+P.h/2-GY[q];
if(GAG[q]>30&&dx*dx+dy*dy<8100){var dd=Math.sqrt(dx*dx+dy*dy)+0.01;GVX[q]+=dx/dd*0.9;GVY[q]+=dy/dd*0.9-0.3;GVX[q]*=0.9;GVY[q]*=0.9}
else{GVY[q]=Math.min(GVY[q]+0.5,10)}
var nx=GX[q]+GVX[q];
if(hit(nx-3,GY[q]-3,6,6)){GVX[q]*=-0.4}else{GX[q]=nx}
var ny=GY[q]+GVY[q];
if(hit(GX[q]-3,ny-3,6,6)){GVY[q]=GVY[q]>0?-GVY[q]*0.35:0;GVX[q]*=0.8;if(Math.abs(GVY[q])<0.8){GVY[q]=0}}else{GY[q]=ny}
if(dx*dx+dy*dy<400&&GAG[q]>12){geo+=GVL[q];snd('geo');burst(GX[q],GY[q],3,2);GLF[q]=0}
if(GLF[q]<=0||GY[q]>MH*T){gc--;GX[q]=GX[gc];GY[q]=GY[gc];GVX[q]=GVX[gc];GVY[q]=GVY[gc];GVL[q]=GVL[gc];GLF[q]=GLF[gc];GAG[q]=GAG[gc]}}}

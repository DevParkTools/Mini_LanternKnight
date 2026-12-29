function updB(){
if(!B.act||B.hp<=0){return}
if(B.fl>0){B.fl--}
var ph=B.hp<B.mx/2?1.3:1,pd=(P.x+P.w/2)-(B.x+B.w/2),lx=AXL[bk]*T,rx=(AXR[bk]+1)*T,k,f,b;
if(ph>1&&!B.p2){B.p2=1;B.st=0;B.t=80;B.vx=0;shake=16;hf=14;burst(B.x+B.w/2,B.y+B.h/2,60,2);snd('roar');banner('양말이 더 진해졌다');for(k=E.length-1;k>=0;k--){if(E[k].t===3||E[k].t===5){E.splice(k,1)}}}
if(ph>1){
B.rt++;
if(B.rt>=(bk?55:80)){B.rt=0;rock(clamp(P.x+(Math.random()-0.5)*260,lx,rx-22))}}
if(bk===0){
if(B.st===0){
B.vx=0;B.f=pd>0?1:-1;B.t--;
if(B.t<=0){
var r0=Math.random();
if(ph>1&&r0<0.25){B.st=5;B.t=96;snd('wind')}
else if(r0<0.6){B.st=1;B.t=22;B.n=ph>1?2:0}
else{B.st=4;B.t=0;B.vy=-14;B.vx=clamp(pd/38,-7,7)*ph}}}
else if(B.st===1){B.vx=0;B.f=pd>0?1:-1;B.t--;if((tm&3)===0){burst(B.x+B.w/2,B.y+B.h/2,1,3)}if(B.t===18){snd('wind')}if(B.t<=0){B.st=2;B.t=45;snd('dsh')}}
else if(B.st===2){
B.vx=B.f*6.5*ph;B.t--;if((tm&1)===0){burst(B.x+B.w/2,B.y+B.h/2,2,7)}
if(B.t<=0||B.wall){if(B.wall){shake=10;snd('slam')}if(B.n>0){B.n--;B.st=1;B.t=14}else{B.st=3;B.t=ph>1?30:45}B.vx=0}}
else if(B.st===5){B.vx=0;B.t--;if(B.t%12===0&&B.t>0){rock(clamp(P.x+(Math.random()-0.5)*220,lx,rx-22));snd('cast')}if((tm&3)===0){burst(B.x+B.w/2,B.y,1,2)}if(B.t<=0){B.st=3;B.t=40}}
else if(B.st===4){
B.t++;
if(B.g&&B.t>5){
B.st=3;B.t=ph>1?28:40;B.vx=0;shake=12;burst(B.x+B.w/2,B.y+B.h,26,3);snd('slam');
wave(B.x-4,-1);wave(B.x+B.w+4,1);
if(ph>1){rock(clamp(P.x,lx,rx-22))}}}
else{B.vx=0;B.t--;if(B.t<=0){B.st=0;B.t=ph>1?25:40}}
B.vy=Math.min(B.vy+0.6,14);
mv(B);
B.x=clamp(B.x,lx,rx-B.w)
}else{
var hy=Math.max(T*2,(AGR[1]-8)*T);
if(B.st===0){
B.f=pd>0?1:-1;
B.x+=clamp((P.x-B.x)*0.04,-3,3)*ph;
B.y+=(hy-B.y)*0.06;
B.t--;
if(B.t<=0){
var r=Math.random();
if(r<0.45){B.st=1;B.vx=clamp(pd/25,-5,5);B.vy=-3}
else if(r<0.8){B.st=3;B.t=34}
else{B.st=5;B.t=0;B.n=4}}}
else if(B.st===1){
B.vy=Math.min(B.vy+0.9*ph,16);mv(B);
if(B.g){
B.st=2;B.t=ph>1?40:60;B.vx=0;shake=12;burst(B.x+B.w/2,B.y+B.h,24,6);snd('kill');
wave(B.x-4,-1);wave(B.x+B.w+4,1);
for(k=-1;k<=1;k++){rock(clamp(B.x+B.w/2+k*80,lx,rx-22))}}}
else if(B.st===2){B.vx=0;B.t--;if(B.t<=0){B.st=0;B.t=ph>1?45:75;B.vy=0}}
else if(B.st===3){
B.f=pd>0?1:-1;B.y+=(hy-B.y)*0.06;B.t--;
if(B.t===0){
var n=ph>1?5:3,a1=Math.atan2(P.y-B.y,P.x-B.x);
for(k=0;k<n;k++){var aa=a1+(k-(n-1)/2)*0.3;shoot(B,Math.cos(aa)*4.4,Math.sin(aa)*4.4,140)}
snd('cast')}
if(B.t<=-30){B.st=0;B.t=ph>1?40:65}}
else{
B.t++;B.y+=(hy-B.y)*0.06;
if(B.t%14===0&&B.n>0){B.n--;rock(clamp(P.x+(Math.random()-0.5)*320,lx,rx-22))}
if(B.n<=0&&B.t>60){B.st=0;B.t=60}}
B.x=clamp(B.x,lx,rx-B.w)}
hitE(B);
for(f=0;f<FB.length;f++){
b=FB[f];
if(B.lf!==b.id&&ov(b.x,b.y,28,20,B.x,B.y,B.w,B.h)){B.lf=b.id;B.hp-=3;B.fl=6;addDN(B.x+B.w/2,B.y,3,1);burst(B.x+B.w/2,B.y+B.h/2,10,1)}}
if(B.hp<=0){
burst(B.x+B.w/2,B.y+B.h/2,90,0);shake=20;snd('roar');
for(var e=E.length-1;e>=0;e--){if(E[e].t===3||E[e].t===5){E.splice(e,1)}}
bk=1;B.fl=6;doors();st=6;sT=0;clr=clr?Math.min(clr,ptm):ptm;save(1)
return}
if(ov(P.x,P.y,P.w,P.h,B.x,B.y,B.w,B.h)){hurt(B)}}

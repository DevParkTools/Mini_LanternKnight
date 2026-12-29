function aud(){
if(AC){if(AC.state==='suspended'){AC.resume()}return}
var A=window.AudioContext||window.webkitAudioContext;
if(!A){return}
AC=new A();MG=AC.createGain();MG.gain.value=mute?0:0.5*OP.v;MG.connect(AC.destination);
NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
var d=NB.getChannelData(0);
for(var i=0;i<d.length;i++){d[i]=Math.random()*2-1}
setInterval(mus,300)}
function tn(f,d,ty,v,f2){
if(!AC||!MG){return}
var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
o.type=ty;o.frequency.setValueAtTime(f,t);
if(f2){o.frequency.exponentialRampToValueAtTime(f2,t+d)}
g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
o.connect(g);g.connect(MG);o.start(t);o.stop(t+d)}
function nz(d,v,f1,f2){
if(!AC||!MG||!NB){return}
var t=AC.currentTime,s2=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
s2.buffer=NB;f.type='bandpass';f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+d);
g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
s2.connect(f);f.connect(g);g.connect(MG);s2.start(t);s2.stop(t+d)}
function snd(n){
if(!AC||mute){return}
if(n==='jmp'){tn(300,0.15,'square',0.05,600)}
else if(n==='atk'){nz(0.14,0.18,2000,500)}
else if(n==='hit'){nz(0.1,0.25,900,200);tn(160,0.1,'square',0.09,60)}
else if(n==='hurt'){tn(220,0.35,'sawtooth',0.14,50);nz(0.25,0.2,500,100)}
else if(n==='dsh'){nz(0.2,0.18,3000,300)}
else if(n==='cast'){tn(500,0.35,'sawtooth',0.09,160);nz(0.3,0.12,1200,300)}
else if(n==='heal'){tn(440,0.5,'sine',0.14,880)}
else if(n==='pick'){tn(660,0.15,'sine',0.14);setTimeout(function(){tn(990,0.35,'sine',0.14)},110)}
else if(n==='bench'){tn(330,0.8,'sine',0.12);tn(495,0.8,'sine',0.1)}
else if(n==='kill'){nz(0.18,0.22,600,100);tn(120,0.2,'square',0.1,40)}
else if(n==='roar'){tn(90,1.2,'sawtooth',0.2,40);nz(0.9,0.15,300,60)}
else if(n==='hfill'){tn(520,0.3,'sine',0.12,800);tn(1040,0.25,'sine',0.05)}
else if(n==='talk'){tn(260+Math.random()*60+dn*40,0.05,'square',0.025)}
else if(n==='ui'){tn(520,0.06,'square',0.04)}
else if(n==='uic'){tn(380,0.09,'square',0.04,240)}
else if(n==='land'){nz(0.08,0.14,400,120)}
else if(n==='step'){nz(0.04,0.04,900+(zn<0?0:zn)*90,400)}
else if(n==='wall'){nz(0.1,0.08,1500,700)}
else if(n==='wjmp'){tn(360,0.15,'square',0.05,720);nz(0.08,0.1,2200,900)}
else if(n==='djmp'){tn(420,0.2,'triangle',0.07,900);tn(840,0.2,'sine',0.04,1400)}
else if(n==='geo'){tn(1600,0.08,'sine',0.05)}
else if(n==='dead'){tn(200,1.2,'sawtooth',0.15,40);nz(0.8,0.2,800,80)}
else if(n==='zone'){tn(330,1.2,'sine',0.06);tn(440,1.4,'sine',0.05)}
else if(n==='door'){tn(70,0.6,'square',0.16,35);nz(0.5,0.2,400,80)}
else if(n==='wind'){tn(180,0.5,'sawtooth',0.07,420)}
else if(n==='slam'){tn(60,0.4,'sine',0.25,30);nz(0.3,0.25,500,60)}
else if(n==='map'){tn(500,0.1,'triangle',0.06,700)}
else if(n==='chg'){tn(600,0.25,'sine',0.1,1200);tn(1200,0.2,'triangle',0.05,1800)}
else if(n==='cslash'){nz(0.22,0.25,2500,200);tn(110,0.3,'sawtooth',0.12,50)}
else if(n==='dive'){tn(900,0.35,'sawtooth',0.07,120);nz(0.3,0.1,3000,400)}
else if(n==='clink'){tn(1800,0.08,'square',0.07,1200);tn(2700,0.1,'triangle',0.04,2000)}
else if(n==='fuse'){tn(900,0.5,'square',0.04,1500)}
else if(n==='boom'){tn(70,0.5,'sawtooth',0.22,28);nz(0.5,0.3,1800,80)}
else if(n==='spit'){tn(260,0.2,'sine',0.09,120);nz(0.12,0.08,800,300)}
else if(n==='crack'){nz(0.12,0.12,1200,500);tn(180,0.1,'square',0.05,90)}
else if(n==='vic'){tn(392,1.2,'sine',0.1);tn(494,1.2,'sine',0.08);tn(587,1.6,'sine',0.08);tn(784,2.2,'sine',0.07)}}
var MZ=[{r:65.4,s:[0,2,4,7,9],k:0},{r:55,s:[0,2,3,7,10],k:1},{r:49,s:[0,3,5,7,10],k:2},{r:46.2,s:[0,1,5,6,10],k:3},{r:41.2,s:[0,2,3,5,7,8,11],k:4},{r:46.2,s:[0,1,3,6],k:5},{r:55,s:[0,1,4,5,7],k:6}],MT=[0,3,5,3,0,7,5,3];
function bsHit(){tn(55,0.18,'sawtooth',0.06,33)}
function mus(){
if(!AC||mute||AC.state!=='running'){return}
ms++;
var bs=B.act&&B.hp>0,z=bs?6:(zn<0?0:zn),m=MZ[z],rt=m.r,sc2=m.s,n=sc2.length,k=m.k;
if(st===6){if(ms%4===0){tn(rt*2,3,'sine',0.06);tn(rt*3,3,'sine',0.05)}return}
var nt=rt*Math.pow(2,sc2[(Math.random()*n)|0]/12),ai;
if(k===0){
if(ms%16===1){tn(rt*2,5,'sine',0.05);tn(rt*2.5,5,'sine',0.04);tn(rt*3,5,'sine',0.04)}
if(ms%2===0&&Math.random()<0.7){tn(nt*4,0.7,'triangle',0.05)}
if(ms%8===5){tn(nt*2,1.2,'sine',0.04)}}
else if(k===1){
if(ms%12===1){tn(rt,4,'sine',0.08);tn(rt*1.5,4,'sine',0.03)}
if(Math.random()<0.3){tn(nt*8,0.15,'sine',0.05,nt*5.6);tn(nt*7.9,0.3,'sine',0.02)}
if(ms%9===0){nz(0.4,0.03,2500,1200)}}
else if(k===2){
ai=ms%8;if(ai>4){ai=8-ai}
tn(rt*2*Math.pow(2,sc2[ai%n]/12),0.45,'triangle',0.05);
if(ms%3===0){nz(0.6,0.025,700,1600)}
if(ms%16===1){tn(rt,5,'sine',0.07)}}
else if(k===3){
if(ms%10===1){tn(rt,6,'sine',0.09);tn(rt*1.414,6,'sine',0.05)}
if(Math.random()<0.2){tn(nt*6,2,'sine',0.04);tn(nt*6.02,2,'sine',0.03)}
if(ms%7===0){nz(1,0.04,200,90)}}
else if(k===4){
if(ms%2===0){tn(rt*4*Math.pow(2,MT[(ms>>1)&7]/12),0.8,'triangle',0.05)}
if(ms%16===1){tn(rt,3.5,'sine',0.14);tn(rt*1.5,3.5,'sine',0.06)}}
else if(k===5){
if(ms%8===1){tn(rt,3,'sawtooth',0.04,rt*0.9);tn(rt*1.06,3,'sine',0.06)}
if(Math.random()<0.25){tn(nt*2,1,'triangle',0.04)}}
else{
tn(rt*(ms%4===3?1.5:1),0.25,'sawtooth',0.07,rt*0.6);
if(B.hp<B.mx/2){setTimeout(bsHit,150)}
if(ms%2===0){nz(0.05,0.06,6000,3000)}
if(ms%4===0){nz(0.15,0.18,300,60);tn(60,0.2,'sine',0.15,30)}
if(ms%2===1){tn(rt*4*Math.pow(2,sc2[(ms*3)%n]/12),0.2,'square',0.035)}}}

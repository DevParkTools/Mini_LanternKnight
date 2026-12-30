function setB(i,x,y,r){var b=TB[i];b.x=x;b.y=y;b.r=r}
function layoutT(){
var z=OP.ps,by=por?H-142-sab:H-122-sab,cx=122+sal,rx=W-122-sar,i;
setB(0,cx-62*z,by+8,40*z);setB(1,cx+62*z,by+8,40*z);setB(2,cx,by-60*z,34*z);setB(3,cx,by+76*z,34*z);
setB(4,rx+4,by+22,46*z);setB(5,rx-88*z,by+44*z,42*z);setB(6,rx-24*z,by-60*z,36*z);setB(7,rx+74*z,by-32*z,34*z);setB(8,rx-110*z,by-26*z,28*z);
for(i=0;i<4;i++){setB(9+i,W-30-sar-i*46,sat+96,19)}
setB(13,rx-44,by-140,30);setB(14,rx+36,by-140,30);
if(OP.l){for(i=0;i<9;i++){TB[i].x=W-TB[i].x}var lx=TB[0].x;TB[0].x=TB[1].x;TB[1].x=lx}}
function resize(){
vw=window.innerWidth||document.documentElement.clientWidth||960;vh=window.innerHeight||document.documentElement.clientHeight||544;
var d=DPQuality.ratio;
C.tabIndex=0;C.width=Math.round(vw*d);C.height=Math.round(vh*d);
C.style.width=vw+'px';C.style.height=vh+'px';
if(vw>=vh){por=0;CF=0.55;H=544;sc=C.height/H;W=Math.round(C.width/sc);WH=H;FH=H}
else{por=1;CF=0.55;W=512;sc=C.width/W;H=Math.round(C.height/sc);WH=H;FH=H}
var pcs=window.getComputedStyle(SPB),k=W/vw;
sat=(parseFloat(pcs.paddingTop)||0)*k;sar=(parseFloat(pcs.paddingRight)||0)*k;sab=(parseFloat(pcs.paddingBottom)||0)*k;sal=(parseFloat(pcs.paddingLeft)||0)*k;
if(por&&tc){FH=Math.round(H-142-sab-Math.max(108,100*OP.ps));CF=0.62*FH/H;CY0=-Math.round(FH*0.36);MY=190}else{CY0=0;MY=90}
oyo=Math.round((WH-544)/2);
buildBG();layoutT()}
function lpx(e){return e.clientX*W/vw}
function lpy(e){return e.clientY*H/vh}
function bvis(b){
if(st===0||st===6||st===2){return false}
if(b.vf>0){return st===3&&sh===1}
return true}
function hitBtn(x,y){
for(var i=0;i<TB.length;i++){
var b=TB[i];
if(!bvis(b)){continue}
var dx=x-b.x,dy=y-b.y,rr=b.r+6;
if(dx*dx+dy*dy<=rr*rr){return i}}
return -1}
function setP(id,idx){
var old=TP[id];
if(old===undefined){old=-1}
if(old===idx){return}
if(old>=0){TB[old].n--;if(TB[old].n===0){K[TB[old].c]=0;onUp(TB[old].c)}}
TP[id]=idx;
if(idx>=0){TB[idx].n++;if(TB[idx].n===1){K[TB[idx].c]=1;onDown(TB[idx].c)}}}
function tml(){return Math.max(250,Math.round(H*0.52))}
function tlay(){
var cw=Math.min(W-48,440);return {cw:cw,cx:(W-cw)/2,cy:Math.max(196,Math.round(H*0.34)),ch:82,gp:14}}
function uiTap(x,y){
var ly=y-oyo,i;
if(st===0){
var L=tlay();
if(tp===0){
if(tcs){tcs=0;return}
var my2=tml();
for(i=0;i<3;i++){if(Math.abs(x-W/2)<150&&Math.abs(ly-(my2+i*46-8))<22){tmi=i;tmAct(i);return}}
return}
if(ly>L.cy+3*(L.ch+L.gp)){tp=0;tconf=0;snd('ui');return}
if(tconf){if(ly>L.cy+ts*(L.ch+L.gp)&&ly<L.cy+ts*(L.ch+L.gp)+L.ch){if(x<W/2){delSlot(ts);snd('ui')}tconf=0;return}tconf=0;return}
for(i=0;i<3;i++){
var yy=L.cy+i*(L.ch+L.gp);
if(x>L.cx&&x<L.cx+L.cw&&ly>yy&&ly<yy+L.ch){
ts=i;
if(SI[i]&&x>L.cx+L.cw-72){tconf=1;snd('ui')}else{snd('uic');startSlot(i)}
return}}
return}
if(st===2||st===6||st===3){onDown('KeyZ');return}
if(st===8){onDown('KeyZ');return}
if(st===5){onDown('Tab');return}
if(st===4){
if(cs){cs=0;return}
for(i=0;i<4;i++){if(Math.abs(x-W/2)<170&&Math.abs(ly-(190+i*46-8))<22){pm=i;onDown('KeyZ');return}}
return}
if(st===7){
var spc=Math.min(150,(W-40)/5),bs=spc*0.72;
for(i=0;i<5;i++){
var bx2=W/2-spc*2.5+i*spc+(spc-bs)/2;
if(x>=bx2&&x<=bx2+bs&&ly>=190&&ly<=190+bs){if(sel===i){onDown('KeyZ')}else{sel=i}return}}}}
function clearKeys(){
for(var k in K){K[k]=0}
for(var i=0;i<TB.length;i++){TB[i].n=0}
TP={};
P.ah=0;P.fo=0;P.fc=0}
window.addEventListener('keydown',function(e){
if(e.code==='Space'||e.code==='Tab'||e.code.indexOf('Arrow')===0){e.preventDefault()}
if(e.repeat){return}
aud();K[e.code]=1;onDown(e.code)});
window.addEventListener('keyup',function(e){K[e.code]=0;onUp(e.code)});
window.addEventListener('pointerdown',function(e){
if(e.pointerType!=='mouse'){e.preventDefault()}
window.focus();C.focus();aud();
var x=lpx(e),y=lpy(e);
var ms2=e.pointerType==='mouse';
if(ms2){uiTap(x,y);return}
if(!tc){tc=1;resize()}
var b=hitBtn(x,y);
if(b>=0){setP(e.pointerId,b)}else{TP[e.pointerId]=-1;uiTap(x,y)}},{passive:false});
window.addEventListener('pointermove',function(e){
var old=TP[e.pointerId];
if(old===undefined||old>3){return}
var b=hitBtn(lpx(e),lpy(e));
if(b>3){b=-1}
setP(e.pointerId,b)});
function pend(e){
if(TP[e.pointerId]!==undefined){setP(e.pointerId,-1);delete TP[e.pointerId]}}
window.addEventListener('pointerup',pend);
window.addEventListener('pointercancel',pend);
window.addEventListener('blur',clearKeys);
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',resize);
window.addEventListener('load',resize);
if(window.visualViewport){window.visualViewport.addEventListener('resize',resize)}
document.addEventListener('visibilitychange',function(){
if(document.hidden){clearKeys();if(st===1&&!Duel.on){st=4}if(AC&&AC.state==='running'){AC.suspend()}}});
window.addEventListener('contextmenu',function(e){e.preventDefault()});

function upd(){
tm++;
if(hs>0&&st===1&&!Duel.on){hs--;return}
if(shake>0.3){shake*=0.85}else{shake=0}
if(bt>0){bt--}
if(hf>0){hf--}
if(tt>0){tt--}
if(hpFx>0){hpFx--}
if(hpShow>P.hp){hpShow=P.hp}else if(hpShow<P.hp){hpC++;if(hpC>=(P.sit?7:1)){hpC=0;hpShow++;hpFx=24;if(P.sit){snd('hfill');burst(P.x+P.w/2,P.y+2,12,1)}}}
if(hintT>0&&st===1){hintT--}
if(Duel.on){if(Duel.live){updP();updE();stepDuel()}else{updFx()}}
else if(st===1){ptm++;updP();updE();updB();updG()}
else if(st===3){tpd=dc|0;dc=Math.min(dc+0.5,dl[di].length);if((dc|0)!==tpd&&((dc|0)&1)===0){snd('talk')}}
else{sT++;if(st===2&&sT===1){dth++;burst(P.x+P.w/2,P.y+P.h/2,50,0);snd('dead')}if(st===6&&sT<110&&sT%8===0){burst(B.x+B.w/2,B.y+B.h/2,30,0);snd('kill');shake=6}if(st===6&&sT===110){snd('vic')}}
for(var i=pc-1;i>=0;i--){
PX[i]+=PVX[i];PY[i]+=PVY[i];PVY[i]+=0.2;PLF[i]--;
if(PLF[i]<=0){pc--;PX[i]=PX[pc];PY[i]=PY[pc];PVX[i]=PVX[pc];PVY[i]=PVY[pc];PLF[i]=PLF[pc];PCI[i]=PCI[pc]}}
var lt=0;
if(lkc>40){lt=K.ArrowDown?110:-110}
lko+=(lt-lko)*0.08;
var tx=clamp(P.x+P.w/2-W/2+P.f*50,0,MW*T-W),ty=clamp(P.y+P.h/2-WH*CF+lko,0,MH*T-WH);
camx+=(tx-camx)*0.1;
camy+=(ty-camy)*(P.vy>6?0.2:0.09)}
function near(arr,k){for(var i=0;i<arr.length;i++){if(arr[i].v!==0&&Math.abs(P.x+P.w/2-(arr[i].x*T+16))<k){return i}}return -1}
function onOW(){var by=Math.floor((P.y+P.h+1)/T);if(by>=MH){return 0}var a=G[by*MW+Math.floor(P.x/T)],b=G[by*MW+Math.floor((P.x+P.w-1)/T)];return (a===2||b===2)&&a!==1&&b!==1}
function upg(){
var ct=nd===1?30:nd===2?70:120;
if(nd>=4){banner('뚫어뻥이 이미 최고 단계다')}else if(geo>=ct){geo-=ct;nd++;snd('pick');banner('뚫어뻥이 강화되었다 (공격력 '+nd+')');save()}else{banner('공병이 부족하다 ('+ct+' 필요)')}}
function buy(c){upg()}
function onDown(c){
if(c==='KeyM'){mute=!mute;if(MG){MG.gain.value=mute?0:0.5}return}
if(c==='KeyF'){fs();return}
if(st===0){if(!Duel.menu){titleKey(c)}return}
if(Duel.on&&(!Duel.live||c==='KeyI'||c==='Escape'||c==='Tab'||c==='KeyD')){return}
if(st===2){if(sT>50){init();st=1}return}
if(st===6){if(sT>700){toTitle()}return}
if(c==='KeyI'){if(st===7){st=1}else if(st===1){if(P.sit){st=7}else{banner('평상에서만 비법을 바꿀 수 있다')}}return}
if(c==='Escape'){if(st===1){st=4}else if(st===4||st===5||st===7){st=1}snd('ui');return}
if(c==='Tab'){if(st===1&&mapOK){st=5;snd('map')}else if(st===5){st=1;snd('map')}return}
if(st===8){if(sT>45&&(c==='KeyZ'||c==='KeyX'||c==='Enter'||c==='ArrowUp')){st=1;pk=null}return}
if(st===7){
if(c==='ArrowLeft'){sel=(sel+4)%5;snd('ui')}else if(c==='ArrowRight'){sel=(sel+1)%5;snd('ui')}
else if(c==='KeyZ'&&ow[sel]){
if(eq[sel]){eq[sel]=0}else if(nUsed()<3){eq[sel]=1}else{banner('비법 칸이 부족하다')}
snd('pick');save()}
return}
if(st===4){
if(cs){cs=0;return}
if(c==='ArrowUp'){pm=(pm+4)%5;snd('ui')}else if(c==='ArrowDown'){pm=(pm+1)%5;snd('ui')}
else if(c==='KeyZ'||c==='Enter'){
if(pm===0){st=1}else if(pm===1){mute=!mute;if(MG){MG.gain.value=mute?0:0.5}}else if(pm===2){cs=1}else if(pm===3){fs()}else{toTitle()}}
return}
if(st===5){return}
if(st===3){
if(sh&&(c==='Digit1'||c==='Digit2')){buy(c)}
else if(c==='KeyZ'||c==='KeyX'||c==='ArrowUp'){
if(dc<dl[di].length){dc=dl[di].length}
else{di++;dc=0;snd('ui');if(di>=dl.length){st=1;snd('uic')}}}
return}
if(P.sit){if(c==='ArrowLeft'||c==='ArrowRight'||c==='KeyZ'||c==='KeyX'||c==='KeyC'){P.sit=0}return}
if(c==='KeyZ'){if(K.ArrowDown&&P.g&&onOW()){P.dp=14;P.y+=3;P.g=0;P.co=0;P.jb=0}else{P.jb=8}}
else if(c==='KeyX'){if(P.dt>0&&P.dc>0){dashAtk()}else if(canAtk()){doAtk()}else{P.ab=8}}
else if(c==='KeyC'){
if(hasDash&&P.dc<=0&&P.dt<=0&&!P.fo&&(P.g||P.da)){P.da=P.g?1:0;P.dt=9;P.dc=32;P.inv=Math.max(P.inv,10);P.vy=0;snd('dsh')}}
else if(c==='KeyD'){
var n=near(NP,80);
if(n>=0){th=NP[n].th;tt=200}}
else if(c==='ArrowUp'&&P.g){
var b=near(BNO,50);
if(b>=0){P.sit=1;bi=b;P.x=BN[b]*T+16-P.w/2;P.hp=mh;P.soul=99;P.at=0;banner('평상에서 쉬었다');snd('bench');burst(P.x,P.y,16,1);save()}
else{
var m=near(NP,60);
if(m>=0){dl=NP[m].l;di=0;dc=0;dn=m;sh=m===1?1:0;st=3;snd('ui')}}}}
function onUp(c){
if(c==='KeyX'){if(P.xc>=26&&canAtk()&&st===1&&!P.sit){chargeAtk()}P.xc=0}
if(c==='KeyA'){
if(P.ah<15&&P.soul>=33&&st===1&&!P.sit&&P.kb<=0){
P.soul-=33;
if(K.ArrowDown&&!P.g){P.dv=1;P.vy=15;P.vx=0;P.inv=Math.max(P.inv,6);snd('dive')}
else{fid++;snd('cast');
FB.push({x:P.x+(P.f>0?P.w:-28),y:P.y+4,vx:P.f*9,l:60,id:fid});
P.vx-=P.f*2}}
P.ah=0;P.fo=0;P.fc=0}}

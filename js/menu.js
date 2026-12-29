function tmAct(i){
snd('uic');
if(i===0){tp=1;readSlots()}
else if(i===1){mute=!mute;if(MG){MG.gain.value=mute?0:0.5}}
else if(i===2){tcs=1}
else{fs()}}
function titleKey(c){
if(tp===0){
if(tcs){tcs=0;snd('ui');return}
if(c==='ArrowUp'){tmi=(tmi+3)%4;snd('ui')}
else if(c==='ArrowDown'){tmi=(tmi+1)%4;snd('ui')}
else if(c==='KeyZ'||c==='Enter'||c==='Space'){tmAct(tmi)}
return}
if(c==='Escape'||c==='KeyC'){tp=0;tconf=0;snd('ui');return}
if(tconf){if(c==='KeyZ'||c==='Enter'){delSlot(ts)}tconf=0;snd('ui');return}
if(c==='ArrowUp'){ts=(ts+2)%3;snd('ui')}
else if(c==='ArrowDown'){ts=(ts+1)%3;snd('ui')}
else if(c==='KeyZ'||c==='Enter'||c==='Space'){snd('uic');startSlot(ts)}
else if((c==='KeyX'||c==='Delete'||c==='Backspace')&&SI[ts]){tconf=1;snd('ui')}}
function fs(){
var d=document,e=d.documentElement,p;
if(d.fullscreenElement||d.webkitFullscreenElement){
var ex=d.exitFullscreen||d.webkitExitFullscreen;
if(ex){p=ex.call(d);if(p&&p.catch){p.catch(function(){})}}}
else{
var rq=e.requestFullscreen||e.webkitRequestFullscreen;
if(rq){p=rq.call(e);if(p&&p.catch){p.catch(function(){})}}}}

function updE(){
updFx();
var dm=W*0.5+300,i,o,tp,dx,dy,ax,ay;
for(i=E.length-1;i>=0;i--){
o=E[i];tp=o.t;
if(o.fl>0){o.fl--}
if(tp===5){
o.vy+=o.gy||0;o.x+=o.vx;o.y+=o.vy;o.l--;
if(o.l<=0||sol(Math.floor((o.x+o.w/2)/T),Math.floor((o.y+o.h/2)/T))){burst(o.x,o.y,4,4);E[i]=E[E.length-1];E.pop();continue}
if(ov(P.x,P.y,P.w,P.h,o.x,o.y,o.w,o.h)){hurt(o)}
continue}
if(tp===3){
o.vy+=0.4;o.y+=o.vy;
if(o.y>AGR[bk]*T-o.h){burst(o.x+o.w/2,AGR[bk]*T,8,3);E[i]=E[E.length-1];E.pop();continue}
if(ov(P.x,P.y,P.w,P.h,o.x,o.y,o.w,o.h)){hurt(o)}
continue}
if(Math.abs(o.x-P.x)>dm){continue}
if(tp===13){
if(o.st===0){if(Math.abs(P.x+P.w/2-o.x-o.w/2)<46&&P.y>o.y){o.st=1;o.stt=28;snd('crack')}}
else if(o.st===1){o.stt--;if(o.stt<=0){o.st=2;o.vy=2}}
else if(o.st===2){
o.vy=Math.min(o.vy+0.7,13);o.y+=o.vy;
if(sol(Math.floor((o.x+o.w/2)/T),Math.floor((o.y+o.h)/T))){burst(o.x+o.w/2,o.y+o.h,10,3);snd('crack');o.st=3;o.stt=240}
else if(ov(P.x,P.y,P.w,P.h,o.x,o.y,o.w,o.h)){hurt(o)}}
else{o.stt--;if(o.stt<=0){o.st=0;o.y=o.by}}
continue}
if(tp===14){
o.x=o.bx+Math.sin(tm*0.03+o.bx*0.1)*5*T;
if(ov(P.x,P.y,P.w,P.h,o.x+3,o.y+3,o.w-6,o.h-6)){hurt(o)}
continue}
dx=P.x-o.x;dy=P.y-o.y;
if(tp===0){
o.vy=Math.min(o.vy+0.5,10);
if(o.kb>0){o.kb--;o.vx=o.kv;o.kv*=0.85}else{o.vx=o.d*0.9}
mv(o);
ax=Math.floor((o.x+(o.d>0?o.w+3:-3))/T);ay=Math.floor((o.y+o.h+3)/T);
if(o.kb<=0&&(o.wall||(o.g&&!gnd(ax,ay)))){o.d=-o.d}}
else if(tp===2){
o.vy=Math.min(o.vy+0.5,10);
if(o.kb>0){o.kb--;o.vx=o.kv;o.kv*=0.85;o.st=0}
else if(o.st===0){o.vx=o.d*0.7;o.cd--;if(o.cd<=0&&Math.abs(dx)<280&&Math.abs(dy)<70&&(dx>0)===(o.d>0)){o.st=1;o.stt=26;o.vx=0}}
else if(o.st===1){o.vx=0;o.stt--;if(o.stt<=0){o.st=2;o.stt=40}}
else if(o.st===2){o.vx=o.d*5.2;o.stt--}
else{o.vx=0;o.stt--;if(o.stt<=0){o.st=0;o.cd=70}}
mv(o);
ax=Math.floor((o.x+(o.d>0?o.w+3:-3))/T);ay=Math.floor((o.y+o.h+3)/T);
if(o.kb<=0){
if(o.st===0&&(o.wall||(o.g&&!gnd(ax,ay)))){o.d=-o.d}
else if(o.st===2&&(o.stt<=0||o.wall||(o.g&&!gnd(ax,ay)))){o.st=3;o.stt=50;o.vx=0}}}
else if(tp===4){
o.vy=Math.min(o.vy+0.5,10);
if(o.kb>0){o.kb--;o.vx=o.kv;o.kv*=0.85}else{o.vx=0}
mv(o);o.d=dx>0?1:-1;o.cd--;
if(o.cd<=0&&Math.abs(dx)<400&&Math.abs(dy)<120){o.cd=130;shoot(o,o.d*5,0,100)}}
else if(tp===6){
o.vy=Math.min(o.vy+0.55,12);
if(o.kb>0){o.kb--;o.vx=o.kv;o.kv*=0.85}
else if(o.g){o.vx=0;o.cd--;o.d=dx>0?1:-1;if(o.cd<=0&&Math.abs(dx)<340&&Math.abs(dy)<150){o.vy=-10.5;o.vx=o.d*(3.2+(i%3)*0.5);o.cd=75+(i%20)}}
mv(o)}
else if(tp===1){
if(o.kb>0){o.kb--;o.vx=o.kv;o.vy*=0.8;o.kv*=0.85}
else if(dx*dx+dy*dy<78400){var ln=Math.sqrt(dx*dx+dy*dy)||1;o.vx+=(dx/ln*2-o.vx)*0.06;o.vy+=(dy/ln*1.6-o.vy)*0.06}
else{o.vx+=(Math.sin(tm*0.03+o.bx)*0.8-o.vx)*0.05;o.vy+=((o.by-o.y)*0.03+Math.sin(tm*0.05+o.bx)*0.3-o.vy)*0.08}
fly(o);o.d=o.vx>=0?1:-1}
else if(tp===7){
if(o.kb>0){o.kb--;o.vx=o.kv;o.vy*=0.8;o.kv*=0.85}
else{
var ex=Math.abs(dx);
o.vx+=((ex>260?(dx>0?1.3:-1.3):ex<160?(dx>0?-1.2:1.2):0)-o.vx)*0.05;
o.vy+=(((P.y-120+Math.sin(tm*0.04+o.bx)*24)-o.y)*0.03-o.vy)*0.08;
o.d=dx>0?1:-1;o.cd--;
if(o.cd<=0&&ex<440&&Math.abs(dy)<300){o.cd=160;var a0=Math.atan2(dy+10,dx);for(var s=-1;s<=1;s++){shoot(o,Math.cos(a0+s*0.28)*3.6,Math.sin(a0+s*0.28)*3.6,150)}}}
fly(o)}
else if(tp===8){
o.vy=Math.min(o.vy+0.5,10);
o.cd--;
if(o.kb>0){o.kb--;o.vx=o.kv*0.5;o.kv*=0.85}
else{
if(o.cd<=0&&Math.abs(dx)<260&&(dx>0)!==(o.d>0)){o.d=dx>0?1:-1;o.cd=90}
o.vx=(Math.abs(dx)<220&&(dx>0)===(o.d>0))?0:o.d*0.6}
mv(o);
ax=Math.floor((o.x+(o.d>0?o.w+3:-3))/T);ay=Math.floor((o.y+o.h+3)/T);
if(o.kb<=0&&(o.wall||(o.g&&!gnd(ax,ay)))){o.d=-o.d}}
else if(tp===9){
var ex9=P.x+P.w/2-(o.x+o.w/2),ey9=P.y+P.h/2-(o.y+o.h/2),l9=Math.sqrt(ex9*ex9+ey9*ey9)||1;
if(o.kb>0){o.kb--;o.vx=o.kv;o.vy*=0.8;o.kv*=0.85}
else if(o.stt>0){
o.stt--;o.vx*=0.9;o.vy*=0.9;
if(o.stt<=0){burst(o.x+o.w/2,o.y+o.h/2,40,2);shake=8;snd('boom');if(l9<90){hurt(o)}E[i]=E[E.length-1];E.pop();continue}}
else if(l9<64){o.stt=36;snd('fuse')}
else if(l9<340){o.vx+=(ex9/l9*1.9-o.vx)*0.05;o.vy+=(ey9/l9*1.5-o.vy)*0.05}
else{o.vx+=(Math.sin(tm*0.03+o.bx)*0.8-o.vx)*0.05;o.vy+=((o.by-o.y)*0.03+Math.sin(tm*0.05+o.bx)*0.3-o.vy)*0.08}
fly(o);o.d=o.vx>=0?1:-1}
else if(tp===10){
o.vy=Math.min(o.vy+0.5,10);
if(o.kb>0){o.kb--;o.vx=o.kv;o.kv*=0.85}else{o.vx=0}
mv(o);o.d=dx>0?1:-1;
if(o.stt>0){o.stt--}
if(o.kb<=0){o.cd--;if(o.cd<=0&&Math.abs(dx)<440&&Math.abs(dy)<260){o.cd=120;o.stt=18;snd('spit');lob(o,clamp(dx/50,-7,7),-7.5)}}}
else if(tp===12){
o.vy=Math.min(o.vy+0.55,12);
if(o.kb>0){o.kb--;o.vx=o.kv*0.3;o.kv*=0.85}
else if(o.st===0){o.d=dx>0?1:-1;o.vx=o.d*0.8;o.cd--;if(o.cd<=0&&Math.abs(dx)<420){o.st=1;o.stt=30;o.vx=0;snd('wind')}}
else if(o.st===1){o.vx=0;o.stt--;if(o.stt<=0){o.st=2;o.stt=8;o.vy=-13;o.vx=o.d*clamp(Math.abs(dx)/36,2,7);o.g=0;snd('jmp')}}
else if(o.st===2){
if(o.stt>0){o.stt--}
else if(o.g){o.vx=0;o.st=3;o.stt=45;shake=10;snd('slam');burst(o.x+o.w/2,o.y+o.h,20,3);E.push({t:5,x:o.x+o.w/2-14,y:o.y+o.h-20,w:28,h:20,vx:4.5,vy:0,hp:1,fl:0,lid:-1,lf:-1,l:50,wv:1});E.push({t:5,x:o.x+o.w/2-14,y:o.y+o.h-20,w:28,h:20,vx:-4.5,vy:0,hp:1,fl:0,lid:-1,lf:-1,l:50,wv:1})}}
else{o.vx=0;o.stt--;if(o.stt<=0){o.st=0;o.cd=80}}
mv(o);o.x=clamp(o.x,o.bx-18*T,o.bx+18*T)}
else if(tp===11){
if(o.kb>0){o.kb--;o.x+=o.kv*0.5;o.kv*=0.85}
else{
var l11=Math.sqrt(dx*dx+dy*dy)||1;
if(l11<420){o.vx+=(dx/l11*1.25-o.vx)*0.04;o.vy+=(dy/l11*1.25-o.vy)*0.04}
else{o.vx*=0.95;o.vy+=((o.by-o.y)*0.02-o.vy)*0.05}
o.x+=o.vx;o.y+=o.vy+Math.sin(tm*0.08+o.bx)*0.6;o.d=o.vx>=0?1:-1}}
hitE(o);
for(var f=0;f<FB.length;f++){
var b=FB[f];
if(o.lf!==b.id&&ov(b.x,b.y,28,20,o.x,o.y,o.w,o.h)){o.lf=b.id;o.hp-=3;o.fl=6;addDN(o.x+o.w/2,o.y,3,1);burst(o.x+o.w/2,o.y+o.h/2,10,1)}}
if(o.hp<=0){addRing(o.x+o.w/2,o.y+o.h/2,tp===12?110:46,18,1);if(tp===12){banner('분리수거통 대장을 쓰러뜨렸다');shake=14;hs=10}
burst(o.x+o.w/2,o.y+o.h/2,18,2);snd('kill');kil++;
var gv=GVB[tp];if(eq[4]){gv=Math.ceil(gv*1.5)}gv=Math.ceil(gv*(1+ng*0.5));dropGeo(o.x+o.w/2,o.y+o.h/2,gv);
E[i]=E[E.length-1];E.pop();continue}
if(ov(P.x,P.y,P.w,P.h,o.x,o.y,o.w,o.h)){hurt(o)}}
for(var g=FB.length-1;g>=0;g--){
var q=FB[g];q.x+=q.vx;q.l--;
if(q.l<=0||sol(Math.floor((q.x+14)/T),Math.floor((q.y+10)/T))){burst(q.x+14,q.y+10,8,1);FB[g]=FB[FB.length-1];FB.pop()}}}

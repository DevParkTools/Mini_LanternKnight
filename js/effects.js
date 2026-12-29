function addDN(x,y,v,k){if(dnc>=DN){dnc=DN-1}DX[dnc]=x+(Math.random()-0.5)*14;DY[dnc]=y;DV[dnc]=v;DL[dnc]=40;DK[dnc]=k;dnc++}
function addRing(x,y,m,l,k){if(rnc>=RN){rnc=RN-1}RX[rnc]=x;RY[rnc]=y;RR[rnc]=m*0.25;RM[rnc]=m;RL[rnc]=l;RK[rnc]=k;rnc++}
function updFx(){
for(var q=dnc-1;q>=0;q--){DY[q]-=0.9;DL[q]--;if(DL[q]<=0){dnc--;DX[q]=DX[dnc];DY[q]=DY[dnc];DV[q]=DV[dnc];DL[q]=DL[dnc];DK[q]=DK[dnc]}}
for(var r=rnc-1;r>=0;r--){RR[r]+=(RM[r]-RR[r])*0.25;RL[r]--;if(RL[r]<=0){rnc--;RX[r]=RX[rnc];RY[r]=RY[rnc];RR[r]=RR[rnc];RM[r]=RM[rnc];RL[r]=RL[rnc];RK[r]=RK[rnc]}}}
function drawFx(){
var q;
for(q=0;q<rnc;q++){X.globalAlpha=Math.min(1,RL[q]/10);X.strokeStyle=RK[q]?'#ffb860':'#ffffff';X.lineWidth=RK[q]?4:2;X.beginPath();X.arc(RX[q],RY[q],RR[q],0,6.2832);X.stroke()}
X.globalAlpha=1;
for(q=0;q<dnc;q++){X.globalAlpha=Math.min(1,DL[q]/12);txt(''+DV[q],DX[q],DY[q],DK[q]?22:15,DK[q]?'#ffd070':'#ffffff')}
X.globalAlpha=1}
function banner(s){bn=s;bt=150}
function burst(x,y,n,c){for(var i=0;i<n&&pc<PN;i++){PX[pc]=x;PY[pc]=y;PVX[pc]=(Math.random()-0.5)*6;PVY[pc]=(Math.random()-0.7)*6;PLF[pc]=30+Math.random()*20;PCI[pc]=c;pc++}}
function glow(x,y,r,k,a){X.globalAlpha=a;X.drawImage(GS[k],x-r,y-r,r*2,r*2);X.globalAlpha=1}

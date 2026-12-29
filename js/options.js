DPQuality.onChange(resize);
DPSettings.setup({
theme:{bg:'#1c2036',text:'#eef4f8',accent:'#ffd23c',accentText:'#1c2036',line:'#0a0c16',off:'#4a5480'},
onChange:saveOP,
rows:[
DPFx.row,
{tab:'sound',type:'toggle',label:'소리 끄기',get:function(){return !!mute},set:function(v){mute=v?1:0}},
{tab:'sound',type:'range',label:'소리 크기',get:function(){return OP.v},set:function(v){OP.v=v},done:function(){snd('ui')}},
{tab:'control',type:'range',label:'버튼 크기',min:0.8,max:1.15,step:0.05,when:function(){return tc},get:function(){return OP.ps},set:function(v){OP.ps=v;layoutT()}},
{tab:'control',type:'range',label:'버튼 진하기',min:0.4,max:1,step:0.05,when:function(){return tc},get:function(){return OP.po},set:function(v){OP.po=v}},
{tab:'control',type:'toggle',label:'왼손 모드',when:function(){return tc},get:function(){return !!OP.l},set:function(v){OP.l=v?1:0;layoutT()}}
],
onOpen:function(){clearKeys()}
});

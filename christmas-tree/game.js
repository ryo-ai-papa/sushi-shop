const $=s=>document.querySelector(s),canvas=$('canvas'),tray=$('section'),modal=$('dialog')
let items=[],historyStack=[],selected=0,finished=false,drag=null,W,H,S,base
function choose(i){
 selected=i
 Array.from(tray.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
icons.forEach((im,i)=>{
 let b=document.createElement('button')
 b.setAttribute('aria-label',names[i]);b.append(im.cloneNode());b.onclick=()=>choose(i);tray.append(b)
})
choose(0)
function landscape(w,h,s,scale){
 const bg=document.createElement('canvas')
 bg.width=w*scale;bg.height=h*scale
 const a=bg.getContext('2d')
 a.scale(scale,scale);a.translate(w/2,h);a.scale(s,s)
 const L=w/2/s,T=h/s
 let seed=341
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 function gradient(y,z,...colors){
 let g=a.createLinearGradient(0,y,0,z);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
 function shape(f,d){a.fillStyle=f;a.fill(new Path2D(d))}
 function oval(x,y,r,b,f){a.fillStyle=f;a.beginPath();a.ellipse(x,y,r,b,0,0,7);a.fill()}
 function rect(x,y,w,h,f){a.fillStyle=f;a.fillRect(x,y,w,h)}
 function glow(x,y,r){let g=a.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffe799aa');g.addColorStop(1,'#ffc45600');oval(x,y,r,r,g)}
 rect(-L,-T,2*L,T,gradient(-T,0,'#172f5b','#416fa1','#a0cedd','#ffe2bc'))
 for(let i=0;i<1.1*L;i++){
 let x=(random()*2-1)*L,y=-random()*T,r=random()*1.9+.35
 oval(x,y,r,r,'#fffdf1bb')
 if(i%15===0){glow(x,y,13);a.save();a.translate(x,y);shape('#fff5bd','M0 -8Q1 0 6 0Q1 1 0 8Q-1 1 -6 0Q-1 0 0 -8');a.restore()}
 }
 for(let j of [-1,1]){
 a.save();a.scale(j,1)
 for(let x=100;x<L+60;x+=17+random()*22){
 let y=-70-random()*44
 a.save();a.translate(x,y);let k=random()+.4;a.scale(k,k)
 shape('#658caa','M0 -81L-16 -42H-11L-24 -19H-16L-31 6H31L16 -19H24L11 -42H16Z')
 shape('#d6ecf4','M0 -81L-13 -48L-3 -55L3 -51L7 -56L13 -48Z');a.restore()
 }
 for(let x=165;x<L+50;x+=126){
 a.save();a.translate(x,j===1?-65:-48)
 rect(-34,-54,68,57,'#ab6551');rect(15,-82,11,33,'#8c5045')
 shape('#804450','M-45 -49L0 -90L45 -49Z')
 shape('#fffdf3','M-49 -50L-5 -94Q0 -98 5 -94L49 -50Q49 -41 38 -45L0 -77L-38 -45Q-49 -41 -49 -50')
 for(let m of [-17,17]){glow(m,-28,30);rect(m-9,-39,18,23,'#ffda78');rect(m-1,-39,2,23,'#b56d37');rect(m-9,-29,18,2,'#b56d37')}
 a.restore()
 }
 a.restore()
 }
 oval(0,26,L*2,113,gradient(-90,0,'#e5f6ff','#b9d6eb'))
 oval(-L,40,L*1.7,107,'#f8fcff');oval(L,60,L*1.7,122,'#eef9ff')
 for(let j of [-1,1]){
 a.save();a.scale(j,1);a.translate(L,-T)
 let len=w<760?L*.32:Math.min(L*.48,225)
 a.lineWidth=2.5;a.strokeStyle='#142740';a.beginPath()
 for(let i=0;i<=100;i++){
 let t=i/100,x=-t*len,y=48+22*Math.sin(t*3.5)-t*13
 if(i){a.beginPath();a.moveTo(-len*(t-.01),48+22*Math.sin((t-.01)*3.5)-(t-.01)*13);a.lineTo(x,y);a.stroke()}
 if(i%15===5){glow(x,y+8,16);rect(x-2,y,4,6,'#443530');oval(x,y+9,4.5,6,['#ff7560','#ffeb97','#83ebcc'][i%4%3])}
 }a.stroke();a.restore()
 }
 oval(0,-25,127,17,'#cadaeb')
 rect(-17,-101,34,65,'#825034')
 shape('#ba4935','M-49 -70H49L39 -22Q0 -15 -39 -22Z')
 shape('#eb6241','M-43 -61H-8V-21L-37 -23Z')
 rect(-44,-39,88,7,'#ffc766')
 for(let n=4;n>=0;n--){
 a.save();a.translate(0,-405+n*52)
 let width=60+n*24,height=112+n*8
 a.scale(width/100,height/100)
 const outline='M-4 4Q0 -4 4 4Q43 56 96 77C109 86 88 98 65 90Q55 104 34 94Q21 108 0 98Q-21 108 -34 94Q-55 104 -65 90C-88 98 -109 86 -96 77Q-43 56 -4 4'
 a.translate(0,4);shape('#103e40',outline);a.translate(0,-4)
 shape(gradient(0,100,n?'#0e5141':'#56b676','#21865a','#10604b'),outline)
 for(let j of [-1,1]){
 a.save();a.scale(j,1)
 shape('#58b97899','M4 6Q46 60 95 77Q75 84 54 68L60 78Q30 66 4 6')
 shape('#90d88b66','M29 46Q42 65 77 80Q50 78 29 46')
 for(let i=0;i<34;i++){
 let y=random()*54+33,x=random()*(y-22)
 a.save();a.translate(x,y);a.rotate(-x*.018);oval(0,0,1.6,4+random()*4,i%2?'#a5daa635':'#063e4038');a.restore()
 }a.restore()}
 a.restore()
 }
 return bg
}
function layout(){
 W=canvas.clientWidth;H=canvas.clientHeight;S=Math.min(W/365,(H-$('h1').offsetHeight-16)/445)
 let d=Math.min(devicePixelRatio,3);canvas.width=W*d;canvas.height=H*d
 base=landscape(W,H,S,d);paint()
}
function render(ctx,bg,w,h,s,t,celebrate){
 ctx.save();ctx.drawImage(bg,0,0,w,h);ctx.translate(w/2,h);ctx.scale(s,s)
 for(let {i,x,y} of items){
 let size=i===3?62:51
 ctx.shadowColor='#07343288';ctx.shadowBlur=3;ctx.shadowOffsetY=2
 ctx.drawImage(icons[i],x-size/2,y-size/2,size,size)
 }
 ctx.shadowColor='transparent'
 if(celebrate){
 for(let i=0;i<85;i++){
 let x=Math.sin(i*136)*w/s*.49+6*Math.sin(t+i),y= -h/s+((i*71+t*(16+i%27))%(h/s))
 ctx.fillStyle='#ffffffe0';ctx.beginPath();ctx.arc(x,y,1+i%4*.65,0,7);ctx.fill()
 }
 for(let i=0;i<28;i++){
 let y=-410+i*13,x=(i%2?-1:1)*(31+i*5+9*Math.sin(i))
 ctx.globalAlpha=.65+.34*Math.sin(t*2+i)
 let g=ctx.createRadialGradient(x,y,1,x,y,25);g.addColorStop(0,'#fffed4');g.addColorStop(.2,'#ffd35299');g.addColorStop(1,'#ffb51000');ctx.fillStyle=g;ctx.fillRect(x-25,y-25,50,50)
 }
 }
 ctx.restore()
}
function paint(){render(canvas.getContext('2d'),base,canvas.width,canvas.height,S*canvas.width/W,performance.now()/1000,finished)}
new ResizeObserver(layout).observe(canvas)
Promise.all(icons.map(i=>i.decode())).then(layout)
setInterval(()=>{if(finished)paint()},40)
function point(e){
 let r=canvas.getBoundingClientRect(),limit=Math.min(W/2/S-32,170)
 return {x:Math.max(-limit,Math.min(limit,(e.clientX-r.left-W/2)/S)),y:Math.max(-412,Math.min(-32,(e.clientY-r.bottom)/S))}
}
function remember(){historyStack.push(items.map(o=>({...o})))}
canvas.onpointerdown=e=>{
 if(finished||drag||!e.isPrimary)return
 let {x,y}=point(e)
 canvas.setPointerCapture(e.pointerId)
 let obj=items.findLast(o=>Math.hypot(x-o.x,y-o.y)<26)
 drag={id:e.pointerId,x,y,obj,dx:x-obj?.x,dy:y-obj?.y}
}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let {x,y}=point(e),d=drag
 if(!d.moved&&Math.hypot(d.x-x,d.y-y)*S>7){d.moved=true;if(d.obj)remember()}
 if(d.moved&&d.obj){
 d.obj.x=Math.max(-155,Math.min(155,x-d.dx));d.obj.y=Math.max(-412,Math.min(-32,y-d.dy));paint()
 }
}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let {x,y}=point(e)
 if(!drag.moved||!drag.obj){
 if(selected===3&&y<-360&&Math.abs(x)<38){x=0;y=-405}
 remember();items.push({x,y,i:selected})
 sounds.place()
 }
 drag=null;paint()
}
canvas.onpointercancel=()=>{drag=null}
$('#undo').onclick=()=>{items=historyStack.pop()||items;paint()}
function mode(on){
 finished=on;tray.hidden=$('#edit').hidden=on;$('#done').hidden=!on
 $('h1').textContent=on?'メリークリスマス！':'クリスマスツリーをかざろう！';layout()
 if(on)sounds.finish();else sounds.stop()
}
$('#finish').onclick=()=>mode(true)
$('#back').onclick=()=>mode(false)
$('#again').onclick=$('#clearAll').onclick=()=>items.length?modal.showModal():mode(false)
$('#cancel').onclick=()=>modal.close()
$('#yes').onclick=()=>{remember();items=[];modal.close();mode(false)}
$('#save').onclick=()=>{
 let out=document.createElement('canvas');out.width=1200;out.height=1500
 render(out.getContext('2d'),landscape(400,500,1,3),1200,1500,3,1,true)
 let link=document.createElement('a');link.href=out.toDataURL();link.download='christmas-tree.png';link.click()
}

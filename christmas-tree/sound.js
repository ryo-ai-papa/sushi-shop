const sounds=(()=>{
 const button=document.querySelector('#sound')
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 let ctx,output,enabled=true,last=-1
 if(!AudioEngine)button.hidden=true
 function unlock(){
  if(!enabled||!AudioEngine)return
  try{
   if(!ctx)ctx=new AudioEngine()
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }catch{ /* 音が使えない環境でも遊べるようにする */ }
 }
 for(const event of ['touchend','pointerup','keydown','click']){
  document.addEventListener(event,e=>{
   if(!button.contains(e.target))unlock()
  },{capture:true,passive:true})
 }
 // 余韻と予約済みの音をまとめて消し、再開時には新しい出力を使う。
 function stop(){
  if(!output)return
  const old=output
  output=null
  old.gain.setTargetAtTime(0,ctx.currentTime,.004)
  setTimeout(()=>old.disconnect(),35)
 }
 button.onclick=()=>{
  enabled=!enabled
  button.setAttribute('aria-pressed',String(enabled))
  if(enabled)unlock()
  else stop()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 // 各音は開始秒、MIDI音高、余韻の秒数、強さ、倍音の周波数比で指定。
 function play(notes){
  if(!enabled||!ctx)return
  stop()
  output=ctx.createGain()
  output.gain.value=.085
  output.connect(ctx.destination)
  const start=ctx.currentTime+.006
  for(const [delay,key,length,level=1,ratio=2.01] of notes){
   const time=start+delay
   // 完成音だけ、少しずれた響きと短い金属質の倍音を重ねる。
   const partials=notes===fanfare
    ? [[1,level,length],[1.003,level*.22,length*.8],[2.42,level*.18,.27],[3.17,level*.07,.14]]
    : [[1,level,length],[ratio,level*.2,length*.48],[3.96,level*.055,length*.32]]
   for(const [multiple,volume,duration] of partials){
    const tone=ctx.createOscillator(),env=ctx.createGain()
    tone.frequency.value=440*2**((key-69)/12)*multiple
    env.gain.setValueAtTime(0,time)
    env.gain.linearRampToValueAtTime(volume,time+.009)
    env.gain.exponentialRampToValueAtTime(.0001,time+duration)
    tone.connect(env).connect(output)
    tone.start(time)
    tone.stop(time+duration+.01)
   }
  }
 }
 const ornaments=[
  [[0,76,.65,1,2.42]],
  [[0,67,.32,1.15,3]],
  [[0,74,.34,.8],[.095,81,.55,.85]],
  [[0,72,.36,.85],[.085,76,.32,.75],[.17,79,.45,.8,2.42]]
 ]
 const fanfare=[
  [0,84,.92,.58],[.105,88,1.05,.62],
  [.48,84,.92,.54],[.585,91,1.05,.56],
  [.96,81,.82,.48],[1.065,89,.9,.53],
  [1.32,86,.8,.47],[1.47,83,.82,.43],
  [1.65,79,1.16,.33],[1.70,84,1.16,.56],
  [1.76,88,1.1,.38],[1.84,91,1.08,.43]
 ]
 return {
  place(){
   last=(last+1+Math.floor(Math.random()*(ornaments.length-(last<0?0:1))))%ornaments.length
   play(ornaments[last])
  },
  finish:()=>play(fanfare),stop
 }
})()

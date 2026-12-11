const $ = selector => document.querySelector(selector);
const roe = [[20,22],[34,16],[46,22],[55,30],[16,33],[29,28],[41,32],[27,39],[42,42]].map(([x,y]) =>
  `<circle cx="${x}" cy="${y}" r="8" fill="#ef732b" stroke="#bc4922" stroke-width="1.5"/><circle cx="${x-2}" cy="${y-3}" r="2.4" fill="#ffe9a3"/>`).join('');
const foods = [
  ['いくら',roe],
  ['サーモン','<path d="M5 34Q15 20 35 11Q50 7 66 21L56 37 17 47 5 41Z" fill="#ef8057" stroke="#bd613c" stroke-width="2"/><path d="M17 23q4 10 16 16m-4-24q3 10 17 20m-4-24q4 10 15 17" stroke="#ffdfaf" fill="none" stroke-width="4"/>'],
  ['まぐろ','<path d="m5 33 37-22q10-4 23 9l-3 12-41 17L5 42Z" fill="#b93d4b"/><path d="m5 33 37-22q10-4 23 9L20 40Z" fill="#e36771"/><path d="m22 25 12 6m1-14 12 7" stroke="#f19094" stroke-width="2"/>'],
  ['えび','<path d="m51 20 8-16 3 10 8-2-8 15Z" fill="#c85636"/><path d="M7 39Q15 12 45 13q13 0 15 11-1 7-11 7-19-1-32 15Z" fill="#ffdab3" stroke="#c97750" stroke-width="2"/><path d="M19 23q9 1 11 10m0-17q8 3 10 12m0-15q8 3 10 13" fill="none" stroke="#ed9468" stroke-width="5"/>'],
  ['玉子','<path d="m5 27 37-17q4-2 8 0l16 8v17L25 51 5 42Z" fill="#e8a232" stroke="#ba822e" stroke-width="2"/><path d="m6 27 37-16 21 8-40 17Z" fill="#ffdc61"/><path d="m27 40 33-13m-32 18 30-12" stroke="#ffd268" stroke-width="2"/>']
];
const ns = 'http://www.w3.org/2000/svg';
const symbol = i => `<use href="#food${i}"/>`;
foods.forEach(([name,art],i)=>{
  $('#defs').insertAdjacentHTML('beforeend',`<g id="food${i}">${art}</g>`);
  const button=document.createElement('button');
  button.innerHTML=`<svg viewBox="-5 -5 83 67" aria-hidden="true">${symbol(i)}</svg>${name}`;
  button.onclick=()=>add(i);
  $('#foods').append(button);
});
// A sunflower spiral spaces the grains evenly across the oval rice surface.
const grainCount = 300;
$('#defs').insertAdjacentHTML('beforeend', `
  <g id="grain">
    <path d="M-6 1C-7-2-4-4 0-4C4-4 7-2 6 1C5 4 0 5-4 4Q-6 3-6 1Z"
          fill="#fffcf0" stroke="#d9caa8" stroke-width=".9"/>
    <path d="M-4 0Q-3-2 1-2" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
  </g>`);
for (let n = 0; n < grainCount; n++) {
  const angle = n * 2.399963;
  const radius = Math.sqrt((n + 0.5) / grainCount);
  const x = 200 + 134 * radius * Math.cos(angle);
  const y = 109 + 61 * radius * Math.sin(angle);
  const tilt = (n * 47) % 126 - 63;
  $('#rice').insertAdjacentHTML('beforeend',
    `<use href="#grain" transform="translate(${x} ${y}) rotate(${tilt}) scale(${0.8 + (n % 5) * 0.06})"/>`);
}

// Alternate distant spots, then rotate the pattern for the next layer.
const spots = [[0,0],[-.82,-.42],[.82,.42],[-.4,.84],[.4,-.84],
               [-.98,.12],[.98,-.12],[-.23,-.42],[.23,.42],[0,.99],[0,-.99]];
function toppingPosition(n) {
  const [u,v] = spots[n % spots.length];
  const layer = Math.floor(n / spots.length);
  const angle = layer * 2.399963;
  const x = u * Math.cos(angle) - v * Math.sin(angle);
  const y = u * Math.sin(angle) + v * Math.cos(angle);
  return [200 + 108 * x, 109 + 46 * y];
}
let stack=[], finished=false;
function add(i){
  const n=stack.length,[x,y]=toppingPosition(n);
  const group=document.createElementNS(ns,'g');
  group.setAttribute('transform',`translate(${x} ${y}) rotate(${n*17%45-22}) scale(.72) translate(-35 -30)`);
  group.innerHTML=`<g class="pop">${symbol(i)}</g>`;
  $('#pieces').append(group);
  stack.push(i);
  update();
}
function update(){
  $('.count b').textContent=stack.length;
  $('#undo').disabled=$('#done').disabled=!stack.length;
  $('#picker').hidden=finished;
  document.body.classList.toggle('finished',finished);
  $('h1').textContent=finished?(stack.every(i=>i===0)?'いくらどん！':'オリジナルかいせんどん！'):'オリジナル海鮮丼をつくろう！';
  $('#undo').textContent=finished?'←　もどる':'↶　ひとつ もどす';
  $('#done').textContent=finished?'もういっかい':'できあがり！　→';
  $('#bowl').setAttribute('viewBox', finished ? '20 -145 360 380' : '0 0 400 250');
  $('#bowl').setAttribute('aria-label',finished?'完成した丼の前で、男の子が手を合わせて「いただきます！」':'盛りつけ中の丼');
}
$('#undo').onclick=()=>{
  if(finished) finished=false;
  else {stack.pop();$('#pieces').lastElementChild.remove();}
  update();
};
$('#done').onclick=()=>{
  if(finished){stack=[];$('#pieces').replaceChildren();}
  finished=!finished;
  update();
};
update();

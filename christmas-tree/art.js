const red='#f33e44',gold='#ffcb37',white='#fffdf2',green='#23945c',ink='#492e2a',tan='#d88a46'
const p=(d,f='none',s=ink,w=2.5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const c=(x,y,r,f,s='none',ry=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="2.3"/>`
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const face=(x,y)=>c(x-7,y,2,ink)+c(x+7,y,2,ink)+c(x-10,y+4,3,'#ff9583','none',2)+c(x+10,y+4,3,'#ff9583','none',2)+p('M'+(x-3)+' '+(y+3)+'q3 4 6 0','none',ink,1.7)
const bow=p('M30 25Q3 2 8 24Q2 43 29 31L18 47L29 44L32 34L40 48L49 45L37 30Q62 44 56 23Q60 3 34 25Z',red)+c(32,27,7,'#ff6961',ink)
const cane='M18 54L33 16C39 2 58 12 50 26'
const names='あかいボール あおいボール きんのボール ほし ベル リボン ゆきのけっしょう キャンディケイン プレゼント サンタさん トナカイ ゆきだるま ジンジャーブレッドマン くつした ハート いちご いくらのおすし'.split(' ')
const art=[
...[red,'#329bf4',gold].map((f,i)=>c(32,9,5,'none',ink)+p('M24 19V11H40V19',gold)+c(32,37,22,f,ink)+p('M14 42Q37 57 51 29Q53 53 33 57Q19 57 14 42',['#c92539','#2462ce','#ef9217'][i],'none')+c(23,28,4,white)+c(30,23,2,white)),
p('M32 5Q35 5 41 22L57 24Q62 25 57 30L45 41L48 56Q48 61 43 58L32 51L17 59Q13 60 16 49L18 40L5 28Q2 23 12 23L24 22Q30 5 32 5',gold)+face(32,32),
c(32,51,7,'#ec8724',ink)+p('M10 46C23 36 8 17 32 16C55 17 42 35 54 46Q57 52 32 51Q7 52 10 46',gold)+p('M17 42H47')+'<g transform="translate(13 -2) scale(.59)">'+bow+'</g>',
'<g transform="translate(-3 1) scale(1.09)">'+bow+p('M14 19L19 21M48 21L52 19','none',white,3)+'</g>',
['#3386ba','#b9efff'].map((f,i)=>rep(6,j=>`<g transform="rotate(${60*j} 32 32)">`+p('M32 6V32M24 12L32 19L40 12','none',f,i?4:8)+'</g>')).join('')+c(32,32,5,white),
p(cane,'none',ink,15)+p(cane,'none',white,11)+p(cane,'none',red,11).replace('/>',' stroke-linecap="butt" stroke-dasharray="7 7"/>'),
p('M10 24H54V56H10Z',red)+p('M7 18H57V30H7Z','#ff6051')+p('M27 19V56H37V19C65 10 39 -2 32 16C24 -1 2 10 27 19',gold),
p('M9 30Q14 -9 48 10L59 26H45',red)+c(56,26,6,white,ink)+c(31,39,21,white,ink)+c(31,33,17,'#ffd3a5')+p('M10 30Q4 23 12 20Q32 14 49 20Q56 24 49 30Q30 26 10 30',white)+face(31,34)+c(31,40,4,'#f48a69'),
p('M23 25L14 14V6M14 14L6 11M41 25L50 14V6M50 14L58 11','none','#794127',6)+p('M21 25Q-4 10 8 34L19 39M43 25Q68 10 56 34L45 39',tan)+c(32,38,21,tan,ink)+c(32,47,12,'#ffe1ae','none',10)+face(32,37)+c(32,44,6,red,ink),
c(32,45,18,white,ink,15)+c(32,25,16,white,ink)+face(32,24)+p('M15 34Q31 40 49 34L50 41L43 43L48 53H39L36 44H15Z',red)+p('M15 18H49L43 15V5H22V15Z','#365577')+c(31,50,2,ink),
p('M22 28A14 14 0 1 1 42 28L52 25C65 24 60 41 44 39L50 50C55 62 39 64 32 48C25 64 9 62 14 50L20 39C4 41 -1 24 12 25Z',tan)+face(32,18)+c(32,33,3,red)+c(32,41,3,green)+p('M15 30L17 35M49 30L47 35M19 49L24 52M45 49L40 52','none',white,3),
p('M24 15H50V43Q49 54 25 59Q-3 58 11 39L24 33Z',red)+p('M19 8H54V21H19Z',white)+p('M11 40Q27 41 24 59Q-1 57 11 40',white)+c(37,31,4,gold),
p('M32 57C-24 20 21 -5 32 19C43 -5 88 20 32 57','#ff526b')+c(18,21,4,white),
p('M32 59C17 59 -11 11 32 14C75 11 47 59 32 59',red)+p('M32 16L28 5H35L34 15Q47 8 52 13L42 18L47 24L36 21L32 28L27 21L16 24L21 18L13 12Q20 10 32 16',green)+rep(9,i=>c([18,25,39,46,24,32,40,29,35][i],[29,32,32,29,40,39,40,49,49][i],1.6,'#ffe299','none',2.4)),
p('M5 24V45C5 62 59 62 59 45V24Z','#243d3b')+c(32,25,27,white,ink,14)+rep(12,i=>{let x=[17,27,38,48,12,22,33,44,53,21,32,43][i],y=[19,14,14,18,25,22,21,22,26,29,30,29][i];return c(x,y,5.7,'#ff761c','#be4016')+c(x-2,y-2,1.6,'#ffe399')})+p('M13 40V47','none','#62746a',4)
]
const icons=art.map(a=>{let im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256" stroke-linejoin="round" stroke-linecap="round">'+a+'</svg>');return im})

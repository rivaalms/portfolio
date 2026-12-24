import sharp from 'sharp'

// Cut-paper kit: every piece gets a scissor-cut edge, a pale paper core at the rim, a fibre texture and a shadow.
export const C = { cream:'#efe6d2', paper:'#d2cdc2', ink:'#1b1a17', red:'#b23a1e', deep:'#97260f', sky:'#e2bd72', ray:'#d9ab58', far:'#9db0a0', mid:'#5f8a7a', near:'#35645a', dark:'#1f3f39', teal:'#2f6f76', blue:'#8fb0b5', skin:'#a5673f', skin2:'#8a5230', pink:'#d99a80', wood:'#7a4a2b', road:'#38342e', mustard:'#d99a2b' }
const f = (id, dy, blur, op, rim, wob=5, seed=2) => `<filter id="${id}" x="-10%" y="-10%" width="120%" height="130%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="${seed}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="${wob}" xChannelSelector="R" yChannelSelector="G" result="s"/>
<feMorphology in="s" operator="dilate" radius="${rim}" result="d"/><feFlood flood-color="#f7f0e0"/><feComposite in2="d" operator="in" result="rim"/>
<feTurbulence type="fractalNoise" baseFrequency=".16 .12" numOctaves="3" seed="9" result="n"/><feDiffuseLighting in="n" surfaceScale=".7" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting>
<feComposite in="s" in2="l" operator="arithmetic" k1=".98" k2=".16" result="t"/><feComposite in="t" in2="s" operator="in" result="tex"/>
<feMerge result="p"><feMergeNode in="rim"/><feMergeNode in="tex"/></feMerge>
<feGaussianBlur in="d" stdDeviation="${blur}" result="b"/><feOffset in="b" dx="${dy*.45}" dy="${dy}" result="o"/><feFlood flood-color="#1a120a" flood-opacity="${op}"/><feComposite in2="o" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="p"/></feMerge></filter>`
export const defs = `<defs>${f('a',4,4,.38,1.2)}${f('b',9,8,.42,1.8,6,5)}${f('c',18,16,.5,2.4,8,7)}</defs>`
export const cut = (lvl, inner, t='') => `<g filter="url(#${lvl})"><g ${t && `transform="${t}"`}>${inner}</g></g>`
export const p = (d, fill, x='') => `<path d="${d}" fill="${fill}" ${x}/>`
export const o = (x,y,r,fill,ry=r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${fill}"/>`
export const r = (x,y,w,h,fill,rx=0,x2='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${x2}/>`
export const line = (d,c,w,x='') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`
export const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 1720 1120" width="2580" height="1680">${defs}${body}</svg>`
export const rays = (cx,cy,n,R,fill) => Array.from({length:n},(_,i)=>{const a=(i/n)*Math.PI*2,b=((i+.5)/n)*Math.PI*2;return `M${cx},${cy} L${cx+R*Math.cos(a)},${cy+R*Math.sin(a)} L${cx+R*Math.cos(b)},${cy+R*Math.sin(b)} Z`}).map(d=>p(d,fill)).join('')
export const frond = (a,s,fill) => p('M0,0 Q50,-46 120,-34 L104,-24 L134,-22 L116,-10 L146,-2 L122,2 L140,18 Q70,-8 0,0 Z',fill,`transform="rotate(${a}) scale(${s})"`)
export const cloud = (x,y,s) => cut('a', p('M0,60 Q-10,30 30,28 Q40,-6 84,4 Q110,-34 156,-10 Q196,-22 210,14 Q256,16 250,60 Z',C.cream), `translate(${x},${y}) scale(${s})`)
const face = (x,y,k) => o(x-6.5*k,y,1.9*k,C.ink)+o(x+6.5*k,y,1.9*k,C.ink)+line(`M${x-5*k},${y+8.5*k} Q${x},${y+13*k} ${x+5*k},${y+8.5*k}`,C.ink,1.5*k)
export const person = (x,y,s,top,bottom,hair,wave=true,scarf='') => cut('a',
  p('M-20,60 L-24,120 L-6,120 L0,74 L6,120 L24,120 L20,60 Z',bottom)+p('M-24,4 Q0,-10 24,4 L26,68 L-26,68 Z',top)
  +(wave?line('M22,12 L46,-26',top,13)+o(48,-32,8,C.skin):line('M22,12 L32,48',top,13)+o(33,54,8,C.skin))+line('M-22,12 L-32,48',top,13)+o(-33,54,8,C.skin)
  +(scarf?p('M-21,-26 Q-22,-54 0,-54 Q22,-54 21,-26 Q24,4 0,10 Q-24,4 -21,-26 Z',scarf)+o(1,-28,13,C.skin,15)+face(1,-29,.8):o(0,-26,18,C.skin,20)+p('M-19,-28 Q-20,-52 2,-50 Q22,-48 19,-26 Q10,-38 -4,-36 Q-14,-36 -19,-28 Z',hair)+face(0,-24,1)), `translate(${x},${y}) scale(${s})`)
export const banana = (x,y,rot,s,fill,rib) => cut('c', p('M0,0 C-70,-90 -84,-250 -10,-420 C10,-380 40,-340 52,-300 L30,-286 L64,-262 C72,-230 76,-200 74,-176 L44,-160 L72,-140 C66,-90 40,-40 0,0 Z',fill)+line('M0,0 C-10,-140 -20,-280 -10,-400',rib,5)+line('M-6,-90 L-48,-130 M-10,-150 L-60,-196 M-14,-220 L-56,-262 M-14,-290 L-40,-322 M-4,-80 L46,-108 M-8,-140 L40,-180',rib,2.5,'opacity=".6"'), `translate(${x},${y}) rotate(${rot}) scale(${s})`)
export const check = (x,y,s=1) => o(x,y,26*s,C.near)+line(`M${x-11*s},${y+1*s} L${x-3*s},${y+10*s} L${x+13*s},${y-9*s}`,C.cream,6*s)
export const cross = (x,y,s=1) => o(x,y,26*s,C.red)+line(`M${x-9*s},${y-9*s} L${x+9*s},${y+9*s} M${x+9*s},${y-9*s} L${x-9*s},${y+9*s}`,C.cream,6*s)
export const sheet = (x,y,rot,s,mark,lvl='a',tint=C.cream) => cut(lvl, p('M-60,-78 L34,-78 L60,-52 L60,78 L-60,78 Z',tint)+p('M34,-78 L34,-52 L60,-52 Z',C.pink)+r(-44,-58,58,12,C.teal)+line('M-44,-28 L44,-28 M-44,-10 L44,-10 M-44,8 L20,8',C.ink,4,'opacity=".55"')+(mark==='ok'?check(26,44):mark==='no'?cross(26,44):line('M-44,26 L44,26 M-44,44 L10,44',C.ink,4,'opacity=".55"')), `translate(${x},${y}) rotate(${rot}) scale(${s})`)
export const gear = (x,y,R,n,fill) => { const pts=[]; for(let i=0;i<n;i++){const a=i/n*Math.PI*2,st=Math.PI*2/n; for(const [f,k] of [[0,.8],[.18,1],[.42,1],[.6,.8]]) pts.push(`${(x+R*k*Math.cos(a+f*st)).toFixed(1)},${(y+R*k*Math.sin(a+f*st)).toFixed(1)}`)} return cut('a', p('M'+pts.join(' L')+' Z',fill)+o(x,y,R*.3,C.ink)) }
export const win = (x,y) => r(x,y,34,40,C.teal)+line(`M${x+17},${y} v40`,C.cream,3)
export const palm = (x,y,s,h) => cut('a', p(`M-9,0 Q-2,${-h/2} 14,${-h} L26,${-h} Q14,${-h/2} 13,0 Z`,C.wood)+`<g transform="translate(20,${-h})">`+[[-168,.95],[-132,.9],[-52,.95],[-12,1],[24,.95],[150,.95]].map(([a,k],i)=>frond(a,k,i%2?C.near:C.dark)).join('')+o(-4,8,9,C.deep)+o(10,10,9,C.mustard)+'</g>', `translate(${x},${y}) scale(${s})`)
export const house = (x,y,s,wall,roof) => cut('a', r(10,60,150,90,wall)+r(66,92,34,58,C.ink)+r(24,84,28,28,C.teal)+r(116,84,28,28,C.teal)+p('M-14,66 L40,8 L132,8 L184,66 Z',roof)+line('M8,48 L162,48 M24,28 L146,28',C.ink,2,'opacity=".35"'), `translate(${x},${y}) scale(${s})`)
export const wheel = (x,y) => cut('a', o(x,y,66,C.ink)+o(x,y,36,C.cream)+o(x,y,24,C.red)+o(x,y,9,C.ink)+[0,72,144,216,288].map(a=>o(x+30*Math.cos(a*Math.PI/180),y+30*Math.sin(a*Math.PI/180),3,C.ink)).join(''))
// A larger figure, from the waist up. (x, y) is the middle of the waist.
export const bust = (x,y,s,{top,skin=C.skin,hair=C.ink,style='short',coat,steth}) => cut('b',
  (style==='long'?p('M-64,-196 Q-70,-282 0,-282 Q70,-282 64,-196 L70,-96 L-70,-96 Z',hair):'')
  +p('M-128,0 Q-134,-84 -62,-106 Q0,-122 62,-106 Q134,-84 128,0 Z',coat??top)+r(-19,-150,38,52,skin)
  +(coat?p('M-34,-112 L0,-34 L34,-112 Q0,-122 -34,-112 Z',top)+line('M-34,-112 L-4,-28 L-4,0 M34,-112 L4,-28',C.ink,3,'opacity=".4"'):'')
  +(steth?line('M-42,-104 Q-46,-40 -14,-30 M42,-104 Q48,-44 38,-20',C.ink,6)+o(38,-14,11,C.ink)+o(38,-14,5,C.cream):'')
  +o(0,-198,56,skin,66)
  +(style==='scarf'?p('M-66,-190 Q-72,-286 0,-286 Q72,-286 66,-190 Q74,-104 0,-84 Q-74,-104 -66,-190 Z M-42,-196 Q-40,-146 0,-138 Q40,-146 42,-196 Q38,-246 0,-246 Q-38,-246 -42,-196 Z',hair,'fill-rule="evenodd"')
   :style==='bun'?o(0,-284,26,hair)+p('M-58,-198 Q-66,-274 0,-272 Q66,-274 58,-198 Q40,-240 0,-242 Q-40,-240 -58,-198 Z',hair)
   :style==='cap'?p('M-58,-204 Q-64,-276 0,-274 Q64,-276 58,-204 Q40,-232 0,-232 Q-40,-232 -58,-204 Z',hair)+p('M-46,-246 L-54,-284 Q0,-304 54,-284 L46,-246 Q0,-264 -46,-246 Z',C.cream)+plus(0,-274,12,C.near)
   :p('M-58,-196 Q-70,-278 6,-276 Q74,-270 58,-196 Q48,-232 12,-236 Q-30,-232 -40,-226 Q-54,-216 -58,-196 Z',hair))
  +o(-20,-196,5,C.ink)+o(20,-196,5,C.ink)+line('M-15,-168 Q0,-155 15,-168',C.ink,4)+`<g opacity=".5">${o(-32,-178,8,C.red,6)}${o(32,-178,8,C.red,6)}</g>`, `translate(${x},${y}) scale(${s})`)
export const plus = (x,y,k,fill) => p(`M${x-k*.32},${y-k} h${k*.64} v${k*.68} h${k*.68} v${k*.64} h${-k*.68} v${k*.68} h${-k*.64} v${-k*.68} h${-k*.68} v${-k*.64} h${k*.68} Z`,fill)
export const heart = (x,y,k,fill) => p('M0,34 C-60,-8 -40,-48 -12,-40 Q-2,-36 0,-24 Q2,-36 12,-40 C40,-48 60,-8 0,34 Z',fill,`transform="translate(${x},${y}) scale(${k})"`)
export const sky = (base,ray,x=800,y=560) => r(-60,-60,1720,1120,base)+cut('a', rays(x,y,24,1900,ray))
export const box = (x,y,w,h,fill,mark='') => r(x,y,w,h,fill)+r(x+w*.4,y,w*.2,h*.36,C.cream)+(mark&&plus(x+w*.5,y+h*.68,h*.16,C.cream))
export const bottle = (x,y,h,fill) => r(x,y-h,h*.5,h,fill,6)+r(x+h*.1,y-h*1.2,h*.3,h*.22,C.ink,3)+r(x+h*.05,y-h*.7,h*.4,h*.36,C.cream)
export const bowl = (x,y,s,food) => cut('a', p('M-64,0 Q-46,-50 0,-46 Q46,-52 64,0 Z',food)+o(-14,-34,20,C.cream,11)+o(-14,-36,9,C.mustard,6)+o(26,-30,9,C.near,6)+p('M-78,-4 L78,-4 Q66,58 0,60 Q-66,58 -78,-4 Z',C.cream)+line('M-68,18 Q0,34 68,18',C.teal,7), `translate(${x},${y}) scale(${s})`)
export const glass = (x,y,s) => cut('a', line('M10,-60 L30,-128',C.red,7)+p('M-34,-84 L34,-84 L25,40 L-25,40 Z','#c4702c')+p('M-34,-84 L34,-84 L32,-58 L-32,-58 Z',C.cream), `translate(${x},${y}) scale(${s})`)

// The scene is drawn with a margin that is then cut off, so no paper edge shows along the sides. It comes out at 2400 x 1500.
export const draw = async (body) => {
  const full = await sharp(Buffer.from(svg(body)), { unlimited: true }).png().toBuffer()
  return sharp(full).extract({ left: 90, top: 90, width: 2400, height: 1500 }).webp({ quality: 88 }).toBuffer()
}

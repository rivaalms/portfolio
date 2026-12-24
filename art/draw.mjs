// The cover picture of each project, cut out of coloured paper. `node art/draw.mjs` draws them all to art/<slug>.webp,
// `node art/draw.mjs boncos` only that one. Keep the subject in the middle: All work shows a narrow slice.
import { writeFile } from 'node:fs/promises'
import { C, banana, bottle, bowl, box, bust, check, cloud, cut, draw, gear, glass, heart, house, line, o, p, palm, person, plus, r, rays, sheet, sky, wheel, win } from './kit.mjs'

const scenes = {
  'claim-recovery-strategy': () => `
${r(-60,-60,1720,1120,C.blue)}${cut('a', rays(800,560,24,1900,'#a4c0c0'))}
${cloud(1180,90,1.15)}${cloud(620,60,.8)}
${cut('a', p('M-80,640 Q300,560 760,620 Q1200,560 1680,630 L1680,1100 L-80,1100 Z',C.far))}
${cut('b', r(70,250,330,460,C.cream)+r(50,226,370,34,C.deep))}
${cut('a', o(235,330,46,C.near))}${cut('a', p('M223,300 h24 v18 h18 v24 h-18 v18 h-24 v-18 h-18 v-24 h18 Z',C.cream))}
${cut('a', [400,470,540].map(y=>[104,172,264,332].map(x=>win(x,y)).join('')).join('')+r(204,600,62,120,C.ink))}
${cut('b', p('M-80,730 Q400,680 800,700 Q1200,676 1680,724 L1680,1100 L-80,1100 Z',C.pink))}
${sheet(480,190,-18,.95,'no')}${sheet(330,120,14,.8,'no')}${sheet(140,130,-10,.72,'')}${sheet(520,390,22,.85,'')}
${cut('b', r(-80,770,1760,74,C.ink,20))}${cut('a', Array.from({length:14},(_,i)=>o(20+i*122,807,24,C.mustard)+o(20+i*122,807,8,C.ink)).join(''))}
${sheet(120,694,-5,.95,'')}${sheet(290,692,6,.95,'no')}${sheet(455,694,-3,.95,'')}
${sheet(1140,692,0,.95,'ok')}${sheet(1290,692,2,.95,'ok')}
${cut('c', p('M590,770 L590,330 Q590,250 670,250 L950,250 Q1030,250 1030,330 L1030,770 Z',C.red)+r(560,730,500,44,C.deep,8))}
${cut('a', r(570,600,56,140,C.ink,8)+r(994,600,56,140,C.ink,8))}
${cut('b', o(810,440,138,C.cream))}${o(810,440,112,C.ink)}
${gear(768,474,70,10,C.mustard)}${gear(866,402,56,9,C.near)}${gear(864,498,36,8,C.cream)}
${cut('a', r(668,632,284,86,C.cream,8))}${line('M690,660 L748,660 L790,694 L926,700',C.near,9)}${line('M690,704 L926,704',C.ink,3,'opacity=".5"')}
${cut('b', r(700,204,60,52,C.ink)+o(730,186,36,C.mustard)+r(860,204,60,52,C.ink)+o(890,186,36,C.mustard))}
${person(1440,520,2.35,C.teal,C.ink,C.ink,true,C.mustard)}
${cut('b', p('M-80,900 Q400,850 900,884 Q1300,850 1680,890 L1680,1100 L-80,1100 Z',C.near))}
${sheet(250,960,-14,1.5,'no','c',C.cream)}${sheet(90,930,12,1.6,'no','c','#e6d6b8')}
${banana(1540,1100,14,.9,C.dark,C.mid)}${banana(1640,1080,-26,.95,C.mid,C.dark)}
`,

  'banten-sehat': () => `
${r(0,0,1600,1000,C.sky)}${cut('a', rays(1090,470,22,1700,C.ray))}
${cut('b', o(1090,470,205,C.red))}${cut('a', o(1090,470,158,'#c9502c'))}
${cloud(120,120,1.25)}${cloud(1270,90,1)}${cloud(620,70,.75)}
${cut('a', p('M-40,560 Q160,380 360,480 Q520,330 740,470 Q900,400 1080,500 Q1300,360 1660,520 L1660,1040 L-40,1040 Z',C.far))}
${cut('b', p('M-40,640 Q200,500 470,590 Q720,520 940,610 Q1240,500 1660,610 L1660,1040 L-40,1040 Z',C.mid))}
${palm(1330,625,1.1,190)}${palm(1410,640,.85,150)}${house(1180,530,.95,C.cream,C.deep)}${house(1420,560,1,C.pink,C.wood)}
${palm(90,650,1.2,210)}${house(170,560,.8,C.cream,C.red)}
${cut('b', p('M-40,730 Q300,620 700,700 Q1100,640 1660,700 L1660,1040 L-40,1040 Z',C.near))}
${person(1345,690,1.05,C.mustard,C.ink,C.ink,true)}${person(1432,700,1,C.teal,C.wood,C.ink,true,C.cream)}${person(1392,742,.68,C.red,C.ink,C.ink,true)}
${cut('b', p('M-40,820 Q400,770 800,800 Q1200,776 1660,812 L1660,1040 L-40,1040 Z',C.road))}
${cut('a', line('M-60,872 L150,872 L176,836 L208,872 L236,872 L262,924 L300,760 L340,944 L366,872 L400,872 L418,846 L440,872 L476,872',C.red,14))}
${cut('c',
  r(150,-36,150,40,C.blue,8)+r(420,-26,60,28,C.red,12)
  +p('M16,46 Q16,0 62,0 L575,0 Q612,0 630,28 L706,150 L776,172 Q800,180 800,208 L800,300 L16,300 Z',C.cream)
  +p('M16,214 L800,214 L800,300 L16,300 Z',C.teal), 'translate(470,540)')}
<g transform="translate(470,540)">
${cut('a', p('M600,38 L672,150 L540,150 L540,38 Z',C.ink)+p('M612,62 L664,142 L640,142 L598,78 Z',C.blue)+r(400,38,112,112,C.ink,6)+p('M412,142 L470,46 L496,46 L438,142 Z',C.blue,'opacity=".75"'))}
${line('M526,20 L526,292 M388,20 L388,292',C.ink,3,'opacity=".45"')}${r(480,180,34,9,C.ink,4)}
${cut('a', o(196,112,78,C.teal))}${cut('a', p('M176,58 h40 v34 h34 v40 h-34 v34 h-40 v-34 h-34 v-40 h34 Z',C.cream))}
${line('M16,214 L800,214',C.red,12)}
${cut('a', o(778,226,17,C.mustard,24)+r(744,284,76,24,C.ink,8)+r(4,284,60,24,C.ink,8)+r(676,126,16,46,C.ink,6))}
${wheel(168,302)}${wheel(640,302)}</g>
${banana(30,1130,-10,.9,C.dark,C.mid)}${banana(-30,1140,34,.8,C.near,C.far)}
${banana(1560,1070,10,1,C.dark,C.mid)}${banana(1610,1050,-24,.95,C.near,C.far)}${banana(1450,1090,-34,.7,C.mid,C.dark)}
`,

  'telemedicine-platform': () => `
${sky('#e3ab90','#d99a80')}${cloud(110,110,1.1)}${cloud(1240,150,1.2)}
${cut('a', p('M-80,640 Q260,520 620,610 Q1000,520 1680,620 L1680,1100 L-80,1100 Z',C.far))}
${house(30,500,.85,C.cream,C.deep)}${house(1330,520,.95,C.cream,C.near)}${palm(1530,640,1,170)}
${cut('b', p('M-80,750 Q400,670 900,712 Q1300,680 1680,740 L1680,1100 L-80,1100 Z',C.near))}
${[[640,96],[960,96]].map(([x,y])=>cut('a', line(`M800,280 L${x},${y}`,C.ink,12)+o(x,y,19,C.red))).join('')}
${cut('a', [54,92].map(k=>line(`M${640-k*.8},${96-k*.66} A${k},${k} 0 0 0 ${640-k*.8},${96+k*.66}`,C.red,11)+line(`M${960+k*.8},${96-k*.66} A${k},${k} 0 0 1 ${960+k*.8},${96+k*.66}`,C.red,11)).join(''))}
${cut('a', line('M610,760 L570,850 M990,760 L1030,850',C.ink,20))}
${cut('c', r(490,250,620,530,C.wood,46))}${cut('a', r(526,288,440,454,C.cream,34))}
${r(546,308,400,414,C.teal,24)}<clipPath id="tv"><rect x="546" y="308" width="400" height="414" rx="24"/></clipPath>
<g clip-path="url(#tv)">${rays(746,560,18,420,'#3a7d84')}${bust(746,730,1.22,{top:C.teal,coat:C.cream,steth:true,skin:C.skin})}</g>
${cut('a', o(1038,360,34,C.ink)+o(1038,456,34,C.ink))}${line('M1038,360 L1052,340 M1038,456 L1022,438',C.cream,6)}${line('M1010,560 h56 M1010,590 h56 M1010,620 h56 M1010,650 h56 M1010,680 h56',C.ink,8)}
${cut('b', p('M1160,330 h230 q26,0 26,26 v100 q0,26 -26,26 h-168 l-50,46 l6,-46 h-18 q-26,0 -26,-26 v-100 q0,-26 26,-26 Z',C.cream))}${line('M1172,376 h190 M1172,408 h190 M1172,440 h110',C.near,11)}
${cut('b', p('M440,470 h-190 q-26,0 -26,26 v84 q0,26 26,26 h20 l-8,50 l56,-50 h122 q26,0 26,-26 v-84 q0,-26 -26,-26 Z',C.red))}${heart(345,538,1,C.cream)}
${bust(230,1010,1.12,{top:C.mustard,hair:C.cream,style:'scarf'})}${bust(400,1030,.78,{top:C.red,skin:C.skin})}
${banana(1520,1100,8,.95,C.dark,C.mid)}${banana(1650,1090,-24,.95,C.mid,C.dark)}${banana(1330,1140,-20,.66,C.mid,C.dark)}
`,

  'speech-to-text-ai-pipeline': () => `
${sky('#86ab98','#78a08c',800,420)}
${bust(1330,860,1.45,{top:C.near,coat:C.cream,steth:true,skin:C.skin2,hair:C.mustard,style:'scarf'})}
${cut('b', r(-80,790,1760,330,C.wood))}${line('M-60,870 H1660 M-60,950 H1660',C.ink,4,'opacity=".3"')}
${cut('b', o(290,836,120,C.ink,28)+r(278,520,24,310,C.ink)+line('M190,400 Q190,540 290,540 Q390,540 390,400',C.ink,18))}
${cut('b', r(214,190,152,300,C.red,76))}${cut('a', r(204,330,172,30,C.cream,8))}${line('M240,232 h100 M232,258 h116 M230,284 h120 M230,310 h120 M230,386 h120 M232,412 h116 M240,438 h100',C.ink,8,'opacity=".55"')}
${cut('a', [[430,50],[462,110],[494,170],[526,90],[558,140],[590,60]].map(([x,h])=>r(x-9,350-h/2,18,h,C.mustard,9)).join(''))}
${cut('c', p('M640,120 L930,120 L980,170 L980,520 L640,520 Z',C.cream)+p('M930,120 L930,170 L980,170 Z',C.pink))}
${r(676,160,150,26,C.teal)}${line('M676,226 H930 M676,262 H944 M676,298 H880',C.ink,8,'opacity=".6"')}${r(676,338,110,22,C.teal)}${line('M676,394 H944 M676,430 H840',C.ink,8,'opacity=".6"')}${check(916,170+176,1.15)}
${cut('b', r(556,470,508,62,C.ink,14)+r(520,482,40,38,C.mustard,10)+r(1060,482,40,38,C.mustard,10))}
${cut('c', p('M612,520 L1008,520 L1090,800 Q1092,830 1060,830 L560,830 Q528,830 530,800 Z',C.teal))}
${cut('a', p('M640,560 L980,560 L992,606 L628,606 Z',C.ink))}
${cut('a', [[644,10],[626,11],[610,12]].map(([x,n],i)=>Array.from({length:n},(_,k)=>o(x+k*(810-x)*2/(n-1),642+i*46,17,C.cream)).join('')).join('')+r(690,776,240,26,C.cream,12))}
${cut('b', r(1180,880,330,40,C.deep,6)+r(1200,846,290,36,C.mustard,6))}
${banana(40,1100,12,.8,C.dark,C.mid)}${banana(-30,1080,36,.8,C.mid,C.dark)}
`,

  'teleicu': () => `
${r(-60,-60,1720,1120,'#2b4256')}${cut('a', rays(800,430,24,1900,'#30495f'))}
${cut('b', o(1290,170,84,C.cream))}${o(1262,150,16,'#d9cdb2')}${o(1318,196,22,'#d9cdb2')}
${[[470,90],[600,190],[1010,80],[1130,240],[1480,300],[440,250],[1500,90],[880,150],[740,70]].map(([x,y])=>cut('a', p(`M${x},${y-15} L${x+4},${y-4} L${x+15},${y} L${x+4},${y+4} L${x},${y+15} L${x-4},${y+4} L${x-15},${y} L${x-4},${y-4} Z`,C.mustard))).join('')}
${cut('a', [[430,600,150],[590,660,120],[720,620,150],[880,680,130],[1020,610,140]].map(([x,y,w])=>r(x,y,w,460,'#1f3242')).join(''))}
${[[455,640],[505,640],[455,700],[615,700],[660,760],[745,660],[800,660],[800,720],[905,720],[950,780],[1045,650],[1095,710]].map(([x,y])=>r(x,y,26,32,C.mustard)).join('')}
${cut('b', r(60,210,370,860,C.cream)+r(40,186,410,36,C.near))}${cut('a', o(245,290,42,C.teal))}${plus(245,290,27,C.cream)}
${cut('a', r(96,362,298,250,C.mustard,8))}
${cut('a', r(120,540,250,22,C.ink)+line('M130,470 V596 M362,520 V596',C.ink,10)+p('M170,540 Q190,488 260,494 Q350,494 362,540 Z',C.teal)+o(160,506,25,C.skin)+p('M136,504 Q136,478 162,480 Q184,484 182,500 Q160,488 136,504 Z',C.ink)+r(280,386,92,66,C.ink,6))}${line('M290,420 h16 l8,-18 l12,36 l8,-18 h28',C.red,5)}
${[660,750,840].map(y=>[104,204,304].map(x=>r(x,y,64,56,(x+y)%4?'#c9bd9f':C.mustard)).join('')).join('')}
${cut('b', p('M-80,900 Q500,850 1000,890 Q1400,870 1680,900 L1680,1100 L-80,1100 Z','#1a2b38'))}
${cut('c', heart(790,440,5,C.red))}
${cut('b', line('M372,420 L600,420 L632,420 L664,352 L706,530 L770,250 L834,590 L880,380 L906,440 L926,420 L1135,420 L1135,570',C.cream,17))}
${bust(1400,870,1.35,{top:C.teal,style:'cap'})}
${cut('c', r(1040,560,190,150,C.ink,12)+r(1120,700,30,120,C.ink))}${r(1056,576,158,118,C.near,6)}${line('M1064,640 h36 l12,-32 l18,60 l14,-40 l8,12 h52',C.cream,7)}
${cut('c', r(1000,806,680,40,C.wood,6)+r(1030,840,640,240,'#5f3820'))}
${cut('a', p('M1530,806 L1530,740 L1590,740 L1590,806 Z',C.red)+line('M1530,756 q-26,0 -22,24 q4,14 22,12',C.red,9))}
`,

  'coordination-of-benefit': () => `
${sky('#dc9a55','#d38d47')}${cloud(90,80,1)}${cloud(1270,70,1.1)}
${cut('a', p('M-80,700 Q300,590 800,680 Q1250,590 1680,690 L1680,1100 L-80,1100 Z',C.mid))}
${cut('b', p('M-80,820 Q400,760 800,800 Q1250,760 1680,810 L1680,1100 L-80,1100 Z',C.near))}
${[[-7,'#cfe0dc',530,C.teal,'M0,0 H262 L250,60 L268,130 L250,200 L268,270 L250,340 L268,410 L250,480 L262,560 L0,560 L0,0 Z'],[7,'#f0d9a8',816,C.red,'M12,0 H270 V560 H12 L0,480 L18,410 L0,340 L18,270 L0,200 L18,130 L0,60 Z']].map(([a,f,x,c,d],i)=>cut('c', p(d,f)+r(30,34,130,24,c)+line('M30,100 H224 M30,136 H200 M30,172 H224 M30,208 H170',C.ink,8,'opacity=".6"')+line('M30,262 H224',C.ink,4,'stroke-dasharray="12 12"')+line('M30,304 H200 M30,340 H224 M30,376 H160',C.ink,8,'opacity=".6"')+r(30,430,200,60,c,8)+line('M60,460 H200',C.cream,12), `translate(${x},${i?146:178}) rotate(${a} 135 280)`)).join('')}
${cut('c', line('M790,745 L742,850',C.red,28)+line('M810,745 L858,850',C.red,28)+`<ellipse cx="728" cy="905" rx="50" ry="60" fill="none" stroke="${C.red}" stroke-width="28"/><ellipse cx="872" cy="905" rx="50" ry="60" fill="none" stroke="${C.red}" stroke-width="28"/>`+p('M812,772 L738,470 Q736,430 760,434 L834,752 Z',C.ink)+p('M788,772 L862,470 Q864,430 840,434 L766,752 Z','#4a4640')+o(800,738,14,C.mustard))}
${[[250,C.teal,C.cream,C.teal,C.cream],[1300,C.red,C.cream,C.red,'']].map(([x,a,b,t,s])=>cut('b', line('M0,-150 V230',C.ink,11)+p('M-190,0 Q-176,-164 0,-176 Q176,-164 190,0 Q142,-34 95,0 Q48,-34 0,0 Q-48,-34 -95,0 Q-142,-34 -190,0 Z',a)+p('M-95,0 Q-88,-126 0,-176 Q88,-126 95,0 Q48,-34 0,0 Q-48,-34 -95,0 Z',b)+o(0,-180,10,C.ink), `translate(${x+100},420)`)+person(x,620,2.1,t,C.ink,C.ink,true,s)).join('')}
${banana(30,1110,6,.75,C.dark,C.mid)}${banana(1580,1110,-10,.8,C.dark,C.mid)}
`,

  'medisis': () => `
${r(-60,-60,1720,1120,'#a9c8c8')}${cut('a', rays(800,1000,26,1900,'#b6d1cd'))}${cloud(560,60,1)}${cloud(1200,110,1.2)}${cloud(60,150,.8)}
${cut('a', p('M-80,560 Q300,470 800,540 Q1250,460 1680,550 L1680,1100 L-80,1100 Z',C.far))}
${cut('a', line('M170,120 V700',C.ink,12)+o(170,114,14,C.mustard))}${cut('a', p('M178,134 Q240,116 300,138 L300,184 Q240,164 178,182 Z',C.red)+p('M178,182 Q240,164 300,184 L300,230 Q240,212 178,230 Z',C.cream))}
${cut('b', r(330,400,940,340,C.cream)+p('M280,410 L390,270 L1210,270 L1320,410 Z',C.deep))}${line('M330,366 H1270 M352,330 H1246 M378,298 H1222',C.ink,3,'opacity=".35"')}
${cut('a', p('M660,300 L800,200 L940,300 L940,410 L660,410 Z',C.cream)+o(800,310,40,C.near))}${plus(800,310,25,C.cream)}
${cut('a', [380,510,1030,1160].map(x=>r(x,470,86,110,C.teal)).join(''))}${[380,510,1030,1160].map(x=>line(`M${x+43},470 v110 M${x},525 h86`,C.cream,5)).join('')}
${cut('b', p('M-80,740 Q400,690 800,712 Q1250,690 1680,736 L1680,1100 L-80,1100 Z',C.mid))}
${cut('b', r(690,410,96,450,C.mustard,6)+r(640,846,320,34,C.ink,8))}${Array.from({length:14},(_,i)=>line(`M690,${430+i*30} h${i%4?26:46}`,C.ink,5)).join('')}
${person(845,570,2.25,C.cream,C.red,C.ink,false)}${cut('a', r(690,452,220,20,C.red,4))}
${person(1090,540,2.45,C.teal,C.ink,C.ink,false,C.cream)}${cut('a', r(1120,640,104,132,C.wood,6)+r(1130,656,84,106,C.cream)+r(1152,632,40,20,C.ink,4))}${line('M1142,684 h60 M1142,704 h60 M1142,724 h36',C.ink,5,'opacity=".6"')}
${person(560,650,1.75,C.cream,C.red,C.ink,true)}${person(410,660,1.7,C.cream,C.red,C.ink,false,C.cream)}${person(265,656,1.75,C.cream,C.red,C.ink,true)}
${cut('b', p('M1440,760 Q1452,600 1440,470 L1476,470 Q1470,600 1490,760 Z',C.wood)+o(1400,420,90,C.near)+o(1500,390,110,C.dark)+o(1440,320,96,C.near)+o(1560,480,80,C.near))}
${cut('b', p('M-80,900 Q500,850 1000,884 Q1400,860 1680,896 L1680,1100 L-80,1100 Z',C.near))}
${banana(60,1130,8,.72,C.dark,C.mid)}${banana(1560,1130,-12,.75,C.dark,C.mid)}
`,

  'e-klinik-transmedic': () => `
${sky('#4d7f80','#467576',800,440)}
${cut('b', r(-80,800,1760,320,C.wood))}${line('M-60,880 H1660 M-60,960 H1660',C.ink,4,'opacity=".3"')}
${cut('c', r(400,130,800,600,C.ink,28))}${cut('a', r(430,160,740,540,C.cream,8))}
${cut('a', r(446,176,346,246,C.mustard)+r(808,176,346,246,C.pink)+r(446,438,346,246,C.far)+r(808,438,346,246,C.red))}
${bust(560,424,.72,{top:C.teal,hair:C.cream,style:'scarf'})}${cut('a', r(446,390,346,34,C.wood)+r(660,300,86,110,C.deep,4)+r(668,316,70,86,C.cream)+r(684,294,38,16,C.ink,3))}${line('M680,338 h46 M680,356 h46 M680,374 h28',C.ink,5,'opacity=".6"')}
${cut('a', p('M930,206 h52 v14 h-8 v66 l52,96 q8,22 -16,24 h-108 q-24,-2 -16,-24 l52,-96 v-66 h-8 Z',C.cream)+p('M916,332 L996,332 L1016,378 q4,14 -10,16 h-100 q-14,-2 -10,-16 Z',C.teal))}${o(946,362,8,C.cream)}${o(972,350,5,C.cream)}
${cut('a', r(1064,240,30,150,C.cream,14)+r(1064,310,30,80,C.red,14)+r(1056,232,46,14,C.ink,4)+r(1106,240,30,150,C.cream,14)+r(1106,280,30,110,C.mustard,14)+r(1098,232,46,14,C.ink,4))}
${cut('a', r(446,660,346,24,C.wood)+bottle(480,660,120,C.red)+bottle(566,660,94,C.teal)+bottle(636,660,130,C.wood))}${cut('a', `<g transform="rotate(-35 748 610)"><rect x="716" y="592" width="66" height="32" rx="16" fill="${C.cream}"/><rect x="716" y="592" width="33" height="32" rx="14" fill="${C.red}"/></g>`)}
${cut('a', r(880,550,200,110,C.ink,8)+p('M900,550 L920,490 L1040,490 L1060,550 Z',C.near)+r(940,460,80,46,C.cream,4)+r(866,650,228,34,C.deep,4))}${[0,1,2,3].map(i=>[0,1].map(k=>r(906+i*40,570+k*34,28,22,C.cream,4)).join('')).join('')}${cut('a', [0,1,2,3].map(i=>o(1118,664-i*15,24,C.mustard,10)).join(''))}
${cut('c', p('M330,730 L1270,730 L1350,840 Q1354,862 1330,862 L270,862 Q246,862 250,840 Z','#d8ccb4'))}${cut('a', p('M390,750 L1210,750 L1244,804 L356,804 Z',C.ink))}${line('M400,768 H1200 M384,786 H1218',C.cream,4,'stroke-dasharray="30 12" opacity=".5"')}${r(690,816,220,30,'#b9ad95',8)}
${person(190,560,2.2,C.red,C.ink,C.ink,true)}${person(1420,570,2.2,C.mustard,C.teal,C.ink,false,C.red)}
${banana(20,1130,10,.7,C.dark,C.mid)}${banana(1600,1130,-12,.72,C.dark,C.mid)}
`,

  'e-logistic': () => `
${r(-60,-60,1720,1120,'#d8b18e')}${cut('a', Array.from({length:9},(_,i)=>r(-60+i*200,-80,100,1000,'#d0a680')).join(''))}
${cut('b', r(70,110,310,230,C.teal,8))}${cut('a', o(300,190,40,C.mustard)+p('M78,332 Q150,240 220,300 Q290,230 372,332 Z',C.near))}${line('M225,110 V340',C.cream,9)}
${cut('b', r(1230,110,310,230,C.teal,8))}${cut('a', r(1300,190,150,150,C.cream)+r(1288,178,174,18,C.deep))}${plus(1375,250,28,C.near)}
${cut('b', r(-80,800,1760,320,C.near))}${line('M-60,880 H1660 M-60,970 H1660',C.ink,4,'opacity=".25"')}
${cut('c', r(500,130,600,740,C.wood,8))}${r(528,158,544,684,'#4b2c18')}
${cut('a', [330,500,670,842].map(y=>r(512,y,576,22,C.wood)).join(''))}
${cut('a', box(545,216,120,114,C.mustard,1)+box(680,196,150,134,C.red,1)+bottle(852,330,110,C.teal)+bottle(920,330,84,C.far)+bottle(976,330,116,C.near))}
${cut('a', bottle(546,500,104,C.red)+bottle(610,500,84,C.teal)+box(676,376,140,124,C.near,1)+box(832,392,110,108,C.pink)+box(956,366,106,134,C.mustard,1))}
${cut('a', box(546,556,160,114,C.teal,1)+box(722,540,120,130,C.mustard)+bottle(862,670,100,C.red)+bottle(926,670,120,C.far)+bottle(1000,670,90,C.near))}
${cut('a', box(546,716,130,126,C.red,1)+box(692,730,150,112,C.far,1)+box(858,706,200,136,C.deep,1))}
${cut('b', line('M430,520 L430,850 L250,850',C.ink,15))}${cut('b', box(256,730,160,112,C.mustard,1)+box(270,612,134,112,C.red,1)+box(284,524,100,84,C.cream))}${cut('a', o(410,866,30,C.ink)+o(410,866,12,C.cream))}
${person(480,560,2.3,C.teal,C.ink,C.ink,false)}
${person(1240,560,2.3,C.cream,C.teal,C.ink,false,C.mustard)}${cut('b', box(1150,650,150,120,C.red,1))}
${cut('b', p('M1420,860 L1440,700 L1560,700 L1580,860 Z',C.deep))}${banana(1500,720,-8,.62,C.dark,C.mid)}${banana(1500,720,26,.55,C.mid,C.dark)}${banana(1500,720,-40,.55,C.near,C.far)}
`,

  'boncos': () => `
${r(-60,-60,1720,1120,C.dark)}${cut('a', rays(800,620,24,1900,'#26493f'))}
${cut('a', line('M-60,200 Q300,330 800,236 Q1300,330 1660,200',C.ink,7)+[[60,246],[230,280],[410,284],[705,254],[895,254],[1190,284],[1370,280],[1540,246]].map(([x,y])=>o(x,y+24,19,C.mustard,24)).join(''))}
${cut('b', Array.from({length:12},(_,i)=>p(`M${-80+i*147},-80 h147 v190 q-10,46 -73,46 q-64,0 -74,-46 Z`,i%2?C.cream:C.red)).join(''))}
${bust(270,700,1.32,{top:C.mustard,skin:C.skin2})}${bust(605,690,1.32,{top:C.teal,hair:C.cream,style:'scarf'})}${bust(990,690,1.32,{top:C.red,skin:C.skin})}${bust(1330,700,1.32,{top:C.far,hair:'#4a2a18',style:'long',skin:C.skin})}
${cut('c', r(-80,664,1760,60,C.cream)+r(-80,716,1760,400,C.red))}${Array.from({length:12},(_,i)=>r(-80+i*147,716,73,400,C.cream,0,'opacity=".9"')).join('')}${Array.from({length:3},(_,k)=>Array.from({length:12},(_,i)=>r(-80+i*147,790+k*146,73,73,C.red)+r(-7+i*147,790+k*146,74,73,'#cf7a5c')).join('')).join('')}
${bowl(150,668,1.15,C.mustard)}${glass(330,672,1.05)}${bowl(480,674,1,'#c9752d')}${bowl(1120,674,1.05,C.mustard)}${glass(1270,672,1.05)}${bowl(1440,668,1.1,'#c9752d')}
${cut('c', p('M676,590 H924 V930 l-20.6,22 l-20.6,-22 l-20.6,22 l-20.6,-22 l-20.6,22 l-21,-22 l-20.6,22 l-20.6,-22 l-20.6,22 l-20.6,-22 l-20.6,22 l-21,-22 Z',C.cream))}
${[[C.mustard,92,60],[C.teal,74,72],[C.red,100,54],[C.far,84,66]].map(([c,a,b],i)=>r(696,614+i*76,14,56,c)+line(`M726,${630+i*76} h${a} M726,${654+i*76} h${a*.7}`,C.ink,8,'opacity=".6"')+r(904-b,630+i*76,b,22,c,5)).join('')}
${cut('a', o(620,822,34,C.mustard)+o(566,858,34,C.mustard)+o(1000,836,34,C.mustard)+o(1052,866,28,C.cream))}${o(620,822,20,'#b97f1c')}${o(566,858,20,'#b97f1c')}${o(1000,836,20,'#b97f1c')}
`,
}

const only = process.argv.slice(2)
for (const [slug, scene] of Object.entries(scenes)) {
  if (!only.length || only.includes(slug)) await writeFile(new URL(`${slug}.webp`, import.meta.url), await draw(scene()))
}

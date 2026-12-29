const A=(r,x={})=>({achse:[.72,.13,-.60],r,lang:Math.max(50,r*110),krumm:r<.8?.07:.25,neig:38,...x}),px=1000;
module.exports=[
{id:"rotkehlchen",aus:"/tmp/p/s-rot.png",px,haltung:{ast:A(.6,{hoch:1.0,weit:1.35,schnee:.75,frei:[0,2.2]}),plustern:1,gier:-26,nick:2,roll:6},blick:{gier:-40,neig:2,cm:15.5,mitte:[-.4,.3]}},
{id:"blaumeise",aus:"/tmp/p/s-blau.png",px,haltung:{ast:A(.42,{hoch:.6,weit:1.3}),gier:-8,roll:20,plustern:.15},blick:{gier:-44,neig:2,cm:13}},
{id:"star",aus:"/tmp/p/s-star.png",px,haltung:{ast:A(1.0,{hoch:1.3,weit:1.2}),nick:24,gier:-14,schnabel:21,plustern:.7,wind:.2},blick:{gier:-30,neig:3,cm:25}},
{id:"maeusebussard",aus:"/tmp/p/s-buss.png",px,haltung:{ast:A(2.6,{neig:10}),plustern:.35,wind:.5,gier:-8,nick:-4},blick:{gier:-26,neig:0,cm:66}},
{id:"star",aus:"/tmp/p/k-star.png",px:600,kopfnah:4.6,haltung:{nick:20,schnabel:21,plustern:.7},blick:{gier:-20,neig:3}},
{id:"rotkehlchen",aus:"/tmp/p/k-rot.png",px:600,kopfnah:3.4,haltung:{},blick:{gier:-20,neig:3}},
{id:"blaumeise",aus:"/tmp/p/k-blau.png",px:600,kopfnah:4.4,haltung:{},blick:{gier:-20,neig:3}},
{id:"maeusebussard",aus:"/tmp/p/k-buss.png",px:600,kopfnah:4.4,haltung:{},blick:{gier:-20,neig:3}},

...[["rotkehlchen",A(.55,{hoch:1,weit:1.35}),16],["blaumeise",A(.42,{hoch:.6,weit:1.3}),13.4],["star",A(1,{hoch:1.3,weit:1.2}),25],["maeusebussard",A(2.6,{neig:10}),66]].flatMap(([id,ast,cm])=>[{id,aus:`/tmp/p/n-${id}.png`,px:700,haltung:{ast,gier:id=="blaumeise"?-6:0},blick:{gier:-34,neig:3,cm}},{id,aus:`/tmp/p/nk-${id}.png`,px:700,kopfnah:4.4,haltung:{},blick:{gier:-20,neig:3}}])
];

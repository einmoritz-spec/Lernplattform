const A=(r,x={})=>({achse:[.72,.13,-.60],r,lang:Math.max(50,r*110),krumm:.07,neig:38,...x});
const w=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},
 kf=(K,t,d=.10)=>{let v=K[0][1];for(let i=1;i<K.length;i++)v+=(K[i][1]-K[i-1][1])*w(K[i][0],K[i][0]+(K[i][2]||d),t);return v},
 bl=(Z,t)=>Math.max(0,...Z.map(z=>w(z,z+.06,t)*(1-w(z+.09,z+.19,t)))),FPS=25,L=[];
const N1=15*FPS;for(let i=0;i<N1;i++){const t=i/FPS,sh=w(6.6,6.7,t)*(1-w(7.35,7.6,t)),si=w(10.0,10.2,t)*(1-w(12.9,13.1,t)),tr=si*(.5+.5*Math.sin(t*44))*(.35+.65*Math.max(0,Math.sin(t*7.3)));
 L.push({id:"rotkehlchen",aus:`/tmp/p/f/${String(i).padStart(4,"0")}.png`,px:900,ueber:1.6,blick:{gier:-40,neig:2,cm:15.5,mitte:[-.4,.3]},haltung:{ast:A(.6,{hoch:1,weit:1.35,schnee:.75,frei:[0,2.2]}),
 plustern:.22+.05*Math.sin(t*7)+.95*w(4.6,5.8,t)*(1-w(7.2,7.9,t))+si*(.25+.25*tr),
 gier:kf([[0,-20],[1.1,10],[2.2,-30],[3.1,-38],[4.2,-24],[8.3,14],[9.2,-22],[13.5,-34]],t)+sh*24*Math.sin(t*72),nick:kf([[0,0],[1.1,6],[2.2,-3],[3.1,2],[4.2,0],[8.3,8],[9.2,0]],t)+si*18+si*2.5*Math.sin(t*22),roll:kf([[0,0],[3.1,16],[4.2,0],[13.5,14]],t,.14)+sh*13*Math.sin(t*72+1),
 lid:bl([.7,2.2,3.7,5.9,7.7,9.2,13.5],t)*.999+.45*w(5.3,5.9,t)*(1-w(6.5,6.6,t)),schnabel:si*(5+17*tr),schwanz:7*kf([[0,0],[1.5,1],[1.62,0],[8.8,1],[8.92,0],[9.1,1],[9.22,0]],t,.09)+sh*5*Math.sin(t*60),wind:.12+sh*1.1+.65*w(3.0,3.4,t)*(1-w(4.0,4.6,t)),windzeit:t*1.6}});}
const N2=7*FPS;for(let i=0;i<N2;i++){const t=i/FPS,wi=w(4.3,4.6,t)*(1-w(5.7,6.2,t));
 L.push({id:"blaumeise",aus:`/tmp/p/f/${String(N1+i).padStart(4,"0")}.png`,px:900,ueber:1.6,blick:{gier:-44,neig:2,cm:13},haltung:{ast:A(.42,{hoch:.6,weit:1.3}),plustern:.15+.05*Math.sin(t*8.5)+.3*wi,gier:kf([[0,-8],[.8,16],[1.5,-24],[2.4,-12],[3.6,12],[4.4,-10],[6.1,-22]],t,.08),nick:kf([[0,0],[.8,-8],[1.5,6],[2.4,-14],[3.6,8],[4.4,0]],t,.08),roll:kf([[0,0],[1.5,24],[2.4,-18],[3.6,0],[6.1,20]],t,.10),lid:bl([.8,2.4,4.4,6.1],t),wind:.1+.9*wi,windzeit:t*1.8,schwanz:6*kf([[0,0],[1.0,1],[1.12,0],[3.6,1],[3.72,0]],t,.08)}});}
module.exports=L;

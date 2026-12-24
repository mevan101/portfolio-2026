// Regenerates the dot maps (Bangladesh and world) used in index.html.
// Run in a scratch folder with: npm i world-atlas@2 topojson-client@3 d3-geo@3, then node gen-maps.mjs.
// It writes bd.json and world.json; paste the paths into the two <svg>s in index.html.
import fs from 'fs';import {feature} from 'topojson-client';import {geoMercator,geoContains,geoNaturalEarth1,geoPath,geoInterpolate} from 'd3-geo';
const r=f=>JSON.parse(fs.readFileSync('node_modules/world-atlas/'+f));
const c10=r('countries-10m.json'),c110=r('countries-50m.json');
const bd=feature(c10,c10.objects.countries).features.find(f=>f.id==='050');
// Bangladesh dot grid
const W=520,H=640,S=8.5;const pj=geoMercator().fitExtent([[10,10],[W-10,H-10]],bd);
let d='';let n=0;for(let y=S/2;y<H;y+=S)for(let x=S/2;x<W;x+=S){const ll=pj.invert([x,y]);if(geoContains(bd,ll)){d+=`M${x.toFixed(1)} ${y.toFixed(1)}h0`;n++}}
const cities={rangpur:[89.25,25.74],dhaka:[90.41,23.81],rajshahi:[88.60,24.37],mymensingh:[90.42,24.75],dinajpur:[88.64,25.63],chattogram:[91.83,22.36]};
const cp=Object.fromEntries(Object.entries(cities).map(([k,v])=>[k,pj(v).map(n=>+n.toFixed(1))]));
fs.writeFileSync('bd.json',JSON.stringify({W,H,S,d,cp}));console.log('bd dots',n,'bytes',d.length,cp);
// world dot grid
const all=feature(c110,c110.objects.countries).features.filter(f=>f.id!=='010');
const WW=1000,WH=500,WS=7;const wp=geoNaturalEarth1().fitExtent([[0,0],[WW,WH]],{type:'Sphere'});
const visited={'702':'sg','356':'in','826':'gb','840':'us','634':'qa','031':'az','643':'ru','144':'lk','050':'bd'};
const groups={base:'',hit:'',home:''};let m=0;
const byId=Object.fromEntries(all.map(f=>[f.id,f]));
for(let y=WS/2;y<WH;y+=WS)for(let x=WS/2;x<WW;x+=WS){const ll=wp.invert([x,y]);if(!ll||isNaN(ll[0]))continue;
 let hitId=null;for(const f of all){if(geoContains(f,ll)){hitId=f.id;break}}if(!hitId)continue;m++;
 const k=hitId==='050'?'home':visited[hitId]?'hit':'base';groups[k]+=`M${x.toFixed(0)} ${y.toFixed(0)}h0`}
const caps={sg:[103.82,1.35],in:[77.21,28.61],gb:[-0.13,51.51],us:[-77.04,38.91],qa:[51.53,25.29],az:[49.87,40.41],ru:[37.62,55.75],lk:[79.86,6.93],bd:[90.41,23.81]};
const home=wp(caps.bd);const arcs={};
for(const [k,v] of Object.entries(caps)){if(k==='bd')continue;const it=geoInterpolate(caps.bd,v);const pts=[];for(let t=0;t<=1.0001;t+=1/40){pts.push(wp(it(t)))}
 // lift the arc a little above the great circle for legibility
 const [x0,y0]=pts[0],[x1,y1]=pts.at(-1);const L=Math.hypot(x1-x0,y1-y0);
 arcs[k]={d:'M'+pts.map((p,i)=>{const t=i/(pts.length-1);const lift=Math.sin(Math.PI*t)*L*0.18;return [p[0].toFixed(1),(p[1]-lift).toFixed(1)].join(' ')}).join('L'),end:wp(v).map(n=>+n.toFixed(1))}}
fs.writeFileSync('world.json',JSON.stringify({WW,WH,WS,groups,home:home.map(n=>+n.toFixed(1)),arcs}));
console.log('world dots',m,Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length])));

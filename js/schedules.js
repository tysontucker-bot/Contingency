/* Starting reinforcement schedules (base attack) and the cumulative-record drawings. */
const SCHED=[
 {k:'crf',name:'Continuous (CRF)',short:()=>'CRF',how:'Very fast, light shots. Every response pays off a little.',fact:'Every response reinforced. Great for teaching new behavior; extinguishes fastest.',tune:t=>`Fire ${12*(t+1)}% faster (was ${12*t}%)`},
 {k:'fr',name:'Fixed Ratio',short:t=>`FR ${4+t}`,how:'Every 4th response fires one hit worth all 4, then a short pause.',fact:'High rate followed by a post-reinforcement pause (break-and-run).',tune:t=>`Raise the ratio: FR ${4+t} to FR ${5+t}, one bigger hit`},
 {k:'vr',name:'Variable Ratio',short:()=>'VR 5',how:'Fires after an unpredictable number of responses (average 5). Each hit is worth the run it took, so damage varies too.',fact:'High, steady rate with little pausing. Very resistant to extinction.',tune:t=>`+${20*(t+1)}% damage per shot (was ${20*t}%)`},
 {k:'fi',name:'Fixed Interval',short:t=>`FI ${(.5-.05*t).toFixed(2)}s`,how:'No shots. An aura hits everything inside it on a fixed beat, every 0.5s. Stay close for steady damage.',fact:'Delivery is tied to the clock, not to how many responses you make. Real FI responding shows a scallop.',tune:t=>`Faster beat (${(.5-.05*t).toFixed(2)}s to ${(.45-.05*t).toFixed(2)}s) and a wider aura`},
 {k:'vi',name:'Variable Interval',short:()=>'VI',how:'Steady light shots. At unpredictable times a star marks an enemy, and the first hit on it lands a big bonus.',fact:'The first response after a variable amount of time is reinforced, so responding is moderate and steady.',tune:t=>`Marks appear more often (about every ${(2-.3*t).toFixed(1)}s to ${(1.7-.3*t).toFixed(1)}s)`}
];
const SK={};SCHED.forEach(x=>SK[x.k]=x);
function record(k){const Wd=140,Hd=60;let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;let y=0,pts=[[0,0]],ticks=[];
 for(let x=2;x<=Wd;x+=2){let dy=0;
  if(k==='crf'){dy=.75;if(x%8===0)ticks.push([x,y+dy])}
  else if(k==='fr'){const c=x%26;dy=c<16?1.6:0;if(c===16)ticks.push([x,y])}
  else if(k==='vr'){dy=1.25+(rnd()-.5)*.5;if(rnd()<.14)ticks.push([x,y+dy])}
  else if(k==='fi'){const c=x%30;dy=Math.pow(c/30,2)*2.6;if(c===0)ticks.push([x,y])}
  else {dy=.7+(rnd()-.5)*.3;if(rnd()<.09)ticks.push([x,y+dy])}
  y+=dy;pts.push([x,y])}
 const sc=(Hd-8)/Math.max(...pts.map(p=>p[1]));const Y=v=>Hd-4-v*sc;
 return `<svg viewBox="0 0 ${Wd} ${Hd}" aria-hidden="true"><polyline points="${pts.map(p=>`${p[0]},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#1e1b17" stroke-width="2" stroke-linejoin="round"/>${ticks.map(([x,v])=>`<line x1="${x}" y1="${Y(v).toFixed(1)}" x2="${x+4}" y2="${(Y(v)+5).toFixed(1)}" stroke="#d9534f" stroke-width="2"/>`).join('')}</svg>`}
let sched='crf',tune=0,fs={};try{sched=localStorage.getItem('contingency-sched')||'crf';if(!SK[sched])sched='crf'}catch(e){}

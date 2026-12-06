/* Battle mode: an auto battler. Concepts are cards you slot onto a generated army.
   Mastered concepts start in your hand; others are recruited in the shop by answering their question.
   Uses shared pieces from core.js (codex, mastery, questions via ask() in survive.js). */

let game='survive',bs=null,BF=[],BFX=[],CT=0,bSel=null;

const BT={
 knight:{n:'Knight',g:'K',hp:230,atk:12,aps:.8,rng:34,spd:55},
 brawler:{n:'Brawler',g:'B',hp:150,atk:19,aps:1,rng:34,spd:72},
 archer:{n:'Archer',g:'A',hp:95,atk:16,aps:.9,rng:180,spd:50},
 healer:{n:'Healer',g:'H',hp:105,atk:6,aps:.75,rng:160,spd:50,heal:15},
 runner:{n:'Runner',g:'R',hp:100,atk:10,aps:1.6,rng:34,spd:115}
};
const ENAME={knight:'Noncompliance',brawler:'Aggression',archer:'Disruption',healer:'Accidental Reinforcer',runner:'Elopement'};

/* What each card does in battle. Shown without the concept name until you recruit it. */
const EFF={
 ext:'Hit enemies surge for 2s, then fight at half strength.',sr:'Comes back once at 40% health.',vr:'25% of attacks deal 3x damage.',
 fi:'Every 3 seconds, one attack deals 2.5x.',fr:'Every 4th attack deals 4x.',sd:'Attacks also hit a second enemy for 50%.',
 ao:'Hit enemies attack 30% slower for 2s.',eo:'Attacks get faster the longer the fight goes (up to +60%).',negR:'Below half health, dodges 40% of hits.',
 posR:'Each kill: +20% damage for the rest of the fight.',posP:'Attackers take 20% of their damage back.',negP:'Each kill earns 2 gold.',
 gen:'Attacks splash 40% onto nearby enemies.',disc:'Always targets the weakest enemy.',maint:'Regenerates 2% health per second.',
 shape:'Gains 10% health and damage every round it stays slotted.',chain:'Neighbors in your lineup attack 20% faster.',dro:'+50% damage when not hit for 3s.',
 mts:'Every 2.5s, pulses 15 damage around it.',irt:'Attacks 50% faster.',prompt:'Starts with a big shield that fades over 6s.',
 resp:'Every 4s, a flash stuns nearby enemies.',sci:'Damage grows over the fight: +10% at 5s, +20% at 10s.',beh:'+40% max health.',
 eab:'+25% attack speed and +15% damage.',aba:'Allies near it deal 15% more damage.',det:'+25% damage.',emp:'Attacks ignore dodges, shields and damage reduction.',
 exp:'Alternates phases: +60% damage every other 3s.',rep:'A 40% copy joins at the start of each fight.',pars:'+30% damage.',
 doubt:'20% chance to shrug off a hit completely.',prag:'+50% damage to enemies under half health.',rad:'Attacks also hit 2 more enemies in range for 60%.',
 meth:'Immune to stuns and slows, takes 15% less damage.',ment:'A mind orb deals 8 damage per second to the nearest enemy.',
 expf:'Enemies near it deal 20% less damage.',hc:'Can’t be targeted for the first 4s.',fa:'+40% damage after 4s.',frel:'Hits heal your weakest ally for 30% of the damage.'
};
const GRP=[
 {k:'sched',n:'Schedules',m:['vr','fi','fr','irt'],t:[[2,'+15% attack speed'],[3,'+30% attack speed']]},
 {k:'cons',n:'Consequences',m:['posR','negR','posP','negP','ext'],t:[[2,'+15% damage'],[3,'+30% damage']]},
 {k:'stim',n:'Stimulus control',m:['sd','disc','gen','mts','prompt'],t:[[2,'+10% damage and range'],[3,'+20% damage and range']]},
 {k:'mo',n:'Motivating operations',m:['eo','ao'],t:[[2,'+25% attack speed']]},
 {k:'sci',n:'Attitudes of science',m:['det','emp','exp','rep','pars','doubt','prag','sci'],t:[[3,'+20% health'],[5,'+40% health']]},
 {k:'phil',n:'Philosophy',m:['beh','rad','meth','ment','expf','hc','eab','aba'],t:[[3,'15% less damage taken'],[5,'30% less damage taken']]},
 {k:'proc',n:'Procedures',m:['shape','chain','dro','maint','sr','resp','fa','frel'],t:[[3,'Regenerate 1.5%/s'],[5,'Regenerate 3%/s']]}
];
const grpOf=k=>GRP.find(g=>g.m.includes(k));
const ROUNDS=6,COST=3;

/* ---------- run setup ---------- */
function bStart(){game='battle';stats={q:0,right:0,bosses:0};const pick=['brawler','archer','runner','knight'];
 const army=['knight','healer',...[0,1,2].map(()=>pick[Math.random()*pick.length|0])].map(t=>({t,slots:[null],shapeN:0}));
 bs={round:1,gold:8,lives:3,wins:0,army,hand:C.filter(c=>mastered(c.k)).map(c=>c.k),shop:[],asked:new Set(),earned:[],missed:[]};
 bRollShop();BF=bBuild(false);bShop()}
function bRollShop(){const owned=new Set([...bs.hand,...bs.army.flatMap(a=>a.slots).filter(Boolean)]);
 const pool=C.filter(c=>!owned.has(c.k)&&EFF[c.k]).map(c=>c.k);bs.shop=shuffle(pool).slice(0,3).map(k=>({k,st:'open'}))}
function bSyn(){const counts={};bs.army.forEach(a=>a.slots.forEach(k=>{if(!k)return;const g=grpOf(k);if(g)counts[g.k]=(counts[g.k]||0)+1}));
 const act={};GRP.forEach(g=>{let lvl=0;g.t.forEach(([n],i)=>{if((counts[g.k]||0)>=n)lvl=i+1});act[g.k]=lvl});return{counts,act}}

/* ---------- shop screen ---------- */
function cardHTML(k,opts={}){const c=CK[k],hid=opts.hidden,g=grpOf(k);
 return `<div class="bc-top"><span class="ic" style="background:${hid?'#d8d0c0':c.col}">${hid?'?':c.ic}</span><b>${hid?'???':esc(c.name)}</b>${hid?'':`<small>${c.tco}</small>`}</div><span class="bc-eff">${esc(EFF[k])}</span>${!hid&&g?`<span class="bc-grp">${esc(g.n)}</span>`:''}`}
function bShop(){mode='bshop';['hud','bufbar','bossbar'].forEach(i=>$(i).hidden=true);const s=bSyn();
 if(bs.round>=3)bs.army.forEach(a=>{if(a.slots.length<2)a.slots.push(null)});
 $('bRound').textContent=`Round ${bs.round} of ${ROUNDS}`;$('bGold').textContent=`${bs.gold} gold · ${'♥'.repeat(bs.lives)}${'♡'.repeat(3-bs.lives)}`;
 $('bSyn').innerHTML=GRP.filter(g=>s.counts[g.k]).map(g=>{const l=s.act[g.k],nx=g.t[l];return `<span class="syn ${l?'on':''}"><b>${esc(g.n)} ${s.counts[g.k]}</b>${l?esc(g.t[l-1][1]):''}${nx?` <i>(${nx[0]}: ${esc(nx[1])})</i>`:''}</span>`}).join('')||'<span class="kbd">Slot cards from the same group to unlock bonuses.</span>';
 $('bArmy').innerHTML=bs.army.map((a,i)=>{const T=BT[a.t];return `<div class="unit"><div class="u-top"><span class="ic" style="background:#f4f1e6">${T.g}</span><b>${T.n}</b><small>${T.hp} hp · ${T.atk} ${T.heal?'heal '+T.heal:'atk'}</small></div><div class="slots">${a.slots.map((k,j)=>`<button class="slot ${k?'full':''} ${bSel?'ready':''}" data-u="${i}" data-s="${j}">${k?`<span class="ic" style="background:${CK[k].col}">${CK[k].ic}</span>${esc(CK[k].name)}`:'Empty slot'}</button>`).join('')}</div></div>`}).join('');
 $('bHand').innerHTML=bs.hand.length?bs.hand.map(k=>`<button class="bcard ${bSel===k?'sel':''}" data-h="${k}">${cardHTML(k)}</button>`).join(''):'<span class="kbd">No cards yet. Recruit from the shop below. Mastered concepts start here.</span>';
 $('bShopCards').innerHTML=bs.shop.map((o,i)=>`<div class="bcard shop ${o.st}">${cardHTML(o.k,{hidden:o.st!=='bought'})}<button class="btn sm" data-b="${i}" ${o.st!=='open'||bs.gold<COST?'disabled':''}>${o.st==='bought'?'Recruited':o.st==='missed'?'Missed':`Recruit · ${COST} gold`}</button></div>`).join('');
 $('bReroll').disabled=bs.gold<1;show('ovBattle')}
$('bArmy').addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b)return;const a=bs.army[+b.dataset.u],j=+b.dataset.s;
 if(bSel){const old=a.slots[j];a.slots[j]=bSel;bs.hand.splice(bs.hand.indexOf(bSel),1);if(old)bs.hand.push(old);bSel=null}
 else if(a.slots[j]){bs.hand.push(a.slots[j]);a.slots[j]=null}bShop()});
$('bHand').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;bSel=bSel===b.dataset.h?null:b.dataset.h;bShop()});
$('bShopCards').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||b.disabled)return;const o=bs.shop[+b.dataset.b];const c=CK[o.k],v=c.q[Math.random()*c.q.length|0],p=P0(o.k);
 ask('shop',o.k,v,ok=>{const first=!bs.asked.has(o.k);bs.asked.add(o.k);
  if(ok){o.st='bought';bs.gold-=COST;bs.hand.push(o.k);bs.earned.push(o.k);if(first){p.seen++;p.right++;p.s++;save()}curQ.after=bShop;return `${c.name} joins your hand.${p.s>=MASTER&&first?' Mastered!':''}`}
  o.st='missed';if(!bs.missed.includes(o.k))bs.missed.push(o.k);if(first){p.seen++;p.s=0;save()}curQ.after=bShop;return 'No gold spent. This card is gone for this round.'},'Answer to recruit this card. '+EFF[o.k])});
$('bReroll').onclick=()=>{if(bs.gold<1)return;bs.gold--;bRollShop();bShop()};
$('bFight').onclick=()=>{bSel=null;bs.army.forEach(a=>{if(a.slots.includes('shape'))a.shapeN++});BF=bBuild(true);CT=0;BFX=[];mode='bfight';show(null);toast(`Round ${bs.round}`)};
$('bQuit').onclick=()=>bEnd(false);
$('battleBtn').onclick=bStart;

/* ---------- build fighters ---------- */
function mkF(side,t,x,y,mul,cards,extra={}){const T=BT[t];const f={side,t,x,y,cards,hp:T.hp*mul,max:T.hp*mul,atk:T.atk*mul,aps:T.aps,rng:T.rng,spd:T.spd,heal:T.heal?T.heal*mul:0,cd:Math.random()*.5,stun:0,slow:0,kills:0,cnt:0,fiT:0,lastHit:-9,shield:0,shield0:0,burst:0,weak:false,extd:false,revived:false,dead:false,rev:0,aspB:1,dmgB:1,dr:0,regen:0,pulse:0,flash:0,name:side==='p'?T.n:ENAME[t],...extra};
 const h=k=>cards.includes(k);if(h('beh'))f.max=f.hp=f.max*1.4;if(h('prompt'))f.shield=f.shield0=f.max*.6;if(h('meth'))f.dr+=.15;if(h('maint'))f.regen+=.02;return f}
function bBuild(fight){const L=[],s=bSyn(),act=s.act;const n=bs.army.length;
 bs.army.forEach((a,i)=>{const cards=a.slots.filter(Boolean),sh=cards.includes('shape')?1+.1*a.shapeN:1;const f=mkF('p',a.t,-260-(BT[a.t].rng>100?90:0),(i-(n-1)/2)*80,sh,cards,{idx:i});
  f.aspB*=[1,1.15,1.3][act.sched]*(act.mo?1.25:1);f.dmgB*=[1,1.15,1.3][act.cons]*[1,1.1,1.2][act.stim];f.rng*=[1,1.1,1.2][act.stim];
  if(act.sci){f.max*=[1,1.2,1.4][act.sci];f.hp=f.max;if(f.shield0){f.shield=f.shield0=f.max*.6}}f.dr+=[0,.15,.3][act.phil];f.regen+=[0,.015,.03][act.proc];L.push(f)});
 L.forEach(f=>{if(f.cards.includes('chain'))L.forEach(o=>{if(Math.abs(o.idx-f.idx)===1)o.aspB*=1.2})});
 L.filter(f=>f.cards.includes('rep')).forEach(f=>L.push(Object.assign(mkF('p',f.t,f.x-40,f.y+30,.4,f.cards.filter(k=>k!=='rep')),{copy:true})));
 if(fight){const r=bs.round,m=1+.15*(r-1),cnt=Math.min(7,3+Math.ceil(r/2)),types=['knight','brawler','archer','runner','brawler','healer','archer','knight'];
  for(let i=0;i<cnt;i++){const t=types[(i+r)%types.length];L.push(mkF('e',t,260+(BT[t].rng>100?90:0),(i-(cnt-1)/2)*(440/Math.max(cnt,5)),m,[]))}
  if(r===ROUNDS){const bf=mkF('e','brawler',330,0,5.5,[]);bf.name='Extinction Burst';bf.boss=true;bf.r=26;L.push(bf)}}
 return L}

/* ---------- combat ---------- */
const alive=side=>BF.filter(f=>f.side===side&&!f.dead);
const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function bHit(a,t,d,splash){if(t.dead)return;const h=k=>a.cards.includes(k),th=k=>t.cards.includes(k),pierce=h('emp');
 if(!pierce){if(th('doubt')&&Math.random()<.2){BFX.push({x:t.x,y:t.y-24,txt:'shrug',life:.6});return}if(th('negR')&&t.hp<t.max*.5&&Math.random()<.4){BFX.push({x:t.x,y:t.y-24,txt:'dodge',life:.6});return}}
 if(BF.some(o=>o.side===t.side&&!o.dead&&o.cards.includes('expf')&&near(o,a)<100))d*=.8;
 if(!pierce){d*=1-Math.min(.6,t.dr);if(t.shield>0){const s=Math.min(t.shield,d);t.shield-=s;d-=s}}
 t.hp-=d;t.lastHit=CT;
 if(!splash){if(th('posP'))a.hp-=d*.2;if(h('ao')&&!th('meth'))t.slow=2;if(h('ext')&&!t.extd){t.extd=true;t.burst=2}
  if(h('frel')){const w=alive(a.side).sort((x,y)=>x.hp/x.max-y.hp/y.max)[0];if(w)w.hp=Math.min(w.max,w.hp+d*.3)}
  const foes=alive(t.side).filter(o=>o!==t);
  if(h('sd')){const o=foes.sort((x,y)=>near(x,t)-near(y,t))[0];if(o&&near(o,t)<90)bHit(a,o,d*.5,true)}
  if(h('gen'))foes.filter(o=>near(o,t)<60).forEach(o=>bHit(a,o,d*.4,true));
  if(h('rad'))foes.filter(o=>near(o,a)<=a.rng+20).slice(0,2).forEach(o=>bHit(a,o,d*.6,true))}
 if(t.hp<=0){if(th('sr')&&!t.revived){t.revived=true;t.dead=true;t.rev=2;t.hp=0}else{t.dead=true}a.kills++;if(h('negP')&&a.side==='p'){bs.gold+=2;BFX.push({x:a.x,y:a.y-30,txt:'+2g',life:.8,col:'#f5d76e'})}}}
function bUpdate(dt){CT+=dt;if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
 for(const f of BF){if(f.dead){if(f.rev>0){f.rev-=dt;if(f.rev<=0){f.dead=false;f.hp=f.max*.4;BFX.push({x:f.x,y:f.y-30,txt:'back!',life:.8})}}continue}
  const h=k=>f.cards.includes(k),foes=alive(f.side==='p'?'e':'p'),mates=alive(f.side);if(!foes.length)break;
  if(f.regen)f.hp=Math.min(f.max,f.hp+f.max*f.regen*dt);if(f.shield0)f.shield=Math.min(f.shield,f.shield0*Math.max(0,1-CT/6));
  if(f.burst>0){f.burst-=dt;if(f.burst<=0)f.weak=true}
  if(f.boss&&f.hp<f.max*.5&&!f.bursted){f.bursted=true;f.burst=4;toast('It got worse before it got better!')}
  if(h('mts')){f.pulse+=dt;if(f.pulse>=2.5){f.pulse=0;foes.filter(o=>near(o,f)<90).forEach(o=>bHit(f,o,15,true));BFX.push({ring:1,x:f.x,y:f.y,r:10,grow:300,life:.25,col:'#8fe3f0'})}}
  if(h('resp')){f.flash+=dt;if(f.flash>=4){f.flash=0;foes.filter(o=>near(o,f)<130&&!o.cards.includes('meth')).forEach(o=>o.stun=.6);BFX.push({ring:1,x:f.x,y:f.y,r:10,grow:400,life:.3,col:'#ffa8d9'})}}
  if(h('ment')){const o=foes.sort((x,y)=>near(x,f)-near(y,f))[0];if(o&&near(o,f)<220)bHit(f,o,8*dt,true)}
  if(f.stun>0){f.stun-=dt;continue}if(f.slow>0)f.slow-=dt;
  let tgt=null,healing=false;
  if(f.heal){const w=mates.filter(o=>o.hp<o.max*.95).sort((x,y)=>x.hp/x.max-y.hp/y.max)[0];if(w){tgt=w;healing=true}}
  if(!tgt){const vis=foes.filter(o=>!(o.cards.includes('hc')&&CT<4));const pool=vis.length?vis:foes;tgt=h('disc')?pool.slice().sort((x,y)=>x.hp-y.hp)[0]:pool.slice().sort((x,y)=>near(x,f)-near(y,f))[0]}
  const d=near(f,tgt);
  if(d>f.rng+(tgt.r||12)){const s=f.spd*(f.slow>0?.7:1);f.x+=(tgt.x-f.x)/d*s*dt;f.y+=(tgt.y-f.y)/d*s*dt}
  else{f.cd-=dt*f.aspB*(h('irt')?1.5:1)*(h('eab')?1.25:1)*(h('eo')?1+Math.min(.6,CT*.05):1)*(f.burst>0?1.6:1)*(f.slow>0?.7:1);
   if(f.cd<=0){f.cd=1/f.aps;
    if(healing){tgt.hp=Math.min(tgt.max,tgt.hp+f.heal);BFX.push({line:1,x:f.x,y:f.y,x2:tgt.x,y2:tgt.y,life:.2,col:'#9fe0a8'});continue}
    let m=f.dmgB*(f.weak?.5:1)*(f.burst>0&&!f.weak?1.3:1);f.cnt++;let big=false;
    if(h('vr')&&Math.random()<.25){m*=3;big=true}if(h('fr')&&f.cnt%4===0){m*=4;big=true}
    if(h('fi')){if(CT-f.fiT>=3){f.fiT=CT;m*=2.5;big=true}}
    if(h('dro')&&CT-f.lastHit>=3)m*=1.5;if(h('posR'))m*=1+.2*f.kills;if(h('exp')&&CT%6>3)m*=1.6;if(h('sci'))m*=1+.1*Math.floor(Math.min(CT,10)/5);
    if(h('det'))m*=1.25;if(h('pars'))m*=1.3;if(h('eab'))m*=1.15;if(h('prag')&&tgt.hp<tgt.max*.5)m*=1.5;if(h('fa')&&CT>4)m*=1.4;
    if(mates.some(o=>o!==f&&o.cards.includes('aba')&&near(o,f)<110))m*=1.15;
    const dmg=f.atk*m;if(f.rng>100)BFX.push({line:1,x:f.x,y:f.y,x2:tgt.x,y2:tgt.y,life:.12,col:f.side==='p'?'#f4f1e6':'#ff8a7a'});
    if(big)BFX.push({x:tgt.x,y:tgt.y-28,txt:Math.round(dmg),life:.7,col:'#f5d76e'});bHit(f,tgt,dmg)}}}
 // keep fighters from stacking
 for(let i=0;i<BF.length;i++)for(let j=i+1;j<BF.length;j++){const a=BF[i],b=BF[j];if(a.dead||b.dead)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,min=(a.r||14)+(b.r||14);if(d<min){const p=(min-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;b.x+=dx/d*p;b.y+=dy/d*p}}
 for(let i=BFX.length-1;i>=0;i--){const f=BFX[i];f.life-=dt;if(f.grow)f.r+=f.grow*dt;else if(f.txt)f.y-=30*dt;if(f.life<=0)BFX.splice(i,1)}
 const P=alive('p').length,E=alive('e').length,pend=BF.some(f=>f.dead&&f.rev>0);
 if(!pend&&(!P||!E||CT>45)){let win=!E&&P>0;if(CT>45&&P&&E){const hp=s=>alive(s).reduce((t,f)=>t+f.hp/f.max,0);win=hp('p')>hp('e')}bRoundEnd(win)}}
function bRoundEnd(win){mode='bwait';if(win){bs.wins++;bs.gold+=7;toast(`Round ${bs.round} won`)}else{bs.lives--;bs.gold+=5;toast(`Round ${bs.round} lost`)}
 setTimeout(()=>{if(bs.lives<=0)return bEnd(false);if(bs.round>=ROUNDS)return bEnd(true);bs.round++;bRollShop();BF=bBuild(false);bShop()},1400)}
function bEnd(won){mode='end';game='battle';$('endTitle').textContent=won?'Battle won':'Battle over';$('endTag').textContent=`${bs.wins} of ${ROUNDS} rounds won`;
 $('endStats').innerHTML=[[bs.wins,'rounds won'],[bs.earned.length,'cards recruited'],[stats.q?Math.round(stats.right/stats.q*100)+'%':'-','question accuracy'],[C.filter(c=>mastered(c.k)).length+'/'+C.length,'mastered overall']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('endMissed').innerHTML=bs.missed.length?`<p class="lead" style="margin:0 0 8px"><b>Review before the next battle:</b></p><div class="codex">${bs.missed.map(k=>{const c=CK[k];return `<div class="cx"><div class="ic" style="background:${c.col}">${c.ic}</div><div><b>${esc(c.name)} <small>${c.tco}</small></b><span>${esc(c.q[0].ex)} ${esc(c.q[1].ex)}</span></div></div>`}).join('')}</div>`:'<p class="lead">No missed recruit questions this battle.</p>';show('ovEnd')}

/* ---------- drawing ---------- */
function bDraw(){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#1f3a2e';ctx.fillRect(0,0,W,H);
 const sc=Math.min(W/900,H/600),cx=W/2,cy=H/2;ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);
 ctx.strokeStyle='rgba(244,241,230,.12)';ctx.lineWidth=3;ctx.setLineDash([10,14]);ctx.beginPath();ctx.moveTo(0,-280);ctx.lineTo(0,280);ctx.stroke();ctx.setLineDash([]);
 for(const f of BF){if(f.dead)continue;const r=f.r||14,pc=f.side==='p'?'#f4f1e6':(f.boss?'#ff8a7a':'#f29bb8');
  ctx.globalAlpha=f.cards.includes('hc')&&CT<4&&mode==='bfight'?.35:1;ctx.lineWidth=3;ctx.strokeStyle=pc;ctx.fillStyle=pc+'44';ctx.beginPath();
  if(f.side==='p')ctx.arc(f.x,f.y,r,0,7);else{ctx.moveTo(f.x,f.y-r-2);ctx.lineTo(f.x+r+2,f.y+r);ctx.lineTo(f.x-r-2,f.y+r);ctx.closePath()}ctx.fill();ctx.stroke();
  if(f.shield>0){ctx.strokeStyle='#e7c6ff';ctx.beginPath();ctx.arc(f.x,f.y,r+6,0,7);ctx.stroke()}
  if(f.burst>0){ctx.strokeStyle='#ff5a4e';ctx.beginPath();ctx.arc(f.x,f.y,r+9,0,7);ctx.stroke()}
  ctx.fillStyle=pc;ctx.font="bold 13px Nunito,sans-serif";ctx.textAlign='center';ctx.fillText(BT[f.t].g,f.x,f.y+5);
  ctx.font="14px 'Gochi Hand',cursive";ctx.fillText(f.copy?f.name+' copy':f.name,f.x,f.y-r-14);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(f.x-18,f.y+r+6,36,4);ctx.fillStyle=f.side==='p'?'#9fe0a8':'#ff8a7a';ctx.fillRect(f.x-18,f.y+r+6,36*Math.max(0,f.hp/f.max),4);
  if(f.cards.length){f.cards.forEach((k,i)=>{ctx.fillStyle=CK[k].col;ctx.beginPath();ctx.arc(f.x-6*(f.cards.length-1)+i*12,f.y+r+18,4.5,0,7);ctx.fill()})}
  ctx.globalAlpha=1}
 for(const f of BFX){ctx.globalAlpha=Math.max(0,Math.min(1,f.life*2.5));if(f.ring){ctx.strokeStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.stroke()}else if(f.line){ctx.strokeStyle=f.col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke()}else{ctx.font="20px 'Gochi Hand',cursive";ctx.textAlign='center';ctx.fillStyle=f.col||'#f4f1e6';ctx.fillText(f.txt,f.x,f.y)}ctx.globalAlpha=1}
 ctx.restore();
 if(mode==='bfight'){ctx.fillStyle='rgba(244,241,230,.85)';ctx.font="22px 'Gochi Hand',cursive";ctx.textAlign='left';ctx.fillText(`Round ${bs.round}  ·  ${Math.max(0,45-CT).toFixed(0)}s`,24,40)}}

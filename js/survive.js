/* Survive mode: world, input, questions, level-ups, combat, bosses, drawing. */
/* ---------- world state ---------- */
let FOG=[],mindT=0,hcT=0,mindA=0;
let P,E,B,EB,G,FX,M,RINGS,T,kills,xp,level,need,fireT,spawnT,orbA,gemCount,up,st,lv,shake,shots,lastHit,killTimes,queue,nextBoss,bossN,stats,missedRun,unlockedRun,shieldT,healT,mineT,pulseT,revives;
const L=k=>lv[k]||0;
function reset(demo){P={x:0,y:0,r:14,hp:4,max:4,inv:0,face:1};tune=0;fs={charge:0,burst:0,bt:0,pause:0,it:0};E=[];B=[];EB=[];G=[];FX=[];M=[];RINGS=[];T=0;kills=0;xp=0;level=1;need=6;fireT=0;spawnT=0;orbA=0;gemCount=0;up={dmg:0,spd:0,mag:0};shake=0;shots=0;lastHit=-99;killTimes=[];
 lv={};C.forEach(c=>lv[c.k]=demo?0:(mastered(c.k)?1:0));stats={q:0,right:0,bosses:0};missedRun=[];unlockedRun=[];shieldT=0;healT=0;mineT=0;pulseT=0;bossN=0;nextBoss=14;
 const inF=c=>focus==='all'||c.sec===focus;const order=list=>shuffle(list.map(c=>c.k)).sort((a,b)=>P0(a).s-P0(b).s);
 queue=order(C.filter(c=>inF(c)&&!mastered(c.k))).map(k=>({k,tries:0}));
 shuffle(C.filter(c=>inF(c)&&mastered(c.k)).map(c=>c.k)).slice(0,3).forEach(k=>queue.push({k,tries:0,review:true}));
 order(C.filter(c=>!inF(c)&&!mastered(c.k))).forEach(k=>queue.push({k,tries:0}));
 FOG=[];mindT=0;hcT=0;
 if(demo){lv.ext=1;lv.gen=1;lv.mts=1;
  [[-170,-60,'blob'],[150,-120,'blob'],[210,40,'run'],[-230,110,'brute'],[60,170,'blob'],[-90,-190,'run'],[260,-30,'blob'],[-40,150,'blob'],[120,90,'run'],[-300,-150,'blob'],[320,140,'blob']].forEach(([x,y,t])=>E.push(mk(t,x,y)));
  const b=mkBoss('sd',-150,40);b.light='g';E.push(b);
  [[-30,-20],[40,-60],[-70,40],[90,20],[20,70]].forEach(([x,y])=>G.push({x,y,v:1}));
  for(let i=0;i<6;i++){const a=-0.6+i*.9;B.push({x:Math.cos(a)*70,y:Math.sin(a)*70,vx:Math.cos(a),vy:Math.sin(a),life:1,crit:i===2,d0:0})}}
 recalc()}
function mk(t,x,y){const m=1+T/100;const d={blob:{r:13,hp:14*m,spd:62,col:'#f29bb8',xp:1},run:{r:10,hp:9*m,spd:118,col:'#f5d76e',xp:1},brute:{r:22,hp:60*m,spd:45,col:'#8fd0ee',xp:4},minion:{r:15,hp:70*m,spd:80,col:'#f4f1e6',xp:2}}[t];
 return{t,x,y,r:d.r,hp:d.hp,max:d.hp,spd:d.spd,col:d.col,xp:d.xp,kx:0,ky:0,wob:Math.random()*6,slow:0}}
function mkBoss(k,x,y,tries=0){const c=CK[k];const hp=(240+bossN*55+T*.7)*(1+.5*tries);
 return{t:'boss',k,x,y,r:30,hp,max:hp,spd:72,col:c.col,xp:12,kx:0,ky:0,wob:0,slow:0,tm:0,tm2:0,cnt:0,phase:1,light:'g',vis:true,fade:0,revived:false,since:0,tries}}
function recalc(){st={dmg:10*(1+.25*up.dmg)*(1+[0,.1,.18,.26][L('det')]),cd:.5*[1,.71,.56,.45][L('irt')],shots:1+(L('gen')?L('gen')+1:0),pierce:L('sd'),crit:[0,.2,.3,.4][L('vr')]+[0,.1,.15,.2][L('doubt')],
 kb:L('posP')*170,aura:L('ext')?{r:72+L('ext')*18,dps:[0,10,18,26][L('ext')]}:null,inv:L('negR')?[0,1.5,2,2.5][L('negR')]:.9,spd:170*(1+.12*up.spd+.08*L('negR')),
 mag:70*(L('eo')?[0,2.2,2.7,3.2][L('eo')]:1)*(1+.4*up.mag),xpm:(1+[0,.3,.5,.7][L('eo')])*(1+[0,.15,.25,.35][L('sci')]),orbs:L('mts')?L('mts')+1:0,slow:[1,.7,.6,.5][L('ao')],
 bossMul:1+[0,.4,.7,1][L('negP')],home:L('disc')*3,grow:[0,.6,1,1.5][L('shape')],arc:L('chain'),dro:[0,.08,.12,.16][L('dro')],streak:L('posR')*.03,
 bspd:430*(1+.2*L('eab')),blife:1.3*(1+.15*L('eab')),abaR:L('aba')?170:0,abaM:[0,.15,.25,.35][L('aba')],erase:L('emp')>0,range:520*(1+.15*Math.max(0,L('emp')-1)),
 ivB:[0,.4,.6,.8][L('exp')],dup:[0,.15,.25,.35][L('rep')],flat:[0,3,5,8][L('pars')],prag:[0,.25,.4,.6][L('prag')],rear:L('rad'),fog:L('meth')?{r:120,m:[1,.8,.7,.6][L('meth')]}:null,
 mind:[0,1.2,.9,.6][L('ment')],boom:[0,.25,.5,1][L('expf')],hc:[0,2.5,1.8,1.2][L('hc')],mark:[0,.25,.4,.55][L('fa')],kboom:[0,20,30,40][L('frel')],
 frN:[0,6,5,4][L('fr')],mine:[0,3,2.4,1.8][L('fi')],heal:[0,45,35,25][L('maint')],shield:[0,14,11,8][L('prompt')],pulse:[0,6,5,4][L('resp')]}}

function gainLv(k){if(lv[k]>=3)return;lv[k]++;if(k==='beh'){P.max++;P.hp++}}
function startRun(){reset(false);revives=L('sr')?1:0;P.max=P.hp=4+L('beh');mode='play';show(null);['hud','bufbar'].forEach(i=>$(i).hidden=false);renderBuffs();updHud();
 const ms=C.filter(c=>mastered(c.k)).length;toast(ms?`${ms} mastered concept${ms>1?'s':''} start unlocked`:'First boss in a few seconds')}
function renderBuffs(){$('bufbar').innerHTML=`<span class="chip" style="color:#f4f1e6"><span class="ic" style="background:#f4f1e6;width:auto;padding:0 6px;border-radius:11px">${esc(SK[sched].short(tune))}</span>Base schedule</span>`+C.filter(c=>lv[c.k]).map(c=>`<span class="chip" style="color:${c.col}"><span class="ic" style="background:${c.col}">${c.ic}</span>${esc(c.name)}${lv[c.k]>1?' '+lv[c.k]:''}</span>`).join('')}
function updHud(){$('hearts').textContent='♥'.repeat(Math.max(0,P.hp))+'♡'.repeat(Math.max(0,P.max-P.hp))+(shieldT<=0&&st.shield?' ◇':'');$('timer').textContent=fmt(Math.max(0,RUN-T));$('lvl').textContent=`Lv ${level}`;$('xpbar').style.width=`${Math.min(100,xp/need*100)}%`;$('kills').textContent=`${kills} KO`;
 const bs=E.filter(e=>e.t==='boss');const bb=$('bossbar');if(bs.length&&mode!=='intro'){const b=bs[0],c=CK[b.k];bb.hidden=false;bb.style.color=c.col;bb.innerHTML=`???${b.tries?' (returning)':''}<div class="bar"><i style="width:${Math.max(0,b.hp/b.max*100)}%"></i></div><small>${esc(c.boss)}</small>`}else bb.hidden=true}
let toastT=0;function toast(s){const t=$('toast');t.textContent=s;t.style.opacity=1;toastT=2.6}

/* ---------- input ---------- */
const keys={};let joy=null,answered=false,curQ=null;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;
 if(mode==='quiz'){if(!answered&&/^[1-4]$/.test(e.key)){const b=$('qOpts').children[+e.key-1];b&&b.click()}else if(answered&&e.key==='Enter'){e.preventDefault();$('qNext').click()}}
 if(mode==='sched'&&/^[1-5]$/.test(e.key)){const b=$('scheds').children[+e.key-1];b&&b.click()}
 if(mode==='level'&&/^[1-3]$/.test(e.key)){const b=$('picks').children[+e.key-1];b&&b.click()}
 if((e.key==='Escape'||e.key==='p')&&(mode==='play'||mode==='pause'))togglePause()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
cv.addEventListener('pointerdown',e=>{if(mode!=='play')return;joy={ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY}});
const endJoy=e=>{if(joy&&e.pointerId===joy.id)joy=null};cv.addEventListener('pointerup',endJoy);cv.addEventListener('pointercancel',endJoy);
function togglePause(){if(mode==='play'){mode='pause';$('pauseList').innerHTML=C.filter(c=>lv[c.k]).map(c=>`<div class="cx"><div class="ic" style="background:${c.col}">${c.ic}</div><div><b>${esc(c.name)} ${lv[c.k]}</b><span>${esc(c.w(lv[c.k]))}</span></div></div>`).join('')||'<p class="lead">No concepts unlocked yet.</p>';show('ovPause')}else if(mode==='pause'){mode='play';show(null)}}
$('pauseBtn').onclick=togglePause;$('resumeBtn').onclick=togglePause;$('quitBtn').onclick=()=>endRun(false);
$('startBtn').onclick=openSched;
function openSched(){mode='sched';$('scheds').innerHTML=SCHED.map((x,i)=>`<button class="sch ${x.k===sched?'last':''}" data-k="${x.k}">${record(x.k)}<span><b>${i+1}. ${esc(x.name)}</b><span class="how">${esc(x.how)}</span><span class="fact">${esc(x.fact)}</span></span></button>`).join('');show('ovSched')}
$('scheds').addEventListener('click',e=>{const b=e.target.closest('.sch');if(!b)return;sched=b.dataset.k;try{localStorage.setItem('contingency-sched',sched)}catch(er){}startRun()});
$('schedBack').onclick=()=>{mode='intro';show('ovIntro')};
$('focus').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;focus=b.dataset.f;try{localStorage.setItem('contingency-focus',focus)}catch(er){}codex()});
$('againBtn').onclick=()=>{mode='intro';game='survive';codex();reset(true);show('ovIntro')};
function restoreReset(){$('resetRow').innerHTML='<button class="btn ghost sm" id="resetBtn">Reset progress</button>';bindReset()}
function bindReset(){$('resetBtn').onclick=()=>{$('resetRow').innerHTML='<span class="confirm">Erase all mastery progress?</span><button class="btn sm" id="rYes">Erase</button><button class="btn ghost sm" id="rNo">Keep</button>';$('rYes').onclick=()=>{prog={};save();restoreReset();codex()};$('rNo').onclick=restoreReset}}

/* ---------- questions ---------- */
function ask(kind,k,v,onDone,head){mode='quiz';answered=false;const c=CK[k];curQ={kind,k,v,opts:shuffle(v.a),onDone};
 $('qNum').textContent=kind==='boss'?'Boss defeated':kind==='shop'?'Recruit a card':'Level-up check';$('qTco').textContent='TCO ?';
 $('qHead').innerHTML=`<div class="ic" style="background:#d8d0c0">?</div><div><b style="font-size:18px">???</b><p>${esc(head)}</p></div>`;
 $('qText').textContent=v.q;$('qOpts').innerHTML=curQ.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="n">${i+1}</span>${esc(o)}</button>`).join('');
 $('qFb').hidden=true;$('qNextRow').hidden=true;show('ovQuiz')}
$('qOpts').addEventListener('click',e=>{const bt=e.target.closest('.opt');if(!bt||answered||!curQ)return;answered=true;const i=+bt.dataset.i,q=curQ,ok=q.opts[i]===q.v.a[0];
 [...$('qOpts').children].forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.v.a[0])b.classList.add('right');else if(j===i)b.classList.add('wrong')});
 stats.q++;if(ok)stats.right++;const msg=q.onDone(ok);const c=CK[q.k];
 $('qTco').textContent=c.tco;$('qHead').innerHTML=`<div class="ic" style="background:${c.col}">${c.ic}</div><div><b style="font-size:18px">${esc(c.name)}</b><p>${esc(q.kind==='boss'?'Why the boss acted that way: '+c.why:c.why)}</p></div>`;
 $('qFb').innerHTML=`<strong>${ok?'Correct.':'Not quite.'} ${esc(msg)}</strong>${esc(q.v.ex)}`;$('qFb').hidden=false;$('qNextRow').hidden=false;$('qNext').focus()});
$('qNext').onclick=()=>{const k=curQ.kind;curQ.after&&curQ.after();if(k==='level'||k==='shop')return;mode='play';show(null);checkLevel()};

function bossDefeated(e){stats.bosses++;const c=CK[e.k],p=P0(e.k),had=lv[e.k]>0;const v=c.q[(e.tries+(p.seen%2))%c.q.length];
 ask('boss',e.k,v,ok=>{p.seen++;if(ok){p.right++;p.s++;if(!unlockedRun.includes(e.k))unlockedRun.push(e.k);missedRun=missedRun.filter(k=>k!==e.k);gainLv(e.k);recalc();renderBuffs();save();
   return had?`${c.name} levels up.`:`${c.name} unlocked: ${c.w(1)}.${p.s>=MASTER?' Mastered!':''}`}
  p.s=0;save();if(!missedRun.includes(e.k))missedRun.push(e.k);queue.splice(Math.min(queue.length,2),0,{k:e.k,tries:e.tries+1});return 'This boss will return stronger.'},
  `It ${CK[e.k].boss.charAt(0).toLowerCase()+CK[e.k].boss.slice(1)} Answer to claim its power.`)}

/* ---------- level up ---------- */
function levelUp(){const owned=C.filter(c=>lv[c.k]);
 const build=(n,note)=>{mode='level';$('lvTag').textContent=`Lv ${level}`;$('lvNote').textContent=note;
  const pool=[{ic:'Mg',col:'#f4f1e6',n:'Reinforcer magnitude',d:'+25% damage. Bigger reinforcers have a bigger effect.',f:()=>up.dmg++},{ic:'Ef',col:'#f4f1e6',n:'Lower response effort',d:'+12% move speed. Less effort, more responding.',f:()=>up.spd++},{ic:'\u2665',col:'#f29bb8',n:'Behavioral momentum',d:'+1 max heart and heal 1. High-rate behavior resists disruption.',f:()=>{P.max++;P.hp=Math.min(P.max,P.hp+1)}},{ic:'Im',col:'#9fe0a8',n:'Reinforcer immediacy',d:'+40% gem pickup range. Reinforcers delivered sooner work better.',f:()=>up.mag++}];
  if(tune<3)pool.push({ic:SK[sched].short(tune),col:'#f4f1e6',n:`Tune your ${SK[sched].name.toLowerCase()} schedule`,d:SK[sched].tune(tune),f:()=>tune++,w:2});
  owned.filter(c=>lv[c.k]<3).forEach(c=>pool.push({ic:c.ic,col:c.col,n:`${c.name} ${lv[c.k]+1}`,d:c.w(lv[c.k]+1),f:()=>gainLv(c.k),w:3}));
  const wt=[];pool.forEach(p=>{for(let i=0;i<(p.w||1);i++)wt.push(p)});const picks=[];for(const p of shuffle(wt)){if(!picks.includes(p))picks.push(p);if(picks.length===n)break}
  $('picks').innerHTML='';picks.forEach((p,i)=>{const b=document.createElement('button');b.className='pick';b.innerHTML=`<span class="ic" style="background:${p.col}">${esc(p.ic)}</span><span><b>${i+1}. ${esc(p.n)}</b><span>${esc(p.d)}</span></span>`;
   b.onclick=()=>{p.f();recalc();renderBuffs();updHud();mode='play';show(null);checkLevel()};$('picks').appendChild(b)});show('ovLevel')};
 if(!owned.length){build(3,'Unlock concepts by beating bosses');return}
 const c=owned[Math.random()*owned.length|0];const v=c.q[Math.random()*c.q.length|0];
 ask('level',c.k,v,ok=>{curQ.after=()=>build(ok?3:2,ok?'Correct: full choice':'Missed: smaller choice');return ok?'You get 3 upgrade choices.':'You get 2 upgrade choices.'},'Quick check on one of your concepts.')}
function checkLevel(){if(mode==='play'&&xp>=need){xp-=need;level++;need=Math.round(6+level*4.5);levelUp()}}

/* ---------- end ---------- */
function endRun(won){mode='end';['hud','bufbar','bossbar'].forEach(i=>$(i).hidden=true);
 $('endTitle').textContent=won?'Session complete':'Run over';$('endTag').textContent=won?'Survived 8:00':'Fell at '+fmt(T);
 $('endStats').innerHTML=[[fmt(T),'survived'],[kills,'knockouts'],[stats.bosses,'bosses beaten'],[unlockedRun.length,'concepts answered right'],[stats.q?Math.round(stats.right/stats.q*100)+'%':'-','question accuracy'],[C.filter(c=>mastered(c.k)).length+'/'+C.length,'mastered overall']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('endMissed').innerHTML=missedRun.length?`<p class="lead" style="margin:0 0 8px"><b>Review before the next run:</b></p><div class="codex">${missedRun.map(k=>{const c=CK[k];return `<div class="cx"><div class="ic" style="background:${c.col}">${c.ic}</div><div><b>${esc(c.name)} <small>${c.tco}</small></b><span>${esc(c.q[0].ex)} ${esc(c.q[1].ex)}</span></div></div>`}).join('')}</div>`:'<p class="lead">No missed boss questions this run.</p>';
 show('ovEnd')}

/* ---------- combat helpers ---------- */
const decoyOf=e=>e.t==='decoy';
function vulnerable(e){if(e.t==='decoy')return false;if(e.t==='iv')return true;if(e.seg)return e.seg.links[e.seg.links.length-1]===e;if(e.t!=='boss')return true;
 switch(e.k){case 'sd':return e.light==='g';case 'dro':return T-lastHit>=3;case 'mts':return e.vis;case 'sr':return e.fade<=0;case 'sci':return e.stg===2;case 'beh':return !E.some(x=>x.host===e&&x.t==='orb');case 'emp':return !!e.obs;case 'meth':return !e.hidden;case 'frel':return false;default:return true}}
function dmgMul(e){let m=st.dmg+st.flat;if(st.mark&&(e.marks||0)>=3)m*=1+st.mark;if(st.prag&&e.hp<e.max*.5)m*=1+st.prag;if(st.abaR&&Math.hypot(e.x-P.x,e.y-P.y)<st.abaR)m*=1+st.abaM;if(st.ivB&&T%8>4)m*=1+st.ivB;if(e.t==='boss'&&e.k==='fa'&&e.cond===3)m*=2;if(st.dro)m*=1+st.dro*Math.min(5,T-lastHit);if(st.streak)m*=1+st.streak*Math.min(10,killTimes.length);if(e.t==='boss'||e.seg)m*=st.bossMul;if(e.t==='boss'&&e.k==='ao'&&e.tm2>0)m*=1.5;return m}
function hit(e,d,vx,vy,src){if(!vulnerable(e)){if(Math.random()<.15)FX.push({x:e.x,y:e.y-e.r-6,txt:'immune',life:.5,col:'#f4f1e6',sz:16});return}
 if(e.t==='iv'){const h=e.host;h.hp-=d*1.5;h.lastHitT=T;return}
 if(e.t==='boss'&&e.k==='prag'&&d<18)d*=.25;if(e.t==='boss'&&e.k==='doubt'&&e.doubting&&Math.hypot(e.x-P.x,e.y-P.y)>150)d*=.5;
 if(st.mark)e.marks=(e.marks||0)+1;
 e.hp-=d;e.lastHitT=T;if(st.kb&&vx!==undefined&&e.t!=='boss'){e.kx+=vx*st.kb;e.ky+=vy*st.kb}if(st.slow<1)e.slow=1.5;
 if(e.t==='boss'){if(e.k==='posP'&&src==='b'){e.cnt++;if(e.cnt%4===0)shoot(e,Math.atan2(P.y-e.y,P.x-e.x),240)}if(e.k==='fr'&&src==='b'){e.cnt++;if(e.cnt%12===0){for(let i=0;i<12;i++)shoot(e,i*Math.PI/6,200);e.tm2=1.5}}}}
function volley(tg,m,pAdd,heavy){shots++;const big=st.frN&&shots%st.frN===0;const base=Math.atan2(tg.y-P.y,tg.x-P.x),n=st.shots;
 const dirs=[0];if(st.rear>=1)dirs.push(Math.PI);if(st.rear>=2)dirs.push(Math.PI/2,-Math.PI/2);
 for(const off of dirs)for(let i=0;i<(off?1:n);i++){const a=base+off+(off?0:(i-(n-1)/2)*.17);const mkB=aa=>B.push({x:P.x,y:P.y,vx:Math.cos(aa),vy:Math.sin(aa),life:st.blife,l0:st.blife,crit:Math.random()<st.crit,p:st.pierce+pAdd+(big?3:0),big,heavy,m,hit:new Set(),d0:0,boom:Math.random()<st.boom});mkB(a);if(Math.random()<st.dup)mkB(a+.12)}}
function shoot(e,a,s){EB.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:4})}
function hurt(){if(P.inv>0)return;if(st.shield&&shieldT<=0){shieldT=st.shield;P.inv=.6;FX.push({ring:1,x:P.x,y:P.y,r:10,life:.4,col:'#e7c6ff'});updHud();return}
 P.hp--;P.inv=st.inv;lastHit=T;shake=1;E.forEach(e=>{if(e.t==='boss'&&e.k==='posR'&&Math.hypot(e.x-P.x,e.y-P.y)<e.r+P.r+20){e.hp=Math.min(e.max,e.hp+e.max*.15);e.spd*=1.1;FX.push({x:e.x,y:e.y-e.r-10,txt:'stronger!',life:.9,col:e.col,sz:18})}});
 if(P.hp<=0){if(revives>0){revives--;P.hp=L('sr');P.inv=2.5;toast('Spontaneous recovery!')}else{endRun(false)}}updHud()}
function nearest(x,y,max,skip){let b=null,bd=max*max;for(const e of E){if(e===skip||e.t==='decoy'||e.t==='iv'&&false)continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;b=e}}return b}
function edge(){const a=Math.random()*Math.PI*2,R=Math.max(W,H)/2+60;return[P.x+Math.cos(a)*R,P.y+Math.sin(a)*R]}
function spawnBoss(){const q=queue.shift();if(!q)return;const[x,y]=edge();const b=mkBoss(q.k,x,y,q.tries);bossN++;
 if(q.k==='chain'){b.seg={links:[b]};b.r=20;b.hp*=.3;b.max=b.hp;for(let i=1;i<6;i++){const s={t:'link',x,y,r:18,hp:b.max,max:b.max,col:b.col,xp:2,kx:0,ky:0,wob:0,slow:0,seg:b.seg,spd:0};b.seg.links.push(s);E.push(s)}}
 if(q.k==='disc'){b.decoys=[];for(let i=0;i<4;i++){const d={t:'decoy',x:x+(i-1.5)*60,y,r:30,hp:1,max:1,col:b.col,xp:0,kx:0,ky:0,wob:i,slow:0,spd:0,host:b,ang:i*Math.PI/2};b.decoys.push(d);E.push(d)}}
 if(q.k==='beh')for(let i=0;i<3;i++)E.push({t:'orb',host:b,ang:i*2.094,lbl:'DEP'[i],x,y,r:15,hp:b.max*.14,max:b.max*.14,col:b.col,xp:2,kx:0,ky:0,wob:0,slow:0,spd:0});
 if(q.k==='pars'){b.r=14;b.spd=100;b.decoys=[];for(let i=0;i<3;i++){const d={t:'decoy',or:95,x,y,r:36,hp:1,max:1,col:b.col,xp:0,kx:0,ky:0,wob:i,slow:0,spd:0,host:b,ang:i*2.094};b.decoys.push(d);E.push(d)}}
 if(q.k==='eab'){b.bx=x+(P.x-x)*.55;b.by=y+(P.y-y)*.55;b.x=b.bx;b.y=b.by;b.vx=180;b.vy=130}
 if(q.k==='det'||q.k==='ment'){b.ax=q.k==='ment'?P.x:(x+P.x)/2;b.ay=q.k==='ment'?P.y:(y+P.y)/2}
 if(q.k==='expf')b.ang=Math.atan2(y-P.y,x-P.x);
 if(q.k==='hc')b.prints=[];
 if(q.k==='frel')E.push({t:'iv',host:b,x:P.x+200,y:P.y,r:16,hp:1,max:1,col:b.col,xp:0,kx:0,ky:0,wob:0,slow:0,spd:0,mv:0});
 E.push(b);toast(q.tries?'A boss returns, stronger':q.review?'A review boss has appeared':'A new boss has appeared')}

/* ---------- update ---------- */
function update(dt){T+=dt;if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
 let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),my=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(joy){const dx=joy.x-joy.ox,dy=joy.y-joy.oy,l=Math.hypot(dx,dy);if(l>6){mx=dx/Math.max(l,40);my=dy/Math.max(l,40)}}
 const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}P.x+=mx*st.spd*dt;P.y+=my*st.spd*dt;if(mx)P.face=Math.sign(mx);P.inv-=dt;shake=Math.max(0,shake-dt*20);
 while(killTimes.length&&T-killTimes[0]>3)killTimes.shift();
 // spawns
 spawnT-=dt;const rate=Math.max(.14,.8-T/160);while(spawnT<=0){spawnT+=rate;if(E.length>240)break;const r=Math.random();const t=T>150&&r<.12?'brute':T>50&&r<.35?'run':'blob';const[x,y]=edge();E.push(mk(t,x,y))}
 const bosses=E.filter(e=>e.t==='boss').length;if(T>=nextBoss&&bosses<2&&queue.length){spawnBoss();nextBoss=T+30}
 if(T>=RUN){endRun(true);return}
 // weapons
 const tg0=nearest(P.x,P.y,st.range);
 if(tg0){const cdm=st.cd/.5;switch(sched){
  case 'crf':fireT-=dt;if(fireT<=0){fireT=st.cd*.35*(1-.12*tune);volley(tg0,.35,0)}break;
  case 'fr':{const N=4+tune;if(fs.pause>0)fs.pause-=dt;else{fireT-=dt;if(fireT<=0){fireT=st.cd*.45;fs.charge++;if(fs.charge>=N){fs.charge=0;volley(tg0,.65*N,0,true);fs.pause=.4*cdm}}}break}
  case 'vr':fireT-=dt;if(fireT<=0){fireT=st.cd*.2;if(!fs.need)fs.need=1+Math.floor(Math.random()*9);fs.charge++;if(fs.charge>=fs.need){volley(tg0,fs.charge*.2*(1+.2*tune),0,fs.charge>=7);fs.charge=0;fs.need=0}}break;
  case 'fi':break;
  case 'vi':{fireT-=dt;if(fireT<=0){fireT=st.cd*.6;const mk2=fs.mark&&E.includes(fs.mark)&&Math.hypot(fs.mark.x-P.x,fs.mark.y-P.y)<st.range?fs.mark:tg0;volley(mk2,.45,0)}break}}}
 if(sched==='vi'){const avg=2-.3*tune;if(fs.mark&&!E.includes(fs.mark)){fs.mark=null;fs.vt=.3}if(!fs.mark){fs.vt=(fs.vt??avg)-dt;if(fs.vt<=0){const cand=E.filter(e=>e.t!=='decoy'&&e.t!=='iv'&&Math.hypot(e.x-P.x,e.y-P.y)<st.range*.85);if(cand.length){fs.mark=cand[Math.random()*cand.length|0];fs.mt=0}}}else fs.mt+=dt}
 if(st.mind){mindA+=dt*1.5;mindT-=dt;if(mindT<=0){const mx2=P.x+Math.cos(mindA)*42,my2=P.y+Math.sin(mindA)*42,tg=nearest(mx2,my2,450);if(tg){mindT=st.mind;const a=Math.atan2(tg.y-my2,tg.x-mx2);B.push({x:mx2,y:my2,vx:Math.cos(a),vy:Math.sin(a),life:1.2,l0:1.2,crit:false,p:0,big:false,hit:new Set(),d0:0})}}}
 if(st.hc){hcT-=dt;if(hcT<=0){hcT=st.hc;const cand=E.filter(e=>e.t!=='decoy'&&Math.hypot(e.x-P.x,e.y-P.y)<420);if(cand.length){const e=cand[Math.random()*cand.length|0];hit(e,35*(1+.25*up.dmg));FX.push({line:1,x:e.x,y:e.y-160,x2:e.x,y2:e.y,life:.2,col:'#e0b8ff'})}}}
 if(sched==='fi'){const I=.5-.05*tune,R0=95+15*tune;fs.it+=dt;if(fs.it>=I){fs.it=0;let any=false;for(const e of E){if(e.t==='decoy')continue;if(Math.hypot(e.x-P.x,e.y-P.y)<R0+e.r){hit(e,dmgMul(e)*1.2);any=true}}if(any)FX.push({ring:1,x:P.x,y:P.y,r:R0-8,grow:40,life:.15,col:'#f5b56e'})}}
 if(st.mine){mineT-=dt;if(mineT<=0){mineT=st.mine;M.push({x:P.x,y:P.y,life:12})}}
 if(st.heal){healT+=dt;if(healT>=st.heal){healT=0;if(P.hp<P.max){P.hp++;FX.push({x:P.x,y:P.y-26,txt:'+♥',life:1,col:'#bfe9c8'})}}}
 if(st.shield&&shieldT>0)shieldT-=dt;
 if(st.pulse){pulseT+=dt;if(pulseT>=st.pulse){pulseT=0;FX.push({ring:1,x:P.x,y:P.y,r:20,grow:400,life:.35,col:'#ffa8d9'});for(const e of E)if(Math.hypot(e.x-P.x,e.y-P.y)<140){hit(e,25*(1+.25*up.dmg));if(e.t!=='boss'){const a=Math.atan2(e.y-P.y,e.x-P.x);e.kx+=Math.cos(a)*260;e.ky+=Math.sin(a)*260}}}}
 // bullets
 for(let i=B.length-1;i>=0;i--){const b=B[i];
  if(st.home){const tg=nearest(b.x,b.y,220);if(tg){const a=Math.atan2(tg.y-b.y,tg.x-b.x),c=Math.atan2(b.vy,b.vx);let df=a-c;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;const na=c+Math.max(-st.home*dt,Math.min(st.home*dt,df));b.vx=Math.cos(na);b.vy=Math.sin(na)}}
  if(b.boom&&!b.ret&&b.life<b.l0/2){b.ret=true;b.vx=-b.vx;b.vy=-b.vy;b.hit=new Set()}
  b.x+=b.vx*st.bspd*dt;b.y+=b.vy*st.bspd*dt;b.life-=dt;b.d0+=dt;let dead=b.life<=0;
  if(st.erase)for(let j=EB.length-1;j>=0;j--)if((EB[j].x-b.x)**2+(EB[j].y-b.y)**2<100)EB.splice(j,1);
  if(!dead)for(const e of E){if(b.hit.has(e))continue;const rr=e.r+(b.big?10:4);if((e.x-b.x)**2+(e.y-b.y)**2<rr*rr){b.hit.add(e);
   if(e.t==='decoy'){FX.push({x:e.x,y:e.y-e.r,txt:'decoy',life:.5,col:'#f4f1e6',sz:16});dead=true;break}
   let vib=0;if(sched==='vi'&&fs.mark===e){vib=dmgMul(e)*2.6;fs.mark=null;const avg=2-.3*tune;fs.vt=.2+Math.random()*(2*avg-.4);FX.push({x:e.x,y:e.y-e.r-8,txt:'SR+',life:.8,col:'#f5d76e'});FX.push({ring:1,x:e.x,y:e.y,r:e.r,grow:120,life:.25,col:'#f5d76e'})}
   let d=vib+dmgMul(e)*(b.m||1)*(b.crit?3:1)*(b.big?5:1)*(1+st.grow*Math.min(1,b.d0/1.1));hit(e,d,b.vx,b.vy,'b');if(b.crit)FX.push({x:e.x,y:e.y-e.r,txt:Math.round(d),life:.7,col:'#f5d76e'});
   if(st.arc){let from=e,used=new Set([e]);for(let j=0;j<st.arc;j++){let nb=null,bd=150*150;for(const o of E){if(used.has(o)||o.t==='decoy')continue;const dd=(o.x-from.x)**2+(o.y-from.y)**2;if(dd<bd){bd=dd;nb=o}}if(!nb)break;used.add(nb);hit(nb,d*.5);FX.push({line:1,x:from.x,y:from.y,x2:nb.x,y2:nb.y,life:.15,col:'#7ee0d2'});from=nb}}
   if(b.p-->0)continue;dead=true;break}}
  if(dead)B.splice(i,1)}
 for(let i=M.length-1;i>=0;i--){const m=M[i];m.life-=dt;let boom=m.life<=0;if(!boom)for(const e of E)if(e.t!=='decoy'&&(e.x-m.x)**2+(e.y-m.y)**2<(e.r+16)**2){boom=true;break}
  if(boom){M.splice(i,1);FX.push({ring:1,x:m.x,y:m.y,r:10,grow:300,life:.25,col:'#f5b56e'});for(const e of E)if(Math.hypot(e.x-m.x,e.y-m.y)<75)hit(e,40*(1+.25*up.dmg))}}
 orbA+=3*dt;
 // enemy shots
 for(let i=EB.length-1;i>=0;i--){const b=EB[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if((b.x-P.x)**2+(b.y-P.y)**2<(P.r+5)**2){EB.splice(i,1);hurt();if(mode!=='play')return;continue}if(b.life<=0)EB.splice(i,1)}
 for(let i=RINGS.length-1;i>=0;i--){const r=RINGS[i];r.r+=r.v*dt;r.life-=dt;const d=Math.hypot(P.x-r.x,P.y-r.y);if(!r.done&&Math.abs(d-r.r)<12){r.done=true;hurt();if(mode!=='play')return}if(r.life<=0)RINGS.splice(i,1)}
 // enemies
 const abaB=E.filter(b=>b.t==='boss'&&b.k==='aba');for(let i=FOG.length-1;i>=0;i--){FOG[i].life-=dt;if(FOG[i].life<=0)FOG.splice(i,1)}
 for(let i=E.length-1;i>=0;i--){const e=E[i];if(!e)continue;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;let s=e.spd,ux=dx/d,uy=dy/d;
  if(e.t==='boss')({ux,uy,s}=bossAI(e,dt,ux,uy,d,s));
  else if(e.t==='link'){const idx=e.seg.links.indexOf(e),lead=e.seg.links[idx-1];if(lead){const ld=Math.hypot(lead.x-e.x,lead.y-e.y)||1;if(ld>34){e.x+=(lead.x-e.x)/ld*(ld-34);e.y+=(lead.y-e.y)/ld*(ld-34)}}s=0}
  else if(e.t==='decoy'){const h=e.host;e.ang+=dt*.9;e.x=h.x+Math.cos(e.ang)*(e.or||80);e.y=h.y+Math.sin(e.ang)*(e.or||80);s=0}
  else if(e.t==='orb'){const h=e.host;e.ang+=dt*1.4;e.x=h.x+Math.cos(e.ang)*72;e.y=h.y+Math.sin(e.ang)*72;s=0}
  else if(e.t==='iv'){e.mv-=dt;if(e.mv<=0){e.mv=6;const a=Math.random()*6.28,r=200+Math.random()*60;e.x=P.x+Math.cos(a)*r;e.y=P.y+Math.sin(a)*r}s=0}
  else if(e.t==='rep'){e.tm=(e.tm||0)+dt;if(e.tm>2.5){e.tm=0;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),200)}}
  if(e.t!=='boss'&&abaB.some(b=>Math.hypot(b.x-e.x,b.y-e.y)<200))s*=1.5;
  if(st.fog&&e.t!=='boss'&&d<st.fog.r)s*=st.fog.m;
  if(e.slow>0){e.slow-=dt;s*=st.slow}
  e.x+=(ux*s+e.kx)*dt;e.y+=(uy*s+e.ky)*dt;e.kx*=Math.pow(.02,dt);e.ky*=Math.pow(.02,dt);e.wob+=dt*6;
  if(st.aura&&d<st.aura.r+e.r&&vulnerable(e))e.hp-=st.aura.dps*dt;
  if(st.orbs&&vulnerable(e))for(let o=0;o<st.orbs;o++){const a=orbA+o*Math.PI*2/st.orbs,ox=P.x+Math.cos(a)*66,oy=P.y+Math.sin(a)*66;if((e.x-ox)**2+(e.y-oy)**2<(e.r+9)**2)e.hp-=45*dt}
  const touchable=e.t!=='iv'&&!(e.t==='boss'&&((e.k==='mts'&&!e.vis)||e.fade>0));
  if(touchable&&d<e.r+P.r&&P.inv<=0){if(e.t==='boss'){if(e.k==='ao'){e.tm2=4}if(e.k==='eo')e.since=0}hurt();if(mode!=='play')return}
  if(e.t==='iv')e.hp=1;
  if(e.hp<=0){
   if(e.t==='boss'&&e.k==='sr'&&!e.revived){e.revived=true;e.fade=3;e.hp=e.max*.35;continue}
   if(e.t==='boss'&&e.seg&&e.seg.links.length>1){e.hp=1;continue}
   E.splice(i,1);kills++;killTimes.push(T);for(let k=0;k<6;k++){const a=Math.random()*6.28;FX.push({x:e.x,y:e.y,vx:Math.cos(a)*90,vy:Math.sin(a)*90,life:.4,col:e.col})}
   if(e.seg){const ix=e.seg.links.indexOf(e);if(ix>=0)e.seg.links.splice(ix,1)}
   if(st.kboom&&e.t!=='boss')for(const o of E)if(o!==e&&o.t!=='boss'&&o.t!=='decoy'&&o.t!=='iv'&&Math.hypot(o.x-e.x,o.y-e.y)<60)o.hp-=st.kboom*(1+.25*up.dmg);
   if(st.kboom&&e.t!=='boss')FX.push({ring:1,x:e.x,y:e.y,r:8,grow:200,life:.2,col:'#b0f0b0'});
   for(let k=0;k<Math.min(e.xp,8);k++)G.push({x:e.x+(Math.random()-.5)*e.r,y:e.y+(Math.random()-.5)*e.r,v:e.xp>8?e.xp/8:1});
   if(e.t==='boss'){for(let j=E.length-1;j>=0;j--)if(E[j].host===e)E.splice(j,1);if(e.k==='meth')FOG.length=0;EB.length=0;RINGS.length=0;bossDefeated(e);updHud();return}}}
 // gems
 for(let i=G.length-1;i>=0;i--){const g=G[i];const dx=P.x-g.x,dy=P.y-g.y,d=Math.hypot(dx,dy);if(d<st.mag){g.x+=dx/d*360*dt;g.y+=dy/d*360*dt}if(d<P.r+6){G.splice(i,1);xp+=g.v*st.xpm;gemCount++}}
 if(G.length>400)G.splice(0,G.length-400);
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.life-=dt;if(f.grow)f.r+=f.grow*dt;else if(f.vx){f.x+=f.vx*dt;f.y+=f.vy*dt}else if(f.txt!==undefined)f.y-=30*dt;if(f.life<=0)FX.splice(i,1)}
 updHud();checkLevel()}

function bossAI(e,dt,ux,uy,d,s){e.tm+=dt;if(e.tm2>0)e.tm2-=dt;
 switch(e.k){
  case 'ext':if(e.hp<e.max*.5&&!e.burst){e.burst=5;toast('It got worse!')}if(e.burst>0){e.burst-=dt;s*=2.3;e.r=40;if(e.burst<=0){e.burst=-1;e.r=30}}else if(e.burst===-1)s*=.55;break;
  case 'sr':if(e.fade>0){e.fade-=dt;s=0;if(e.fade<=0)toast('It came back!')}break;
  case 'vr':if(!e.next)e.next=1+Math.random()*3;if(e.tm>e.next){e.tm=0;e.next=.8+Math.random()*3.2;e.tm2=.4}if(e.tm2>0)s*=4;break;
  case 'fi':{const c=(e.tm%5)/5;e.cyc=c;s*=.25+c*1.4;if(e.tm%5<dt*1.5)e.tm2=.35;if(e.tm2>0)s*=3.5;break}
  case 'fr':if(e.tm2>0)s=0;break;
  case 'sd':if(e.tm>3){e.tm=0;e.light=e.light==='g'?'r':'g'}break;
  case 'ao':if(e.tm2>0){ux=-ux;uy=-uy;s*=.5}break;
  case 'eo':e.since+=dt;s*=Math.min(3,1+e.since/6);break;
  case 'negR':if(d<150){ux=-ux;uy=-uy;s=125;if(e.tm>.9){e.tm=0;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),170)}}break;
  case 'gen':{const th=e.cnt===0?.66:e.cnt===1?.33:-1;if(e.hp<e.max*th){e.cnt++;for(let i=0;i<3;i++){const m=mk('minion',e.x+(i-1)*30,e.y);m.col=e.col;E.push(m)}toast('It split!')}break}
  case 'maint':if(T-(e.lastHitT||0)>1.5&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.04*dt);break;
  case 'shape':{const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.phase){e.phase=ph;toast(`New form: ${ph} of 3`)}if(ph>=2&&e.tm>2.5){e.tm=0;e.tm2=.4}if(e.tm2>0)s*=3.5;if(ph===3&&e.tm>1.2&&!e.rang){e.rang=1;for(let i=0;i<10;i++)shoot(e,i*Math.PI/5,180)}if(e.tm<.1)e.rang=0;break}
  case 'chain':s=85;break;
  case 'dro':break;
  case 'negP':if(d<170&&xp>0){xp=Math.max(0,xp-5*dt);if(Math.random()<dt*4)FX.push({x:P.x,y:P.y-22,txt:'-xp',life:.6,col:e.col,sz:16})}break;
  case 'mts':{const c=e.tm%2.5;e.vis=c>2;break}
  case 'irt':if(e.tm>3){const k=Math.floor((e.tm-3)/.1);if(k>e.cnt){e.cnt=k;shoot(e,Math.atan2(P.y-e.y,P.x-e.x)+(Math.random()-.5)*.2,260)}if(e.tm>3.5){e.tm=0;e.cnt=0}}s*=.7;break;
  case 'prompt':if(!e.marks)e.marks=[];if(e.tm>2.2){e.tm=0;e.marks.push({x:P.x,y:P.y,t:1.2})}for(let i=e.marks.length-1;i>=0;i--){const m=e.marks[i];m.t-=dt;if(m.t<=0){e.marks.splice(i,1);FX.push({ring:1,x:m.x,y:m.y,r:10,grow:200,life:.25,col:e.col});if(Math.hypot(P.x-m.x,P.y-m.y)<52)hurt()}}s*=.6;break;
  case 'sci':{const stg=Math.floor(e.tm/3)%3;if(stg!==e.stg){e.stg=stg;if(stg===1)e.aim=Math.atan2(P.y-e.y,P.x-e.x);if(stg===2)e.tm2=.5}if(stg===0)s*=.4;if(stg===1)s=0;if(stg===2&&e.tm2>0){ux=Math.cos(e.aim);uy=Math.sin(e.aim);s*=4.5}break}
  case 'beh':s*=.8;break;
  case 'eab':{e.x+=e.vx*dt;e.y+=e.vy*dt;const h=150;if(Math.abs(e.x-e.bx)>h-e.r){e.vx*=-1;e.x=e.bx+Math.sign(e.x-e.bx)*(h-e.r)}if(Math.abs(e.y-e.by)>h-e.r){e.vy*=-1;e.y=e.by+Math.sign(e.y-e.by)*(h-e.r)}if(e.tm>.7){e.tm=0;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),210)}s=0;break}
  case 'aba':s*=.7;break;
  case 'det':{const dx2=P.x-e.ax,dy2=P.y-e.ay,dd=Math.hypot(dx2,dy2)||1;e.ax+=dx2/dd*40*dt;e.ay+=dy2/dd*40*dt;const tt=T*.9;const tx=e.ax+230*Math.sin(tt),ty=e.ay+130*Math.sin(tt*2);e.x+=(tx-e.x)*Math.min(1,dt*5);e.y+=(ty-e.y)*Math.min(1,dt*5);s=0;break}
  case 'emp':e.obs=d<210;break;
  case 'exp':{const ph=Math.floor(e.tm/5)%2;e.ph=ph;if(ph===1){s=0;e.cnt+=dt;if(e.cnt>1.5){e.cnt=0;for(let i=0;i<2;i++){const m=mk('blob',e.x+(i?30:-30),e.y);m.col=e.col;E.push(m)}}}break}
  case 'rep':if(e.tm>7){e.tm=0;if(E.filter(x=>x.host===e).length<3){E.push({t:'rep',host:e,x:e.x+20,y:e.y,r:24,hp:e.max*.3,max:e.max*.3,col:e.col,xp:3,kx:0,ky:0,wob:0,slow:0,spd:78});toast('It copied itself!')}}break;
  case 'pars':break;
  case 'doubt':e.doubting=Math.floor(e.tm/4)%2===1;if(e.doubting)e.hp=Math.min(e.max,e.hp+e.max*.02*dt);break;
  case 'prag':break;
  case 'rad':s*=.5;if(e.tm%5<3){e.cnt+=dt;if(e.cnt>.12){e.cnt=0;e.spin=(e.spin||0)+.55;shoot(e,e.spin,170);shoot(e,e.spin+Math.PI,170)}}break;
  case 'meth':if(e.tm>6){e.tm=0;FOG.push({x:e.x,y:e.y,r:100,life:9})}e.hidden=FOG.some(f=>Math.hypot(f.x-e.x,f.y-e.y)<f.r-10);break;
  case 'ment':{const dx2=P.x-e.ax,dy2=P.y-e.ay,dd=Math.hypot(dx2,dy2)||1;e.ax+=dx2/dd*22*dt;e.ay+=dy2/dd*22*dt;const tx=2*e.ax-P.x,ty=2*e.ay-P.y,td=Math.hypot(tx-e.x,ty-e.y)||1;ux=(tx-e.x)/td;uy=(ty-e.y)/td;s=Math.min(240,td*3);if(e.tm>1.8){e.tm=0;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),200)}break}
  case 'expf':{e.ang+=.8*dt;const tx=P.x+Math.cos(e.ang)*190,ty=P.y+Math.sin(e.ang)*190,td=Math.hypot(tx-e.x,ty-e.y)||1;ux=(tx-e.x)/td;uy=(ty-e.y)/td;s=Math.min(260,td*3);if(e.tm>1.2){e.tm=0;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),210)}break}
  case 'hc':e.cnt+=dt;if(e.cnt>.25){e.cnt=0;e.prints.push({x:e.x,y:e.y,t:2.2,f:e.prints.length%2})}e.prints.forEach(p=>p.t-=dt);e.prints=e.prints.filter(p=>p.t>0);s*=.85;break;
  case 'fa':{e.cond=Math.floor(e.tm/4)%4;if(e.cond===0)s*=1.6;else if(e.cond===1){ux=-ux;uy=-uy;s=110}else if(e.cond===2){let g=null,bd=1e12;for(const gm of G){const dd=(gm.x-e.x)**2+(gm.y-e.y)**2;if(dd<bd){bd=dd;g=gm}}if(g){const dd=Math.sqrt(bd)||1;ux=(g.x-e.x)/dd;uy=(g.y-e.y)/dd;if(dd<e.r)G.splice(G.indexOf(g),1)}}else s*=.3;break}
  case 'frel':s*=.8;break;
  case 'resp':if(e.tm>5){e.tm=0;e.cnt++;e.flash=.8;e.us=!(e.cnt>3&&Math.random()<.4)}if(e.flash>0){e.flash-=dt;s=0;if(e.flash<=0&&e.us)RINGS.push({x:e.x,y:e.y,r:e.r,v:260,life:2.4})}break;
 }return{ux,uy,s}}

/* ---------- draw ---------- */
function eyes(x,y,r,dir){ctx.fillStyle='#1f3a2e';const o=r*.32;ctx.beginPath();ctx.arc(x-o+dir*2,y-r*.15,r*.14,0,7);ctx.arc(x+o+dir*2,y-r*.15,r*.14,0,7);ctx.fill()}
function ghost(x,y,r,bob,ph){ctx.beginPath();if(ph===2){ctx.moveTo(x,y-r-4+bob);ctx.lineTo(x+r+4,y+r+bob);ctx.lineTo(x-r-4,y+r+bob)}else if(ph===3){for(let k=0;k<10;k++){const rr=k%2?r*.55:r+6,a=-Math.PI/2+k*Math.PI/5;ctx.lineTo(x+Math.cos(a)*rr,y+bob+Math.sin(a)*rr)}}else{ctx.arc(x,y-2+bob,r,Math.PI,0);for(let k=0;k<=4;k++)ctx.lineTo(x+r-k*r/2,y+r*.8+(k%2?-6:0)+bob)}ctx.closePath()}
function draw(){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#1f3a2e';ctx.fillRect(0,0,W,H);
 const sx=(Math.random()-.5)*shake*8,sy=(Math.random()-.5)*shake*8;const cx=W/2-P.x+sx,cy=H/2-P.y+sy;
 const g=120,x0=Math.floor((P.x-W/2)/g)-1,y0=Math.floor((P.y-H/2)/g)-1;ctx.strokeStyle='rgba(244,241,230,.07)';ctx.lineWidth=2;ctx.lineCap='round';
 for(let i=x0;i<x0+W/g+3;i++)for(let j=y0;j<y0+H/g+3;j++){const s=((i*73856093^j*19349663)>>>0)%1000;const px=i*g+cx+(s%60),py=j*g+cy+((s*7)%60);ctx.beginPath();if(s%3===0)ctx.arc(px,py,10+s%14,0,1.5+s%3);else{ctx.moveTo(px-6,py);ctx.lineTo(px+6,py);ctx.moveTo(px,py-6);ctx.lineTo(px,py+6)}ctx.stroke()}
 ctx.save();ctx.translate(cx,cy);
 if(st.aura){ctx.setLineDash([6,8]);ctx.strokeStyle='rgba(184,156,245,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.x,P.y,st.aura.r,orbA*.2,orbA*.2+7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(184,156,245,.08)';ctx.fill()}
 for(const m of M){ctx.strokeStyle='#f5b56e';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(m.x,m.y,8,0,7);ctx.moveTo(m.x-5,m.y);ctx.lineTo(m.x+5,m.y);ctx.stroke()}
 for(const gm of G){ctx.fillStyle='#8fd0ee';ctx.beginPath();ctx.moveTo(gm.x,gm.y-6);ctx.lineTo(gm.x+4.5,gm.y);ctx.lineTo(gm.x,gm.y+6);ctx.lineTo(gm.x-4.5,gm.y);ctx.fill()}
 for(const e of E){if(e.t==='boss'&&e.k==='prompt'&&e.marks){const a=.15+.85*Math.max(0,e.hp/e.max);for(const m of e.marks){ctx.globalAlpha=a;ctx.strokeStyle=e.col;ctx.lineWidth=3;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(m.x,m.y,50,0,7);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(m.x,m.y,50*(1-m.t/1.2),0,7);ctx.stroke();ctx.globalAlpha=1}}}
 for(const r of RINGS){ctx.strokeStyle='#ffa8d9';ctx.lineWidth=5;ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,7);ctx.stroke()}
 for(const e of E){const bob=Math.sin(e.wob)*1.5;ctx.lineWidth=3;ctx.strokeStyle=e.col;ctx.fillStyle=e.col+'55';
  let alpha=1;if(e.t==='boss'&&e.k==='mts'&&!e.vis)alpha=.18;if(e.fade>0)alpha=.25;if(e.t==='boss'&&e.k==='emp'&&!e.obs)alpha=.07;if(e.t==='boss'&&e.k==='hc')alpha=0;ctx.globalAlpha=alpha;
  if(e.t==='boss'&&e.k==='hc'&&e.prints){ctx.globalAlpha=1;for(const p of e.prints){ctx.globalAlpha=Math.min(1,p.t/1.5);ctx.fillStyle=e.col;ctx.beginPath();ctx.ellipse(p.x+(p.f?6:-6),p.y,4,6,0,0,7);ctx.fill()}ctx.globalAlpha=0}
  if(e.t==='boss'&&e.k==='eab'){ctx.save();ctx.globalAlpha=1;ctx.strokeStyle=e.col;ctx.lineWidth=3;ctx.setLineDash([10,6]);ctx.strokeRect(e.bx-150,e.by-150,300,300);ctx.setLineDash([]);ctx.restore();ctx.globalAlpha=alpha}
  if(e.t==='boss'&&e.k==='aba'){ctx.save();ctx.globalAlpha=.12;ctx.fillStyle=e.col;ctx.beginPath();ctx.arc(e.x,e.y,200,0,7);ctx.fill();ctx.restore()}
  if(e.t==='boss'&&e.k==='det'){ctx.save();ctx.fillStyle=e.col;for(let k=1;k<10;k++){const tt=(T+k*.15)*.9;ctx.globalAlpha=.5-k*.04;ctx.beginPath();ctx.arc(e.ax+230*Math.sin(tt),e.ay+130*Math.sin(tt*2),4,0,7);ctx.fill()}ctx.restore()}
  if(e.t==='boss'&&e.k==='sci'&&e.stg===1){ctx.save();ctx.strokeStyle=e.col;ctx.lineWidth=3;ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.aim)*260,e.y+Math.sin(e.aim)*260);ctx.stroke();ctx.restore()}
  if(e.t==='iv'){const h=e.host;ctx.save();ctx.strokeStyle=e.col;ctx.lineWidth=2;ctx.setLineDash([4,8]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(h.x,h.y);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=e.col;ctx.fillRect(e.x-16,e.y-16,32,32);ctx.fillStyle='#1e1b17';ctx.font="bold 13px Nunito,sans-serif";ctx.textAlign='center';ctx.fillText('IV',e.x,e.y+5);ctx.restore();continue}
  if(e.t==='orb'){ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#1e1b17';ctx.font="bold 13px Nunito,sans-serif";ctx.textAlign='center';ctx.fillText(e.lbl,e.x,e.y+5);ctx.globalAlpha=1;continue}
  if(e.t==='boss'||e.t==='decoy'||e.t==='rep'){ghost(e.x,e.y,e.r,bob,e.k==='shape'?e.phase:1);if(e.flash>0){ctx.fillStyle='#fff'}ctx.fill();ctx.stroke();eyes(e.x,e.y+bob,e.r,Math.sign(P.x-e.x));
   if(e.t==='boss'&&e.k==='disc'){ctx.fillStyle='#1e1b17';ctx.beginPath();ctx.arc(e.x,e.y+e.r*.35+bob,5,0,7);ctx.fill()}
   if(e.t==='boss'){ctx.globalAlpha=1;ctx.font="17px 'Gochi Hand',cursive";ctx.textAlign='center';ctx.fillStyle=e.col;const lab=e.k==='expf'?['Unmotivated','Lazy','Defiant','Stubborn'][Math.floor(T/1.5)%4]:e.k==='sci'?`??? stage ${(e.stg||0)+1}`:e.k==='exp'?`??? phase ${(e.ph||0)+1}`:e.k==='fa'?`??? mode ${(e.cond||0)+1}`:'???';if(e.k!=='hc'&&!(e.k==='emp'&&!e.obs)&&!(e.k==='meth'&&e.hidden))ctx.fillText(lab,e.x,e.y-e.r-(e.k==='sd'?30:12));
    if(e.k==='doubt'&&e.doubting){ctx.font="34px 'Gochi Hand',cursive";ctx.fillText('?',e.x,e.y+12)}
    if(e.k==='sd'){ctx.fillStyle=e.light==='g'?'#6be36b':'#ff5a4e';ctx.beginPath();ctx.arc(e.x,e.y-e.r-14,8,0,7);ctx.fill()}
    if(e.k==='dro'){const f=Math.min(1,(T-lastHit)/3);ctx.strokeStyle=f>=1?'#6be36b':e.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,e.r+10,-Math.PI/2,-Math.PI/2+f*6.283);ctx.stroke()}
    if(e.k==='fi'&&e.cyc!==undefined){ctx.strokeStyle=e.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,e.r+10,-Math.PI/2,-Math.PI/2+e.cyc*6.283);ctx.stroke()}
    if(e.k==='mts'){ctx.strokeStyle=e.col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,e.r+10,-Math.PI/2,-Math.PI/2+((e.tm%2.5)/2.5)*6.283);ctx.stroke()}}}
  else if(e.t==='link'){const tail=e.seg.links[e.seg.links.length-1]===e;ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();ctx.stroke();if(tail){ctx.strokeStyle='#fff';ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(e.x,e.y,e.r+6,0,7);ctx.stroke();ctx.setLineDash([])}}
  else{ctx.beginPath();if(e.t==='run'){ctx.moveTo(e.x,e.y-e.r-3+bob);ctx.lineTo(e.x+e.r+2,e.y+e.r);ctx.lineTo(e.x-e.r-2,e.y+e.r)}else if(e.t==='brute')ctx.roundRect(e.x-e.r,e.y-e.r+bob,e.r*2,e.r*2,6);else ctx.arc(e.x,e.y+bob,e.r,0,7);ctx.closePath();ctx.fill();ctx.stroke();eyes(e.x,e.y+bob,e.r,Math.sign(P.x-e.x))}
  ctx.globalAlpha=1}
 for(const e of E)if(e.t==='boss'&&e.seg){const tl=e.seg.links[e.seg.links.length-1];if(tl===e){ctx.strokeStyle='#fff';ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(e.x,e.y,e.r+6,0,7);ctx.stroke();ctx.setLineDash([])}}
 for(const f of FOG){ctx.save();ctx.globalAlpha=Math.min(.92,f.life);ctx.fillStyle='#55605a';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill();ctx.globalAlpha=Math.min(.5,f.life);ctx.strokeStyle='#c9c9c9';ctx.lineWidth=2;for(let k=-f.r;k<f.r;k+=14){const w=Math.sqrt(f.r*f.r-k*k);ctx.beginPath();ctx.moveTo(f.x-w,f.y+k);ctx.lineTo(f.x+w,f.y+k);ctx.stroke()}ctx.restore()}
 if(st.fog&&mode!=='intro'){ctx.strokeStyle='rgba(201,201,201,.35)';ctx.setLineDash([3,7]);ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,st.fog.r,0,7);ctx.stroke();ctx.setLineDash([])}
 if(st.ivB&&T%8>4&&mode!=='intro'){ctx.strokeStyle='rgba(255,194,226,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,30,0,7);ctx.stroke()}
 if(st.mind&&mode!=='intro'){const mx2=P.x+Math.cos(mindA)*42,my2=P.y+Math.sin(mindA)*42;ctx.fillStyle='#9fd8ff';ctx.beginPath();ctx.arc(mx2-5,my2,6,0,7);ctx.arc(mx2+5,my2,6,0,7);ctx.arc(mx2,my2-5,6,0,7);ctx.fill()}
 for(const b of EB){ctx.fillStyle='#ff7a6b';ctx.beginPath();ctx.arc(b.x,b.y,5,0,7);ctx.fill()}
 for(const b of B){ctx.strokeStyle=b.crit?'#f5d76e':b.big?'#ffcf8a':'#f4f1e6';ctx.lineWidth=b.big?8:b.heavy?7:b.crit?5:3.5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*12,b.y-b.vy*12);ctx.stroke()}
 if(st.orbs)for(let o=0;o<st.orbs;o++){const a=orbA+o*Math.PI*2/st.orbs;ctx.fillStyle='#8fe3f0';ctx.beginPath();ctx.arc(P.x+Math.cos(a)*66,P.y+Math.sin(a)*66,7,0,7);ctx.fill()}
 if(mode!=='intro'&&sched==='fr'){const N=4+tune;for(let k=0;k<N;k++){const a=-Math.PI/2+k*6.283/N;ctx.fillStyle=k<fs.charge||fs.burst>0?'#f4f1e6':'rgba(244,241,230,.25)';ctx.beginPath();ctx.arc(P.x+Math.cos(a)*22,P.y+Math.sin(a)*22,3,0,7);ctx.fill()}}
 if(mode!=='intro'&&sched==='fi'){const R0=95+15*tune;ctx.fillStyle='rgba(245,181,110,.08)';ctx.beginPath();ctx.arc(P.x,P.y,R0,0,7);ctx.fill();ctx.strokeStyle='rgba(245,181,110,.35)';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='rgba(245,181,110,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,R0,-Math.PI/2,-Math.PI/2+(fs.it/(.5-.05*tune))*6.283);ctx.stroke()}
 if(mode!=='intro'&&sched==='vi'&&fs.mark&&E.includes(fs.mark)){const m=fs.mark,pu=1+Math.sin(T*10)*.15;ctx.strokeStyle='#f5d76e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(m.x,m.y,(m.r+10)*pu,0,7);ctx.stroke();ctx.fillStyle='#f5d76e';ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?4:9,a=-Math.PI/2+k*Math.PI/5;ctx.lineTo(m.x+Math.cos(a)*r,m.y-m.r-18+Math.sin(a)*r)}ctx.fill()}
 if(mode!=='intro'&&sched==='vr'){ctx.fillStyle='rgba(244,241,230,.8)';ctx.font="16px 'Gochi Hand',cursive";ctx.textAlign='center';ctx.fillText(fs.charge||'',P.x,P.y+34)}
 if(st.shield&&shieldT<=0&&mode!=='intro'){ctx.strokeStyle='rgba(231,198,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,24,0,7);ctx.stroke()}
 if(!(P.inv>0&&Math.floor(P.inv*12)%2)){ctx.save();ctx.translate(P.x,P.y);ctx.fillStyle='#f4f1e6';ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?P.r*.55:P.r+3,a=-Math.PI/2+k*Math.PI/5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();
  ctx.fillStyle='#1f3a2e';ctx.beginPath();ctx.arc(-4+P.face*2,-1,2,0,7);ctx.arc(4+P.face*2,-1,2,0,7);ctx.fill();ctx.fillStyle='#1e1b17';ctx.fillRect(-9,-P.r-9,18,4);ctx.fillRect(-4,-P.r-6,8,4);ctx.restore()}
 for(const f of FX){ctx.globalAlpha=Math.max(0,Math.min(1,f.life*2));if(f.ring){ctx.strokeStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.stroke()}else if(f.line){ctx.strokeStyle=f.col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo((f.x+f.x2)/2+(Math.random()-.5)*14,(f.y+f.y2)/2+(Math.random()-.5)*14);ctx.lineTo(f.x2,f.y2);ctx.stroke()}else if(f.txt!==undefined){ctx.font=`${f.sz||22}px 'Gochi Hand',cursive`;ctx.textAlign='center';ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y)}else{ctx.fillStyle=f.col;ctx.fillRect(f.x-2,f.y-2,4,4)}ctx.globalAlpha=1}
 ctx.restore();
 if(joy){ctx.strokeStyle='rgba(244,241,230,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.ox,joy.oy,40,0,7);ctx.stroke();const dx=joy.x-joy.ox,dy=joy.y-joy.oy,l=Math.min(40,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);ctx.fillStyle='rgba(244,241,230,.6)';ctx.beginPath();ctx.arc(joy.ox+Math.cos(a)*l,joy.oy+Math.sin(a)*l,16,0,7);ctx.fill()}}

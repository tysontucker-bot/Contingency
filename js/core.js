/* Shared pieces: helpers, saved progress (mastery), codex, screen switching.
   A future Battle mode should reuse these. */
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>{s=Math.floor(s);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const RUN=480,MASTER=3;

/* ---------- saved progress (this browser only) ---------- */
let prog={};try{prog=JSON.parse(localStorage.getItem('contingency-prog')||'{}')||{}}catch(e){prog={}}
let focus='all';try{focus=localStorage.getItem('contingency-focus')||'all'}catch(e){}
const P0=k=>prog[k]||(prog[k]={s:0,seen:0,right:0});
const mastered=k=>P0(k).s>=MASTER;
function save(){try{localStorage.setItem('contingency-prog',JSON.stringify(prog))}catch(e){}}

function codex(){const m=C.filter(c=>mastered(c.k)).length,learn=C.filter(c=>!mastered(c.k)&&P0(c.k).s>0).length;
 $('tally').innerHTML=`<span><b>${m}</b>mastered</span><span><b>${learn}</b>learning</span><span><b>${C.length-m-learn}</b>locked</span>`;
 $('focus').innerHTML=SECS.map(([k,n])=>`<button class="btn sm ${focus===k?'':'ghost'}" data-f="${k}">${n}</button>`).join('');
 $('codex').innerHTML=SECS.slice(1).filter(([k])=>focus==='all'||focus===k).map(([sk,sn])=>`<h3 class="sech">${sn}</h3>`+C.filter(c=>c.sec===sk).map(c=>{const p=P0(c.k),ms=mastered(c.k);const st=ms?'Mastered: starts unlocked':p.s?`<span class="pips">${'●'.repeat(p.s)}${'○'.repeat(MASTER-p.s)}</span> streak`:p.seen?'Missed last time':'Locked';
  return `<div class="cx ${ms||p.s?'':'locked'}"><div class="ic" style="background:${c.col}">${c.ic}</div><div><b>${esc(c.name)} <small>${c.tco}</small></b><span>${esc(c.boss)}</span><span class="st">${st}</span></div></div>`}).join('')).join('')}

let mode='intro',W=0,H=0,DPR=1;
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR}
const rz=new ResizeObserver(resize);rz.observe(cv);resize();
function show(id){['ovIntro','ovSched','ovBattle','ovQuiz','ovLevel','ovPause','ovEnd'].forEach(o=>$(o).hidden=o!==id)}

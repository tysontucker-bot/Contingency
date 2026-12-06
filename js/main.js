/* Boot and game loop. */
bindReset();codex();reset(true);
window.__dbg={get mode(){return mode},jump:t=>{T=t;nextBoss=t},get E(){return E},god:()=>{P.max=P.hp=99}};
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(mode==='play')update(dt);if(mode==='bfight')bUpdate(dt);if(game==='battle')bDraw();else draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);

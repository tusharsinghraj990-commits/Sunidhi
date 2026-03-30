const song = document.querySelector(".audio");
const btn = document.querySelector(".curtainbtn");

window.addEventListener("click", () => {
  // Check karte hain ki gaana paused hai ya nahi
  if (song.paused) {
    song.play();
  } 
});



/* ── CURSOR ── */
const cur=document.getElementById('cursor');
document.addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';});
document.querySelectorAll('button,.feat-btn').forEach(el=>{
  el.addEventListener('mouseenter',()=>cur.classList.add('big'));
  el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
});

/* ── STARS ── */
const sb=document.getElementById('stars-bg');
for(let i=0;i<200;i++){
  const s=document.createElement('div');s.className='star';
  const sz=.5+Math.random()*2.5;
  s.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${2+Math.random()*5}s;animation-delay:${Math.random()*5}s;opacity:${.3+Math.random()*.7}`;
  sb.appendChild(s);
}

/* ── AMBIENT PARTICLES ── */
const aw=document.getElementById('ambient-wrap');
const cls=['#f7c948','#f06292','#c4b5fd','#06b6d4','#fff','#22c55e'];
for(let i=0;i<28;i++){
  const p=document.createElement('div');p.className='amb-p';
  p.style.cssText=`left:${Math.random()*100}%;--tx:${(Math.random()-.5)*200}px;background:${cls[Math.floor(Math.random()*cls.length)]};--d:${8+Math.random()*10}s;animation-delay:${Math.random()*12}s;opacity:.55;`;
  aw.appendChild(p);
}

/* ── TOAST ── */
function showToast(msg,dur=2800){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),dur);
}

/* ── CURTAIN ── */
function openCurtain(){
  document.getElementById('curtain-wrap').classList.add('curtain-open');
  document.getElementById('btn-curtain').style.display='none';
  showToast('🎉 Welcome to the celebration!');
  setTimeout(()=>{document.getElementById('curtain-wrap').style.display='none';},2000);
  for(let i=0;i<50;i++) setTimeout(spawnConfetti,i*25);
}

/* ── CAKE ── */
let cakeShown=false,cakeCut=false;
function showCake(){
  const cs=document.getElementById('cake-section');
  if(!cakeShown){
    cs.style.display='block';
    setTimeout(()=>cs.style.opacity='1',50);
    cakeShown=true;
    showToast('🎂 Click the 🔪 knife to cut the cake!');
  } else {
    cs.scrollIntoView({behavior:'smooth'});
  }
}

function cutCake(){
  if(cakeCut){showToast('🍰 Cake already cut! Enjoy your slice!');return;}
  cakeCut=true;
  const knife=document.getElementById('knife');
  knife.classList.add('cutting');
  showToast('🔪 Cutting the cake...',1500);
  setTimeout(()=>{
    ['f1','f2','f3'].forEach(id=>{
      const fl=document.getElementById(id);if(fl)fl.style.display='none';
    });
    document.querySelectorAll('.flame').forEach(f=>{f.style.opacity='0';f.style.transition='opacity .5s';});
    document.getElementById('cake-msg').textContent='🎉 Cake cut! Make a wish! 🌟';
    // flying slice
    const cc=document.getElementById('cake-container');
    const sl=document.createElement('div');sl.className='cake-slice-fly';sl.textContent='🍰';
    sl.style.cssText='position:absolute;top:160px;left:120px;font-size:2.5rem;z-index:10;';
    cc.appendChild(sl);setTimeout(()=>sl.remove(),1000);
    for(let i=0;i<50;i++) setTimeout(spawnConfetti,i*20);
  },380);
  setTimeout(()=>knife.classList.remove('cutting'),700);
}

/* ── FIREWORKS ── */
let fwActive=false,fwAnimId,fwInterval;
const canvas=document.getElementById('fw-canvas');
const ctx=canvas.getContext('2d');
function rsCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
rsCanvas();window.addEventListener('resize',rsCanvas);

class FWParticle{
  constructor(x,y,color){
    this.x=x;this.y=y;this.color=color;
    const a=Math.random()*Math.PI*2;const sp=1+Math.random()*7;
    this.vx=Math.cos(a)*sp;this.vy=Math.sin(a)*sp-1.5;
    this.alpha=1;this.size=2+Math.random()*3;this.gravity=0.11;
  }
  update(){this.x+=this.vx;this.y+=this.vy;this.vy+=this.gravity;this.alpha-=0.013;}
  draw(){
    ctx.save();ctx.globalAlpha=Math.max(0,this.alpha);
    ctx.fillStyle=this.color;ctx.shadowColor=this.color;ctx.shadowBlur=8;
    ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();ctx.restore();
  }
}

let particles=[];
const fwCols=['#f7c948','#f06292','#06b6d4','#22c55e','#c4b5fd','#ff9800','#fff','#ef4444','#f97316'];

function spawnFW(){
  const x=80+Math.random()*(canvas.width-160);
  const y=50+Math.random()*(canvas.height*.55);
  const col=fwCols[Math.floor(Math.random()*fwCols.length)];
  const cnt=55+Math.floor(Math.random()*65);
  for(let i=0;i<cnt;i++) particles.push(new FWParticle(x,y,col));
}

function fwLoop(){
  ctx.fillStyle='rgba(13,8,32,.17)';ctx.fillRect(0,0,canvas.width,canvas.height);
  particles=particles.filter(p=>p.alpha>0);
  particles.forEach(p=>{p.update();p.draw();});
  if(fwActive) fwAnimId=requestAnimationFrame(fwLoop);
  else{ctx.clearRect(0,0,canvas.width,canvas.height);canvas.style.display='none';}
}

function toggleFireworks(){
  if(fwActive){
    fwActive=false;clearInterval(fwInterval);
    showToast('🎆 Fireworks show ended!');return;
  }
  fwActive=true;canvas.style.display='block';
  spawnFW();fwInterval=setInterval(spawnFW,700);fwLoop();
  showToast('🎆 Fireworks! Click again to stop.');
  setTimeout(()=>{if(fwActive){fwActive=false;clearInterval(fwInterval);}},15000);
}

/* ── BALLOONS ── */
let balBusy=false;
const ballEs=['🎈','🎈','🎈','🎉','🎊','💖','🎈','🎈'];
function releaseBalloons(){
  if(balBusy){showToast('🎈 Already flying!');return;}
  balBusy=true;
  const layer=document.getElementById('balloon-layer');
  for(let i=0;i<20;i++){
    const b=document.createElement('div');b.className='balloon';
    const sz=2.2+Math.random()*2.5;const dur=5+Math.random()*6;const dly=Math.random()*3;
    b.textContent=ballEs[Math.floor(Math.random()*ballEs.length)];
    b.style.cssText=`left:${3+Math.random()*94}%;font-size:${sz}rem;--dur:${dur}s;--delay:${dly}s;--l:${(Math.random()-.5)*35}deg;`;
    layer.appendChild(b);
    setTimeout(()=>b.remove(),(dur+dly+1)*1000);
  }
  showToast('🎈 Balloons released into the sky!');
  setTimeout(()=>balBusy=false,10000);
}

/* ── WISH ── */
function openWish(){document.getElementById('wish-overlay').classList.add('show');}
function closeWish(){
  document.getElementById('wish-overlay').classList.remove('show');
  document.getElementById('wish-input').value='';
  document.getElementById('wish-stars-container').innerHTML='';
}
function sendWish(){
  const v=document.getElementById('wish-input').value.trim();
  if(!v){showToast('💫 Type your wish first!');return;}
  const wc=document.getElementById('wish-stars-container');wc.innerHTML='';
  wc.style.height='0';
  for(let i=0;i<14;i++){
    const s=document.createElement('div');s.className='wish-star';
    const a=(i/14)*Math.PI*2;const dist=60+Math.random()*90;
    s.textContent=['⭐','🌟','✨','💫'][Math.floor(Math.random()*4)];
    s.style.setProperty('--tx',Math.cos(a)*dist+'px');
    s.style.setProperty('--ty',Math.sin(a)*dist-80+'px');
    s.style.animationDelay=i*.04+'s';
    wc.appendChild(s);
  }
  showToast(`🌠 "${v}" — sent to the universe!`);
  document.getElementById('wish-input').value='';
  setTimeout(closeWish,2600);
}
document.getElementById('wish-input').addEventListener('keydown',e=>{if(e.key==='Enter')sendWish();});
document.getElementById('wish-overlay').addEventListener('click',function(e){if(e.target===this)closeWish();});

/* ── CONFETTI ── */
const cCols=['#f7c948','#f06292','#06b6d4','#22c55e','#c4b5fd','#ef4444','#fff','#ff9800','#f97316'];
function spawnConfetti(){
  const el=document.createElement('div');el.className='confetti-piece';
  const w=6+Math.random()*10;const h=6+Math.random()*10;
  el.style.cssText=`left:${Math.random()*100}%;width:${w}px;height:${h}px;background:${cCols[Math.floor(Math.random()*cCols.length)]};border-radius:${Math.random()>.5?'50%':'2px'};--dur:${2.5+Math.random()*2.5}s;--dly:${Math.random()*.4}s;--sw:${(Math.random()-.5)*80}px;transform:rotate(${Math.random()*360}deg);`;
  document.body.appendChild(el);setTimeout(()=>el.remove(),4500);
}
function dropConfetti(){for(let i=0;i<140;i++)setTimeout(spawnConfetti,i*18);showToast('🎊 Confetti blast! 🎊');}

/* ── MESSAGE ── */
function showMsg(){document.getElementById('msg-overlay').classList.add('show');}
function closeMsg(){document.getElementById('msg-overlay').classList.remove('show');}
document.getElementById('msg-overlay').addEventListener('click',function(e){if(e.target===this)closeMsg();});

/* ── INITIAL CONFETTI on load ── */
setTimeout(()=>{for(let i=0;i<40;i++)setTimeout(spawnConfetti,i*30);},200);
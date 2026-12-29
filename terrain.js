import {peaks, makeTerrain} from './topography.js';

const map = document.querySelector('.project-map');
const surface = map.querySelector('.height-field');
const canvas = surface.querySelector('canvas');
const ctx = canvas.getContext('2d');
const draw = makeTerrain(ctx);
const controls = surface.querySelector('.peaks');
const pause = surface.querySelector('.motion');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const caption = map.querySelector('.peak-notes');
const projects = [
  ['Reliable Job Runner saves one result even after a worker crashes.', [
    ['Job Runner','reliable-job-runner'],['Rental Yield Scanner','rental-yield-scanner'],['AION 2','aion-progress'],
    ['NR Chalices','nr-chalices'],['rivenforge','riven-title'],['NREL','nrel']]],
  ['SkyFlip checks pending orders against its SQLite ledger before spending again.', [
    ['SkyFlip','skyflip'],['Order recovery','skyflip.html']]],
  ['AMIGA brings camera and GPS data into the farm robot’s controls.', [
    ['AMIGA','amiga-title'], ['DocShots','docshots'],['rivenforge','riven-title'],['Job Search','https://github.com/munir-a-khan/job-search-command-center']]],
  ['DocShots kept 347 screenshots grouped across 248 entries.', [
    ['DocShots','docshots'],['Paste queue','assets/docshots-queue.png']]],
  ['At NREL, I measured how long it took groups of processors to share data.', [
    ['Kestrel','nrel'],['MPI results','nrel-mpi'],['CPU scaling','nrel-cpu'],['PeleC','nrel-pelec']]]
];
const points = [];
const panels = [];
const lift = peaks.map((_,i)=>Number(i===0));
// Keep the targets steady as the surface moves. Only the leader lines and dots move.
const anchors = draw(0,0,0,[1,.65,.65,.65,.65]).map(({x,y})=>({x,y:y-8}));
let selected = 0;
let pinned = false;
let hoverTimer;
let visible = false;
let covered = false;
let playing = !reduce.matches;
let frameId = 0;
let elapsed = 0;
let last = 0;
let yaw = 0, pitch = 0;
let hoverX = 0, hoverY = 0;
const pointer = {x:0,y:0,pressure:0};
let over = false;
let width = 0;
let height = 0;
let scale = 1;
const W = 620, H = 400;

function select(i){
  if(selected===i) return;
  selected = i;
  points.forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(i===j));
    el.tabIndex=i===j?0:-1;
    panels[j].hidden = i!==j;
  });
  schedule();
}
for(const [i,peak] of peaks.entries()){
  const [fact,links] = projects[i];
  const panel = document.createElement('div');
  panel.className='evidence';
  panel.hidden = i!==0;
  panel.id='work-for-'+i;
  const line = document.createElement('p');
  const type = document.createElement('strong');
  type.textContent=peak.name;
  line.append(type,' ',fact);
  const list = document.createElement('div');
  list.className='evidence-links';
  for(const [title,target] of links){
    const a=document.createElement('a');
    a.textContent=title;
    a.href=target.includes('.') ? target : '#'+target;
    list.append(a);
  }
  panel.append(line,list);
  caption.append(panel);
  panels.push(panel);

  const button = document.createElement('button');
  button.type='button';
  button.className='peak';
  const name=document.createElement('span');
  name.textContent=peak.name;
  button.append(name);
  button.setAttribute('aria-pressed',String(i===0));
  button.tabIndex=i===0?0:-1;
  button.setAttribute('aria-controls',panel.id);
  button.addEventListener('click',()=>{pinned=true;select(i)});
  button.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='mouse'||pinned||map.contains(document.activeElement))return;
    clearTimeout(hoverTimer);
    hoverTimer=setTimeout(()=>select(i),140);
  });
  button.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
  button.addEventListener('keydown',e=>{
    const order=[1,3,0,4,2];
    const pos=order.indexOf(i);
    const index={ArrowRight:order[(pos+1)%5], ArrowLeft:order[(pos+4)%5], Home:1, End:2}[e.key];
    if(typeof index==='number'){
      e.preventDefault();
      select(index);
      points[index].focus({preventScroll:true});
    }
  });
  controls.append(button);
  points.push(button);
}

function paint(t){
  if(!width||!height)return;
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,W,H);
  ctx.lineWidth=1;
  ctx.strokeStyle='#5f9c8d';
  for(const [x,y] of [[50,77],[506,61],[110,334],[539,320]]){
    ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke();
  }
  ctx.translate(0,22);
  const pins = draw(t,yaw,pitch,lift,pointer);
  for(const [i,pin] of pins.entries()){
    const a=anchors[i];
    const dx=(pin.x-a.x)*width/W, dy=(pin.y-a.y)*height/H;
    points[i].style.setProperty('--pin','translate('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px)');
    ctx.strokeStyle='#377868';
    ctx.lineWidth=1.1;
    ctx.beginPath();
    ctx.moveTo(a.x,a.y-23);
    ctx.lineTo(pin.x,pin.y);
    ctx.stroke();
  }
}
function step(now){
  frameId=0;
  if(!visible||covered||document.hidden)return;
  if(!playing) {paint(elapsed);return}
  if(last && now-last<30){schedule();return}
  const dt=last?Math.min(60, now-last)*.001:0;
  last=now;
  elapsed+=dt;
  const ease=1-Math.exp(-dt*5);
  pointer.pressure+=((over?1:0)-pointer.pressure)*ease;
  yaw+=(hoverX*.102+.047*Math.sin(elapsed*.55)-yaw)*ease;
  pitch+=(hoverY*.052+.014*Math.cos(elapsed*.49)-pitch)*ease;
  lift.forEach((v,i)=>lift[i]+=(Number(i===selected)-v)*ease);
  paint(elapsed);
  schedule();
}
function schedule(){
  if(!frameId && visible && !document.hidden)frameId=requestAnimationFrame(step);
}
function resize(){
  const rect=surface.getBoundingClientRect();
  width=rect.width;
  height=rect.height;
  const density=Math.min(3,Math.max(1.75,window.devicePixelRatio||1));
  canvas.width=Math.round(width*density);
  canvas.height=Math.round(height*density);
  scale=canvas.width/W;
  anchors.forEach((a,i)=>{
    points[i].style.left=(a.x/W*100)+'%';
    points[i].style.top=((a.y+22)/H*100)+'%';
  });
  paint(elapsed);
}
function updateMotion(enabled){
  playing=enabled;
  pause.setAttribute('aria-label',playing?'Pause terrain motion':'Play terrain motion');
  pause.title=pause.getAttribute('aria-label');
  pause.classList.toggle('paused',!playing);
  last=0;
  schedule();
}
pause.addEventListener('click',()=>updateMotion(!playing));
reduce.addEventListener('change',e=>updateMotion(!e.matches));
surface.addEventListener('pointermove',e=>{
  if(!playing)return;
  const r=surface.getBoundingClientRect();
  pointer.x=(e.clientX-r.left)*W/r.width;
  pointer.y=(e.clientY-r.top)*H/r.height-22;
  hoverX=pointer.x/W*2-1;
  hoverY=pointer.y/H*2-1;
  over=true;
},{passive:true});
function reset(){over=false;hoverX=hoverY=0}
surface.addEventListener('pointerleave',reset);
surface.addEventListener('pointercancel',reset);
map.addEventListener('pointerleave',()=>{pinned=false;clearTimeout(hoverTimer)});
document.addEventListener('visibilitychange',()=>{last=0;schedule()});
document.addEventListener('filmchange',()=>{
  covered=Boolean(document.querySelector('dialog[open]'));
  last=0;
  schedule();
});
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  last=0;
  schedule();
}).observe(map);
new ResizeObserver(resize).observe(surface);
updateMotion(playing);
map.classList.add('ready');
resize();

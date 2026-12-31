import {peaks, makeTerrain} from './topography.js?v=ledger2';
import {projectsFor, initBreakdown} from './project-mix.js?v=ledger2';

const map = document.querySelector('.project-map');
const surface = map.querySelector('.height-field');
const canvas = surface.querySelector('canvas');
const ctx = canvas.getContext('2d');
const cohorts = peaks.map(p => projectsFor(p.name));
const tokens = getComputedStyle(map);
const token = name => tokens.getPropertyValue('--' + name).trim();
const palette = {heat: [0,1,2,4,8,16].map(n => token('heat-'+n)), grid: token('mesh')};
const {draw, hit} = makeTerrain(ctx, cohorts.map(c => c.length), palette);
const controls = surface.querySelector('.peaks');
const pause = surface.querySelector('.motion');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const caption = map.querySelector('.peak-notes');
const points = [];
const panel = document.getElementById('project-mix');
const openButton = map.querySelector('.show-mix');
const allCaption = document.createElement('div');
allCaption.textContent = 'All ' + projectsFor('').length + ' projects across the map';
allCaption.hidden = true;
caption.append(allCaption);
function switchPeak(tech) {
  const index = peaks.findIndex(peak => peak.name === tech);
  if (index >= 0) select(index, false);
  else {
    points.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
    panels[selected].hidden = true;
    allCaption.hidden = false;
  }
}
const show = initBreakdown(peaks, switchPeak, closeBreakdown);

// A link to the breakdown can start with any technology, or the entire set.
function openFromLink() {
  if (location.hash !== '#project-mix') return;
  const requested = new URLSearchParams(location.search).get('tech');
  const tech = peaks.find(p => p.name === requested)?.name || '';
  switchPeak(tech);
  show(tech);
  openButton.setAttribute('aria-expanded','true');
  openButton.querySelector('span').textContent = 'Hide breakdown';
  panel.scrollIntoView({behavior:'instant'});
}

function closeBreakdown() {
  panel.hidden = true;
  if (location.hash === '#project-mix') {
    const url = new URL(location.href);
    url.searchParams.delete('by');
    url.searchParams.delete('tech');
    url.hash = '';
    history.replaceState(history.state, '', url);
  }
  openButton.setAttribute('aria-expanded','false');
  openButton.querySelector('span').textContent = 'View breakdown';
  select(selected, false);
  points[selected].focus();
}
function explore(index) {
  clearTimeout(hoverTimer);
  select(index, false);
  show(peaks[index].name);
  openButton.setAttribute('aria-expanded','true');
  openButton.querySelector('span').textContent = 'Hide breakdown';
  // Keep the map in reach while bringing the chart into the viewport.
  if (panel.querySelector('.chart-body').getBoundingClientRect().bottom > innerHeight - 20) {
    const peek = innerWidth <= 780 ? 0 : Math.max(0, Math.min(surface.clientHeight + 70, innerHeight - 480));
    window.scrollBy({top:panel.getBoundingClientRect().top - peek - 12,behavior:'instant'});
  }
}
openButton.addEventListener('click', () => panel.hidden ? explore(selected) : closeBreakdown());
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]') &&
      (panel.contains(document.activeElement) || map.contains(document.activeElement) || document.activeElement===document.body)) closeBreakdown();
});
const panels = [];
const lift = peaks.map((_,i)=>Number(i===0));
// Keep the targets steady as the surface moves. Only the leader lines and dots move.
const anchors = draw(0,0,0,[1,.65,.65,.65,.65]).map(({x,y})=>({x,y:y-8,leader:0}));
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

function select(i, update = true){
  if (selected === i && points[i].getAttribute('aria-pressed') === 'true') return;
  allCaption.hidden = true;
  selected = i;
  points.forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(i===j));
    el.tabIndex=i===j?0:-1;
    panels[j].hidden = i!==j;
  });
  if (update && !panel.hidden) show(peaks[i].name);
  schedule();
}
for(const [i,peak] of peaks.entries()){
  const work = cohorts[i];
  const preview = document.createElement('div');
  preview.className='evidence';
  preview.hidden = i!==0;
  preview.id='work-for-'+i;
  const label = document.createElement('strong');
  label.textContent=peak.name;
  const example=document.createElement('a');
  example.textContent=work[0].name;
  example.href=work[0].url;
  const count = work.length + (work.length===1?' project':' projects');
  preview.append(label, ' in ' + count, document.createElement('br'), example);
  if(work.length > 1) preview.append(' and ' + (work.length - 1) + ' more');
  const resources = {
    'Node.js': [['Paste queue', 'assets/docshots-queue.png']],
    MPI: [['MPI results','#nrel-mpi'],['CPU scaling','#nrel-cpu'],['PeleC','#nrel-pelec']]
  };
  for (const [text, url] of resources[peak.name] || []) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = url;
    preview.append(' ', a);
  }
  caption.append(preview);
  panels.push(preview);

  const button = document.createElement('button');
  button.type='button';
  button.className='peak';
  const name=document.createElement('span');
  name.textContent=peak.name;
  name.dataset.count=work.length;
  button.setAttribute('aria-label',peak.name+', '+count+'. Explore breakdown');
  button.append(name);
  button.setAttribute('aria-pressed',String(i===0));
  button.tabIndex=i===0?0:-1;
  button.setAttribute('aria-controls',preview.id+' '+panel.id);
  button.addEventListener('click',()=>{pinned=true;explore(i)});
  button.addEventListener('pointerenter',e=>{
    if(!panel.hidden||e.pointerType!=='mouse'||pinned||map.contains(document.activeElement))return;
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
  ctx.strokeStyle=palette.grid;
  for(const [x,y] of [[50,77],[506,61],[110,334],[539,320]]){
    ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke();
  }
  ctx.translate(0,22);
  const pins = draw(t,yaw,pitch,lift,pointer);
  for(const [i,pin] of pins.entries()){
    const a=anchors[i];
    const dx=(pin.x-a.x)*width/W, dy=(pin.y-a.y)*height/H;
    points[i].style.setProperty('--pin','translate('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px)');
    ctx.strokeStyle=palette.grid;
    ctx.lineWidth=W/width;
    ctx.beginPath();
    ctx.moveTo(a.x,a.y-a.leader);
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
  anchors.forEach((a,i)=>{
    const label = points[i].firstElementChild.getBoundingClientRect();
    a.leader = a.y+22 - (label.bottom-rect.top-2)*H/height;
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
canvas.addEventListener('click', e => {
  const i = hit(e.offsetX*W/width, e.offsetY*H/height-22);
  if(i < 0) return;
  points[i].focus({preventScroll:true});
  explore(i);
});
surface.addEventListener('pointermove',e=>{
  if(e.target === canvas) {
    const i = hit(e.offsetX*W/width, e.offsetY*H/height-22);
    canvas.style.cursor = i<0 ? 'default' : 'pointer';
  }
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
window.addEventListener('hashchange', openFromLink);
openFromLink();

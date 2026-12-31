import {peaks as stack, makeTerrain} from './topography.js?v=radar1';
import {tools, initRadar, toolIcon} from './ai-tools.js?v=radar1';
import {projectsFor, initBreakdown} from './project-mix.js?v=stack1';
import {stackMark} from './stack-icons.js?v=stack1';

const map = document.querySelector('.project-map');
const surface = map.querySelector('.height-field');
const canvas = surface.querySelector('canvas');
const ctx = canvas.getContext('2d');
let peaks = stack;
let ai = false;
let currentTool = tools[0];
const aiPanel = document.getElementById('ai-tools');
const aiHome = aiPanel.previousElementSibling;
const layerButtons = map.querySelectorAll('[data-layer]');
const {select:setRadar, revealExample} = initRadar(aiPanel, tool => {
  currentTool = tool;
  if (ai) select(tools.indexOf(tool), false);
  setRadar(tool);
  recordTool(tool);
});
const tokens = getComputedStyle(map);
const token = name => tokens.getPropertyValue('--' + name).trim();
const palette = {heat: [0,1,2,4,8,16].map(n => token('heat-'+n)), grid: token('mesh')};
let draw, hit, lift, anchors, order;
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
const show = initBreakdown(stack, switchPeak, closeBreakdown);

function recordTool(tool) {
  const url = new URL(location.href);
  url.searchParams.delete('by');
  url.searchParams.delete('tech');
  url.searchParams.delete('task');
  url.searchParams.set('ai',tool.name);
  url.hash='ai-tools';
  history.replaceState(history.state,'',url);
}

function switchLayer(useAI) {
  if (ai===useAI) return;
  clearTimeout(hoverTimer);
  pinned=false;
  ai=useAI;
  map.classList.toggle('ai-layer',ai);
  if(ai) setRadar(currentTool);
  layerButtons.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.layer==='ai')===ai)));
  panel.hidden=true;
  // Reuse the same chart by the map and in the skills section.
  if (ai) panel.after(aiPanel);
  else aiHome.after(aiPanel);
  aiPanel.classList.toggle('by-map',ai);
  openButton.setAttribute('aria-controls',ai?'ai-tools':'project-mix');
  if (ai) openButton.removeAttribute('aria-expanded');
  else openButton.setAttribute('aria-expanded','false');
  openButton.querySelector('span').textContent=ai?'View radar':'View breakdown';
  buildLayer();
  resize();
  if ((ai && location.hash==='#project-mix') || (!ai && location.hash==='#ai-tools')) {
    const url=new URL(location.href);
    for(const key of ['ai','task','tech','by']) url.searchParams.delete(key);
    url.hash='';
    history.replaceState(history.state,'',url);
  }
}
for(const button of layerButtons) button.addEventListener('click',()=>switchLayer(button.dataset.layer==='ai'));
function backToMap() {
  switchLayer(true);
  points[selected].focus({preventScroll:true});
  map.scrollIntoView({block:'center',behavior:'instant'});
}
aiPanel.querySelector('.to-map').addEventListener('click',backToMap);

// A link to the breakdown can start with any technology, or the entire set.
function openFromLink() {
  const params = new URLSearchParams(location.search);
  const requested = params.get('tech');
  const target = tools.find(t => t.name === (params.get('ai') || requested));
  if(location.hash==='#ai-tools' || (location.hash==='#project-mix' && target)) {
    if(target) currentTool=target;
    switchLayer(true);
    select(tools.indexOf(currentTool),false);
    setRadar(currentTool,params.get('task'));
    aiPanel.scrollIntoView({behavior:'instant'});
    return;
  }
  if (location.hash !== '#project-mix') return;
  switchLayer(false);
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
  if (ai) {
    currentTool = peaks[index];
    setRadar(currentTool);
    recordTool(currentTool);
    aiPanel.scrollIntoView({block:'start',behavior:'instant'});
    aiPanel.querySelector('.tool-picker [aria-pressed="true"]').focus({preventScroll:true});
    revealExample();
    return;
  }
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
  if(e.key==='Escape' && ai && aiPanel.contains(document.activeElement)) {
    backToMap();
    return;
  }
  if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]') &&
      (panel.contains(document.activeElement) || map.contains(document.activeElement) || document.activeElement===document.body)) closeBreakdown();
});
const panels = [];
let selected = 0;
let stackIndex = 0;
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
  if(!ai) stackIndex=i;
  else if(update) {
    currentTool=tools[i];
    setRadar(currentTool);
  }
  points.forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(i===j));
    el.tabIndex=i===j?0:-1;
    panels[j].hidden = i!==j;
  });
  if (update && !panel.hidden) show(peaks[i].name);
  schedule();
}
function buildLayer(){
  peaks=ai?tools:stack;
  selected=ai?tools.indexOf(currentTool):stackIndex;
  points.length=panels.length=0;
  controls.replaceChildren();
  caption.replaceChildren(allCaption);
  allCaption.hidden=true;
  const cohorts=peaks.map(p=>ai?p.work:projectsFor(p.name));
  ({draw,hit}=makeTerrain(ctx,cohorts.map(c=>c.length),palette,54,peaks));
  lift=peaks.map((_,i)=>Number(i===selected));
  // Buttons stay put as the pins move. Copy the initial projected coordinates.
  anchors=draw(0,0,0,peaks.map((_,i)=>i===0?1:.65)).map(({x,y})=>({x,y:y-8,leader:0}));
  // Leave room between the two foreground labels. Their pins follow the mesh.
  if (!ai) {
    anchors[3].x -= 18;
    anchors[4].x += 18;
  }
  order=anchors.map((a,i)=>i).sort((a,b)=>anchors[a].x-anchors[b].x);
  for(const [i,peak] of peaks.entries()){
    const work = cohorts[i];
    const preview = document.createElement('div');
    preview.className='evidence';
    preview.hidden = i!==selected;
    preview.id='work-for-'+i;
    const label = document.createElement('strong');
    label.textContent=peak.name;
    if(!ai) label.prepend(stackMark(peak.name));
    const example=document.createElement('a');
    example.textContent=work[0].name;
    example.href=work[0].url;
    const count = work.length + (work.length===1?' project':' projects');
    preview.append(label, ai?' · '+peak.purpose:' in '+count, document.createElement('br'), example);
    if(work.length>1 && !ai) preview.append(' and ' + (work.length - 1) + ' more');
    if(work.length>1 && ai) preview.append(' and more');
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
    if(ai) name.prepend(toolIcon(peak));
    else {
      name.prepend(stackMark(peak.name));
      name.dataset.count=work.length;
    }
    button.setAttribute('aria-label',peak.name+', '+count+'. Explore breakdown');
    button.append(name);
    button.setAttribute('aria-pressed',String(i===selected));
    button.tabIndex=i===selected?0:-1;
    button.setAttribute('aria-controls',preview.id+' '+(ai?aiPanel.id:panel.id));
    button.addEventListener('click',()=>{pinned=true;explore(i)});
    button.addEventListener('pointerenter',e=>{
      if(ai||!panel.hidden||e.pointerType!=='mouse'||pinned||map.contains(document.activeElement))return;
      clearTimeout(hoverTimer);
      hoverTimer=setTimeout(()=>select(i),140);
    });
    button.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
    button.addEventListener('keydown',e=>{
      const pos=order.indexOf(i);
      const n=order.length;
      const index={ArrowRight:order[(pos+1)%n], ArrowLeft:order[(pos+n-1)%n], Home:order[0], End:order[n-1]}[e.key];
      if(typeof index==='number'){
        e.preventDefault();
        select(index);
        points[index].focus({preventScroll:true});
      }
    });
    controls.append(button);
    points.push(button);
  }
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
    // On small surfaces the foreground labels sit below their pins.
    const edge = label.top > rect.top+(a.y+22)*height/H ? label.top+2 : label.bottom-2;
    a.leader = a.y+22 - (edge-rect.top)*H/height;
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
buildLayer();
new ResizeObserver(resize).observe(surface);
updateMotion(playing);
map.classList.add('ready');
resize();
window.addEventListener('hashchange', openFromLink);
openFromLink();

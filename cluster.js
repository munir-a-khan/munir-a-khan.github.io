const byId = id => document.getElementById(id);
const canvas = byId('rank-grid');
const ctx = canvas.getContext('2d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const results = [...document.querySelectorAll('.hpl-scale a')];
const fmt = new Intl.NumberFormat('en-US');
// Match the warm reds and golds of SC24. The shading follows the viewing
// angle, not a second performance variable. Each tile represents one MPI rank.
const faces = ['#ffc26c','#ffae59','#ff9b50','#ff8b47','#fb7b41','#f76c3b','#f55f3a','#ed5236','#e64b35'];
let animation;
if (ctx) {
  canvas.hidden = false;
  document.querySelector('.run-hint').hidden = false;
  ctx.scale(canvas.width/1080, canvas.height/510);
}
function drawRanks(rows, cols, animate) {
  if (!ctx) return;
  cancelAnimationFrame(animation);
  const step = 940 / (rows + cols);
  const start = performance.now();
  const x0 = 540 + (rows - cols)*step/2;
  const y0 = 34;
  const height = Math.min(32, step*.78);
  const tilt = .443;
  const tile = (x,y,rise,shade) => {
    const w = step * .85, h = w * tilt;
    function face(color, ...points) {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i=0; i<points.length; i+=2) ctx.lineTo(x+points[i], y+points[i+1]-rise);
      ctx.closePath();
      ctx.fill();
    }
    face('#b94125', -w,0, 0,h, 0,h+height, -w,height);
    face('#7a2724', 0,h, w,0, w,height, 0,h+height);
    face(faces[shade], 0,-h, w,0, 0,h, -w,0);
  };
  function paint(now) {
    const t = animate && !reduce.matches ? Math.max(0,Math.min(1,(now-start)/320)) : 1;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#a67864';
    for (const [x, y] of [[60,50],[1020,50],[60,451],[1020,451]]) {
      ctx.beginPath(); ctx.moveTo(x-9,y);ctx.lineTo(x+9,y);ctx.moveTo(x,y-9);ctx.lineTo(x,y+9);ctx.stroke();
    }
    for (let i=0;i<rows;i++) {
      for (let j=0;j<cols;j++) {
        const depth = i+j;
        const v = Math.max(0,Math.min(1,2*t-depth/(rows+cols)));
        if (!v) continue;
        ctx.globalAlpha = v;
        const shade = Math.round((faces.length-1)*depth/(rows+cols-2));
        tile(x0+step*(j-i),y0+step*tilt*(1+depth),24*(1-v)**2,shade);
      }
    }
    ctx.globalAlpha = 1;
    if (t<1) animation = requestAnimationFrame(paint);
  }
  paint(start);
}
const controls = results.map((a,i) => {
  // Without JS each row links directly to the source log.
  const b = document.createElement('button');
  b.type = 'button';
  b.append(...a.childNodes);
  a.replaceWith(b);
  b.addEventListener('click', e => select(i,e.detail>0));
  b.addEventListener('keydown', e => {
    const next = {ArrowDown:(i+1)%results.length, ArrowUp:(i+results.length-1)%results.length, Home:0, End:results.length-1}[e.key];
    if (next === undefined) return;
    e.preventDefault();
    controls[next].focus();
    select(next,false);
  });
  return b;
});
function select(index,animate) {
  controls.forEach((button,i) => button.setAttribute('aria-pressed', String(i===index)));
  const result = results[index];
  const {grid, matrix, block, time} = result.dataset;
  const [rows,cols] = grid.split(' ').map(Number);
  const sec = Math.round(Number(time));
  const hours = Math.floor(sec/3600);
  const nodes = parseInt(controls[index].textContent,10);
  byId('rank-count').textContent = fmt.format(rows*cols) + ' processes';
  byId('rank-shape').textContent = rows + ' × ' + cols + ' grid';
  byId('rank-n').textContent = fmt.format(matrix);
  byId('rank-block').textContent = fmt.format(block);
  byId('rank-time').textContent = (hours ? hours+'h ' : '') + Math.floor(sec/60)%60+'m '+sec%60+'s';
  byId('rank-log').href = result.href;
  byId('rank-log').textContent = 'Read the '+nodes+'-node run log ↗';
  drawRanks(rows,cols,animate);
}
select(results.length-1,false);

// Orthographic height field. The buttons use the same camera as the wireframe.
export const peaks = [
  {name: 'Python', u: .14, v: -.36, rise: 126, width: .235},
  {name: 'Rust', u: -.68, v: -.56, rise: 72, width: .24},
  {name: 'React', u: .77, v: .25, rise: 79, width: .25},
  {name: 'Node.js', u: -.58, v: .50, rise: 56, width: .27},
  {name: 'MPI', u: .07, v: .79, rise: 62, width: .26}
];

export function makeTerrain(ctx, counts, palette, resolution = 54, landmarks = peaks) {
  const n = resolution;
  const stride = n + 1;
  const grid = [];
  const {sin, cos, exp, hypot} = Math;
  // A doubling moves one step along the key. Motion never changes a peak's heat.
  const levels = counts.map(count => count ? Math.min(palette.heat.length - 1, 1 + Math.log2(count)) : 0);
  const stops = palette.heat.map(hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)));
  function color(u, v) {
    const level = Math.max(...landmarks.map((p,i) => levels[i] *
      exp(-((u-p.u)**2 + (v-p.v)**2)/(2*p.width*p.width))));
    const low = Math.min(Math.floor(level), stops.length-2);
    return 'rgb(' + stops[low].map((c,i) => Math.round(c+(stops[low+1][i]-c)*(level-low))).join(',') + ')';
  }
  const colors = Array.from({length:n}, (_,i) =>
    Array.from({length:stride}, (_,j) => color(2*j/n-1, (2*i+1)/n-1)));
  function sample(u,v) {
    const weights = landmarks.map(p => exp(-((u-p.u)**2 + (v-p.v)**2)/(2*p.width*p.width)));
    return { u, v, weights, nearest:weights.indexOf(Math.max(...weights)),
      base: weights.reduce((z,w,i) => z + landmarks[i].rise*w,0),
      falloff: (1-u*u)*(1-v*v), x:0, y:0 };
  }
  for(let i=0;i<=n;i++){
    for(let j=0;j<=n;j++) grid.push(sample(2*j/n-1, 2*i/n-1));
  }
  const pins = landmarks.map(p => sample(p.u,p.v));
  // Resolve clicks against the projected grid, including the moving front ridges.
  function hit(x,y) {
    const pin = pins.findIndex(p => hypot(x-p.x,y-p.y) < 12);
    if (pin !== -1) return pin;
    for(let i=n-1;i>=0;i--) for(let j=0;j<n;j++){
      const k=i*stride+j;
      if(x<grid[k].x || x>grid[k+stride+1].x)continue;
      const cell=[grid[k],grid[k+1],grid[k+stride+1],grid[k+stride]];
      let inside=false;
      for(let a=0,b=3;a<4;b=a++){
        const p=cell[a],q=cell[b];
        if((p.y>y)!==(q.y>y) && x<(q.x-p.x)*(y-p.y)/(q.y-p.y)+p.x)inside=!inside;
      }
      if(inside)return cell[0].nearest;
    }
    return -1;
  }
  function draw(t, yaw, pitch, emphasis, pointer) {
    const a = .46 + yaw, c = cos(a), s = sin(a);
    // The camera tilts around the center, retaining a stable horizontal scale.
    const stretch = .448 + pitch;
    const swell = sin(t*1.4)*6;
    function project(point) {
      const { u, v, weights, base, falloff } = point;
      let z = base + falloff*(8*sin(5*u - 1.2*t + v) + 6*cos(6*v + t) + swell);
      for(let k=0;k<pins.length;k++) z += weights[k]*(5*sin(t*1.2+2*k) + emphasis[k]*14);
      const x = 310 + 220*(u*c + v*s);
      const ground = 224 + 220*stretch*(v*c - u*s);
      if (pointer) {
        const r = hypot(x-pointer.x,ground-z-pointer.y);
        z += pointer.pressure*exp(-r*r/9500)*(12+6*cos(r*.066-t*3));
      }
      point.x = x;
      point.y = ground - z;
    }
    grid.forEach(project);
    pins.forEach(project);
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = .69;
    ctx.strokeStyle = palette.grid;
    // Back-to-front ribbons hide the wireframe behind each crest.
    for(let i=0;i<n;i++){
      const start = i*stride;
      const mid = (grid[start].x + grid[start+stride].x) / 2;
      const fill = ctx.createLinearGradient(mid,0,mid+440*c,0);
      colors[i].forEach((color,j)=>fill.addColorStop(j/n,color));
      ctx.fillStyle = fill;
      ctx.beginPath();
      for(let j=start;j<start+stride;j++)ctx.lineTo(grid[j].x,grid[j].y);
      for(let j=start+2*stride-1;j>=start+stride;j--)ctx.lineTo(grid[j].x,grid[j].y);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      if(!i) for(let j=0;j<=n;j++)ctx.lineTo(grid[j].x,grid[j].y);
      ctx.moveTo(grid[start+stride].x,grid[start+stride].y);
      for(let j=start+stride+1;j<start+stride*2;j++)ctx.lineTo(grid[j].x,grid[j].y);
      for(let j=start;j<start+stride;j++){
        ctx.moveTo(grid[j].x,grid[j].y);
        ctx.lineTo(grid[j+stride].x,grid[j+stride].y);
      }
      ctx.stroke();
    }
    ctx.restore();
    return pins;
  }
  return {draw, hit};
}

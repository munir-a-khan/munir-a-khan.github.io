// Orthographic height field. The buttons use the same camera as the wireframe.
export const peaks = [
  {name: 'Python', u: .14, v: -.36, rise: 126, width: .235},
  {name: 'Rust', u: -.68, v: -.56, rise: 72, width: .24},
  {name: 'React', u: .77, v: .25, rise: 79, width: .25},
  {name: 'Node.js', u: -.58, v: .50, rise: 56, width: .27},
  {name: 'MPI', u: .07, v: .79, rise: 62, width: .26}
];

export function makeTerrain(ctx, resolution = 44) {
  const n = resolution;
  const stride = n + 1;
  const grid = [];
  const {sin, cos, exp, hypot} = Math;
  function sample(u,v) {
    const weights = peaks.map(p => exp(-((u-p.u)**2 + (v-p.v)**2)/(2*p.width*p.width)));
    return { u, v, weights, base: weights.reduce((z,w,i) => z + peaks[i].rise*w,0),
      falloff: (1-u*u)*(1-v*v), x:0, y:0 };
  }
  for(let i=0;i<=n;i++){
    for(let j=0;j<=n;j++) grid.push(sample(2*j/n-1, 2*i/n-1));
  }
  const pins = peaks.map(p => sample(p.u,p.v));
  return (t, yaw, pitch, emphasis, pointer) => {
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
    ctx.strokeStyle = '#117965';
    const fill = ctx.createLinearGradient(0,22,0,368);
    fill.addColorStop(0,'#a5f6dc');
    fill.addColorStop(.54,'#c3f9e7');
    fill.addColorStop(1,'#e1fbf2');
    ctx.fillStyle = fill;
    // Back-to-front ribbons hide the wireframe behind each crest.
    for(let i=0;i<n;i++){
      const start = i*stride;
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
  };
}

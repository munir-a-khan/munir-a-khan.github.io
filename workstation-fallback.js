// Orthographic cutaway. Physical parts and software windows share the same
// camera. Labels are drawn in screen space so they stay upright as it turns.
export function mountWorkstation(canvas, onPick) {
  const g = canvas.getContext('2d');
  if (!g) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ink = '#112e30', glass = '#def8f0', amber = '#f65f25', copper = '#efb65f';
  const {sin, cos, PI, min, max, abs} = Math;
  const light = [0,1,0,0];
  let active = 1, yaw = 0, pitch = 0, aimX = 0, aimY = 0;
  let width, height, raf, previous, press;
  const hits = [];

  function path(points, fill, stroke, weight = 1.1) {
    g.beginPath();
    for (const [x,y] of points) g.lineTo(x,y);
    if (fill) {g.closePath();g.fillStyle=fill;g.fill()}
    if (stroke) {g.strokeStyle=stroke;g.lineWidth=weight;g.stroke()}
  }
  function rect(x,y,w,h,fill,r=0) {
    g.fillStyle = fill;
    if (!r) return g.fillRect(x,y,w,h);
    g.beginPath();
    g.roundRect(x,y,w,h,r);
    g.fill();
  }
  function dot(x,y,r,fill) {
    g.beginPath();
    g.arc(x,y,r,0,2*PI);
    g.fillStyle = fill;
    g.fill();
  }
  function gradient(x,y,w,h,a,b) {
    const fill = g.createLinearGradient(x,y,x+w,y+h);
    fill.addColorStop(0,a);fill.addColorStop(1,b);
    return fill;
  }

  function draw() {
    if (!(width && height)) return;
    const c = cos(.55+yaw), s = sin(.55+yaw), tilt = .48+pitch;
    const scale = min(canvas.width/640, canvas.height/570);
    const ratio = min(1.8,max(1,514/width));
    const tiers = [0,138,260,365].map((z,i)=>z+light[i]*5);
    const outer = (x,y,z) => [320+c*x-s*y,454+tilt*(s*x+c*y)-z];
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,canvas.width,canvas.height);
    g.setTransform(scale,0,0,scale,(canvas.width-scale*640)/2,(canvas.height-scale*570)/2);
    g.lineJoin = 'round';
    g.lineCap = 'round';

    // Extrude perpendicular to the board, in screen-vertical units.
    function slab(x,y,w,h,d,top,front,side,edge=ink) {
      const a = s*d/tilt, b = c*d/tilt, r = x+w, f = y+h;
      path([[x,f],[r,f],[r-a,f-b],[x-a,f-b]],front,edge);
      path([[r,f],[r,y],[r-a,y-b],[r-a,f-b]],side,edge);
      path([[x-a,y-b],[r-a,y-b],[r-a,f-b],[x-a,f-b]],top,edge);
    }
    function lift(d,fn) {
      g.save();g.translate(-s*d/tilt,-c*d/tilt);fn();g.restore();
    }
    function part(i,fn) {
      g.save();g.transform(c,s*tilt,-s,c*tilt,320,454-tiers[i]);
      fn();g.restore();
    }
    function shade(x,y,w,h,opacity) {
      g.save();g.translate(x,y);g.scale(w,h);
      const fill = g.createRadialGradient(0,0,0,0,0,1);
      fill.addColorStop(0,'rgba(9,48,44,'+opacity+')');
      fill.addColorStop(1,'rgba(9,48,44,0)');
      dot(0,0,1,fill);g.restore();
    }
    function guide(x,y,from,to) {
      g.setLineDash([4,5]);
      path([outer(x,y,tiers[from]),outer(x,y,tiers[to])],null,'#1b675c8c',1.15);
      g.setLineDash([]);
    }

    function host() {
      for(let x=-11;x<=11;x++)for(let y=-8;y<=8;y++) {
        const edge=1-(x/12)**2-(y/10)**2;
        if(edge>0)dot(x*24,y*24,1.5*edge+.83,'#35857054');
      }
      shade(21,26,263,177,.34);
      slab(-181,-128,362,256,7,gradient(-160,-90,260,290,'#54b7a0','#196c61'),'#105347','#0a4239');
      lift(7,()=>{
        // PCB traces, plated mounting holes and the rear I/O bank.
        for(let i=0;i<9;i++) {
          const y = 60+i*6;
          path([[-164,y],[-86+i*3,y],[-56+i*3,y-30],[21+i*3,y-30],[50+i*3,y-59],[151,y-59]],null,'#92e4c4',1.5);
          dot(-164,y,1.8,copper);
          path([[119+i*5,110],[119+i*5,54-i*4],[82+i*5,17-i*4],[82+i*5,-91]],null,'#91dbc2',1.4);
        }
        for(const x of [-171,171])for(const y of [-117,117]){
          dot(x,y,5.6,'#eecc82');dot(x,y,3,ink);
        }
        shade(-40,-20,204,120,.48);
        for(let i=0;i<4;i++) {
          slab(-163+i*42,-115,37,28,21,'#e0ece8','#729d99','#588a87');
          for(let j=0;j<2;j++)lift(5+j*8,()=>rect(-158+i*42,-90,27,4,ink));
        }
        // Power header, regulation chokes and a perimeter of solder pads.
        slab(21,-112,62,22,9,'#163f39','#597165',ink);
        lift(9,()=>{
          for (let i=0;i<6;i++) for (let j=0;j<2;j++) rect(24+i*9.7,-109+j*9,6,6,copper);
        });
        for(let i=0;i<8;i++){
          const x=15+i*8;
          path([[x,-82],[x,-56],[x+11,-45],[x+11,16]],null,'#91dbc2',1.5);
          dot(x,-82,1.9,copper);
        }
        for(let i=0;i<3;i++)slab(18+i*25,-62,19,18,9,'#688f83','#34625a','#193a36');
        for(let i=0;i<3;i++) {
          const x=104+i*19;
          slab(x,-108,10,114,12,'#c3e6ce','#255251',ink);
          lift(12,()=>rect(x+3,-102,4,101,ink));
        }
        // Socket and aluminium cooler.
        slab(-142,-49,108,94,9,'#cbe2d7','#61998c','#337970');
        lift(9,()=>{
          slab(-133,-41,90,78,19,'#b7d7cb','#53827e','#355c5c');
          lift(19,()=>{
            for(let i=0;i<15;i++) {
              rect(-131+i*6,-40,3,76,'#f2fff2');
              rect(-128+i*6,-40,2,76,'#39716a');
            }
          });
        });
        for(let i=0;i<6;i++) {
          const y=-40+i*16;
          dot(-11,y,7,ink);
          const a=-11-7*c,b=y+7*s;
          path([[a,b],[a-s*8/tilt,b-c*8/tilt],[a-s*8/tilt+14*c,b-c*8/tilt-14*s],[a+14*c,b-14*s]],'#153b39');
          lift(8,()=>{dot(-11,y,7,ink);dot(-11,y,5.6,'#d3e4d8');rect(-14,y-1,6,2,'#467971')});
        }
        slab(18,-21,39,37,5,'#183935','#31574e',ink);
        for(let i=0;i<6;i++) {
          rect(23+i*6,10,3,9,copper);
          rect(61+i*5,107,3,8,copper);
        }
        for(let i=0;i<2;i++) {
          const y=65+i*26;
          slab(-111,y,163,12,6,'#f0efd7','#86aea2','#48766d');
          lift(6,()=>{rect(-107,y+4,129,4,ink);rect(27,y+4,22,4,ink)});
        }
        slab(77,35,53,54,5,'#193e3f',ink,ink);
        lift(5,()=>{
          for(let i=0;i<9;i++) {
            rect(81+i*5,32,2,6,copper);rect(81+i*5,86,2,6,copper);
          }
          rect(88,46,31,31,'#386961');
          dot(84,43,2,glass);
        });
        for(let i=0;i<17;i++)rect(-69+i*6,117,4,11,copper);
      });
    }

    function fan(x) {
      g.save();g.translate(x,0);
      dot(0,0,68,'#a7ccc1');
      dot(0,0,65,'#193437');
      dot(0,0,60,'#061e20');
      for(let i=0;i<28;i++) {
        const x=i*4-54, y=Math.sqrt(59*59-x*x);
        path([[x,-y],[x,y]],null,'#254946',1.4);
      }
      g.rotate(light[1]*.36+yaw*3);
      for(let i=0;i<11;i++) {
        g.rotate(PI*2/11);
        g.beginPath();g.moveTo(-5,-14);
        g.bezierCurveTo(-14,-32,-8,-51,13,-57);
        g.lineTo(30,-49);
        g.bezierCurveTo(11,-40,5,-30,3,-14);
        g.fillStyle=gradient(-14,-58,33,38,'#a4ccc4','#265153');
        g.fill();
        g.strokeStyle='#051917';g.lineWidth=1.4;g.stroke();
      }
      dot(0,0,20,'#082729');dot(0,0,16,'#d4e0d0');dot(0,0,13,'#284c4e');
      dot(0,0,6,copper);
      g.restore();
    }
    function gpu() {
      slab(-170,-73,340,148,5,'#256557','#245949','#153c34');
      slab(-130,72,185,20,2,'#235d52','#213f37','#1b3c30');
      for(let i=0;i<34;i++)if(i!==28)rect(-126+i*5.2,77,4,14,copper);
      lift(5,()=>{
        slab(-170,-74,340,148,18,'#264648','#203d40','#10262a');
        for(let i=0;i<52;i++) {
          const x=-165+i*6.35;
          path([[x,74],[x-s*16/tilt,74-c*16/tilt]],null,i%12?'#91a6a1':ink,2);
        }
        for(let i=0;i<18;i++) {
          const y=-68+i*8;
          path([[170,y],[170-s*16/tilt,y-c*16/tilt]],null,'#53736f',2.5);
        }
      });
      lift(23,()=>{
        slab(-172,-78,344,156,6,gradient(-174,-73,271,100,'#52877d','#1b3b40'),'#769890','#2d5554');
      });
      lift(29,()=>{
        path([[-170,-76],[-96,-76],[-170,-25]],'#a8c8bb');
        path([[170,76],[99,76],[170,25]],'#90b4a8');
        path([[-39,-76],[34,-76],[4,-26],[-8,31],[30,76],[-36,76],[-19,33],[-15,-25]],'#799f96');
        for(const x of [-81,81])fan(x);
        for(const x of [-160,160])for(const y of [-66,66]) {
          dot(x,y,4,ink);rect(x-2.5,y-.6,5,1.2,glass);
        }
        path([[-13,-13],[-6,-19],[-4,7],[-11,13]],copper);
        path([[-9,16],[-2,10],[-1,17],[-8,23]],copper);
        path([[70,76],[107,76],[169,26],[169,-15]],null,'#e7ce96',2.9);
        path([[-70,-76],[-107,-76],[-169,-26],[-169,15]],null,'#d5eee0',2.7);
      });
      slab(-179,-91,7,174,37,'#d7e4db','#a6b9ad','#7b9792');
      // Vents on the end bracket share a vertical face.
      for(let j=0;j<3;j++)for(let i=0;i<10;i++) {
        const y=-62+i*14, d=6+j*7;
        path([[-171-s*d/tilt,y-c*d/tilt],[-171-s*d/tilt,y+7-c*d/tilt]],null,'#244f4c',3.8);
      }
      lift(37,()=>{rect(-187,-91,15,20,glass);dot(-180,-82,3,ink)});
    }

    function vm() {
      slab(-143,-84,286,168,6,gradient(-145,-83,288,174,'#a2dcefe8','#dffaf5e8'),'#77bcc6','#4a94a6','#285866');
      lift(6,()=>{
        // Windows desktop in the guest.
        rect(-138,-79,276,158,'#f6ffff70');
        for (const x of [-111,-66])for(const y of [-43,2])rect(x,y,40,40,'#0077b5');
        rect(17,-55,104,102,'#f6feff',4);
        rect(17,-55,104,14,'#357680');
        for(let i=0;i<3;i++) {
          rect(27,-30+i*25,16,16,['#0093af','#48b999','#f7a145'][i],2);
          rect(51,-25+i*25,[56,43,51][i],5,'#618a8e',2);
        }
        rect(-139,59,278,20,'#195769');
        for(let i=0;i<5;i++)rect(-130+i*20,63,12,12,i===1?copper:glass,2);
        rect(102,67,24,4,glass);
      });
    }

    function app() {
      slab(-121,-72,242,144,5,'#fffef6','#a3c0b3','#83aa9f');
      lift(5,()=>{
        rect(-121,-72,242,22,ink);
        rect(-12,-64,82,6,'#4d746d',2);
        [amber,copper,'#87dfb4'].forEach((t,i)=>dot(-106+i*14,-61,4,t));
        rect(-110,-38,45,99,'#c8e9da',3);
        for(let i=0;i<5;i++)rect(-102,-27+i*17,29-i*2,6,i===0?'#005c4a':'#79ae9a',2);
        for(let i=0;i<4;i++)rect(-51,-27+i*25,157,1.5,'#b8d8ca');
        const series=[[-50,33],[-21,21],[-9,29],[18,-4],[38,8],[65,-17],[82,1],[102,-23]];
        path([...series,[102,48],[-50,48]],gradient(0,-23,0,69,'#54c899','#77dba82e'));
        path(series,null,'#06755c',4);
        dot(102,-23,9,'#fffaf0');dot(102,-23,6,amber);
      });
    }

    // Each projected silhouette includes the top, right wall and front wall.
    const bounds=[[181,128,7],[178,85,29],[143,84,6],[121,72,5]];
    hits.length=0;
    // Back stays behind each part. Short front guides finish the cutaway.
    for(let i=0;i<3;i++)for(const x of [-114,114])guide(x,-66,i,i+1);
    [host,gpu,vm,app].forEach((drawPart,i)=>{
      if(i)for (const x of [-112,112]){
        const y=[0,70,84,79][i];
        const start=outer(x,y,tiers[i-1]+[0,8,29,6][i]);
        const end=outer(x,69,tiers[i]);
        g.setLineDash([4,5]);
        path([start,end],null,'#1b675c8c',1.15);g.setLineDash([]);
      }
      part(i,drawPart);
      const [x,y,d]=bounds[i], z=tiers[i];
      const solid = new Path2D();
      solid.moveTo(...outer(-x,-y,z+d));
      solid.lineTo(...outer(x,-y,z+d));
      solid.lineTo(...outer(x,-y,z));
      solid.lineTo(...outer(x,y,z));
      solid.lineTo(...outer(-x,y,z));
      solid.lineTo(...outer(-x,y,z+d));
      solid.closePath();
      hits.push({i,shape:solid});
    });
    const labels=[
      ['Host',-116,123,7,503,false],['GPU',166,-35,26,346,true],
      ['Hyper-V',-136,37,6,158,false],['App',117,-66,5,61,true]
    ];
    labels.forEach(([label,x,y,z,level,right],i)=>{
      const [u,v] = outer(x,y,z+tiers[i]);
      const on = active === i;
      const anchor = right?622:18;
      const font = 18*ratio;
      g.font = (on?'700 ':'600 ')+font+'px "Segoe UI", sans-serif';
      g.textAlign = right?'right':'left';
      const end = anchor+(right?-1:1)*g.measureText(label).width;
      const color = on?'#ad3912':'#305651';
      const k = on?2:1.25;
      path([[u,v],[end,level],[anchor,level]],null,on?'#da5425':'#58837b',k*ratio);
      g.fillStyle=color;
      g.fillText(label,anchor,level-8*ratio);
      if (on)dot(u,v,(12+light[i]*2)*ratio,'#ff813c45');
      dot(u,v,(on?8:5)*ratio,'#f7fff9');
      dot(u,v,(on?6:3.5)*ratio,on?amber:ink);
      const callout = new Path2D();
      callout.rect(min(anchor,end)-10,level-font-16*ratio,abs(anchor-end)+20,font+28*ratio);
      callout.moveTo(u+17*ratio,v);
      callout.arc(u,v,17*ratio,0,PI*2);
      hits.push({i,shape:callout});
    });
  }

  function update(t) {
    raf=0;
    const speed=motion.matches?1:1-Math.exp(-min(64,t-previous)/85);
    previous=t;
    let moving=false;
    function step(current,goal) {
      if (speed===1||abs(current-goal)<.0005) return goal;
      moving=true;
      return current+(goal-current)*speed;
    }
    yaw=step(yaw,aimX);
    pitch=step(pitch,aimY);
    light.forEach((v,i)=>light[i]=step(v,Number(i===active)));
    draw();
    if (moving) raf=requestAnimationFrame(update);
  }
  function request() {
    if (!raf) {
      previous=performance.now()-8;
      raf=requestAnimationFrame(update);
    }
  }
  function pick({clientX,clientY}) {
    const box=canvas.getBoundingClientRect();
    const x=(clientX-box.left)*canvas.width/box.width;
    const y=(clientY-box.top)*canvas.height/box.height;
    // Walk backwards through paint order, so a visible window wins over a covered fan.
    for(let k=hits.length-1;k>=0;k--) {
      if(g.isPointInPath(hits[k].shape,x,y))return hits[k].i;
    }
    return -1;
  }
  function reset() {press=null;aimX=aimY=0;request()}
  if(typeof onPick==='function') {
    canvas.addEventListener('pointerdown',e=>{
      press=e.isPrimary&&e.button===0 ? {id:e.pointerId,x:e.clientX,y:e.clientY,layer:pick(e)} : null;
    });
    canvas.addEventListener('pointerup',e=>{
      const start=press;
      press=null;
      if(start&&start.layer>=0&&start.id===e.pointerId&&pick(e)===start.layer)onPick(start.layer);
    });
    canvas.addEventListener('contextmenu',()=>{press=null});
  }
  motion.addEventListener('change',reset);
  canvas.addEventListener('pointermove',event=>{
    if (press && Math.hypot(event.clientX-press.x,event.clientY-press.y)>8)press=null;
    if (event.pointerType==='touch')return;
    if (typeof onPick==='function') canvas.style.cursor=pick(event)>=0?'pointer':'';
    if (motion.matches)return;
    const bounds=canvas.getBoundingClientRect();
    aimX=((event.clientX-bounds.left)/bounds.width-.5)*.25;
    aimY=((event.clientY-bounds.top)/bounds.height-.5)*.059;
    request();
  });
  canvas.addEventListener('pointerleave',reset);
  canvas.addEventListener('pointercancel',reset);
  new ResizeObserver(([{contentRect}])=>{
    width=contentRect.width;height=contentRect.height;
    const dpr=min(max(devicePixelRatio || 1,2),3);
    canvas.width=Math.round(width*dpr);
    canvas.height=Math.round(height*dpr);
    draw();
  }).observe(canvas);
  const select=index=>{
    if (Number.isInteger(index)&&index>=0&&index<4&&index!==active) {
      active=index;
      request();
    }
  };
  select.rotate=degrees=>{aimX=max(-.3,min(.3,aimX+degrees*Math.PI/180));request()};
  select.reset=reset;
  select.webgl=false;
  return select;
}

// Workstation cutaway. All four groups have physical depth and use a common
// projection. Flat artwork is restricted to printed traces and display pixels.
import * as T from './assets/three/three.min.js';

function texture(paint) {
  const surface=document.createElement('canvas');
  surface.width=1024;surface.height=640;
  const ctx=surface.getContext('2d');
  paint(ctx);
  const tex=new T.CanvasTexture(surface);
  tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  return tex;
}

function screen(app) {
  return texture(g=>{
    const rect=(x,y,w,h,c,r=0)=>{
      g.fillStyle=c;
      g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
    };
    const gradient=g.createLinearGradient(40,20,930,610);
    gradient.addColorStop(0,app?'#fdfff9':'#57c3ff');
    gradient.addColorStop(1,app?'#c8f2e6':'#075b88');
    rect(0,0,1024,640,gradient,24);
    if (!app) {
      for(let i=0;i<4;i++)rect(104+159*(i%2),123+159*Math.floor(i/2),144,144,'#eaffff');
      rect(532,50,424,446,'#e1fcff',18);
      rect(532,50,424,64,'#0f556d',12);
      for(let i=0;i<3;i++){
        const y=i*120+155;
        rect(570,y,74,74,['#2485cb','#089c83','#f59f32'][i],10);
        rect(678,y+8,[217,169,200][i],20,'#346376',10);
        rect(678,y+46,[143,193,114][i],12,'#80a8b6',6);
      }
      rect(0,548,1024,90,'#0d3449',14);
      for(let i=0;i<6;i++)rect(30+75*i,568,48,48,['#fff','#5bcfba','#ffa833','#5097ac','#f4fffe','#4c9bdf'][i],10);
      rect(874,588,104,14,'#ebfff5',6);
    } else {
      rect(0,0,1024,96,'#0b3533',14);
      ['#ff6a31','#ffcc51','#73e6ba'].forEach((c,i)=>rect(38+i*55,34,32,32,c,16));
      rect(372,34,304,32,'#47736f',10);
      rect(32,134,196,464,'#8fd3c1',16);
      for(let i=0;i<5;i++)rect(64,188+i*81,130-i*10,23,i?'#498d83':'#06493d',10);
      for(let i=0;i<5;i++)rect(280,166+i*100,686,4,'#8cbeae');
      const chart=[[276,499],[361,410],[436,457],[588,290],[680,354],[768,214],[844,302],[949,171]];
      g.beginPath();
      for(const [x,y] of chart)g.lineTo(x,y);
      g.strokeStyle='#006955';g.lineWidth=23;g.lineJoin='round';g.stroke();
      g.lineTo(949,565);g.lineTo(276,565);
      const fade=g.createLinearGradient(0,180,0,590);
      fade.addColorStop(0,'#00a774');fade.addColorStop(1,'#5bd6a224');
      g.fillStyle=fade;g.fill();
      rect(908,130,82,82,'#ffffff',41);rect(918,140,62,62,'#f25a14',31);
    }
  });
}

function hardware(scene) {
  const layers=[0,155,298,429].map(y=>{
    const group=new T.Group();
    group.position.y=y;group.userData.base=y;
    scene.add(group);return group;
  });
  const [host,gpu,vm,app]=layers;
  const fans=[];
  // Batch the static pieces that share a finish. Only the two rotors move.
  const batches=new Map();
  const finish=(color,metalness=.58,roughness=.25)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const silver=finish(0xbae4df,.84,.23),bright=finish(0xebf5f3,.89,.16);
  const dark=finish(0x11292f,.68,.32),steel=finish(0x3a6367,.82,.25);
  const gold=finish(0xe9962e,.78,.26),black=finish(0x07171c,.18,.35);
  const board=finish(0x0b7056,.42,.27),mint=finish(0x74c4aa,.47,.26);
  const bladeFinish=finish(0x618386,.81,.25);
  function add(group,material,geometry,x,y,z) {
    if(geometry.index)geometry=geometry.toNonIndexed();
    geometry.translate(x,y,z);
    if(!batches.has(group))batches.set(group,new Map());
    const batch=batches.get(group);
    if(!batch.has(material))batch.set(material,[]);
    batch.get(material).push(geometry);
  }
  function box(group,mat,x,y,z,w,h,d,r=0) {
    const shape=r?new T.RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d);
    add(group,mat,shape,x,y,z);
  }
  function disc(group,mat,x,y,z,r,h,n=28) {
    add(group,mat,new T.CylinderGeometry(r,r,h,n),x,y,z);
  }
  function ring(group,mat,x,y,z,r,t) {
    const geo=new T.TorusGeometry(r,t,10,64);
    geo.rotateX(-Math.PI/2);
    add(group,mat,geo,x,y,z);
  }
  function print(group,mat,w,h,height) {
    const geo=new T.PlaneGeometry(w,h);
    geo.rotateX(-Math.PI/2);add(group,mat,geo,0,height,0);
  }
  box(host,board,0,-4,0,362,8,256,3);
  box(host,gold,0,-4,0,362.2,1.4,256.2);
  const map=texture(g=>{
    g.fillStyle='#126950';g.fillRect(0,0,1024,640);
    for(let i=0;i<14;i++){
      g.strokeStyle=i%4?'#50ac88':'#ccbc72';g.lineWidth=3;
      g.beginPath();g.moveTo(27,453+i*12);g.lineTo(147+i*10,453+i*12);
      g.lineTo(257+i*10,343+i*12);g.lineTo(552+i*10,343+i*12);
      g.lineTo(681+i*10,214+i*12);g.lineTo(681+i*10,52);g.stroke();
      g.beginPath();g.moveTo(712+i*16,600);g.lineTo(712+i*16,500-i*9);
      g.lineTo(826+i*13,390-i*9);g.lineTo(826+i*13,30);g.stroke();
      g.fillStyle='#f7ce79';g.fillRect(23,450+i*12,7,7);
    }
  });
  print(host,new T.MeshStandardMaterial({map,roughness:.36,metalness:.38}),356,250,.15);
  for(const x of [-170,170])for(const z of [-117,117]){
    disc(host,gold,x,1,z,6.2,1);disc(host,black,x,1.6,z,3.7,1);
  }
  for(let i=0;i<4;i++) {
    const x=-139+i*43;
    box(host,silver,x,11,-99,39,22,32,1.8);
    for(let j=0;j<2;j++)box(host,black,x,6+j*10,-82.5,29,5,1.6);
  }
  // CPU contact plate, fin stack, VRM and six radial capacitors.
  box(host,dark,-88,4,-3,113,8,98,3);
  box(host,steel,-88,9,-3,105,5,93,2);
  for(let i=0;i<14;i++)box(host,silver,-132+i*6.7,22,-3,2.9,24,76);
  for(let i=0;i<6;i++){
    const z=-44+i*17;
    disc(host,dark,-13,6,z,7,12);disc(host,silver,-13,12,z,6.6,2);
    box(host,steel,-13,13.1,z,7,.4,1.2);
  }
  for(let i=0;i<3;i++){
    box(host,steel,18+i*25,6,-72,20,12,19,1.5);
    box(host,black,105+i*20,7,-52,12,14,118,2);
    box(host,mint,105+i*20,14,-52,6,2,107);
  }
  for(let i=0;i<2;i++){
    box(host,silver,-30,4,63+i*27,164,8,13,1);
    box(host,black,-36,8,63+i*27,143,1,5);
  }
  for(const [x,z,w] of [[92,59,48],[33,-10,36]]){
    box(host,black,x,3,z,w,6,w,2);
    box(host,steel,x,6,z,w*.65,1,w*.65,1);
    for(let i=-4;i<=4;i++)for(const side of [-1,1])box(host,gold,x+i*w/10,2,z+side*w/2,2,2,8);
  }
  for(let i=0;i<19;i++)box(host,gold,-75+i*7,1,120,5,1.5,13);

  box(gpu,board,0,0,0,335,4,147,1.7);
  box(gpu,board,-43,0,80,188,3,24);
  for(let i=0;i<36;i++)if(i!==28)box(gpu,gold,-133+i*5,1.8,83,4,1,17);
  box(gpu,black,0,12,0,332,19,139);
  for(let i=0;i<59;i++)box(gpu,steel,-162+i*5.6,13,0,2.2,20,149);
  for(let i=0;i<22;i++)box(gpu,steel,167,13,-64+i*6,10,19,2);
  // Narrow metallic rail and a copper accent on each side of the fan shroud.
  for(const side of [-1,1]){
    const rail=new T.BoxGeometry(49,2.2,6);
    rail.rotateY(-.86);
    add(gpu,silver,rail,side*21,34,side*51);
    const copperRail=new T.BoxGeometry(34,2,3.5);
    copperRail.rotateY(-.86);
    add(gpu,gold,copperRail,side*14,34,side*59);
  }
  box(gpu,silver,-174,17,0,6,41,177,2);
  box(gpu,bright,-180,37,-78,18,3,22,1);
  for(let i=0;i<11;i++)for(let j=0;j<2;j++)box(gpu,dark,-171,10+j*9,-71+i*14,1,4,9);
  box(gpu,steel,0,24,0,344,8,157,4);
  box(gpu,dark,0,29,0,341,7,152,3);
  box(gpu,gold,40,28,77,123,2.5,2.5,1);
  for(const x of [-159,159])for(const z of [-64,64]){
    disc(gpu,silver,x,33,z,4,1.5);box(gpu,black,x,34,z,5,.8,1.6);
  }
  const blade=new T.Shape();
  blade.moveTo(-3,14);blade.bezierCurveTo(-13,34,-6,48,10,58);
  blade.lineTo(25,52);blade.bezierCurveTo(10,45,2,35,4,14);blade.closePath();
  const bladeMesh=new T.ExtrudeGeometry(blade,{depth:1.9,bevelThickness:.85,bevelSize:.75,bevelSegments:2,curveSegments:9});
  bladeMesh.rotateX(-Math.PI/2);
  // Camber each blade along its chord. The change of normal makes the
  // studio reflection travel across the rotor as it turns.
  const vertices=bladeMesh.getAttribute('position');
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),z=vertices.getZ(i);
    const middle=(z+30)**2*.017-1;
    vertices.setY(i,vertices.getY(i)+(x-middle)*.31);
  }
  // Keep the rounded bevels while bending the normals along the blade.
  const normals=bladeMesh.getAttribute('normal');
  for(let i=0;i<normals.count;i++) {
    const ny=normals.getY(i);
    normals.setXYZ(i,normals.getX(i)-.31*ny,ny,normals.getZ(i)+.01054*(vertices.getZ(i)+30)*ny);
  }
  bladeMesh.normalizeNormals();
  for(const x of [-81,81]){
    disc(gpu,black,x,33,0,66,1,64);
    ring(gpu,silver,x,35,0,67,2);
    ring(gpu,steel,x,35,0,62,2.6);
    const rotor=new T.Group();rotor.position.set(x,38,0);gpu.add(rotor);fans.push(rotor);
    for(let i=0;i<9;i++)add(rotor,bladeFinish,bladeMesh.clone().rotateY(i*2*Math.PI/9),0,0,0);
    disc(gpu,dark,x,39,0,19,11);ring(gpu,bright,x,44,0,16,1.1);
    disc(gpu,gold,x,44,0,7,2);
  }
  // Desktop and application printed on separate glossy acrylic panes.
  for(const panel of [vm,app]) {
    const upper=panel===app, w=upper?242:282, d=upper?144:168;
    const glass=new T.MeshPhysicalMaterial({
      color:upper?0x53b59e:0x2486b1,roughness:.09,metalness:.54,
      transparent:true,opacity:.7,clearcoat:1,clearcoatRoughness:.09,depthWrite:false
    });
    box(panel,glass,0,-1,0,w+18,15,d+18,6);
    box(panel,upper?mint:silver,0,-2,0,w+13,3,d+13,1.5);
    const surface=new T.MeshPhysicalMaterial({map:screen(upper),roughness:.33,metalness:.02,
      emissive:0x383838,clearcoat:1,clearcoatRoughness:.15});
    surface.emissiveMap=surface.map;
    surface.color.set(0xc8c8c8);
    box(panel,upper?dark:steel,0,2,0,w+5,10,d+5,4);
    print(panel,surface,w,d,7.2);
  }
  for(const [group,mats] of batches)for(const [mat,parts] of mats){
    const mesh=new T.Mesh(parts.length===1?parts[0]:T.mergeGeometries(parts),mat);
    mesh.castShadow=group!==vm&&group!==app;mesh.receiveShadow=group===host||group===gpu;
    group.add(mesh);
  }
  return {layers,fans};
}

// Orthographic projection keeps the layers legible at all azimuths.
export function createViewer(canvas,context,onPick) {
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-320,320,285,-285,1,2500);
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new T.RoomEnvironment(), lighting=pmrem.fromScene(room,.045);
  room.dispose(); pmrem.dispose();
  scene.environment=lighting.texture;
  scene.environmentIntensity=.68;
  const key=new T.DirectionalLight(0xfff6db,1.58);
  key.position.set(-280,780,310);
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-290,right:290,bottom:-290,top:290,near:120,far:1440});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias=.27;key.shadow.bias=-.00025;
  key.shadow.radius=4;
  const rim=new T.DirectionalLight(0xc8ecff,1.22);
  rim.position.set(320,330,-270);
  scene.add(key,rim,new T.HemisphereLight(0xdff5ff,0x73958c,.33));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const shade=texture(g=>{
    g.filter='blur(46px)';g.fillStyle='rgba(0,44,32,.4)';
    g.fillRect(165,102,663,406);
  });
  const floor=new T.Mesh(new T.PlaneGeometry(535,386),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}));
  floor.rotation.x=-Math.PI*.5;floor.position.set(16,-19,5);
  scene.add(floor);
  const {layers,fans}=hardware(scene);
  for(const x of [-110,110]) for(const z of [-64,64]){
    const geo=new T.BufferGeometry().setFromPoints([new T.Vector3(x,0,z),new T.Vector3(x,429,z)]);
    const guide=new T.Line(geo,new T.LineDashedMaterial({
      color:0x33806c,transparent:true,opacity:.48,dashSize:5,gapSize:6
    }));
    guide.computeLineDistances();scene.add(guide);
  }
  // Screen-space labels stay sharp without having to texture-map type to the mesh.
  const wrapper=document.createElement('div'),overlay=document.createElement('canvas');
  wrapper.style.position='relative';
  canvas.before(wrapper);
  wrapper.append(canvas,overlay);
  overlay.setAttribute('aria-hidden','true');
  overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const g=overlay.getContext('2d');
  const {sin,cos,PI,min,max,abs}=Math;
  const defaultYaw=.56,defaultPitch=.485;
  let yaw=defaultYaw,pitch=defaultPitch,target=defaultYaw,elevation=defaultPitch;
  let selected=1,hot=-1,width=0,height=0,frame=0,last=0,visible=true,drag=null,spin=0;
  const power=[0,1,0,0],hits=[];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ray=new T.Raycaster();
  const point=new T.Vector3();
  const size=[[181,128,0],[171,77,32],[145,86,6],[125,75,6]];

  function paint() {
    const sw=overlay.width,sh=overlay.height;
    const scale=min(sw/640,sh/570);
    // Leave room for the corners of the bottom board at the steepest view.
    const fit=1.067;
    const targetY=195;
    const radius=920*cos(pitch);
    camera.position.set(radius*sin(yaw),targetY+920*sin(pitch),radius*cos(yaw));
    camera.lookAt(0,targetY,0);
    camera.left=-sw*fit/(2*scale);camera.right=-camera.left;
    camera.top=sh*fit/(2*scale);camera.bottom=-camera.top;
    camera.updateProjectionMatrix();
    layers.forEach((layer,i)=>{
      layer.position.y=layer.userData.base+power[i]*6;
    });
    renderer.render(scene,camera);
    // Project anchors on the outside edges into the annotation plane.
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sw,sh);
    g.setTransform(scale,0,0,scale,sw/2,sh/2);
    hits.length=0;
    const ratio=min(1.83,max(1,507/width));
    const font=18*ratio;
    for(let i=0;i<4;i++){
      const [w,d,h]=size[i];
      const right=i%2===1,dir=right?1:-1;
      // Ease each anchor from corner to corner across a face when the
      // camera crosses a principal axis instead of jumping across it.
      const x=w*dir*Math.tanh(7*cos(yaw)), z=-d*dir*Math.tanh(7*sin(yaw));
      point.set(x,layers[i].position.y+h,z).project(camera);
      const u=point.x*sw/2/scale, v=-point.y*sh/2/scale;
      const active=i===selected;
      const anchor=dir*310, level=[219,63,-119,-213][i];
      const label=['Host','GPU','Hyper-V','App'][i];
      g.font=(active?'700 ':'600 ')+font+'px "Segoe UI", sans-serif';
      g.textAlign=right?'right':'left';
      const end=anchor-dir*g.measureText(label).width;
      g.beginPath();g.moveTo(u,v);g.lineTo(end,level);g.lineTo(anchor,level);
      g.strokeStyle=active?'#d44e22':hot===i?'#00785c':'#568079';
      g.lineWidth=ratio*(active?2.25:1.25);g.stroke();
      g.fillStyle=active?'#a5370f':'#234a42';
      g.fillText(label,anchor,level-ratio*7);
      const dot=(r,color)=>{
        g.beginPath();g.arc(u,v,r*ratio,0,PI*2);g.fillStyle=color;g.fill();
      };
      if(active||hot===i)dot(13+power[i]*1.4,active?'#ff813c42':'#67cea762');
      dot(active?8:5,'#f6faf6');dot(active?6:3.35,active?'#ef531d':'#113b36');
      hits.push({x:min(anchor,end)-10,w:abs(end-anchor)+20,y:level-font-16*ratio,h:font+28*ratio,u,v,r:16*ratio});
    }
  }
  function pick(e) {
    const bounds=canvas.getBoundingClientRect();
    const x=(e.clientX-bounds.left)/bounds.width*2-1,y=(e.clientY-bounds.top)/bounds.height*2-1;
    const scale=min(width/640,height/570);
    const a=x*width/(2*scale), b=y*height/(2*scale);
    for (let i=0;i<hits.length;i++) {
      const h=hits[i];
      if((a>h.x&&a<h.x+h.w&&b>h.y&&b<h.y+h.h)||Math.hypot(a-h.u,b-h.v)<h.r)return i;
    }
    ray.setFromCamera({x,y:-y},camera);
    let obj=ray.intersectObjects(layers,true)[0]?.object;
    while(obj&&obj.parent!==scene)obj=obj.parent;
    return layers.indexOf(obj);
  }
  function tick(t) {
    frame=0;
    if(!visible||!width||!height)return;
    const dt=min(65,max(1,t-last));
    last=t;
    const speed=reduced.matches?1:1-Math.exp(-dt/81);
    let moving=false;
    function step(x,y) {
      if(speed===1||abs(x-y)<.00045)return y;
      moving=true;
      return x+(y-x)*speed;
    }
    yaw=step(yaw,target);pitch=step(pitch,elevation);
    power.forEach((v,i)=>{
      power[i]=step(v,Number(i===selected));
      if(power[i]!==v)renderer.shadowMap.needsUpdate=true;
    });
    if(spin>0&&!reduced.matches){
      for(const rotor of fans)rotor.rotation.y+=dt*.0028*min(1,spin/600);
      moving=true;spin=max(0,spin-dt);
    }
    paint();
    if(moving)frame=requestAnimationFrame(tick);
  }
  function request() {
    if(!visible){
      const bounds=canvas.getBoundingClientRect();
      visible=bounds.top<innerHeight&&bounds.bottom>0&&bounds.right>0&&bounds.left<innerWidth;
    }
    if(!frame&&visible){
      last=performance.now()-8;
      frame=requestAnimationFrame(tick);
    }
  }
  function reset() {
    target=defaultYaw;elevation=defaultPitch;
    // Use the short way back even when the user has spun through many turns.
    yaw-=2*PI*Math.round((yaw-target)/(2*PI));request();
  }
  function select(i) {
    if(!Number.isInteger(i)||i<0||i>3)return;
    selected=i;spin=i===1?1450:0;request();
  }
  select.webgl=true;
  select.rotate=degrees=>{target+=degrees*PI/180;request()};
  select.reset=reset;
  canvas.style.cursor='grab';
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,layer:pick(e),yaw,pitch,moved:false};
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId){
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.hypot(dx,dy)<7)return;
      drag.moved=true;
      hot=-1;canvas.style.cursor='grabbing';
      target=drag.yaw-5.2*dx/width;
      elevation=max(.32,min(.59,drag.pitch+.62*dy/height));
      // Follow the hand exactly. No automatic orbit or momentum.
      yaw=target;pitch=elevation;
      request();
    }else if(!drag&&e.pointerType!=='touch'){
      const i=pick(e);
      canvas.style.cursor=i<0?'grab':'pointer';
      if(i!==hot){hot=i;if(i===1)spin=1150;request()}
    }
  });
  canvas.addEventListener('pointerup',e=>{
    if(drag?.id!==e.pointerId)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7&&drag.layer>=0&&drag.layer===pick(e))onPick?.(drag.layer);
    drag=null;canvas.style.cursor='grab';
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;canvas.style.cursor='grab'});
  canvas.addEventListener('pointerleave',()=>{hot=-1;request()});
  reduced.addEventListener('change',()=>{spin=0;request()});
  new ResizeObserver(([{contentRect:r}])=>{
    width=r.width;height=r.height;
    if(!width||!height)return;
    const dpr=min(max(devicePixelRatio||1,1.45),2.2);
    overlay.width=Math.round(width*dpr);overlay.height=Math.round(height*dpr);
    renderer.setSize(overlay.width,overlay.height,false);
    request();
  }).observe(canvas);
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{
    // An initial anchor jump can queue both an exit and an entry while
    // the GPU compiles shaders. Only the newest visibility state applies.
    visible=entries.at(-1).isIntersecting;
    if(visible)request();
    else {cancelAnimationFrame(frame);frame=0;spin=0}
  }).observe(canvas);
  canvas.addEventListener('webglcontextrestored',()=>{renderer.shadowMap.needsUpdate=true;request()});
  return select;
}

/* ===== Los Liberty interiors: 16 shop types + apartment, brownstone, tower lobby, office ===== */
const INT=(()=>{
const TX={};
function ct(k,w,h,f,rep){if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return TX[k]=t;}
function rt(t,rx,ry){const c=t.clone();c.needsUpdate=true;c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);return c;}
const MC={};function m(k,o){return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(o));}
const C=(c,r,mt)=>m('c'+c+'_'+(r||.6)+'_'+(mt||0),{color:c,roughness:r==null?.6:r,metalness:mt||0});
const steel=()=>C(0xc8ced4,.25,.9),chrome=()=>C(0xe8ecef,.1,1),black=()=>C(0x18191b,.5,.2),white=()=>C(0xf2f2ee,.5),glass=()=>m('glass',{color:0xcfe6ee,roughness:.05,metalness:.1,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
const glow=(c,i)=>m('gl'+c+'_'+(i||1),{color:c,emissive:c,emissiveIntensity:i||1});
function box(g,w,h,d,mat,x,y,z,ry,rx){const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);e.position.set(x,y,z);if(ry)e.rotation.y=ry;if(rx)e.rotation.x=rx;g.add(e);return e;}
function cyl(g,r1,r2,h,mat,x,y,z,seg,rx,rz){const e=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||16),mat);e.position.set(x,y,z);if(rx)e.rotation.x=rx;if(rz)e.rotation.z=rz;g.add(e);return e;}
function txt(lines,o){o=o||{};const k='t'+lines.join('|')+JSON.stringify(o);return ct(k,o.w||512,o.h||256,(x,w,h)=>{x.fillStyle=o.bg||'#111';x.fillRect(0,0,w,h);if(o.border){x.strokeStyle=o.border;x.lineWidth=8;x.strokeRect(6,6,w-12,h-12);}
  x.fillStyle=o.fg||'#fff';x.textAlign=o.align||'center';x.textBaseline='middle';const n=lines.length;lines.forEach((l,i)=>{const big=i===0&&o.title;x.font=(big?'bold ':'')+(big?(o.tsize||Math.min(80,h/(n+.5))):(o.size||Math.min(44,h/(n+1.2))))+'px '+(o.font||'Arial');x.fillText(l,o.align==='left'?24:w/2,h*(i+.75)/(n+.5));});});}
function panel(g,tex,w,h,x,y,z,ry,em){const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.6,emissive:em?0xffffff:0,emissiveMap:em?tex:null,emissiveIntensity:em||0}));e.position.set(x,y,z);e.rotation.y=ry||0;g.add(e);return e;}
/* floors / walls */
const FT={
 checker:(a,b)=>ct('chk'+a+b,128,128,(x,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*64,j*64,64,64);}},true),
 tile:(a,gr)=>ct('tl'+a,128,128,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.05+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}x.fillStyle=gr||'rgba(0,0,0,.18)';x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);},true),
 wood:(a)=>ct('wd'+a,256,256,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let j=0;j<8;j++){x.fillStyle='rgba(0,0,0,'+(.05+Math.random()*.12)+')';x.fillRect(0,j*32,w,32);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,j*32,w,2);x.fillRect((j*97)%w,j*32,2,32);for(let i=0;i<30;i++){x.fillStyle='rgba(60,30,10,.12)';x.fillRect(Math.random()*w,j*32+Math.random()*30,20+Math.random()*40,1);}}},true),
 concrete:()=>ct('conc',256,256,(x,w,h)=>{x.fillStyle='#8d8a85';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){x.fillStyle='rgba('+(Math.random()<.5?0:255)+','+(Math.random()<.5?0:255)+',255,'+Math.random()*.04+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}},true),
 carpet:(a)=>ct('cp'+a,128,128,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.12+')';x.fillRect(Math.random()*w,Math.random()*h,1,1);}},true),
 marble:(a,v)=>ct('mb'+a,256,256,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.strokeStyle=v||'rgba(80,80,90,.25)';for(let i=0;i<14;i++){x.lineWidth=Math.random()*2+.5;x.beginPath();let px=Math.random()*w,py=0;x.moveTo(px,py);while(py<h){px+=(Math.random()-.5)*40;py+=20;x.lineTo(px,py);}x.stroke();}x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);},true),
 brick:()=>ct('ibr',256,256,(x,w,h)=>{x.fillStyle='#9a4f36';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){for(let xx=(y/16)%2*24;xx<w+48;xx+=48){x.fillStyle=`rgb(${130+Math.random()*40|0},${60+Math.random()*25|0},${42+Math.random()*20|0})`;x.fillRect(xx+2,y+2,44,12);}}},true),
 subway:()=>ct('sub',128,128,(x,w,h)=>{x.fillStyle='#f4f4f0';x.fillRect(0,0,w,h);x.fillStyle='#cfcfc8';for(let y=0;y<h;y+=16){x.fillRect(0,y,w,2);for(let xx=(y/16)%2*16;xx<w;xx+=32)x.fillRect(xx,y,2,16);}},true),
 wallpaper:(a,b)=>ct('wp'+a,128,128,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=0;i<w;i+=32){x.fillRect(i,0,8,h);}},true),
 pegboard:()=>ct('peg',128,128,(x,w,h)=>{x.fillStyle='#c79e6a';x.fillRect(0,0,w,h);x.fillStyle='#5a3e22';for(let i=8;i<w;i+=16)for(let j=8;j<h;j+=16){x.beginPath();x.arc(i,j,2,0,7);x.fill();}},true),
};
const tm=(k,t,rx,ry,r)=>m(k+rx+'_'+ry,{map:rt(t,rx,ry),roughness:r==null?.7:r});
/* merged colourful products */
function Batch(){this.g=[];}
Batch.prototype.add=function(geo,color,x,y,z,ry,rx,rz,s){let g=geo.index?geo.toNonIndexed():geo.clone();const mm=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(s||1,s||1,s||1));g.applyMatrix4(mm);
  const c=new THREE.Color(color).convertSRGBToLinear(),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}g.setAttribute('color',new THREE.BufferAttribute(a,3));if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));this.g.push(g);};
Batch.prototype.mesh=function(rough){if(!this.g.length)return new THREE.Group();return new THREE.Mesh(THREE.BufferGeometryUtils.mergeBufferGeometries(this.g),new THREE.MeshStandardMaterial({vertexColors:true,roughness:rough==null?.5:rough,metalness:.05}));};
const GB={};const gb=(k,f)=>GB[k]||(GB[k]=f());
const PAL=['#e63946','#f1c40f','#2a9d8f','#264653','#e76f51','#ffffff','#3a86ff','#8338ec','#ff006e','#06d6a0','#fb8500','#8d99ae','#a7c957','#6a4c93'];
let SEED=1;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647;};const pick=a=>a[Math.floor(rnd()*a.length)];
/* products on a shelf level */
function fillLevel(B,x0,x1,y,z,depth,kind,pal){let x=x0;pal=pal||PAL;while(x<x1-.08){const c=pick(pal);
  if(kind==='bottle'){const r=.04+rnd()*.02,h=.22+rnd()*.12;const g=new THREE.CylinderGeometry(r,r,h,8);B.add(g,c,x+r,y+h/2,z);B.add(new THREE.CylinderGeometry(r*.35,r*.6,h*.35,6),c,x+r,y+h+h*.17,z);x+=r*2+.02;}
  else if(kind==='can'){const r=.035;B.add(gb('can',()=>new THREE.CylinderGeometry(.035,.035,.12,8)),c,x+r,y+.06,z);B.add(gb('can',()=>null),c,x+r,y+.18,z);x+=.075;}
  else if(kind==='tiny'){B.add(gb('tiny',()=>new THREE.CylinderGeometry(.015,.015,.07,6)),c,x+.015,y+.035,z);x+=.035;}
  else if(kind==='bag'){const w=.18+rnd()*.06,h=.25+rnd()*.1;B.add(new THREE.BoxGeometry(w,h,.08),c,x+w/2,y+h/2,z,0,-.1);x+=w+.02;}
  else{const w=.12+rnd()*.14,h=.12+rnd()*.22,d=Math.min(depth,.1+rnd()*.15);B.add(new THREE.BoxGeometry(w,h,d),c,x+w/2,y+h/2,z);if(rnd()<.6)B.add(new THREE.BoxGeometry(w,h,d),c,x+w/2,y+h/2,z-d-.01);x+=w+.015;}}}
/* shelf unit along x (len), centre (x,z); sides: [1] faces +z, [-1] faces -z, [1,-1] aisle gondola */
function shelf(g,B,x,z,len,H,levels,sides,kind,pal,ry){const s=new THREE.Group();const d=sides.length>1?1.0:.5;box(s,len,.08,d,C(0xdde1e4,.5,.3),0,.12,0);
  for(const ex of [-len/2,len/2])box(s,.05,H,d,C(0xb9bfc5,.4,.6),ex,H/2,0);if(sides.length>1)box(s,len,H,.03,C(0xdde1e4,.5,.3),0,H/2,0);else box(s,len,H,.03,C(0xdde1e4,.5,.3),0,H/2,-d/2*sides[0]);
  const SB=new Batch();for(let l=0;l<levels;l++){const y=.16+l*(H-.25)/levels;box(s,len,.03,d,C(0xe9ecee,.4,.3),0,y,0);for(const sd of sides){fillLevel(SB,-len/2+.04,len/2-.04,y+.015,sd*d*.3,d*.45,kind,pal);}
    for(const sd of sides)box(s,len,.04,.01,C(0xffd400,.5),0,y,sd*d/2);}
  s.add(SB.mesh());s.position.set(x,0,z);s.rotation.y=ry||0;g.add(s);return s;}
/* glass-door fridge wall along x */
function fridges(g,x,z,len,ry,kind){const f=new THREE.Group();const n=Math.max(1,Math.round(len/.9)),w=len/n;box(f,len,2.3,.8,C(0x2b2e33,.5,.4),0,1.15,0);box(f,len,.3,.8,glow(0xf0f6ff,.6),0,2.45,-0);
  const SB=new Batch();for(let i=0;i<n;i++){const cx=-len/2+w*(i+.5);for(let l=0;l<5;l++){const y=.2+l*.4;box(f,w-.06,.02,.6,glass(),cx,y,.05);fillLevel(SB,cx-w/2+.06,cx+w/2-.06,y+.01,.15,.5,kind||(l<2?'bottle':'can'));}
    box(f,w-.04,2.1,.03,glass(),cx,1.15,.41);box(f,.04,2.1,.05,C(0x9ca3aa,.3,.8),cx-w/2+.02,1.15,.41);box(f,.03,.6,.06,chrome(),cx+w/2-.12,1.15,.45);}
  const lit=new THREE.Mesh(new THREE.PlaneGeometry(len-.1,2.0),glow(0xe8f4ff,.5));lit.position.set(0,1.15,-.38);f.add(lit);f.add(SB.mesh(.3));f.position.set(x,0,z);f.rotation.y=ry||0;g.add(f);return f;}
function counter(g,x,z,len,ry,front,top,dep){const c=new THREE.Group();box(c,len,1.0,dep||.7,front||C(0x3b3f45,.6),0,.5,0);box(c,len+.06,.05,(dep||.7)+.08,top||C(0x1d1f22,.25,.3),0,1.02,0);c.position.set(x,0,z);c.rotation.y=ry||0;g.add(c);return c;}
function register(g,x,y,z,ry){const r=new THREE.Group();box(r,.4,.1,.35,black(),0,.05,0);const s=box(r,.32,.22,.03,m('regS',{color:0x223,emissive:0x3a7bd5,emissiveIntensity:.8}),0,.28,-.05);s.rotation.x=-.3;box(r,.04,.2,.04,black(),0,.15,-.05);r.position.set(x,y,z);r.rotation.y=ry||0;g.add(r);}
function chair(g,x,z,ry,col,bar){const c=new THREE.Group();const h=bar?.75:.45;box(c,.42,.05,.42,C(col,.6),0,h,0);if(!bar)box(c,.42,.45,.04,C(col,.6),0,h+.24,-.19);for(const a of [-.18,.18])for(const b of [-.18,.18])box(c,.03,h,.03,steel(),a,h/2,b);c.position.set(x,0,z);c.rotation.y=ry||0;g.add(c);return c;}
function stool(g,x,z,col){cyl(g,.2,.2,.07,C(col,.5),x,.75,z,16);cyl(g,.03,.03,.72,chrome(),x,.37,z,8);cyl(g,.2,.22,.03,chrome(),x,.02,z,16);}
function table(g,x,z,w,d,h,top,round){if(round){cyl(g,w/2,w/2,.04,top,x,h,z,24);}else box(g,w,.04,d,top,x,h,z);cyl(g,.04,.04,h,black(),x,h/2,z,8);cyl(g,.25,.25,.03,black(),x,.015,z,16);}
function plant(g,x,z,s){s=s||1;cyl(g,.18*s,.14*s,.35*s,C(0xc8b8a0,.8),x,.175*s,z,12);for(let i=0;i<7;i++){const a=i/7*6.28;const l=new THREE.Mesh(gb('leaf',()=>new THREE.SphereGeometry(.18,8,6)),C(0x3e7d3a,.8));l.scale.set(.6*s,1.6*s,.3*s);l.position.set(x+Math.cos(a)*.12*s,.55*s+rnd()*.2*s,z+Math.sin(a)*.12*s);l.rotation.set(Math.sin(a)*.5,0,Math.cos(a)*.5);g.add(l);}}
function person(g,x,z,ry,shirt,sit){const p=new THREE.Group();const skin=C(0xc68e6a,.7);const by=sit?.45:0;
  if(!sit)for(const s of [-.1,.1])box(p,.13,.85,.15,C(0x2b3240,.8),0,.43,s);else for(const s of [-.1,.1]){box(p,.13,.45,.15,C(0x2b3240,.8),.35,.22,s);box(p,.45,.14,.15,C(0x2b3240,.8),.15,.5,s);}
  box(p,.25,.6,.42,C(shirt,.8),0,by+1.15,0);for(const s of [-.27,.27])box(p,.12,.55,.12,C(shirt,.8),0,by+1.15,s);const hd=new THREE.Mesh(gb('head',()=>new THREE.SphereGeometry(.13,12,10)),skin);hd.position.set(0,by+1.6,0);p.add(hd);
  box(p,.2,.08,.24,C(0x1a1208,.9),-.02,by+1.7,0);p.position.set(x,0,z);p.rotation.y=ry||0;g.add(p);return p;}
function cat(g,x,y,z,ry){const c=new THREE.Group(),f=C(0xd88a3a,.9);const b=new THREE.Mesh(gb('catb',()=>new THREE.SphereGeometry(.15,12,10)),f);b.scale.set(1.6,.9,1);b.position.y=.13;c.add(b);const h=new THREE.Mesh(gb('cath',()=>new THREE.SphereGeometry(.09,12,10)),f);h.position.set(.24,.24,0);c.add(h);
  for(const s of [-.05,.05]){const e=new THREE.Mesh(gb('cate',()=>new THREE.ConeGeometry(.035,.07,4)),f);e.position.set(.24,.33,s);c.add(e);}const t=cyl(c,.02,.025,.3,f,-.3,.15,0,6,0,1.1);c.position.set(x,y,z);c.rotation.y=ry||0;g.add(c);}
/* the room shell: front (z=+D/2) has door + shop window looking at the street */
function room(o){const W=o.W||10,D=o.D||14,H=o.H||3.6,g=new THREE.Group();g.userData={W,D,H};
  const fm=o.floor||tm('fl',FT.tile('#d9d6cf'),W/1,D/1,.5);const f=new THREE.Mesh(new THREE.PlaneGeometry(W,D),fm);f.rotation.x=-Math.PI/2;g.add(f);
  const wm=o.wall||C(0xeeeae2,.9);const cm=o.ceil||C(0xf6f6f4,.9);const c=new THREE.Mesh(new THREE.PlaneGeometry(W,D),cm);c.rotation.x=Math.PI/2;c.position.y=H;g.add(c);
  const wall=(w,h,x,y,z,ry,mat)=>{const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat||wm);e.position.set(x,y,z);e.rotation.y=ry;g.add(e);return e;};
  wall(W,H,0,H/2,-D/2,0,o.backWall);wall(D,H,-W/2,H/2,0,Math.PI/2,o.sideWall);wall(D,H,W/2,H/2,0,-Math.PI/2,o.sideWall2||o.sideWall);
  /* front wall */const dx=W/2-1.4,dw=1.1,fz=D/2,fwm=o.frontWall||C(0x2d3035,.6);
  if(o.window!==false){wall(W,.6,0,.3,fz,Math.PI,fwm);wall(W,H-3,0,(3+H)/2,fz,Math.PI,fwm);const ww=dx-dw/2-(-W/2);const gl=new THREE.Mesh(new THREE.PlaneGeometry(ww-.2,2.4),glass());gl.position.set(-W/2+ww/2,1.8,fz);g.add(gl);
    for(const xx of [-W/2+.05,-W/2+ww/2,dx-dw/2-.05])box(g,.08,2.4,.1,black(),xx,1.8,fz);wall(.6,2.4,dx+dw/2+.3,1.8,fz,Math.PI,fwm);box(g,dw,2.3,.05,glass(),dx,1.15,fz);box(g,dw+.1,.08,.12,black(),dx,2.32,fz);box(g,.04,.5,.04,chrome(),dx-.4,1.1,fz-.06);
    if(o.neon){const n=panel(g,txt([o.neon],{w:256,h:64,bg:'#000',fg:o.neonCol||'#ff3355',size:40}),1.2,.3,-W/2+ww*.75,2.6,fz-.08,Math.PI,1.4);n.material.transparent=true;n.material.blending=THREE.AdditiveBlending;}}
  else{wall(W,H,0,H/2,fz,Math.PI,fwm);}
  /* street outside */const st=ct('street',1024,512,(x,w,h)=>{x.fillStyle='#a9c9e6';x.fillRect(0,0,w,h);x.fillStyle='#8a4a34';x.fillRect(0,40,w,330);const r=()=>Math.random();for(let i=0;i<14;i++)for(let j=0;j<5;j++){x.fillStyle='#e6dccb';x.fillRect(i*76+14,j*64+60,40,46);x.fillStyle=r()<.3?'#f0c070':'#26303a';x.fillRect(i*76+17,j*64+63,34,40);}
    x.fillStyle='#3a3c3f';x.fillRect(0,400,w,112);x.fillStyle='#ddd';for(let i=0;i<w;i+=90)x.fillRect(i,455,50,5);x.fillStyle='#b9b2a6';x.fillRect(0,370,w,30);x.fillStyle='#c8102e';x.fillRect(300,340,120,22);x.fillStyle='#1f6b3a';x.fillRect(620,340,140,22);});
  const sp=new THREE.Mesh(new THREE.PlaneGeometry(40,20),new THREE.MeshBasicMaterial({map:st}));sp.position.set(0,6,fz+14);sp.rotation.y=Math.PI;g.add(sp);const sw=new THREE.Mesh(new THREE.PlaneGeometry(40,14),C(0xb9b2a6,.9));sw.rotation.x=-Math.PI/2;sw.position.set(0,-.02,fz+7);g.add(sw);
  /* lights */const lc=o.light||0xfff4e0;if(o.panels!==false)for(let x=-W/2+2;x<W/2-1;x+=3)for(let z=-D/2+2;z<D/2-1;z+=3){const p=new THREE.Mesh(gb('lp',()=>new THREE.PlaneGeometry(1.2,.6)),glow(lc,1.2));p.rotation.x=Math.PI/2;p.position.set(x,H-.01,z);g.add(p);}
  const hl=new THREE.HemisphereLight(0xffffff,0x887766,.55);g.add(hl);for(const z of [-D/4,D/4]){const pl=new THREE.PointLight(lc,o.lp||.9,Math.max(W,D)*1.6,1.5);pl.position.set(0,H-.4,z);g.add(pl);}
  g.userData.cam={p:[-.3,1.7,D/2-.7],t:[.3,1.15,-D*.3]};return g;}
const R={};
/* 1 BODEGA */
R.bodega=()=>{SEED=11;const g=room({W:9,D:13,floor:tm('bfl',FT.checker('#e8e2d6','#b9b0a0'),18,26,.6),wall:C(0xf0e6c8,.9),neon:'OPEN 24H',neonCol:'#ff3a3a'});const B=new Batch();
  for(const x of [-2.2,.6])shelf(g,B,x,-1.5,1.0,1.6,4,[1,-1],null,null,Math.PI/2);shelf(g,B,-4.2,-1,6,2.0,5,[1],null,null,Math.PI/2);fridges(g,0,-6.1,6.5,0);
  const ct1=counter(g,2.6,3.2,3.2,Math.PI/2,C(0x6b4a30,.7));register(g,2.6,1.05,4.3,-Math.PI/2);
  shelf(g,B,4.15,3.2,3.0,1.6,6,[1],'tiny',['#ffffff','#e63946','#3a86ff','#f1c40f'],-Math.PI/2);
  panel(g,txt(['LOTTO','PLAY TODAY'],{bg:'#e63946',fg:'#fff',title:1,w:256,h:128}),.8,.4,2.2,1.4,4.85,Math.PI);
  box(g,.9,.5,.5,C(0xd8b46a,.8),-.5,1.3,-.6);for(let i=0;i<6;i++)B.add(new THREE.SphereGeometry(.08,8,6),pick(['#f1c40f','#e63946','#a7c957']),-.8+i*.12,1.6,-.6);
  cat(g,2.4,1.05,2.4,1.2);person(g,3.4,3.2,-Math.PI/2,0x2a6a3a);panel(g,txt(['DELI · COFFEE · LOTTO','ATM INSIDE'],{bg:'#1f6b3a',fg:'#f2d14a',title:1,w:1024,h:160}),4,.6,0,3.1,-6.49,0,.4);g.add(B.mesh());return g;};
/* 2 BARBER */
R.barber=()=>{SEED=12;const g=room({W:8,D:12,floor:tm('brfl',FT.checker('#111','#eee'),16,24,.4),wall:C(0x1f2a44,.8),backWall:m('bbw',{map:rt(FT.subway(),8,4),roughness:.4}),neon:'BARBER',neonCol:'#ff4040'});
  for(let i=0;i<3;i++){const z=-3.6+i*2.4;const c=new THREE.Group();box(c,.6,.1,.6,chrome(),0,.05,0);cyl(c,.08,.08,.45,chrome(),0,.3,0,10);box(c,.6,.12,.6,C(0x8b1a1a,.4),0,.6,0);box(c,.12,.8,.6,C(0x8b1a1a,.4),-.3,1.05,0);box(c,.5,.08,.08,chrome(),.1,.85,.32);box(c,.5,.08,.08,chrome(),.1,.85,-.32);box(c,.3,.06,.3,chrome(),.45,.25,0);c.position.set(-2.4,0,z);c.rotation.y=Math.PI;g.add(c);
    box(g,.05,1.4,1.2,m('mirror',{color:0xdfe9ef,roughness:.02,metalness:1}),-3.96,1.75,z);box(g,.5,.08,1.6,white(),-3.75,1.0,z);for(let k=0;k<4;k++)cyl(g,.03,.03,.18,C(pick(PAL),.4),-3.8,1.13,z-.4+k*.25,8);
    person(g,-2.35,z,Math.PI,0xeeeeee,1);person(g,-1.6,z+.5,Math.PI*1.3,0x222222);}
  for(let i=0;i<4;i++)chair(g,3.5,-2+i*.8,-Math.PI/2,0x222222);box(g,.5,.4,.5,C(0x6b4a30,.7),3.5,.2,1.6);for(let i=0;i<3;i++)box(g,.3,.02,.4,C(pick(PAL),.6),3.5,.42+i*.02,1.6);
  const pole=cyl(g,.12,.12,1,m('bpole',{map:ct('bpole',64,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let j=-4;j<12;j++){x.fillStyle=j%2?'#c0392b':'#2a4fa0';x.beginPath();x.moveTo(0,j*12);x.lineTo(64,j*12+28);x.lineTo(64,j*12+34);x.lineTo(0,j*12+6);x.fill();}}),emissive:0x333333}),3.7,1.8,-5.6,16);
  panel(g,txt(['CUTS $25','FADE $30','BEARD $15','KIDS $18'],{bg:'#111',fg:'#fff',w:256,h:320,size:34}),1,1.25,1.5,2.2,-5.99,0);plant(g,3.5,-5.4);return g;};
/* 3 DELI */
R.deli=()=>{SEED=13;const g=room({W:10,D:13,floor:tm('dfl',FT.tile('#e8e4dc'),20,26,.4),wall:m('dwall',{map:rt(FT.subway(),10,4),roughness:.4}),neon:'DELI',neonCol:'#ffd060'});
  const c=new THREE.Group();box(c,7,1.0,.9,C(0xe9e5dc,.5),0,.5,0);box(c,7,.06,.9,C(0x2b2e33,.3),0,1.0,0);const B=new Batch();
  for(let i=0;i<12;i++){const x=-3.2+i*.55;B.add(new THREE.BoxGeometry(.45,.12+rnd()*.06,.35),pick(['#c0392b','#e8a3a3','#f4d35e','#f6e7b4','#a0522d','#e76f51']),x,1.1,.1);}
  const cg=new THREE.Mesh(new THREE.BoxGeometry(7,.55,.05),glass());cg.position.set(0,1.3,.42);cg.rotation.x=-.4;c.add(cg);c.add(B.mesh(.6));c.position.set(0,0,-3);g.add(c);
  box(g,.5,.45,.4,steel(),3.6,1.2,-4.8);cyl(g,.18,.18,.02,chrome(),3.6,1.35,-4.6,20,Math.PI/2);
  panel(g,txt(['SANDWICHES','Pastrami on Rye  12.50','Turkey Club  10.00','Italian Hero  11.50','Chopped Cheese  9.00','Bagel & Lox  8.50'],{bg:'#14202c',fg:'#f2e2b8',title:1,w:1024,h:512,size:44,tsize:70}),5,2.4,0,2.5,-6.49,0,.35);
  fridges(g,-4.6,1,4,Math.PI/2);for(let i=0;i<4;i++){stool(g,2+i*.8,5.6,0xb33a3a);}box(g,4,.05,.45,C(0x6b4a30,.5),3.2,1.05,6.15);
  person(g,1,-4,0,0xffffff);person(g,-1.6,-4,0,0xffffff);return g;};
/* 4 24/7 MART */
R.mart=()=>{SEED=14;const g=room({W:12,D:14,floor:tm('mfl',FT.tile('#e9eaec'),24,28,.3),wall:C(0xffffff,.8),backWall:C(0xc0392b,.8),neon:'OPEN',neonCol:'#ff3355',lp:1.2});const B=new Batch();
  for(const x of [-3.2,-.8,1.6])shelf(g,B,x,-1.4,6,1.7,4,[1,-1],x>0?'bag':null,null,Math.PI/2);fridges(g,-1,-6.6,9,0);fridges(g,-5.6,-1,6,Math.PI/2);
  counter(g,3.8,4.0,3,0,C(0xc0392b,.6));register(g,3.4,1.05,4.0,Math.PI);register(g,4.4,1.05,4.0,Math.PI);
  const sl=new THREE.Group();box(sl,1.0,1.1,.6,steel(),0,1.55,0);for(const s of [-.25,.25]){cyl(sl,.2,.2,.6,m('slush'+s,{color:s<0?0x3a86ff:0xe63946,roughness:.1,transparent:true,opacity:.85}),s,1.4,.05,16);}box(sl,1.0,1.0,.6,C(0xc0392b,.6),0,.5,0);sl.position.set(5.4,0,0);sl.rotation.y=-Math.PI/2;g.add(sl);
  box(g,2.2,.9,.6,C(0x5a3b2a,.6),5.6,.45,-3);box(g,.8,.6,.4,black(),5.6,1.2,-3.2);box(g,.5,1.6,.6,C(0x2b6cb0,.5),-5.6,.8,5);panel(g,txt(['ATM'],{bg:'#2b6cb0',fg:'#fff',w:128,h:64}),.4,.2,-5.29,1.4,5,Math.PI/2,.6);
  panel(g,txt(['24/7 MART'],{bg:'#c0392b',fg:'#fff',w:512,h:96}),4,.6,-1,3.1,-6.99,0,.6);person(g,3.8,4.7,Math.PI,0xc0392b);g.add(B.mesh());return g;};
/* 5 LAUNDRY */
R.laundry=()=>{SEED=15;const g=room({W:9,D:14,floor:tm('lfl',FT.tile('#cfe3ee'),18,28,.4),wall:C(0xe8f1f6,.8),neon:'WASH',neonCol:'#3aa0ff'});
  const wash=(x,z,y,ry,stack)=>{const w=new THREE.Group();box(w,.68,.85,.7,white(),0,.42,0);cyl(w,.24,.24,.04,m('drum',{color:0x9fb3c2,roughness:.05,metalness:.6}),0,.45,.36,24,Math.PI/2);const ring=new THREE.Mesh(gb('ring',()=>new THREE.TorusGeometry(.25,.035,8,24)),chrome());ring.position.set(0,.45,.37);w.add(ring);box(w,.68,.08,.02,C(0x2b6cb0,.5),0,.8,.36);w.position.set(x,y,z);w.rotation.y=ry;g.add(w);};
  for(let i=0;i<8;i++){wash(-4.1,-5+i*.75,0,Math.PI/2);wash(-4.1,-5+i*.75,.86,Math.PI/2);}for(let i=0;i<10;i++)wash(-3.2+i*.74,-6.55,0,0);
  for(let i=0;i<6;i++){wash(.8,-3.5+i*.75,0,-Math.PI/2);wash(.1,-3.5+i*.75,0,Math.PI/2);}box(g,1.4,.05,4.5,C(0xdddddd,.4),.45,.88,0);
  box(g,.8,.05,3,C(0xd9cba0,.5),4,.85,0);for(let i=0;i<5;i++)chair(g,3.9,-4.5+i*.7,-Math.PI/2,0xf1c40f);box(g,.5,1.5,.4,C(0x3a86ff,.5),4.2,.75,4.5);panel(g,txt(['CHANGE'],{bg:'#3a86ff',w:128,h:64}),.4,.2,4.0,1.3,4.5,-Math.PI/2,.5);
  const cart=new THREE.Group();box(cart,.6,.5,.45,chrome(),0,.7,0);for(const a of [-.25,.25])for(const b of [-.18,.18])cyl(cart,.02,.02,.7,chrome(),a,.35,b,6);cart.position.set(2,0,2);g.add(cart);person(g,3.9,-2,-Math.PI/2,0x8338ec,1);return g;};
/* 6 PIZZA */
R.pizza=()=>{SEED=16;const g=room({W:10,D:13,floor:tm('pfl',FT.checker('#f2efe8','#b23a2e'),20,26,.5),wall:m('pw',{map:rt(FT.brick(),5,2),roughness:.9}),neon:'PIZZA',neonCol:'#ffb020'});
  counter(g,0,-3,6,0,C(0xb23a2e,.6),C(0x222,.3));const B=new Batch();const pz=gb('pz',()=>new THREE.CylinderGeometry(.24,.24,.04,24));for(let i=0;i<5;i++){const x=-2.2+i*1.1;B.add(pz,'#e9b44c',x,1.09,-3);for(let k=0;k<6;k++){const a=k/6*6.28;B.add(gb('pep',()=>new THREE.CylinderGeometry(.03,.03,.01,8)),i%2?'#b02a1e':'#3a6e2a',x+Math.cos(a)*.13,1.115,-3+Math.sin(a)*.13);}}g.add(B.mesh());
  const dg=new THREE.Mesh(new THREE.BoxGeometry(6,.5,.6),glass());dg.position.set(0,1.32,-2.9);g.add(dg);
  const ov=new THREE.Group();ov.add(new THREE.Mesh(new THREE.SphereGeometry(1.4,24,12,0,Math.PI*2,0,Math.PI/2),m('ovb',{map:rt(FT.brick(),3,2),roughness:.9})));const mo=box(ov,.9,.6,.2,black(),0,.3,1.3);cyl(ov,.25,.25,1.2,C(0x777,.5,.5),0,1.8,-.3,12);ov.position.set(-2.5,1,-5.5);g.add(ov);
  const fl=new THREE.PointLight(0xff7a20,1.2,6,2);fl.position.set(-2.5,1.5,-4.6);g.add(fl);box(g,.9,.4,.04,glow(0xff6a10,1.5),-2.5,1.3,-4.17);
  panel(g,txt(['MENU','Cheese Slice  3.00','Pepperoni  3.50','Whole Pie  22.00','Garlic Knots  5.00'],{bg:'#1b1b1b',fg:'#fff',title:1,w:512,h:384,size:38}),2.6,1.9,2.4,2.4,-6.49,0,.3);
  const cloth=m('rck',{map:rt(FT.checker('#ffffff','#c0392b'),4,4),roughness:.9});for(const [x,z] of [[-3,1],[-3,3.6],[1,1.2],[1,3.8],[3.6,2.4]]){table(g,x,z,.9,.9,.76,cloth);chair(g,x-.6,z,Math.PI/2,0x6b4a30);chair(g,x+.6,z,-Math.PI/2,0x6b4a30);}
  fridges(g,4.55,-3.2,2,-Math.PI/2,'can');person(g,.5,-4,0,0xffffff);return g;};
/* 7 PHARMACY */
R.pharmacy=()=>{SEED=17;const g=room({W:12,D:15,floor:tm('phfl',FT.tile('#f3f4f6'),24,30,.25),wall:C(0xffffff,.8),neon:'Rx',neonCol:'#20d080',lp:1.2});const B=new Batch();const pp=['#ffffff','#e8f1f8','#1e8a5a','#3a86ff','#e63946','#f1c40f','#f4a6c6'];
  for(const x of [-3.5,-1,1.5])shelf(g,B,x,-.5,7,1.6,5,[1,-1],null,pp,Math.PI/2);shelf(g,B,-5.7,-.5,10,2.0,6,[1],null,pp,Math.PI/2);
  counter(g,2.5,-6.2,5,0,C(0x1e8a5a,.5),C(0xf0f0f0,.3));box(g,5,1.3,.04,glass(),2.5,1.7,-6.2);shelf(g,B,2.5,-7.2,6,2.3,7,[1],null,pp,0);
  panel(g,txt(['PHARMACY','Prescription Pick-Up'],{bg:'#1e8a5a',fg:'#fff',title:1,w:768,h:192}),3.4,.85,2.5,3.0,-7.49,0,.5);
  const bp=new THREE.Group();box(bp,.6,1.1,.6,white(),0,.55,0);chair(bp,.6,0,-Math.PI/2,0x3a86ff);box(bp,.4,.3,.05,glow(0x3aa0ff,.4),0,1.25,.3);bp.position.set(5.2,0,3);g.add(bp);
  counter(g,4.0,5.6,2.6,0,C(0x1e8a5a,.5));register(g,4,1.05,5.6,Math.PI);person(g,4,6.2,Math.PI,0x1e8a5a);person(g,2.5,-6.9,0,0xffffff);g.add(B.mesh(.4));return g;};
/* 8 LIQUOR */
R.liquor=()=>{SEED=18;const g=room({W:9,D:12,floor:tm('lqfl',FT.wood('#6a4a2e'),3,4,.5),wall:C(0x2b223a,.8),neon:'LIQUOR',neonCol:'#ffcf6a'});const B=new Batch();const bp=['#6b2e1a','#2e6b3a','#c9a227','#dddddd','#3a2010','#8a1a2a','#1a3a6a'];
  shelf(g,B,0,-5.7,8.5,2.6,6,[1],'bottle',bp,0);shelf(g,B,-4.2,-.5,8,2.4,6,[1],'bottle',bp,Math.PI/2);shelf(g,B,-.8,-.3,5,1.5,3,[1,-1],'bottle',bp,Math.PI/2);
  fridges(g,4.2,-1.5,4.5,-Math.PI/2,'can');counter(g,2.2,3.2,3.4,0,C(0x3a2a1a,.6));box(g,3.4,1.4,.05,glass(),2.2,1.75,3.2);box(g,3.5,.06,.1,black(),2.2,2.45,3.2);register(g,2.2,1.05,2.9,0);
  panel(g,txt(['MUST BE 21+','ID REQUIRED'],{bg:'#c0392b',fg:'#fff',title:1,w:256,h:128}),.7,.35,3.6,1.6,3.17,Math.PI,.4);person(g,2.2,2.4,0,0x3a2a5a);g.add(B.mesh(.15));return g;};
/* 9 NAILS */
R.nails=()=>{SEED=19;const g=room({W:9,D:13,floor:tm('nfl',FT.marble('#f6eef0'),4,6,.2),wall:C(0xf8dce6,.8),neon:'NAILS',neonCol:'#ff66cc'});const B=new Batch();
  for(let i=0;i<4;i++){const z=-4.5+i*2.2;table(g,-1,z,1.1,.5,.75,white());box(g,1.1,.05,.5,white(),-1,.75,z);cyl(g,.02,.02,.4,chrome(),-1.35,.95,z+.15,6);box(g,.25,.06,.12,glow(0xfff6e0,1.2),-1.25,1.15,z+.1);chair(g,-1.8,z,Math.PI/2,0xf4a6c6);chair(g,-.2,z,-Math.PI/2,0x333333);}
  for(let i=0;i<3;i++){const z=-4+i*2.4;const sp=new THREE.Group();box(sp,.9,.5,.9,C(0x5a3b2a,.5),0,.75,0);box(sp,.9,.9,.2,C(0x5a3b2a,.5),-.4,1.3,0);box(sp,.9,.5,.2,C(0x5a3b2a,.5),0,1,.45);box(sp,.9,.5,.2,C(0x5a3b2a,.5),0,1,-.45);box(sp,1.2,.5,.9,white(),.9,.25,0);
    cyl(sp,.3,.25,.15,chrome(),.9,.55,0,20);sp.position.set(3.3,0,z);sp.rotation.y=Math.PI;g.add(sp);}
  const rack=new THREE.Group();box(rack,3,2,.1,white(),0,1.6,0);for(let l=0;l<8;l++){box(rack,3,.02,.12,white(),0,.7+l*.24,.06);fillLevel(B,-1.45,1.45,.71+l*.24,.08,.1,'tiny');}rack.add(B.mesh(.15));rack.position.set(0,0,-6.4);g.add(rack);
  person(g,-.2,-4.5,-Math.PI/2,0xf4a6c6,1);person(g,-1.8,-4.5,Math.PI/2,0x222222,1);plant(g,3.8,5);return g;};
/* 10 CHECK CASHING */
R.check=()=>{SEED=20;const g=room({W:9,D:12,floor:tm('ccfl',FT.tile('#c9c4b8'),18,24,.6),wall:C(0xe8e0c8,.9),neon:'CASH',neonCol:'#40ff80'});
  box(g,9,1.1,.5,C(0x4a4f57,.6),0,.55,-2.5);box(g,9,1.6,.08,m('bpg',{color:0xbfe0e8,roughness:.05,transparent:true,opacity:.35}),0,1.9,-2.5);box(g,9,.6,.15,C(0xe0a11b,.5),0,3.0,-2.5);
  for(let i=0;i<4;i++){const x=-3+i*2;box(g,.6,.05,.25,steel(),x,1.12,-2.3);panel(g,txt([''+(i+1)],{bg:'#e0a11b',fg:'#111',w:64,h:64}),.3,.3,x,2.85,-2.4,Math.PI,.3);person(g,x,-3.2,0,0x445566);}
  panel(g,txt(['CHECKS CASHED','Payroll  1.9%','Gov\'t  1.5%','Money Orders  .99','Bill Pay · Wire'],{bg:'#111',fg:'#ffd23a',title:1,w:512,h:384,size:36}),2.2,1.6,-2.5,2.3,-5.99,0,.4);
  for(let i=0;i<6;i++){cyl(g,.04,.04,1,chrome(),-3.5+i*1,.5,1);}box(g,5,.05,.05,C(0xb22222,.6),-1,.95,1);for(let i=0;i<4;i++)chair(g,3.8,1+i*.8,-Math.PI/2,0x2b3240);person(g,-2,1.6,0,0x8a3a3a);
  box(g,.5,1.6,.6,C(0x2b6cb0,.5),-4.2,.8,4);panel(g,txt(['ATM'],{bg:'#2b6cb0',w:128,h:64}),.4,.2,-3.94,1.4,4,Math.PI/2,.6);return g;};
/* 11 TACOS */
R.tacos=()=>{SEED=21;const g=room({W:9,D:12,floor:tm('tfl',FT.tile('#d98a4a','rgba(80,40,10,.35)'),12,16,.6),wall:C(0xf2c14e,.85),backWall:C(0x2a9d8f,.8),neon:'TACOS',neonCol:'#ffcc00'});
  counter(g,0,-3,6,0,m('talav',{map:rt(FT.checker('#2a9d8f','#f1faee'),12,2),roughness:.5}));box(g,2.4,.1,.8,C(0x333,.3,.7),-1.5,1.1,-4.6);for(let i=0;i<5;i++)cyl(g,.12,.12,.04,C(0xe9c46a,.7),-2.4+i*.45,1.17,-4.6,16);
  const B=new Batch();for(let i=0;i<6;i++)B.add(new THREE.CylinderGeometry(.13,.1,.12,14),pick(['#c0392b','#2a9d8f','#f4a261','#e9c46a','#6a994e','#ffffff']),.6+i*.4,1.1,-2.9);g.add(B.mesh());
  panel(g,txt(['TACOS · BURRITOS','Al Pastor  3.50','Carne Asada  4.00','Pollo  3.25','Burrito  10.00','Horchata  3.00'],{bg:'#264653',fg:'#ffe8a3',title:1,w:768,h:512,size:42}),3.6,2.4,0,2.4,-5.99,0,.3);
  for(let r=0;r<4;r++){for(let i=0;i<14;i++){const f=new THREE.Mesh(gb('flag',()=>new THREE.PlaneGeometry(.3,.38)),m('pf'+i%5,{color:['#ff006e','#ffbe0b','#3a86ff','#8338ec','#06d6a0'][i%5],side:THREE.DoubleSide,roughness:.8}));f.position.set(-4.2+i*.65,3.2-Math.sin(i/13*Math.PI)*.2,-1+r*2.5);g.add(f);}}
  for(const [x,z] of [[-2.5,1],[-2.5,3.5],[1.5,1],[1.5,3.5]]){table(g,x,z,.8,.8,.76,C(0x2a9d8f,.5));stool(g,x-.6,z,0xe76f51);stool(g,x+.6,z,0xe76f51);}person(g,-1.5,-4,0,0xf4a261);return g;};
/* 12 PAWN SHOP */
R.pawn=()=>{SEED=22;const g=room({W:10,D:14,floor:tm('pwfl',FT.carpet('#5a4a3a'),6,8,.9),wall:C(0x6d6a5f,.9),neon:'PAWN',neonCol:'#ffd23a'});
  const cs=(x,z,len,ry)=>{const c=new THREE.Group();box(c,len,.8,.7,C(0x3a2a1a,.6),0,.4,0);box(c,len,.35,.7,glass(),0,.98,0);box(c,len-.1,.02,.6,C(0x7a1f2a,.8),0,.82,0);const B=new Batch();for(let i=0;i<len*5;i++)B.add(gb('ring2',()=>new THREE.TorusGeometry(.035,.01,6,12)),pick(['#d4a843','#d8dde2','#d4a843']),-len/2+.15+i*.2,.86,(rnd()-.5)*.4,0,Math.PI/2);for(let i=0;i<len*2;i++)B.add(new THREE.BoxGeometry(.12,.04,.08),pick(['#222','#d8dde2','#d4a843']),-len/2+.2+i*.5,.85,.2);c.add(B.mesh(.2));c.position.set(x,0,z);c.rotation.y=ry||0;g.add(c);};
  cs(0,-2,6,0);cs(-3.3,0,3,Math.PI/2);cs(3.3,0,3,Math.PI/2);
  for(let i=0;i<9;i++){const gt=new THREE.Group();const col=pick([0xb5651d,0x1a1a1a,0xc0392b,0xe8d8b0,0x3a5a8a]);const b=new THREE.Mesh(gb('gtb',()=>new THREE.SphereGeometry(.22,12,8)),C(col,.4));b.scale.set(1,1.25,.3);gt.add(b);box(gt,.05,.7,.03,C(0x3a2a1a,.6),0,.55,.02);box(gt,.09,.14,.03,C(0x3a2a1a,.6),0,.95,.02);gt.position.set(-4+i*1,2.3,-6.9);g.add(gt);}
  for(let i=0;i<4;i++){box(g,1+rnd()*.4,.6+rnd()*.2,.08,black(),-4+i*1.5,1.3,-6.9);box(g,.9,.5,.01,m('tvs',{color:0x0a1020,emissive:0x1a2a50,emissiveIntensity:.6}),-4+i*1.5,1.3,-6.85);}
  box(g,.1,2,6,m('pegm',{map:rt(FT.pegboard(),4,2)}),-4.94,1.6,2);const B=new Batch();for(let i=0;i<20;i++)B.add(new THREE.BoxGeometry(.04,.3+rnd()*.3,.08+rnd()*.15),pick(['#e63946','#f1c40f','#555','#2a9d8f','#888']),-4.85,1.2+rnd()*1.2,-.8+rnd()*5.6);g.add(B.mesh());
  panel(g,txt(['WE BUY GOLD','LOANS · BUY · SELL'],{bg:'#111',fg:'#f5c542',title:1,w:512,h:192}),2.4,.9,3,2.9,-6.95,0,.4);person(g,0,-2.8,0,0x444b55);return g;};
/* 13 CAFE */
R.cafe=()=>{SEED=23;const g=room({W:10,D:13,floor:tm('cffl',FT.wood('#8a5a34'),3,4,.5),wall:C(0xe8dcc8,.9),backWall:m('cfb',{map:rt(FT.brick(),5,2),roughness:.9}),neon:'COFFEE',neonCol:'#ffcf8a',light:0xffd9a0,lp:.8,panels:false});
  counter(g,-1,-3.5,5,0,m('cfwood',{map:rt(FT.wood('#5a3b2a'),2,1),roughness:.6}),C(0xeeeeee,.2));const em=new THREE.Group();box(em,1.2,.55,.55,chrome(),0,.28,0);box(em,1.1,.12,.5,C(0xc0392b,.4),0,.6,0);for(const s of [-.3,.3])cyl(em,.04,.05,.12,black(),s,.05,.25,8);em.position.set(-2.2,1.05,-3.6);g.add(em);
  const pc=new THREE.Group();box(pc,1.6,.6,.6,glass(),0,.3,0);const B=new Batch();for(let i=0;i<10;i++)B.add(gb('pas',()=>new THREE.SphereGeometry(.08,10,8)),pick(['#d9a066','#8a5a34','#f2d6a2','#c9873f']),-.65+i*.14,.12,(i%2-.5)*.25,0,0,0,1);pc.add(B.mesh(.8));pc.position.set(.6,1.05,-3.4);g.add(pc);
  panel(g,txt(['ESPRESSO 3 · LATTE 4.5','CAPPUCCINO 4.5 · MOCHA 5','COLD BREW 4 · TEA 3'],{bg:'#2b2b2b',fg:'#f5f0e6',w:1024,h:300,size:52,font:'Georgia'}),4,1.2,-1,2.6,-6.49,0,.2);
  for(let i=0;i<6;i++){const x=-3.5+(i%3)*2.4,z=.5+Math.floor(i/3)*2.6;table(g,x,z,.7,.7,.75,m('cft',{map:rt(FT.marble('#f4f1ea'),1,1),roughness:.3}),1);chair(g,x-.55,z,Math.PI/2,0x2b2b2b);chair(g,x+.55,z,-Math.PI/2,0x2b2b2b);}
  for(let i=0;i<5;i++){const x=-4+i*2;cyl(g,.005,.005,1,black(),x,3.1,-1,4);const sh=cyl(g,.08,.22,.22,m('pend',{color:0x1b1b1b,roughness:.4,metalness:.6}),x,2.5,-1,16);const b=new THREE.Mesh(gb('pb',()=>new THREE.SphereGeometry(.07,8,6)),glow(0xffd28a,2));b.position.set(x,2.38,-1);g.add(b);const pl=new THREE.PointLight(0xffc880,.35,5,2);pl.position.set(x,2.3,-1);g.add(pl);}
  const so=new THREE.Group();box(so,2.2,.45,.9,C(0x6a3d2a,.8),0,.23,0);box(so,2.2,.6,.2,C(0x6a3d2a,.8),0,.7,-.35);so.position.set(3.6,0,4.3);so.rotation.y=-Math.PI/2;g.add(so);plant(g,4.4,-6,1.4);plant(g,-4.4,5.8,1.2);person(g,-1,-4.2,0,0x2b2b2b);person(g,-3.5+.55,.5,-Math.PI/2,0x6a994e,1);return g;};
/* 14 TATTOO */
R.tattoo=()=>{SEED=24;const g=room({W:8,D:12,floor:tm('ttfl',FT.checker('#111','#3a3a3a'),16,24,.4),wall:C(0x1a1a1a,.9),neon:'TATTOO',neonCol:'#e23b3b',light:0xffe0d0,lp:.8});
  const tc=new THREE.Group();box(tc,.6,.6,.6,black(),0,.3,0);box(tc,2,.18,.7,C(0x2a2a2a,.4),.2,.7,0);box(tc,.8,.18,.7,C(0x2a2a2a,.4),-.95,.95,0);tc.children[2].rotation.z=-.5;tc.position.set(-1.5,0,-3);g.add(tc);stool(g,-1.4,-2.2,0x111111);
  box(g,.6,1.0,.5,steel(),-2.9,.5,-3.8);const lamp=cyl(g,.02,.02,1.6,black(),-.4,.8,-3.6,6);cyl(g,.2,.1,.15,glow(0xffffff,1),-.6,1.6,-3.2,16);
  for(let i=0;i<14;i++){const tx=ct('flash'+i,96,128,(x,w,h)=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,w,h);x.strokeStyle='#111';x.lineWidth=3;x.fillStyle=pick(['#c0392b','#1f6b3a','#2a4fa0','#e0a11b']);const t=i%4;
      if(t===0){x.beginPath();x.moveTo(48,100);x.bezierCurveTo(5,60,30,20,48,45);x.bezierCurveTo(66,20,91,60,48,100);x.fill();x.stroke();}else if(t===1){x.beginPath();x.arc(48,60,26,0,7);x.fill();x.stroke();x.fillStyle='#111';x.fillRect(36,50,8,8);x.fillRect(54,50,8,8);}
      else if(t===2){x.beginPath();x.moveTo(48,15);x.lineTo(60,105);x.lineTo(36,105);x.closePath();x.fill();x.stroke();}else{for(let k=0;k<5;k++){x.beginPath();x.ellipse(48,64,30,10,k*.63,0,7);x.stroke();}}});
    const p=panel(g,tx,.5,.66,-3.6+(i%7)*.62,1.9+Math.floor(i/7)*.8,-5.97,0);box(g,.56,.72,.02,C(0x111111,.5),p.position.x,p.position.y,-5.99);}
  box(g,.05,1.2,.8,m('mirror',{color:0xdfe9ef,roughness:.02,metalness:1}),3.96,1.6,-2);const so=new THREE.Group();box(so,2,.45,.8,C(0x7a1f2a,.6),0,.23,0);box(so,2,.6,.2,C(0x7a1f2a,.6),0,.7,-.3);so.position.set(3.4,0,2.5);so.rotation.y=-Math.PI/2;g.add(so);
  counter(g,-2.8,3,2.4,Math.PI/2,C(0x2a2a2a,.5));register(g,-2.8,1.05,3.2,Math.PI/2);person(g,-1.3,-3,Math.PI/2,0x1a1a1a,1);person(g,-1.4,-2.2,Math.PI,0x7a1f2a,1);
  panel(g,txt(['WALK-INS WELCOME'],{bg:'#000',fg:'#e23b3b',w:512,h:96,size:42}),1.6,.3,0,3.1,-5.95,0,1.2);return g;};
/* 15 HARDWARE */
R.hardware=()=>{SEED=25;const g=room({W:12,D:16,floor:tm('hwfl',FT.concrete(),4,5,.8),wall:C(0xe7e1d0,.9),neon:'TOOLS',neonCol:'#ffb020',lp:1.1});const B=new Batch();const tp=['#e63946','#f1c40f','#ff7f11','#2a9d8f','#555555','#3a86ff','#a7c957'];
  for(const x of [-3.5,-.5,2.5])shelf(g,B,x,-1.5,8,2.4,5,[1,-1],null,tp,Math.PI/2);box(g,12,2.2,.1,m('peg2',{map:rt(FT.pegboard(),8,2)}),0,1.5,-7.94);
  for(let i=0;i<60;i++){const x=-5.6+rnd()*11.2,y=.6+rnd()*1.9;B.add(new THREE.BoxGeometry(.05+rnd()*.25,.25+rnd()*.35,.04),pick(tp),x,y,-7.85);}
  for(let i=0;i<4;i++)for(let k=0;k<6;k++)B.add(gb('paint',()=>new THREE.CylinderGeometry(.13,.13,.2,14)),pick(['#f4f1ea','#c0392b','#2a4fa0','#3a6e2a','#e9c46a']),-5.5+k*.32,.25+i*.45,5.6,0,0,0,1);
  shelf(g,B,-4.6,5.6,2.4,1.8,4,[1],null,tp,Math.PI/2);counter(g,3.2,5.2,3,0,C(0xc0392b,.6));register(g,3.2,1.05,5.2,Math.PI);
  const lad=new THREE.Group();for(const s of [-.25,.25])box(lad,.05,2.6,.06,C(0xd4a843,.5,.5),s,1.3,0);for(let i=0;i<8;i++)box(lad,.5,.04,.05,C(0xd4a843,.5,.5),0,.3+i*.3,0);lad.position.set(5.6,0,-4);lad.rotation.z=.12;g.add(lad);
  panel(g,txt(['PAINT MIXING'],{bg:'#ff7f11',fg:'#fff',w:512,h:96}),2,.4,-4.6,2.5,6.0,Math.PI,.3);person(g,3.2,5.8,Math.PI,0x8a6d1f);g.add(B.mesh(.6));return g;};
/* 16 DONUTS */
R.donuts=()=>{SEED=26;const g=room({W:9,D:12,floor:tm('dnfl',FT.checker('#ffffff','#f7b5cd'),18,24,.4),wall:C(0xffe6ef,.8),backWall:C(0xe86a9a,.8),neon:'DONUTS',neonCol:'#ff66cc'});
  counter(g,0,-2.8,6,0,C(0xe86a9a,.5),C(0xffffff,.2));const rack=new THREE.Group();const B=new Batch();for(let l=0;l<4;l++){box(rack,5,.02,.6,glass(),0,.1+l*.32,0);for(let i=0;i<14;i++){const c=pick(['#d9a066','#ff8fc1','#5a3b2a','#ffffff','#f1c40f','#8a5a34']);B.add(gb('dn',()=>new THREE.TorusGeometry(.08,.045,10,18)),c,-2.3+i*.35,.15+l*.32,0,0,Math.PI/2);}}
  rack.add(B.mesh(.6));box(rack,5.2,1.4,.65,glass(),0,.65,0);rack.position.set(0,1.05,-2.7);g.add(rack);
  for(let i=0;i<3;i++){const cm=new THREE.Group();box(cm,.5,.7,.45,chrome(),0,.35,0);cyl(cm,.12,.12,.25,C(0x3a2a1a,.2),0,-.05,.05,12);cm.position.set(-2.4+i*.8,1.05,-4.5);g.add(cm);}
  panel(g,txt(['DONUTS 1.75 · DOZEN 15','COFFEE 2.50 · ICED 3.50'],{bg:'#ffffff',fg:'#e86a9a',w:1024,h:256,size:56}),4.2,1.05,0,2.6,-5.99,0,.25);
  for(const [x,z] of [[-2.8,1.2],[-2.8,3.6],[1.4,1.2],[1.4,3.6]]){table(g,x,z,.7,.7,.75,white(),1);chair(g,x-.55,z,Math.PI/2,0xe86a9a);chair(g,x+.55,z,-Math.PI/2,0xe86a9a);}person(g,0,-3.5,0,0xe86a9a);return g;};
/* 17 APARTMENT (above the shops) */
R.apartment=()=>{SEED=27;const g=room({W:9,D:11,H:2.8,floor:tm('apfl',FT.wood('#a77a4e'),3,4,.5),wall:C(0xece6da,.9),frontWall:C(0xece6da,.9),window:true,panels:false,light:0xffe2b8,lp:.7});
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),m('rug',{map:ct('rugT',128,128,(x,w,h)=>{x.fillStyle='#7a2e2e';x.fillRect(0,0,w,h);x.strokeStyle='#e9c46a';x.lineWidth=6;x.strokeRect(10,10,w-20,h-20);x.strokeRect(30,30,w-60,h-60);}),roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(-1.5,.01,2);g.add(rug);
  const so=new THREE.Group();box(so,2.4,.45,.9,C(0x4a5a6a,.9),0,.23,0);box(so,2.4,.55,.22,C(0x4a5a6a,.9),0,.7,-.34);for(const s of [-1.15,1.15])box(so,.2,.65,.9,C(0x4a5a6a,.9),s,.33,0);so.position.set(-1.5,0,3.6);so.rotation.y=Math.PI;g.add(so);
  box(g,1.2,.4,.6,C(0x6b4a30,.6),-1.5,.2,2);const tv=box(g,1.6,.9,.06,black(),-1.5,1.4,.15);box(g,1.5,.82,.01,m('tvon',{color:0x10203a,emissive:0x3a6ab0,emissiveIntensity:.6}),-1.5,1.4,.19);box(g,1.8,.5,.4,C(0x3a2a1a,.6),-1.5,.25,.1);
  /* kitchen */const kc=m('kcab',{color:0xf4f1ea,roughness:.5});box(g,3.4,.9,.6,kc,2.7,.45,-5.2);box(g,3.5,.05,.65,C(0x2b2e33,.2),2.7,.92,-5.2);box(g,3.4,.7,.35,kc,2.7,1.9,-5.32);box(g,.7,1.9,.7,C(0xdfe3e6,.3,.4),4.1,.95,-3.9);cyl(g,.02,.02,.25,chrome(),2.2,1.05,-5.3,6);box(g,.5,.04,.4,chrome(),2.2,.93,-5.2);
  table(g,2.6,-2.8,.9,.9,.76,C(0x8a5a34,.5),1);chair(g,2,-2.8,Math.PI/2,0x8a5a34);chair(g,3.2,-2.8,-Math.PI/2,0x8a5a34);
  /* bedroom corner + wall */box(g,.1,2.8,4.5,C(0xece6da,.9),.2,1.4,-3.3);const bed=new THREE.Group();box(bed,1.6,.35,2.1,C(0x6b4a30,.6),0,.18,0);box(bed,1.55,.2,2,C(0xf4f4f4,.8),0,.45,0);box(bed,1.55,.06,1.3,C(0x2a4f8a,.9),0,.57,.35);box(bed,1.6,.9,.1,C(0x6b4a30,.6),0,.6,-1.05);for(const s of [-.4,.4])box(bed,.6,.14,.35,white(),s,.62,-.75);bed.position.set(-2.6,0,-4.3);g.add(bed);
  box(g,1.4,2,.6,C(0x8a6a48,.6),-4.1,1,-1.9);const lp=cyl(g,.15,.22,.3,glow(0xffe0b0,.8),-1.5,.75,-5.3,12);box(g,.5,.5,.4,C(0x6b4a30,.6),-1.5,.25,-5.3);
  for(let i=0;i<3;i++)panel(g,txt([''],{bg:pick(['#e9c46a','#2a9d8f','#e76f51'])}),.6,.8,-4.48,1.6,1+i*1.1,Math.PI/2);plant(g,4,4.6,1.3);cat(g,-1.0,.47,3.6,2.5);return g;};
/* 18 BROWNSTONE */
R.brownstone=()=>{SEED=28;const g=room({W:7,D:13,H:3.3,floor:tm('bsfl',FT.wood('#7a4a2a'),2,5,.4),wall:m('bsw',{map:rt(FT.wallpaper('#5a2e2e','#6a3838'),6,2),roughness:.9}),frontWall:C(0x5a2e2e,.9),panels:false,light:0xffd9a0,lp:.8});
  const st=new THREE.Group();for(let i=0;i<14;i++){box(st,1.1,.05,.32,C(0x5a3420,.5),0,.18+i*.19,-i*.27);box(st,1.1,.19,.02,C(0xf0ece4,.7),0,.09+i*.19,-i*.27+.16);}for(let i=0;i<14;i+=2)cyl(st,.02,.02,.9,C(0x3a2010,.5),.52,.6+i*.19,-i*.27,6);
  const rail=box(st,.06,.06,4,C(0x3a2010,.5),.52,1.95,-1.8);rail.rotation.x=.61;st.position.set(2.8,0,3.5);g.add(st);
  const fp=new THREE.Group();box(fp,2,1.3,.4,m('mtl',{map:rt(FT.marble('#efe9dd'),1,1),roughness:.3}),0,.65,0);box(fp,1,.8,.3,black(),0,.5,.1);box(fp,2.3,.1,.5,C(0x3a2010,.5),0,1.35,0);box(fp,1.4,.9,.05,m('mirror',{color:0xdfe9ef,roughness:.02,metalness:1}),0,2.1,-.1);fp.position.set(-3.3,0,-2);fp.rotation.y=Math.PI/2;g.add(fp);
  const fire=new THREE.PointLight(0xff8a30,.8,5,2);fire.position.set(-3,.4,-2);g.add(fire);box(g,.1,.25,.6,glow(0xff6a10,1.6),-3.2,.25,-2);
  const B=new Batch();box(g,.4,2.6,2.6,C(0x3a2010,.6),-3.28,1.3,3);for(let l=0;l<6;l++)fillLevel(B,-.0,2.5,.1+l*.42,0,.3,null,['#7a2e2e','#1f3a5a','#3a5a2a','#c9a227','#2b2b2b','#a86a3a']);const bm=B.mesh(.8);bm.rotation.y=Math.PI/2;bm.position.set(-3.15,.0,4.25);g.add(bm);
  const so=new THREE.Group();box(so,2.2,.45,.9,C(0x2a4a3a,.8),0,.23,0);box(so,2.2,.55,.22,C(0x2a4a3a,.8),0,.7,-.34);so.position.set(-.6,0,-2);so.rotation.y=-Math.PI/2;g.add(so);box(g,.9,.4,1.3,C(0x3a2010,.5),-1.8,.2,-2);
  table(g,0,-5,1.4,.9,.76,C(0x4a2a1a,.4));box(g,1.6,.04,1,C(0x4a2a1a,.4),0,.77,-5);for(const s of [-1,1]){chair(g,s*.4,-5.65,0,0x4a2a1a);chair(g,s*.4,-4.35,Math.PI,0x4a2a1a);}
  const ch=new THREE.Group();cyl(ch,.01,.01,.8,C(0xd4a843,.3,.8),0,.4,0,4);for(let i=0;i<6;i++){const a=i/6*6.28;const b=new THREE.Mesh(gb('cb',()=>new THREE.SphereGeometry(.05,8,6)),glow(0xffe0a0,2));b.position.set(Math.cos(a)*.35,0,Math.sin(a)*.35);ch.add(b);}ch.position.set(0,2.5,-5);g.add(ch);
  plant(g,-3,5.8,1.4);return g;};
/* 19 TOWER LOBBY (Art Deco) */
R.lobby=()=>{SEED=29;const g=room({W:16,D:18,H:6,floor:tm('lbfl',FT.marble('#e8e0cc','rgba(120,100,70,.3)'),6,6,.15),wall:m('lbw',{map:rt(FT.marble('#3a2f28','rgba(220,190,140,.25)'),4,2),roughness:.25}),frontWall:C(0x2a2420,.5),light:0xffe2b0,lp:1.2,panels:false});
  for(let i=0;i<4;i++){const x=-4.5+i*3;const d=new THREE.Group();box(d,1.6,2.6,.1,m('gold',{color:0xd4a843,roughness:.25,metalness:.95}),0,1.3,0);box(d,.02,2.5,.12,black(),0,1.3,0);box(d,2,.6,.12,m('gold',{}),0,2.95,0);for(let k=0;k<5;k++){const r=box(d,.05,.5,.13,black(),-.6+k*.3,2.95,0);r.rotation.z=(k-2)*.25;}d.position.set(x,0,-8.94);g.add(d);}
  counter(g,0,-2,5,0,m('gold',{}),C(0x111111,.2),1.1);box(g,5.4,.08,1.4,C(0x111111,.1,.3),0,1.05,-2);person(g,0,-2.8,0,0x1a1a1a);panel(g,txt(['THE LIBERTY BUILDING','EST. 1931'],{bg:'#1a1410',fg:'#d4a843',title:1,w:1024,h:256,font:'Georgia'}),5,1.25,0,4.3,-8.93,0,.3);
  for(const s of [-1,1])for(let i=0;i<3;i++){const c=cyl(g,.45,.45,6,m('lbcol',{map:rt(FT.marble('#efe7d6'),1,2),roughness:.2}),s*5.5,3,-5+i*4.5,20);cyl(g,.6,.45,.4,m('gold',{}),s*5.5,5.8,-5+i*4.5,20);}
  for(let i=0;i<3;i++){const ch=new THREE.Group();cyl(ch,.01,.01,1,m('gold',{}),0,.5,0,4);const sh=cyl(ch,.2,.8,.9,m('gold',{}),0,-.3,0,8);sh.material=m('gold',{});const b=cyl(ch,.7,.7,.05,glow(0xfff0c8,1.5),0,-.76,0,8);ch.position.set(0,4.6,-5+i*4.5);g.add(ch);}
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3,14),C(0x6a1a1a,.9));rug.rotation.x=-Math.PI/2;rug.position.set(0,.01,1);g.add(rug);for(const s of [-1,1]){const so=new THREE.Group();box(so,2.4,.45,.9,C(0x1a1a1a,.5),0,.23,0);box(so,2.4,.6,.2,C(0x1a1a1a,.5),0,.7,-.35);so.position.set(s*3.5,0,4);so.rotation.y=-s*Math.PI/2;g.add(so);plant(g,s*7.2,7.5,1.6);}
  g.userData.cam={p:[5,2,8],t:[-1,2.2,-5]};return g;};
/* 20 OFFICE FLOOR */
R.office=()=>{SEED=30;const g=room({W:18,D:16,H:3.4,floor:tm('offl',FT.carpet('#4a5560'),8,8,1),wall:C(0xeef0f2,.8),frontWall:C(0x2b2e33,.5),lp:1.2});
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-6+c*3.8,z=-4.5+r*3.4;for(const s of [-1,1]){box(g,1.6,.04,.8,C(0xf4f4f4,.4),x+s*.85,.75,z);cyl(g,.03,.03,.73,steel(),x+s*.85,.37,z-.3,6);box(g,.6,.36,.03,black(),x+s*.85,1.05,z-.3);box(g,.56,.32,.01,m('scr',{color:0x0b1a2a,emissive:0x5a8ad0,emissiveIntensity:.6}),x+s*.85,1.05,z-.28);box(g,.4,.02,.14,C(0x2a2a2a,.5),x+s*.85,.78,z);
    const ch=new THREE.Group();box(ch,.5,.08,.5,black(),0,.48,0);box(ch,.5,.6,.06,black(),0,.85,.24);cyl(ch,.03,.03,.45,chrome(),0,.23,0,6);ch.position.set(x+s*.85,0,z+.6);g.add(ch);}box(g,3.6,1.2,.04,C(0x6a8aaa,.6),x,.6,z-.42);}
  box(g,5,2.4,4,glass(),5.5,1.2,5);table(g,5.5,5,2.8,1.2,.75,C(0x2b2b2b,.3));box(g,2.8,.04,1.2,C(0x2b2b2b,.3),5.5,.75,5);for(let i=0;i<3;i++){chair(g,4.5+i,4.2,0,0x222222);chair(g,4.5+i,5.8,Math.PI,0x222222);}
  for(let i=0;i<6;i++)person(g,-6.85+(i%4)*3.8,-3.9+Math.floor(i/4)*3.4,Math.PI,pick([0x3a5a8a,0xeeeeee,0x6a994e,0xc0392b]),1);plant(g,-8.2,6.8,1.5);plant(g,8.2,-6.8,1.5);g.userData.cam={p:[7.5,1.8,7],t:[-2,1.1,-3]};return g;};
const LIST=[['bodega','Bodega'],['barber','Barber'],['deli','Deli'],['mart','24/7 Mart'],['laundry','Laundry'],['pizza','Pizza'],['pharmacy','Pharmacy'],['liquor','Liquor'],['nails','Nails'],['check','Check Cashing'],['tacos','Tacos'],['pawn','Pawn Shop'],['cafe','Cafe'],['tattoo','Tattoo'],['hardware','Hardware'],['donuts','Donuts'],['apartment','Apartment (above shops)'],['brownstone','Brownstone house'],['lobby','Skyscraper lobby'],['office','Office floor']];
return {R,LIST};
})();

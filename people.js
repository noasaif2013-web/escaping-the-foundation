/* ============================================================
   PEOPLE — real rigged humans (Ready Player Me avatar, Mixamo
   motion-capture clips retargeted offline) for every NPC.
   people/rpm.glb  : the body (skinned, 65-bone Mixamo skeleton)
   people/anims.json: idle / walk / run / sneak / sad / agree / headShake
   ============================================================ */
const PEOPLE={ready:false,failed:false,src:null,clips:{},tex:{}};
function peopleLoad(base,cb){
  if(!THREE.GLTFLoader||!THREE.SkeletonUtils){PEOPLE.failed=true;cb&&cb(false);return;}
  let left=2;const done=()=>{if(--left===0){PEOPLE.ready=!PEOPLE.failed;cb&&cb(PEOPLE.ready);}};
  new THREE.GLTFLoader().load(base+'people/rpm.json',g=>{PEOPLE.src=g.scene;prepSource(g.scene);done();},undefined,e=>{console.error(e);PEOPLE.failed=true;done();});
  fetch(base+'people/anims.json').then(r=>r.json()).then(a=>{for(const j of a)PEOPLE.clips[j.name]=THREE.AnimationClip.parse(j);done();}).catch(e=>{console.error(e);PEOPLE.failed=true;done();});
}
/* one-off mesh surgery on the source avatar: cut the tail-coat into a plain
   work-suit top, drop bow tie / rose / buttons, keep the trousers + shoes */
function keepComponents(mesh,keepFn,triFn){
  const g=mesh.geometry,P=g.attributes.position,I=g.index.array,n=P.count;
  const key=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4);
  const canon={},cid=new Int32Array(n);for(let i=0;i<n;i++){const k=key(i);if(canon[k]==null)canon[k]=i;cid[i]=canon[k];}
  const par=new Int32Array(n).map((_,i)=>i),f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;};
  for(let i=0;i<I.length;i+=3){const a=f(cid[I[i]]),b=f(cid[I[i+1]]),c=f(cid[I[i+2]]);par[a]=c;par[b]=c;}
  const cnt={},bb={};for(let i=0;i<n;i++){const r=f(cid[i]);cnt[r]=(cnt[r]||0)+1;const b=bb[r]||(bb[r]={y0:9,y1:-9,x0:9,x1:-9,z0:9,z1:-9});const x=P.getX(i),y=P.getY(i),z=P.getZ(i);
    b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y);b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.z0=Math.min(b.z0,z);b.z1=Math.max(b.z1,z);}
  const ok={};for(const r in cnt)ok[r]=keepFn(cnt[r],bb[r]);
  const out=[];for(let i=0;i<I.length;i+=3){const r=f(cid[I[i]]);if(!ok[r])continue;if(triFn&&!triFn(P,I[i],I[i+1],I[i+2]))continue;out.push(I[i],I[i+1],I[i+2]);}
  const ng=g.clone();ng.setIndex(out);mesh.geometry=ng;
}
function prepSource(sc){
  sc.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const nm=o.material.name;
    if(/Outfit_Top/.test(nm)){o.userData.part='top';
      // tail coat: keep the jacket shell and the shirt collar; cut everything below the belt line
      const full=o.geometry,kp=(n,b)=>n>=200&&b.y0<1.4||(n>100&&b.x1-b.x0<.25&&b.y0<1.1);
      keepComponents(o,kp,(P,a,b,c)=>(P.getY(a)+P.getY(b)+P.getY(c))/3>.955);PEOPLE.topGeo=o.geometry;
      o.geometry=full;keepComponents(o,kp);PEOPLE.coatGeo=o.geometry;o.geometry=PEOPLE.topGeo;}
    else if(/Outfit_Bottom/.test(nm)){o.userData.part='bot';keepComponents(o,(n,b)=>n>500);}
    else if(/Footwear/.test(nm))o.userData.part='shoe';
    else if(/Headwear/.test(nm))o.userData.part='hat';
    else if(/Beard/.test(nm))o.userData.part='mus';
    else if(/Teeth/.test(nm))o.visible=false;
    else if(/Skin|Body/.test(nm))o.userData.part='skin';
    else if(/Head/.test(nm))o.userData.part='skin';});
  // jaw shell for beards / stubble (copy of the face below the cheekbones, pushed out a few mm)
  sc.traverse(o=>{if(o.isMesh&&o.material.name==='Wolf3D_Skin')PEOPLE.head=o;});
  if(PEOPLE.head)PEOPLE.beardGeo=shellGeo(PEOPLE.head.geometry,(x,y,z)=>y<1.665&&z>-.01&&!(y>1.645&&Math.abs(x)<.028&&z>.1),.006);
  const hairM=(x,y,z)=>{const hl=z>.06?1.792:z>.0?1.762:z>-.04?1.71:1.665;if(y<hl)return false;if(Math.abs(x)>.08&&y<1.765&&z>-.045&&z<.05)return false;return true;};
  const ear=(x,y,z)=>Math.abs(x)>.075&&y<1.775&&z>-.05&&z<.06;
  if(PEOPLE.head){PEOPLE.hairGeo=fitCap(.004,(x,y,z)=>y>(z>.07?1.772:z>.03?1.752:z>-.03?1.725:1.665)&&!ear(x,y,z));
    PEOPLE.hairLowGeo=fitCap(.004,(x,y,z)=>y>(z>.07?1.772:z>.03?1.752:z>-.03?1.725:1.665)&&y<1.77&&!ear(x,y,z));
    PEOPLE.capGeo=fitCap(.014,(x,y,z)=>y>(z>.07?1.80:1.765)&&!ear(x,y,z));
    PEOPLE.helmGeo=fitCap(.024,(x,y,z)=>y>(z>.07?1.79:z>-.02?1.72:1.69)&&!(Math.abs(x)>.08&&y<1.74&&z>-.05&&z<.06));}
  if(PEOPLE.topGeo)PEOPLE.vestGeo=shellGeo(PEOPLE.topGeo,(x,y,z)=>y>1.02&&y<1.5&&Math.abs(x)<.2,.022,3);
  if(PEOPLE.head)PEOPLE.stubGeo=shellGeo(PEOPLE.head.geometry,(x,y,z)=>y<1.67&&z>-.01,.0025);
}
/* laplacian smoothing inside a region: irons out lapels, pockets and buttons into a plain work-suit front */
function smoothRegion(g,mask,iters){g=g;const P=g.attributes.position,I=g.index.array,n=P.count;
  const key=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4);const canon={},cid=new Int32Array(n);for(let i=0;i<n;i++){const k=key(i);if(canon[k]==null)canon[k]=i;cid[i]=canon[k];}
  const nb=new Map();const add=(a,b)=>{if(!nb.has(a))nb.set(a,new Set());nb.get(a).add(b);};
  for(let i=0;i<I.length;i+=3){const a=cid[I[i]],b=cid[I[i+1]],c=cid[I[i+2]];add(a,b);add(a,c);add(b,a);add(b,c);add(c,a);add(c,b);}
  const reps=[...new Set(cid)].filter(v=>mask(P.getX(v),P.getY(v),P.getZ(v)));const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=P.getX(i);pos[i*3+1]=P.getY(i);pos[i*3+2]=P.getZ(i);}
  for(let it=0;it<iters;it++){const nw=new Map();for(const v of reps){const s=nb.get(v);if(!s||!s.size)continue;let x=0,y=0,z=0;for(const u of s){x+=pos[u*3];y+=pos[u*3+1];z+=pos[u*3+2];}const k=1/s.size,l=.65;
      nw.set(v,[pos[v*3]+(x*k-pos[v*3])*l,pos[v*3+1]+(y*k-pos[v*3+1])*l*.5,pos[v*3+2]+(z*k-pos[v*3+2])*l]);}
    for(const [v,q] of nw){pos[v*3]=q[0];pos[v*3+1]=q[1];pos[v*3+2]=q[2];}}
  for(let i=0;i<n;i++){const c=cid[i];P.setXYZ(i,pos[c*3],pos[c*3+1],pos[c*3+2]);}P.needsUpdate=true;g.computeVertexNormals();}
/* shrink-wrapped head piece: rays from the skull centre hit the real head surface, the piece sits 'off' metres above it */
function fitCap(off,keep){const head=PEOPLE.head,tm=new THREE.Mesh(head.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));tm.updateMatrixWorld(true);
  const C=new THREE.Vector3(0,1.715,.018),sg=new THREE.SphereGeometry(1,72,48),P=sg.attributes.position,rc=new THREE.Raycaster(),d=new THREE.Vector3(),pos=[];
  for(let i=0;i<P.count;i++){d.set(P.getX(i),P.getY(i),P.getZ(i)).normalize();rc.set(C,d);const h=rc.intersectObject(tm,false);let r=h.length?h[h.length-1].distance:.1;r=Math.min(Math.max(r,.06),.14);
    const q=C.clone().addScaledVector(d,r+off);P.setXYZ(i,q.x,q.y,q.z);}
  const I=sg.index.array,out=[];for(let i=0;i<I.length;i+=3){let ok=true;for(let j=0;j<3;j++){const v=I[i+j];if(!keep(P.getX(v),P.getY(v),P.getZ(v)))ok=false;}if(ok)out.push(I[i],I[i+1],I[i+2]);}
  sg.setIndex(out);sg.computeVertexNormals();
  const hb=head.skeleton.bones.findIndex(b=>/Head$/.test(b.name)),n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=hb;sw[i*4]=1;}
  sg.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));sg.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));return sg;}
function shellGeo(src,mask,push,need){need=need||3;
  const g=src.clone();g.morphAttributes={};const P=g.attributes.position;if(!g.attributes.normal)g.computeVertexNormals();const N=g.attributes.normal,I=g.index.array,out=[];
  for(let i=0;i<P.count;i++){P.setXYZ(i,P.getX(i)+N.getX(i)*push,P.getY(i)+N.getY(i)*push,P.getZ(i)+N.getZ(i)*push);}
  for(let i=0;i<I.length;i+=3){let k=0;for(let j=0;j<3;j++){const v=I[i+j];if(mask(P.getX(v),P.getY(v),P.getZ(v)))k++;}if(k>=need)out.push(I[i],I[i+1],I[i+2]);}
  g.setIndex(out);return g;}
function noiseTex(key,base,dark,dens,alpha){if(PEOPLE.tex[key])return PEOPLE.tex[key];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle=alpha?(alpha===2?'#5a5a5a':'#d0d0d0'):base;x.fillRect(0,0,256,256);
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<dens;i++){x.fillStyle=alpha?(r()<.5?'#000':'#fff'):(r()<.5?dark:base);const a=r()*Math.PI*2,l=2+r()*5,px=r()*256,py=r()*256;x.fillRect(px,py,1.2,1.2);x.globalAlpha=.6;x.fillRect(px+Math.cos(a)*l*.3,py+Math.sin(a)*l*.3,1,l*.4);x.globalAlpha=1;}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=alpha?THREE.LinearEncoding:THREE.sRGBEncoding;PEOPLE.tex[key]=t;return t;}
const _lin=h=>new THREE.Color(h).convertSRGBToLinear();
/* build one person. o = the same look object the old figure() took */
function rpmPerson(o){
  const av=THREE.SkeletonUtils.clone(PEOPLE.src);av.updateMatrixWorld(true);
  const B={};av.traverse(b=>{if(b.isBone)B[b.name.replace(/^mixamorig:?/,'')]=b;});
  const skin=_lin(o.skin||'#c9946c'),lum=(skin.r+skin.g+skin.b)/3;
  const suit=o.suit!=null?o.suit:0xe8731c,pants=o.pants!=null?o.pants:suit;
  const parts=[];av.traverse(m=>{if(m.isMesh)parts.push(m);});
  for(const m of parts){const p=m.userData.part;m.frustumCulled=false;m.castShadow=true;
    if(p==='top'||p==='bot'){const mt=m.material.clone();mt.map=null;mt.color=_lin(p==='top'?(o.coat?0xeef0f2:suit):(o.coat&&o.pants==null?0x2b2f36:pants));mt.roughness=.92;mt.metalness=0;mt.normalScale=new THREE.Vector2(1.3,1.3);m.material=mt;
      if(p==='top'&&o.coat)m.geometry=PEOPLE.coatGeo;}
    else if(p==='shoe'){const mt=m.material.clone();mt.map=null;mt.color=_lin(o.boots||0x1a1714);mt.roughness=.55;m.material=mt;}
    else if(p==='hat'){m.visible=o.hat==='cowboy';if(m.visible){const mt=m.material.clone();mt.color=_lin(o.hatCol||0x8a6a4a);m.material=mt;}}
    else if(p==='mus'){m.visible=!!(o.mustache||o.beard);if(m.visible){const mt=m.material.clone();mt.color=_lin(o.brow||o.hair||'#3a2a1a').multiplyScalar(2.2);m.material=mt;}}
    else if(p==='skin'){const mt=m.material.clone();mt.color=new THREE.Color(1,1,1).lerp(skin.clone().multiplyScalar(1/Math.max(.2,lum*1.05)),.85).multiplyScalar(Math.min(1.05,.55+lum*1.4));m.material=mt;}}
  const anyMesh=parts.find(m=>m.isSkinnedMesh);
  const skinned=(geo,mat)=>{mat.skinning=true;const s=new THREE.SkinnedMesh(geo,mat);s.frustumCulled=false;s.bind(anyMesh.skeleton,anyMesh.bindMatrix);anyMesh.parent.add(s);return s;};
  if(PEOPLE.head){
    if(o.beard&&PEOPLE.beardGeo)skinned(PEOPLE.beardGeo,new THREE.MeshStandardMaterial({color:_lin(o.hair||'#3a2a1a'),roughness:1,map:noiseTex('bd','#b0b0b0','#505050',12000),alphaMap:noiseTex('ba','#fff','#fff',3000,1),transparent:true,alphaTest:.3}));
    else if(o.stubble&&PEOPLE.stubGeo)skinned(PEOPLE.stubGeo,new THREE.MeshStandardMaterial({color:_lin(o.hair||'#2a1c12'),roughness:1,alphaMap:noiseTex('sa','#fff','#fff',9000,2),transparent:true,opacity:.38,depthWrite:false}));}
  // head accessories are built in avatar space then attached to the head bone (bind pose)
  const H=B.Head,acc=[];const at=(obj)=>{av.add(obj);obj.updateMatrixWorld(true);H.attach(obj);acc.push(obj);return obj;};
  const hairCol=_lin(o.hair||'#2a1c12');
  if(!(o.hat==='cowboy')&&!o.helmet&&!o.bald&&PEOPLE.hairGeo){
    const ht=noiseTex('hr','#9a9a9a','#3a3a3a',16000);ht.repeat.set(4,4);skinned(o.cap?PEOPLE.hairLowGeo:PEOPLE.hairGeo,new THREE.MeshStandardMaterial({color:hairCol,roughness:.85,map:ht}));}
  if(o.cap){const cc=_lin(o.capCol||0x2f3e55),cm=new THREE.MeshStandardMaterial({color:cc,roughness:.8});
    skinned(PEOPLE.capGeo,cm);cm.side=THREE.DoubleSide;
    const br=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.01,24,1,false,-Math.PI/2,Math.PI),cm);br.scale.set(1.1,1,1);br.rotation.y=-Math.PI/2;br.position.set(0,1.795,.118);br.rotation.x=.15;at(br);}
  if(o.helmet){skinned(PEOPLE.helmGeo,new THREE.MeshStandardMaterial({color:_lin(o.helmetCol||0x1a1b1d),roughness:.45,metalness:.2,side:THREE.DoubleSide}));
    if(o.visor){const vs=new THREE.Mesh(new THREE.SphereGeometry(.135,24,10,Math.PI*.14,Math.PI*.72,Math.PI*.34,Math.PI*.22),new THREE.MeshStandardMaterial({color:0x8a9a3c,roughness:.05,metalness:.6,transparent:true,opacity:.7,side:THREE.DoubleSide}));vs.position.set(0,1.715,0);at(vs);}
    if(o.nvg){const nm=new THREE.MeshStandardMaterial({color:0x1a1b1d,metalness:.5,roughness:.4});for(const x of [-.035,.035]){const tb=new THREE.Mesh(new THREE.CylinderGeometry(.02,.022,.08,12),nm);tb.rotation.x=Math.PI/2;tb.position.set(x,1.79,.13);at(tb);}}
    if(o.mask){const mk=new THREE.Mesh(new THREE.SphereGeometry(.105,20,12,Math.PI*.1,Math.PI*.8,Math.PI*.55,Math.PI*.3),new THREE.MeshStandardMaterial({color:0x16171a,roughness:.7}));mk.position.set(0,1.69,.0);at(mk);}}
  if(o.glasses){const gm=new THREE.MeshStandardMaterial({color:0x111111,roughness:.3,metalness:.6});for(const x of [-.033,.033]){const r=new THREE.Mesh(new THREE.TorusGeometry(.018,.0025,6,20),gm);r.position.set(x,1.712,.098);at(r);}const br=new THREE.Mesh(new THREE.BoxGeometry(.03,.003,.003),gm);br.position.set(0,1.714,.1);at(br);}
  // torso kit (vest, label) on the upper spine
  const S2=B.Spine2;const ats=(obj)=>{av.add(obj);obj.updateMatrixWorld(true);S2.attach(obj);return obj;};
  if(o.vest!=null&&PEOPLE.vestGeo){const vm=new THREE.MeshStandardMaterial({color:_lin(o.vest),roughness:.7,side:THREE.DoubleSide});skinned(PEOPLE.vestGeo,vm);
    for(const x of [-.075,0,.075]){const pch=new THREE.Mesh(new THREE.BoxGeometry(.06,.09,.035),vm);pch.position.set(x,1.2,.17);ats(pch);}}
  if(o.label){const c=document.createElement('canvas');c.width=128;c.height=48;const x=c.getContext('2d');x.fillStyle='#f2f2ee';x.fillRect(0,0,128,48);x.fillStyle='#111';x.font='bold 30px Arial';x.textAlign='center';x.fillText(o.label,64,35);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const pl=new THREE.Mesh(new THREE.PlaneGeometry(.11,.042),new THREE.MeshStandardMaterial({map:t,roughness:.9}));pl.position.set(.09,1.43,.142);pl.rotation.y=.12;ats(pl);}
  // body shape
  if(o.build==='heavy'){B.Spine1.scale.set(1.12,1,1.18);B.Spine.scale.set(1.12,1,1.2);}
  else if(o.build==='broad'){B.Spine2.scale.set(1.08,1,1.05);}
  else if(o.build==='slim'||o.thin){B.Spine1.scale.set(.92,1,.9);}
  // animation
  const mixer=new THREE.AnimationMixer(av),A={};
  for(const k of ['idle','walk','run']){const a=mixer.clipAction(PEOPLE.clips[k]);a.play();a.setEffectiveWeight(k==='idle'?1:0);A[k]=a;}
  A.idle.time=Math.random()*2.5;A.walk.time=Math.random();A.run.time=Math.random()*.7;mixer.update(0);
  return {av,B,mixer,A};
}

/* Tailored guide: fitted cloth, independent fingers and speech-driven gestures. */
window.makeGalleryGuide=function(T,scene,{faculty=false}={}){
 const root=new T.Group(),basis=new T.Group(), parts=[];
 let regalia=[],fabric=[],hands=[],trousers,tassel,mouthBase,shoulders,tieMotion,smoothedMouth=0,smoothedRound=0,ready=false;
 root.add(basis);basis.rotation.x=-Math.PI/2;scene.add(root);root.visible=false;
 const cloth=new T.MeshPhysicalMaterial({color:faculty?0x342b34:0x253448,roughness:.83,sheen:.26,sheenColor:0x536781,sheenRoughness:.91});
 const wool=new T.MeshPhysicalMaterial({color:faculty?0x292732:0x1b283a,roughness:.86,sheen:.16,sheenColor:0x64738a,sheenRoughness:.94});
 const shirt=new T.MeshStandardMaterial({color:0xf0efeb,roughness:.87});
 const tie=new T.MeshPhysicalMaterial({color:faculty?0x562f46:0x7e293e,roughness:.56,sheen:.30,sheenColor:faculty?0x754c65:0xaa6073,sheenRoughness:.74,side:T.DoubleSide});
 const leather=new T.MeshStandardMaterial({color:0x222126,roughness:.37});
 const metal=new T.MeshStandardMaterial({color:0x70675d,metalness:.63,roughness:.42});
 const shell=new T.MeshStandardMaterial({vertexColors:true,roughness:.78});
 function solid(parent,geo,m,x,y,z){
  const o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o;
 }
 const ink=new T.MeshStandardMaterial({color:0x11151f,roughness:.87,side:T.DoubleSide});
 const velvet=new T.MeshStandardMaterial({color:faculty?0x422735:0x742436,roughness:.82,side:T.DoubleSide});
 const crimson=new T.MeshStandardMaterial({color:faculty?0x82652b:0x982744,roughness:.57,side:T.DoubleSide});
 const gold=new T.MeshStandardMaterial({color:0xd8b077,roughness:.46,metalness:.43});
 const skin=new T.MeshStandardMaterial({color:faculty?0xb8866c:0xc39172,roughness:.84});
 const nail=new T.MeshStandardMaterial({color:faculty?0xc49781:0xd2a18e,roughness:.55});
 const ellipsoid=(p,m,x,y,z,rx,ry,rz)=>{const n=solid(p,new T.SphereGeometry(1,12,9),m,x,y,z);n.scale.set(rx,ry,rz);return n;};
 function makeHand(wrist,side){
  const root=new T.Group();root.name=side<0?"left hand":"right hand";wrist.add(root);
  ellipsoid(root,skin,0,0,-.033,.033,.017,.044);
  ellipsoid(root,skin,-side*.019,.006,-.035,.015,.014,.029);
  const digits=[];
  for(let i=0;i<4;i++){
   const x=side*(-.0235+i*.0160),p=new T.Group();p.name=["index","middle","ring","little"][i];p.position.set(x,.001,-.065+.002*Math.abs(i-1));root.add(p);
   const L=[.066,.072,.067,.054][i], joints=[];
   let parent=p;
   for(let j=0;j<3;j++){
    const seg=L*[.44,.32,.24][j],n=new T.Group();
    if(j===0)p.add(n);else{n.position.z=-joints[j-1].len;parent.add(n);}
    const r=(.0077-j*.00083)*(i===3?.85:1);
    // Rounded anatomical pads preserve the silhouette at a distance without
    // terminating the finger sections in visible flat cylinders.
    const tip=j===2;
    rings(n,[
      [r*.72,r*.38,r*.34],[r*.37,r*.82,r*.74],[0,r,r*.86],
      [-seg*.48,r*.94,r*.80],[-seg*.81,r*.81,r*.72],
      [-seg-(tip?r*.04:r*.22),r*.66,r*.59],
      [-seg-(tip?r*.32:r*.43),r*.45,r*.40],
      [-seg-(tip?r*.49:r*.56),r*.10,r*.10]
    ],skin,16);
    if(tip)ellipsoid(n,nail,0,-r*.71,-seg*.64,r*.55,r*.16,seg*.32);
    joints.push({n,len:seg});parent=n;
   }
   digits.push({base:p,joints,i});
  }
  const thumb=new T.Group();thumb.name="thumb";thumb.position.set(-side*.025,-.003,-.028);root.add(thumb);
  const tb=new T.Group();thumb.add(tb);
  ellipsoid(tb,skin,0,0,-.016,.010,.010,.021);
  const te=new T.Group();te.position.z=-.028;tb.add(te);
  ellipsoid(te,skin,0,0,-.012,.0085,.0087,.016);
  ellipsoid(te,nail,0,-.0072,-.015,.0052,.0016,.0074);
  const anchor=new T.Object3D();anchor.position.set(0,.014,-.050);root.add(anchor);
  return {root,anchor,set(grip,spread,t,point=0){
   grip=Math.max(0,Math.min(1,grip));
   for(const d of digits){
    d.base.rotation.y=side*(d.i-1.5)*(.15*spread+.013)*(1-.62*point)*(1-.42*grip);
    for(let j=0;j<d.joints.length;j++)d.joints[j].n.rotation.x=Math.max(-.045,Math.min(1.45,(.055+grip*[1.02,.92,.64][j])*(1-(d.i===0?.97:0)*point)+(d.i===0?0:point*.62)+Math.sin(t*4.1+d.i*.82)*.038*(1-grip)));
   }
   thumb.rotation.y=-side*(.68-.22*grip);
   tb.rotation.x=.11+.73*grip+.42*point;te.rotation.x=.18+.55*grip+.24*point;thumb.rotation.z=.15*side*(1-grip);
  }};
 }
 function makeGown(){
  const outer=new T.Group();parts[1].add(outer);regalia.push(outer);
  // An open-front gown over a real suit cut; front edges remain clear of the tie.
  const positions=[],indices=[],rings=[[.47,.113,.083],[.42,.195,.111],[.29,.212,.126],[.04,.216,.131],[-.25,.229,.146],[-.48,.245,.155],[-.58,.26,.164]],cols=38;
  for(const [z,rx,ry] of rings)for(let j=0;j<=cols;j++){
   const a=.72+(Math.PI*2-1.44)*j/cols,p=.008*Math.sin(j*.91)*(1.1-z);
   positions.push([(rx+p)*Math.sin(a),-(ry+p)*Math.cos(a),z]);
  }
  for(let k=0;k<rings.length-1;k++)for(let j=0;j<cols;j++){const a=k*(cols+1)+j,b=a+cols+1;indices.push(a,b,a+1,a+1,b,b+1);}
  const gown=tri(outer,positions,indices,ink);gown.frustumCulled=false;
  fabric.push({mesh:gown,rest:gown.geometry.attributes.position.array.slice()});
  for(const side of [-1,1]){
   tri(outer,[[side*.061,-.115,.468],[side*.129,-.116,.459],[side*.105,-.141,.084],[side*.056,-.135,.123]],[0,1,2,0,2,3],faculty?crimson:velvet);
   tri(outer,[[side*.048,-.122,.425],[side*.058,-.127,.429],[side*.076,-.145,.091],[side*.064,-.145,.115]],[0,1,2,0,2,3],crimson);
   const u=side<0?4:6,l=u+1;
   const upper=new T.Group();parts[u].add(upper);regalia.push(upper);
   const lower=new T.Group();parts[l].add(lower);regalia.push(lower);
   solid(upper,new T.CylinderGeometry(.068,.092,.245,24),ink,0,0,-.13).rotation.x=Math.PI/2;
   solid(lower,new T.CylinderGeometry(.083,.059,.222,24),ink,0,0,-.108).rotation.x=Math.PI/2;
   solid(lower,new T.CylinderGeometry(.060,.061,.028,24),faculty?velvet:ink,0,0,-.213).rotation.x=Math.PI/2;
   solid(lower,new T.CylinderGeometry(.053,.050,.023,20),shirt,0,0,-.234).rotation.x=Math.PI/2;
   if(faculty)for(let k=0;k<3;k++)solid(upper,new T.CylinderGeometry(.085+k*.003,.087+k*.003,.021,24),velvet,0,0,-.092-k*.039).rotation.x=Math.PI/2;
  }
 }
 function refineFace(){
  const h=parts[2],faceSkin=new T.MeshStandardMaterial({color:0xe3b99d,roughness:.81});
  const earInside=new T.MeshStandardMaterial({color:0xc48770,roughness:.92});
  const innerRidge=new T.MeshStandardMaterial({color:0xd9a488,roughness:.86});
  const rim=new T.MeshStandardMaterial({color:0x242d36,metalness:.36,roughness:.39});
  const hinge=new T.MeshStandardMaterial({color:0x7f8790,metalness:.62,roughness:.36});
  const glass=new T.MeshPhysicalMaterial({color:0xdcecf9,transparent:true,opacity:.075,metalness:.18,roughness:.15,depthWrite:false,side:T.DoubleSide});
  const lashes=new T.MeshStandardMaterial({color:0x44322e,roughness:.93});
  function edge(parent,points,mat,width,closed=false){
   return solid(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),closed),closed?44:16,width,6,closed),mat,0,0,0);
  }
  for(const side of [-1,1]){
   const ear=new T.Group();ear.name='ear with helix and concha';ear.position.set(side*.105,-.014,-.022);ear.rotation.y=.16*side;h.add(ear);
   ellipsoid(ear,faceSkin,side*.003,0,0,.018,.018,.037);
   ellipsoid(ear,earInside,side*.010,-.014,.002,.009,.004,.023);
   edge(ear,[[side*.014,-.012,-.023],[side*.020,-.009,-.013],[side*.020,-.010,.013],[side*.014,-.010,.028],[side*.006,-.009,.031],[side*.002,-.013,.023]],faceSkin,.0043);
   edge(ear,[[side*.008,-.018,-.012],[side*.012,-.019,-.001],[side*.012,-.018,.012],[side*.007,-.016,.019]],innerRidge,.0028);
   ellipsoid(ear,faceSkin,side*.005,-.016,-.010,.005,.004,.008);
   const eye=parts[side<0?14:15];
   // Follow the eye's blink instead of pinning a drawn line to the face.
   edge(eye,[[-.023,-.004,.001],[-.014,-.010,.008],[0,-.012,.009],[.014,-.009,.006],[.023,-.003,.001]],lashes,.00105);
   const x=side*.046, z=.014, lens=new T.Group(); lens.name='clear prescription lens and slim frame';lens.position.set(x,-.128,z); lens.rotation.z=-side*.105;h.add(lens);
   const path=new T.Shape(),w=.034,hi=.022,r=.009;
   path.moveTo(-w+r,-hi);path.lineTo(w-r,-hi);path.quadraticCurveTo(w,-hi,w,-hi+r);path.lineTo(w,hi-r);path.quadraticCurveTo(w,hi,w-r,hi);path.lineTo(-w+r,hi);path.quadraticCurveTo(-w,hi,-w,hi-r);path.lineTo(-w,-hi+r);path.quadraticCurveTo(-w,-hi,-w+r,-hi);
   const pane=solid(lens,new T.ShapeGeometry(path,10),glass,0,.001,0);pane.rotation.x=Math.PI/2;pane.renderOrder=2;
   edge(lens,path.getPoints(5).slice(0,-1).map(pt=>[pt.x,0,pt.y]),rim,.00215,true);
   edge(h,[[side*.079,-.123,.022],[side*.093,-.103,.025],[side*.104,-.079,.021],[side*.113,-.028,.015],[side*.115,-.003,.010],[side*.115,.005,-.003]],rim,.0025);
   ellipsoid(h,hinge,side*.082,-.122,.022,.003,.002,.003);
  }
  edge(h,[[-.013,-.130,.022],[-.008,-.143,.027],[0,-.150,.030],[.008,-.143,.027],[.013,-.130,.022]],rim,.0020);
 }
 function ceremony(){
  const head=parts[2],cap=new T.Group();head.add(cap);regalia.push(cap);
  const crown=solid(cap,new T.CylinderGeometry(faculty?.106:.095,.111,.048,28),ink,0,.004,.168);crown.rotation.x=Math.PI/2;
  if(faculty){
   const tam=solid(cap,new T.CylinderGeometry(.128,.14,.038,8),velvet,0,.005,.194);tam.rotation.x=Math.PI/2;tam.rotation.y=.23;
   ellipsoid(cap,gold,0,0,.219,.015,.014,.005);
  }else{
   const panel=solid(cap,new T.BoxGeometry(.308,.308,.018),ink,0,.005,.199);panel.rotation.z=.39;
   ellipsoid(cap,ink,0,0,.211,.014,.014,.006);
  }
  tassel=new T.Group();tassel.position.set(.108,-.101,.205);cap.add(tassel);
  solid(tassel,new T.BoxGeometry(.005,.005,.101),gold,0,0,-.05);
  const skirt=solid(tassel,new T.CylinderGeometry(.008,.013,.034,12),gold,0,0,-.112);skirt.rotation.x=Math.PI/2;
  makeGown();
  for(let j=0;j<2;j++)hands[j]=makeHand(parts[19+j],j===0?-1:1);
  if(faculty){
   head.scale.set(.948,1.06,1.00);
   const frame=new T.MeshStandardMaterial({color:0x4a4443,roughness:.38,metalness:.48});
   for(const x of [-.042,.042]){
    const ring=solid(head,new T.TorusGeometry(.026,.002,6,24),frame,x,-.119,.014);
    ring.rotation.x=Math.PI/2;ring.scale.set(1.13,.82,1);
   }
   solid(head,new T.BoxGeometry(.036,.003,.005),frame,0,-.12,.02);
  }
  regalia.forEach(g=>g.visible=false);
 }
 const gA=new T.Vector3(),gB=new T.Vector3(),gC=new T.Vector3(),gV=new T.Vector3(),gP=new T.Vector3(),gE=new T.Vector3(),gQ=new T.Quaternion(),down=new T.Vector3(0,0,-1);
 function pointBone(bone,to){
  bone.getWorldPosition(gA);gB.copy(to).sub(gA).normalize();
  bone.parent.getWorldQuaternion(gQ).invert();gB.applyQuaternion(gQ);
  bone.quaternion.setFromUnitVectors(down,gB);bone.updateWorldMatrix(false,true);
 }
 function reach(side,target,grip=0,spread=1,seconds=0,roll=0,point=0,showPalm=false){
  if(!ready)return null;
  const j=side==='left'?0:1,u=parts[j===0?4:6],l=parts[j===0?5:7],w=parts[j===0?19:20];
  root.updateMatrixWorld(true);u.getWorldPosition(gC);
  // The elbow is solved on a gravity-biased plane; true segment lengths are retained.
  const scale=root.scale.x,L=.272*scale,M=.245*scale;
  gV.copy(target).sub(gC);const length=Math.max(.09,Math.min(L+M-.005,gV.length()));gV.normalize();
  const along=(L*L-M*M+length*length)/(2*length),bend=Math.sqrt(Math.max(0,L*L-along*along));
  gP.set(side==='left'?-.3:.3,-.91,.06).applyQuaternion(root.quaternion);
  gP.addScaledVector(gV,-gP.dot(gV));if(gP.lengthSq()<.001)gP.set(0,0,1).addScaledVector(gV,-gV.z);gP.normalize();
  const tip=gC.clone().addScaledVector(gV,length);
  gE.copy(gC).addScaledVector(gV,along).addScaledVector(gP,bend);
  pointBone(u,gE);pointBone(l,tip);shoulders?.update();
  let twist=roll;
  if(showPalm){
   l.getWorldQuaternion(gQ).invert();
   gB.set(.05,0,.9987).applyQuaternion(gQ);
   if(Math.hypot(gB.x,gB.y)>.08)twist=Math.atan2(-gB.x,gB.y)+roll*.23;
  }
  w.rotation.set(-.16*grip,roll*.18,twist);w.updateWorldMatrix(true,true);hands[j].set(grip,spread,seconds,point);
  return hands[j].anchor.getWorldPosition(new T.Vector3());
 }
 function tri(p,positions,indices,material){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions.flat(),3));
   g.setIndex(indices);g.computeVertexNormals();const m=new T.Mesh(g,material);p.add(m);return m;
 }
 const satin=new T.MeshStandardMaterial({color:faculty?0x653750:0x87364b,roughness:.54,side:T.DoubleSide});
 const neckCloth=new T.MeshStandardMaterial({color:faculty?0xd8ae93:0xe2b89d,roughness:.80});
 const collarHem=new T.MeshStandardMaterial({color:0xd2d1cd,roughness:.93,side:T.DoubleSide});
 const piping=new T.MeshStandardMaterial({color:0x31435d,roughness:.9});
 const sole=new T.MeshStandardMaterial({color:0x15151b,roughness:.76});
 const steel=new T.MeshStandardMaterial({color:0xa59a84,metalness:.7,roughness:.4});
 const pocket=new T.MeshStandardMaterial({color:0xd7dce5,roughness:.82});
 function rings(p,levels,material,n=32,openFront=false){
   const pts=[],ids=[];
   for(const [z,x,y,dy=0,fold=0] of levels)for(let k=0;k<n;k++){
    const opening=openFront?Math.max(0,Math.min(.72,(z-.221)*2.56)):0;
    const a=-Math.PI/2+opening+(k/(openFront?n-1:n))*(Math.PI*2-2*opening),c=Math.cos(a),u=Math.sin(a),q=1+fold*(.6*Math.cos(a*4)+.4*Math.cos(a*8+z*14));
    pts.push([x*c*q,dy+y*u*q,z]);
   }
   for(let j=0;j<levels.length-1;j++)for(let i=0;i<n-(openFront?1:0);i++){
    const a=j*n+i,b=j*n+(i+1)%n,c=b+n,d=a+n;
    if(levels[0][0]>levels.at(-1)[0])ids.push(a,d,c,a,c,b);else ids.push(a,b,c,a,c,d);
   }
   for(let i=1;i<n-1&&!openFront;i++){const e=(levels.length-1)*n;if(levels[0][0]>levels.at(-1)[0])ids.push(0,i,i+1,e,e+i+1,e+i);else ids.push(0,i+1,i,e,e+i,e+i+1);}
   return tri(p,pts,ids,material);
 }
 function seam(p,points,m,r=.0017){
   const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
   solid(p,new T.TubeGeometry(path,14,r,5,false),m,0,0,0);
 }
 function collarAndTie(p){
   const collarRoot=new T.Group();collarRoot.name='sculpted white cloth collar';p.add(collarRoot);
   rings(collarRoot,[[.479,.081,.067,-.025],[.502,.073,.060,-.031],[.523,.065,.056,-.035],[.533,.061,.053,-.038],[.536,.059,.052,-.039]],shirt,36);
   // Separate fabric leaves with a folded, sewn edge. The points lie over
   // the shirt and behind the separate tie knot.
   for(const side of [-1,1]){
    const q=(x,y,z)=>[side*x,y,z];
    const front=[
     q(.050,-.085,.534),q(.075,-.101,.506),q(.074,-.128,.475),q(.052,-.143,.446),
     q(.014,-.139,.482),q(.015,-.115,.520),q(.046,-.131,.482)
    ];
    const back=front.map(([x,y,z])=>[x,y+.007,z]);
    const f=[0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6];
    const outer=f.slice();for(let k=0;k<f.length;k+=3)outer.push(7+f[k],7+f[k+2],7+f[k+1]);
    for(let i=0;i<6;i++){const j=(i+1)%6;outer.push(i,j,j+7,i,j+7,i+7);}
    tri(collarRoot,[...front,...back],outer,shirt);
    seam(collarRoot,[q(.074,-.102,.505),q(.073,-.130,.476),q(.052,-.145,.448),q(.016,-.141,.482)],collarHem,.00115);
   }
   const knotRoot=new T.Group();knotRoot.name='separate tie knot';knotRoot.position.set(0,-.135,.480);p.add(knotRoot);
   rings(knotRoot,[[.025,.011,.007],[.020,.023,.011],[.005,.024,.013],[-.022,.014,.010],[-.033,.012,.008]],satin,24);
   const pleat=new T.MeshStandardMaterial({color:0x591a2c,roughness:.64});
   ellipsoid(knotRoot,pleat,0,-.011,-.023,.0031,.0026,.009);
   const ribbon=new T.Group();ribbon.name='tie blade pivot';ribbon.position.set(0,-.141,.449);p.add(ribbon);
   // Closed fabric cross-sections create real thickness, a face ridge, and
   // a tapered end. Only the free blade deforms; the knot never moves.
   // The blade ends at the top of the belt, with a tapered tip and a
   // subtle fold along the front. Additional rings make long sweeps smooth.
   const profiles=[
    [0,.010,-.003],[-.022,.012,-.002],[-.051,.0125,-.003],[-.082,.0135,-.004],
    [-.121,.015,-.004],[-.165,.017,-.004],[-.213,.020,-.003],[-.265,.022,-.001],
    [-.321,.025,.003],[-.374,.027,.007],[-.425,.030,.013],[-.477,.034,.017],
    [-.489,.0255,.0178],[-.502,.0168,.0183],[-.514,.007,.0186],[-.523,.0007,.0187]
   ];
   const bladeScale=.773,length=-profiles.at(-1)[0]*bladeScale,v=[],ix=[],n=16;
   for(const [z,w,y] of profiles)for(let i=0;i<n;i++){
    const a=Math.PI*2*i/n,front=Math.sin(a),ridge=front<0?1+.47*(-front)**3:1;
    v.push(Math.cos(a)*w,y+front*(.0032-.00125*Math.abs(z*bladeScale)/length)*ridge,z*bladeScale);
   }
   for(let j=0;j<profiles.length-1;j++)for(let k=0;k<n;k++){
    const a=j*n+k,b=j*n+(k+1)%n,c=b+n,d=a+n;ix.push(a,d,c,a,c,b);
   }
   const end=(profiles.length-1)*n;for(let k=1;k<n-1;k++){ix.push(0,k,k+1,end,end+k+1,end+k);}
   const blade=tri(ribbon,v,ix,tie);blade.name='free-moving 3D tie blade';
   blade.frustumCulled=false;
   const attr=blade.geometry.attributes.position;attr.setUsage(T.DynamicDrawUsage);
   const w=new T.Vector3(),prev=new T.Vector3(),vel=new T.Vector3(),oldVel=new T.Vector3(),acc=new T.Vector3(),q=new T.Quaternion();
   let last=null,sx=0,sz=0,vx=0,vz=0,shownX=999,shownY=999;
   return {step(t,walk){
    const raw=last===null?0:(t-last)*.001;
    const dt=Math.max(0,Math.min(.047,raw));root.getWorldPosition(w);
    const distance=w.distanceTo(prev);
    if(raw>0&&raw<.24&&distance<.50){
     root.getWorldQuaternion(q).invert();
     vel.copy(w).sub(prev).divideScalar(raw).applyQuaternion(q);
     acc.copy(vel).sub(oldVel).divideScalar(Math.max(.012,raw));
     oldVel.lerp(vel,.48);
    }else{vel.set(0,0,0);acc.set(0,0,0);oldVel.set(0,0,0);}
    last=t;prev.copy(w);
    // Lateral sway lags the torso. Forward inertia lifts the free end; it
    // is bounded to the front of the shirt so it cannot enter the chest.
    const gx=Math.max(-.026,Math.min(.026,-.009*vel.x-.0011*acc.x+walk*.010*Math.sin(t*.011-1.05)));
    const gy=Math.max(0,Math.min(.041,.008*vel.z+.0014*Math.abs(acc.z)+walk*(.009+.010*Math.sin(t*.010+.35))));
    vx+=(gx-sx)*67*dt;vz+=(gy-sz)*66*dt;
    const drag=Math.exp(-6.6*dt);vx*=drag;vz*=drag;
    sx=Math.max(-.031,Math.min(.031,sx+vx*dt));
    sz=Math.max(0,Math.min(.051,sz+vz*dt));
    if(Math.abs(sx-shownX)+Math.abs(sz-shownY)<.00015)return;
    shownX=sx;shownY=sz;
    for(let i=0;i<attr.count;i++){
     const k=i*3,f=Math.min(1,Math.max(0,-v[k+2]/length))**1.58;
     attr.setXYZ(i,v[k]+sx*f,v[k+1]-sz*f,v[k+2]+f*(sz*.18));
    }
    attr.needsUpdate=true;blade.geometry.computeVertexNormals();
   }};
 }
 function jacket(p){

   // Broad neck base, a softer throat contour and skin matched to the
   // lower face. The top remains inside the jaw during nods and turns.
   const neck=rings(p,[[.452,.065,.060,-.023],[.492,.059,.055,-.030],[.536,.052,.049,-.037],[.570,.052,.051,-.045],[.607,.053,.053,-.050],[.646,.055,.054,-.052],[.679,.052,.047,-.053]],neckCloth,36);
   neck.name='continuous fitted neck';
   const panel=(a,m)=>tri(p,a,a.length===3?[0,1,2]:[0,1,2,0,2,3],m);
   shirt.side=wool.side=T.DoubleSide;
   panel([[-.080,-.108,.499],[.080,-.108,.499],[.025,-.117,.264],[-.025,-.117,.264]],shirt);
   for(const sign of [-1,1]){
    const x=n=>n*sign;
    panel([[x(.135),-.112,.438],[x(.057),-.119,.484],[x(.021),-.128,.251],[x(.103),-.129,.370]],wool);
    seam(p,[[x(.135),-.114,.438],[x(.103),-.132,.370],[x(.021),-.130,.251]],piping);
    seam(p,[[x(.043),-.103,.12],[x(.027),-.092,.05],[x(.035),-.088,-.054]],wool,.0019);
    const flap=solid(p,new T.BoxGeometry(.068,.006,.013),wool,x(.096),-.089,.085);flap.rotation.y=sign*.10;
   }
   const welt=solid(p,new T.BoxGeometry(.060,.006,.009),wool,.102,-.102,.324);welt.rotation.y=.10;
   panel([[.076,-.107,.329],[.089,-.112,.342],[.116,-.110,.333],[.119,-.106,.328]],pocket);
   tieMotion=collarAndTie(p);
   ellipsoid(p,leather,.018,-.103,.207,.006,.003,.006);
   ellipsoid(p,leather,.020,-.099,.136,.0065,.003,.0065);
   seam(p,[[0,.083,-.069],[0,.086,.16],[0,.113,.326],[0,.070,.462]],wool,.0018);
   solid(p,new T.BoxGeometry(.028,.008,.015),steel,0,-.102,.038);
   solid(p,new T.BoxGeometry(.019,.009,.009),leather,0,-.107,.038);
 }
 function makeTrousers(){
   // One welded garment, not a hip cap above two disconnected tubes. The front
   // and back of the seat share a saddle seam, and only the legs split below it.
   const pts=[],ix=[],fit=[],n=16;
   const push=(x,y,z,bone=null,blend=0)=>{const i=pts.length/3;pts.push(x,y,z);fit.push({bone,blend});return i;};
   const spine=[[.990,.144,.089,.087],[.950,.159,.102,.104],[.892,.165,.105,.109],[.844,.166,.102,.105],[.802,.160,.089,.097]];
   const tail=[[.762,.085,.073,0,.28],[.724,.082,.073,.006,.58],[.677,.073,.067,.003,.94],[.608,.063,.059,.005,1],[.547,.054,.054,.003,1],[.489,.051,.052,.001,1]];
   const h=spine.map(()=>[null,null]);
   const saddle=[];
   function connect(a,b,sign,loop=false){
    const count=loop?a.length:a.length-1;
    for(let k=0;k<count;k++){
     const next=(k+1)%a.length,p=a[k],q=a[next],r=b[next],s=b[k];
     if(sign>0)ix.push(p,s,r,p,r,q);else ix.push(p,r,s,p,q,r);
    }
   }
   for(const sign of [1,-1]){
    const bone=parts[sign===1?11:8];
    let prev=null;
    spine.forEach(([z,rx,front,back],j)=>{
     const half=[];
     for(let k=0;k<=n;k++){
      const a=-Math.PI/2+Math.PI*k/n;
      const y=Math.sin(a)*(a<0?front:back);
      const edge=k===0?0:k===n?1:-1;
      const id=edge>=0?(h[j][edge]??(h[j][edge]=push(0,y,z))):push(sign*rx*Math.cos(a)**.91,y,z);
      half.push(id);
     }
     if(prev)connect(prev,half,sign);
     prev=half;
    });
    const fork=prev.slice();
    for(let k=1;k<n;k++){
     const y=(Math.cos(Math.PI*k/n)+1)*.093-.089;
     const z=.802-.073*Math.sin(Math.PI*k/n)**.80;
     fork.push(saddle[k]??(saddle[k]=push(0,y,z)));
    }
    prev=fork;
    tail.forEach(([z,rx,ry,dy,blend])=>{
     const loop=[];
     for(let k=0;k<2*n;k++){
      const a=-Math.PI/2+Math.PI*k/n,c=Math.cos(a),u=Math.sin(a);
      const crease=1+.024*Math.cos(a*4);
      loop.push(push(sign*(Math.abs(bone.position.x)+rx*c*crease),dy+ry*u*crease,z,bone,blend));
     }
     connect(prev,loop,sign,true);prev=loop;
    });
   }
   const clothMesh=tri(parts[0],pts,ix,wool);
   clothMesh.name='continuous tailored trousers';
   clothMesh.frustumCulled=false;
   const pos=clothMesh.geometry.attributes.position;
   pos.setUsage(T.DynamicDrawUsage);
   const original=pos.array.slice(),v=new T.Vector3();
   let old=0;
   return {update(){
    const angle=parts[8].rotation.x;
    if(Math.abs(angle-old)<.002&&!(angle===0&&old!==0))return;
    old=angle;
    for(let i=0;i<fit.length;i++){
     const {bone,blend}=fit[i];if(!bone||!blend)continue;
     const j=i*3,x=original[j],y=original[j+1],z=original[j+2];
     v.set(x,y,z).sub(bone.position).applyQuaternion(bone.quaternion).add(bone.position);
     pos.setXYZ(i,x+(v.x-x)*blend,y+(v.y-y)*blend,z+(v.z-z)*blend);
    }
    pos.needsUpdate=true;clothMesh.geometry.computeVertexNormals();
   }};
 }
 function jacketWithSleeves(){
   const sections=[
    [-.201,.192,.136,.001],[-.192,.192,.136,.001],[-.145,.190,.132,.002],
    [-.099,.186,.141,.001],[-.053,.179,.139,.001],[.002,.171,.130,.001],
    [.049,.162,.117],[.152,.146,.091],[.228,.158,.096],[.303,.182,.109],
    [.390,.199,.111,.002],[.448,.189,.095,.004],[.476,.138,.075,.002],[.49,.062,.062]
   ];
   const n=48,pts=[],idx=[],motion=[];
   const holes=[{side:1,bone:parts[6],lo:9,hi:16,theta:225},{side:-1,bone:parts[4],lo:31,hi:38,theta:45}];
   const loRow=9,hiRow=11,hem=[];
   for(const [z,rx,ry,dy=0] of sections){
    const lower=Math.max(0,Math.min(1,(.13-z)/.33));
    const opening=Math.max(.31*lower**1.2,Math.min(.72,(z-.221)*2.56));
    for(let k=0;k<n;k++){
     const a=-Math.PI/2+opening+(k/(n-1))*(2*Math.PI-2*opening);
     const flow=lower*(.0026*Math.sin(a*4)+.0019*Math.cos(a*7));
     const x=(rx+flow)*Math.cos(a),y=dy+(ry+flow)*Math.sin(a);
     const edge=z+lower*.020*Math.max(0,-Math.sin(a))**5;
     if(lower>0)hem.push({i:pts.length/3,x,y,z:edge,a,lower});
     pts.push(x,y,edge);
    }
   }
   for(let j=0;j<sections.length-1;j++)for(let k=0;k<n-1;k++){
    if(j>=loRow&&j<hiRow&&holes.some(h=>k>=h.lo&&k<h.hi))continue;
    const a=j*n+k,b=a+1,c=b+n,d=a+n;idx.push(a,b,c,a,c,d);
   }
   // Fold the lower edge inward, like a turned hem. The first two rows
   // fall below the trousers' top edge, rather than terminating inside it.
   const folded=pts.length/3;
   for(const h of hem.slice(0,n)){
    const x=h.x*.965,y=h.y*.952,z=h.z+.006;
    hem.push({...h,i:pts.length/3,x,y,z});pts.push(x,y,z);
   }
   for(let k=0;k<n-1;k++)idx.push(k,folded+k,folded+k+1,k,folded+k+1,k+1);
   // The sleeve cap starts at the actual armhole edge. Shared vertices keep
   // the normals and silhouette continuous instead of showing a separate joint.
   for(const {side,bone,lo,hi,theta} of holes){
    const edge=[],angle=[];
    const push=(j,k,a)=>{edge.push(j*n+k);angle.push(a*Math.PI/180);};
    const w=hi-lo,h=hiRow-loRow;
    for(let i=0;i<w;i++)push(loRow,lo+i,theta-90*i/w);
    for(let i=0;i<h;i++)push(loRow+i,hi,theta-90-90*i/h);
    for(let i=0;i<w;i++)push(hiRow,hi-i,theta-180-90*i/w);
    for(let i=0;i<h;i++)push(hiRow-i,lo,theta-270-90*i/h);
    let prev=edge;
    for(const [z,rx,ry,out,weight,blend] of [[-.059,.053,.053,.002,.59,.55],[-.125,.050,.049,.002,.94,1],[-.198,.046,.046,0,1,1],[-.276,.043,.043,0,1,1]]){
     const loop=[];
     for(let k=0;k<edge.length;k++){
      const a=angle[k],i=edge[k]*3,x=Math.cos(a)*rx+side*out,y=Math.sin(a)*ry;
      const base=new T.Vector3(x,y,z);
      loop.push(pts.length/3);
      const anchor=new T.Vector3(pts[i],pts[i+1],pts[i+2]);
      const p=base.clone().add(bone.position).lerp(anchor,1-blend);
      pts.push(p.x,p.y,p.z);
      motion.push({i:loop[k],anchor,base,bone,weight,blend});
     }
     for(let j=0;j<prev.length;j++){
      const k=(j+1)%prev.length,a=prev[j],b=prev[k],c=loop[k],d=loop[j];idx.push(a,b,c,a,c,d);
     }
     prev=loop;
    }
   }
   const m=tri(parts[1],pts,idx,cloth);m.name='blazer with joined shoulders';
   m.frustumCulled=false;
   const p=m.geometry.attributes.position;p.setUsage(T.DynamicDrawUsage);
   const old=holes.map(()=>new T.Quaternion(0,0,1,0)),v=new T.Vector3(),pose=new T.Quaternion();
   const neutral=new T.Quaternion();let previousHm=-1,previousSeat=-1,previousWalk=-1;
   return {update(t,walk=0,seated=0){
    const sway=Math.sin(t*.0095-.65)*(.002+.008*walk);
    const lining=Math.sin(t*.006)*walk;
    const drapeChanged=Number.isFinite(t)&&(Math.abs(sway-previousHm)+Math.abs(walk-previousWalk)>.00045||seated!==previousSeat);
    const sleevesChanged=holes.some((s,i)=>1-Math.abs(s.bone.quaternion.dot(old[i]))>.000002);
    if(!drapeChanged&&!sleevesChanged)return;
    if(drapeChanged){
     previousHm=sway;previousSeat=seated;previousWalk=walk;
     for(const j of hem){
      const weight=j.lower**2.2,front=Math.max(0,-Math.sin(j.a));
      p.setXYZ(j.i,j.x+sway*weight,
       j.y+weight*(-front*(.012*walk+.103*seated)+lining*Math.cos(j.a)*.005),
       j.z+weight*front*(.011*walk+.114*seated));
     }
    }
    if(sleevesChanged){
     holes.forEach((s,i)=>old[i].copy(s.bone.quaternion));
     for(const j of motion){
      pose.copy(neutral).slerp(j.bone.quaternion,j.weight);
      v.copy(j.base).applyQuaternion(pose).add(j.bone.position).lerp(j.anchor,1-j.blend);
      p.setXYZ(j.i,v.x,v.y,v.z);
     }
    }
    p.needsUpdate=true;m.geometry.computeVertexNormals();
   }};
 }
 function tailorLimbs(){
   shoulders=jacketWithSleeves();shoulders.update();
   trousers=makeTrousers();
   rings(parts[0],[[.975,.151,.096],[.954,.159,.102]],leather);
   for(const j of [4,6]){
    rings(parts[j+1],[[.031,.045,.045],[-.019,.044,.044],[-.076,.045,.045],[-.148,.037,.037],[-.221,.031,.033],[-.235,.031,.032]],cloth);
    rings(parts[j+1],[[-.228,.030,.031],[-.249,.029,.03]],shirt,24);
    for(let i=0;i<3;i++)ellipsoid(parts[j+1],leather,j===4?-.022:.022,-.024,-.202+i*.015,.004,.004,.004);
    seam(parts[j+1],[[.020,.032,-.061],[.017,.031,-.146],[.017,.025,-.224]],wool,.0015);
   }
   for(const j of [8,11]){
    rings(parts[j+1],[[.036,.052,.053],[-.065,.050,.051],[-.196,.048,.052],[-.314,.043,.045],[-.384,.040,.044],[-.408,.039,.042]],wool);
    seam(parts[j+1],[[0,-.052,.001],[0,-.051,-.142],[0,-.043,-.280],[0,-.042,-.389]],piping,.0014);
    const shoe=parts[j+2];
    rings(shoe,[[-.096,.048,.123,-.049],[-.077,.051,.129,-.050],[-.068,.051,.129,-.049]],sole);
    rings(shoe,[[-.075,.049,.125,-.050],[-.049,.050,.121,-.049],[-.019,.049,.096,-.027],[.025,.040,.059,.006],[.047,.035,.047,.004]],leather,36);
    seam(shoe,[[-.042,-.134,-.05],[0,-.15,-.044],[.042,-.134,-.05]],sole,.0014);
    for(let k=0;k<4;k++)seam(shoe,[[-.020,-.028-k*.012,.029-k*.009],[0,-.030-k*.012,.032-k*.009],[.020,-.028-k*.012,.029-k*.009]],sole,.0018);
   }
 }
 fetch('assets/explorer.bin').then(r=>{if(!r.ok)throw new Error('Guide mesh did not load');return r.arrayBuffer();}).then(buf=>{
  const view=new DataView(buf),size=view.getUint32(0,true);
  const bones=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,size)));
  let offset=4+size;
  for(let k=0;k<bones.length;k++){
   const [parent,pos,rot,n,m]=bones[k];
   const xyzn=new Float32Array(n*3),norm=new Float32Array(n*3),rgb=new Float32Array(n*3),idx=new Uint16Array(m);
   for(let i=0;i<n;i++){for(let j=0;j<3;j++){
    xyzn[i*3+j]=view.getInt16(offset+j*2,true)/16384;norm[i*3+j]=view.getInt8(offset+j+6)/127;rgb[i*3+j]=(view.getUint8(offset+j+9)/255)**2.2;
   }offset+=12;}
   for(let i=0;i<m;i++){idx[i]=view.getUint16(offset,true);offset+=2;}
   const keep=[2,14,15,16,17,18].includes(k);
   if(!faculty&&k===2)for(let j=0;j<n;j++){
    const a=j*3,z=xyzn[a+2],x=xyzn[a];
    const jaw=Math.max(0,1-Math.abs(z+.076)/.068);
    const y=xyzn[a+1],face=Math.min(1,Math.max(0,(-y-.050)/.036));
    xyzn[a]=x*(1+.041*jaw-.032*Math.max(0,z)/.18);
    const contour=Math.exp(-(((Math.abs(x)-.067)/.030)**2)) * Math.exp(-(((z+.025)/.040)**2));
    const bridge=Math.exp(-((x/.021)**2)-(((z+.004)/.043)**2));
    const tip=Math.exp(-((x/.019)**2)-(((z+.028)/.016)**2));
    xyzn[a+1]-=face*(.0041*contour+.0032*bridge+.0040*tip);
    if(z>.061)xyzn[a+2]-=.012*((z-.061)/.123)**1.35;
   }
   if(faculty&&k===2)for(let j=0;j<n;j++){
    const p=j*3;if(xyzn[p+2]>.055&&rgb[p]+rgb[p+1]+rgb[p+2]<.21){
     const shade=.15+Math.min(.17,Math.abs(xyzn[p]*2.2));
     rgb[p]=shade;rgb[p+1]=shade*.96;rgb[p+2]=shade*.91;
    }
   }
   let node=new T.Group();
   if(keep){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(xyzn,3));g.setAttribute('normal',new T.BufferAttribute(norm,3));g.setAttribute('color',new T.BufferAttribute(rgb,3));g.setIndex(new T.BufferAttribute(idx,1));if(!faculty&&k===2)g.computeVertexNormals();
    let material=shell;
    if(k>=4&&k<=7)material=cloth;
    else if([0,8,9,11,12].includes(k))material=wool;
    else if([10,13].includes(k))material=leather;
    node=new T.Mesh(g,k>=19?material.clone():material);
   }
   node.position.fromArray(pos);
   if(k===2){node.name="head and facial rig";node.position.z-=.040;}
   node.rotation.fromArray(rot);(parts[parent]||basis).add(node);parts.push(node);
   if(k===1)jacket(node);
   if(k===14||k===15)node.scale.set(.91,1,.83);
   if(!faculty&&(k===16||k===17)){
    node.scale.set(.94,1.08,.98);node.position.y-=.0025;
   }
   if(!faculty&&k===18){node.position.y-=.002;node.scale.y=1.33;}
  }
  mouthBase=parts[18].geometry.attributes.position.array.slice();
  tailorLimbs();
  if(!faculty)refineFace();
  ceremony();
  ready=true;root.visible=!faculty;window.requestAtlasFrame?.();
 }).catch(()=>{});
 const model={root,reach,isReady:()=>ready,move(t,walk,speech=null,graduation=false,seated=0){
   if(!ready)return;
   const seconds=t*.001,cycle=t*.011,stride=Math.sin(cycle)*walk;
   parts[0].position.set(.027*Math.sin(cycle)*walk,0,.028*Math.abs(stride));
   parts[0].rotation.z=.018*Math.sin(cycle)*walk;
   parts[1].rotation.x=.024*walk+.007*Math.sin(seconds*2.3);
   parts[1].rotation.z=.024*stride;
   parts[10].rotation.x=-parts[8].rotation.x-parts[9].rotation.x+.12*Math.max(0,stride);
   parts[13].rotation.x=-parts[11].rotation.x-parts[12].rotation.x+.12*Math.max(0,-stride);
   parts[8].rotation.x=.47*stride;parts[11].rotation.x=-.47*stride;
   trousers.update();
   parts[9].rotation.x=Math.max(0,-stride)*.56;parts[12].rotation.x=Math.max(0,stride)*.56;
   parts[4].rotation.set(-.28*stride,.105,0);parts[6].rotation.set(.28*stride,-.105,0);
   parts[5].rotation.set(-.12-.16*Math.max(0,stride),0,0);parts[7].rotation.set(-.12-.16*Math.max(0,-stride),0,0);
   parts[1].rotation.y=.01*Math.sin(t*.002);
   parts[2].rotation.z=.025*Math.sin(t*.0014)*(1-walk);
   regalia.forEach(g=>{g.visible=graduation;});
   for(let j=0;j<2;j++){
    const hand=hands[j],w=parts[19+j],side=j===0?-1:1;
    const sway=Math.sin(seconds*1.8+j);
    hand.set(.22+.028*sway,.34+.05*sway,seconds);
    // Palm normals point toward the trouser side seams; the thumbs sit forward.
    // Reach poses replace this base wrist rotation when presenting or waving.
    w.rotation.set(-.035+.02*sway,.05*side,side*(1.46+.055*sway));
   }
   if(graduation){
    const seconds=t*.001,breeze=Math.sin(seconds*2.7)*(.012+walk*.038);
    tassel.rotation.x=.11*Math.sin(seconds*2.7)+walk*.36*Math.sin(seconds*6);
    tassel.rotation.y=.08*Math.sin(seconds*3.3);
    for(const f of fabric){
     const v=f.mesh.geometry.attributes.position;
     for(let i=0;i<v.count;i++){
      const j=i*3, z=f.rest[j+2],weight=Math.min(1,Math.max(0,(.27-z)*1.15))**1.65;
      v.setX(i,f.rest[j]+weight*breeze*Math.sin(seconds*2.2+i*.18));
      v.setY(i,f.rest[j+1]+weight*(.008*Math.sin(seconds*2.6+i*.13)+walk*.041));
     }
     v.needsUpdate=true;
    }
   }
   const mouth=parts[18], aim=speech?Math.max(0,Math.min(1,speech.level||0)):0;
   smoothedMouth+=(aim-smoothedMouth)*.52;
   const phonetic=speech?.shape??0;
   smoothedRound+=(phonetic-smoothedRound)*.34;
   const blinkCycle=(seconds+(faculty?1.2:0))%4.27;
   const blink=blinkCycle<.19?Math.sin(Math.PI*blinkCycle/.19)**1.8:0;
   for(const i of [14,15])parts[i].scale.set(.91+smoothedRound*.03,1,.83-.73*blink);
   const emphasis=speech?Math.sin(Math.PI*Math.min(1,Math.max(0,(speech.beat||0))/2.15))**1.7:0;
   const smile=speech?.smile??(graduation?.66:.42-emphasis*.18);
   for(const i of [16,17])parts[i].position.z=.040+.005*emphasis+(i===16?1:-1)*.0014*Math.sin(seconds*1.3);
   const p=mouth.geometry.attributes.position;
   for(let k=0;k<p.count;k++){
    const a=k*3,x=mouthBase[a],corners=Math.pow(Math.min(1,Math.abs(x)/.032),2.3);
    p.setZ(k,mouthBase[a+2]+corners*smile*.009);
   }
   p.needsUpdate=true;
   mouth.scale.set(1+smile*.10-smoothedRound*.29,1,.71+smoothedMouth*1.32+smoothedRound*.16);
   mouth.position.z=-.070-smoothedMouth*.004;
   parts[2].rotation.x=(.022*Math.sin(seconds*1.9)+.035*emphasis)*(1-walk);
   if(speech&&speech.gestures!==false&&!graduation&&emphasis>.002){
    const sign=speech.cue%2===0?1:-1,second=speech.cue%4===2;
    const gesture=speech.gesture==='point'&&speech.cue!==0?1:0;
    const x=(.235+emphasis*(gesture?.097:.038))*sign;
    const y=1.0+(.26+.025*Math.sin(speech.time*3))*emphasis;
    const z=.097+(.24+gesture*.05)*emphasis;
    const target=root.localToWorld(new T.Vector3(x,y,z));
    // Blend toward the actual resting wrist, not a fixed pose, at sentence boundaries.
    const j=sign<0?0:1,w=parts[19+j],rest=w.getWorldPosition(new T.Vector3());
    target.lerpVectors(rest,target,Math.min(1,emphasis*1.5));
    reach(sign<0?'left':'right',target,.17+.12*emphasis,.65+emphasis*.27,seconds,sign*(.34+.60*emphasis),gesture*emphasis);
    if(second){
     const other=parts[19+(1-j)].getWorldPosition(new T.Vector3());
     const counter=root.localToWorld(new T.Vector3(-sign*.277,1.12,.217));
     other.lerp(counter,emphasis*.62);
     reach(sign<0?'right':'left',other,.19,.70,seconds,-sign*.58*emphasis);
    }
    parts[1].rotation.y+=.027*sign*emphasis;
    parts[2].rotation.z+=.029*sign*emphasis;
   }
   shoulders.update(t,walk,seated);tieMotion?.step(t,walk);
 },ride(t,lift=.6){
   if(!ready)return null;
   const rhythm=Math.sin(t*.0025);
   model.move(t,0,{time:t*.001,beat:0,cue:0,level:0,gestures:false,smile:.59+.10*lift},false,1);
   for(const [upper,lower,shoe] of [[8,9,10],[11,12,13]]){
    parts[upper].rotation.set(-1.40+(upper===8?.025:-.025),0,upper===8?-.13:.13);
    parts[lower].rotation.x=1.46+.04*rhythm;
    parts[shoe].rotation.x=-.07;
   }
   trousers.update();
   parts[1].rotation.x=-.035+.025*rhythm;
   parts[2].rotation.z=-.019+.046*lift;
   const lap=root.localToWorld(new T.Vector3(-.17,.91,.235));
   reach('left',lap,.21,.46,t*.001,-.12);
   const sign=root.localToWorld(new T.Vector3(.31+.025*rhythm,1.01+.34*lift,.225+.023*lift));
   return reach('right',sign,.71,.24,t*.001,.26);
 }};
 return model;
};

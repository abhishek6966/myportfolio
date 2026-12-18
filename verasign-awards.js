/* VeraSign 3D reenactment. The original event exhibit behind the podium remains unchanged. */
window.makeVeraSignAwards = function makeVeraSignAwards(T, chunk, guide, presenter, options = {}) {
  const {centerX = 5.35, routeZ = chunk.position.z} = options;
  const set = new T.Group();
  set.name = 'VeraSign • Awards reenactment';
  set.position.x = centerX;
  chunk.add(set);
  const boxGeo = new T.BoxGeometry(1,1,1);
  const mat = (color,roughness=.62,metalness=0) => new T.MeshStandardMaterial({color,roughness,metalness});
  const frame=mat(0x141823), oak=mat(0x4b3029), cardinal=mat(0x691f39);
  const gold=mat(0xd6aa58,.40,.45), silver=mat(0xc4ced8,.46,.32), bronze=mat(0xbd8a67,.47,.33);
  const ivory=mat(0xffedd5,.84);
  const edgeGlow=new T.MeshStandardMaterial({color:0xe5bd91,emissive:0xc78553,emissiveIntensity:.55,roughness:.53});
  const prop = new T.Group();
  prop.name='VeraSign team second-place certificate';
  chunk.add(prop);
  prop.visible=false;
  const addBox=(x,y,z,w,h,d,m,to=set)=>{
    const obj=new T.Mesh(boxGeo,m);
    obj.position.set(x,y,z);obj.scale.set(w,h,d);
    to.add(obj);return obj;
  };
  function sign(lines,width,height,colors){
    const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*height/width);
    const k=c.getContext('2d');
    k.fillStyle=colors[0];k.fillRect(0,0,c.width,c.height);
    k.strokeStyle=colors[1];k.lineWidth=5;k.strokeRect(10,10,c.width-20,c.height-20);
    k.fillStyle=colors[2];k.textAlign='center';k.textBaseline='middle';
    for(const [words,y,size,weight] of lines){
      k.font=weight+' '+size+'px system-ui,sans-serif';
      k.fillText(words,c.width/2,c.height*y,c.width*.88);
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    return new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,toneMapped:false}));
  }
  addBox(0,.127,1.66,5.6,.144,3.0,frame);
  addBox(0,.199,1.66,5.6,.024,3.0,oak);
  addBox(0,.107,3.17,5.56,.077,.028,cardinal);
  addBox(0,.159,3.19,5.47,.013,.019,gold);
  const deck=.211, podiumFront=1.69;
  for(const [x,n,h,trim,letter] of [[-1.03,2,.46,silver,'#e1eafa'],[.02,1,.68,gold,'#ffe1a1'],[1.07,3,.35,bronze,'#ffcba8']]){
    addBox(x,deck+h/2,1.18,.99,h,1.0,frame);
    addBox(x,deck+h+.003,1.18,1.01,.042,1.019,trim);
    addBox(x,deck+h/2,podiumFront,.96,h-.09,.012,cardinal);
    const glyph=sign([[String(n),.5,n===2?234:240,780]],.69,h-.107,['#4f1c30','#845467',letter]);
    glyph.position.set(x,deck+h/2,podiumFront+.012);
    set.add(glyph);
  }
  // The second-place approach is from stage left. No stair covers the number.
  addBox(-1.75,deck+.108,1.18,.46,.216,.62,frame);
  addBox(-1.75,deck+.225,1.18,.46,.018,.62,silver);
  addBox(-1.75,deck+.215,1.493,.43,.012,.008,edgeGlow);
  for(const x of [-2.46,2.46])addBox(x,.215,1.79,.018,.010,2.55,edgeGlow);
  addBox(0,.095,3.27,1.77,.09,.26,frame);
  addBox(0,.142,3.27,1.77,.019,.26,oak);

  addBox(0,0,0,.46,.33,.034,cardinal,prop);
  addBox(0,0,.028,.435,.303,.023,ivory,prop);
  const certificate=sign([['VERASIGN TEAM',.24,38,700],['SECOND PLACE',.47,58,800],['Stevens Product Management Pro Hackathon',.71,27,600]],.425,.296,['#faedcf','#a87a43','#5a2837']);
  certificate.position.z=.042;
  prop.add(certificate);

  const path = (x,y,d) => new T.Vector3(centerX+x,y,routeZ+d);
  const limit = t => Math.max(0,Math.min(1,t));
  const smooth = t => {t=limit(t);return t*t*(3-2*t);};
  const span=(t,start,end)=>smooth((t-start)/(end-start));
  // Cache the torso's un-deformed local surface; sleeves are joined to
  // that mesh but are excluded by the core x/y slice at initialization.
  let torso=null,torsoCore=null;
  const vertex=new T.Vector3(),coreWorld=new T.Vector3(),propWorld=new T.Vector3();
  function frontClearance(center,blend){
    if(!torso)torso=guide.root.getObjectByName('blazer with joined shoulders');
    if(!torso)return;
    torso.updateWorldMatrix(true,false);
    if(!torsoCore){
      torsoCore=[];
      const pos=torso.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        vertex.fromBufferAttribute(pos,i);
        guide.root.worldToLocal(torso.localToWorld(vertex));
        if(Math.abs(vertex.x)<.185&&vertex.y>.70&&vertex.y<1.48)torsoCore.push(i);
      }
    }
    const pos=torso.geometry.attributes.position;
    let front=-Infinity;
    for(const i of torsoCore){
      coreWorld.fromBufferAttribute(pos,i).applyMatrix4(torso.matrixWorld);
      if(Math.abs(coreWorld.x-center.x)<.27&&Math.abs(coreWorld.y-center.y)<.26)front=Math.max(front,coreWorld.z);
    }
    if(Number.isFinite(front))center.z+=Math.max(0,front+.091-center.z)*blend;
  }
  let start=0,active=false,phase='',framing=0;
  function enter(now){active=true;start=now;phase='';}
  function leave(){
    if(active)presenter.root.visible=false;
    active=false;prop.visible=false;phase='';framing=0;
  }
  function show(now,reduced=false,speech=null){
    if(!active||!guide.isReady()||!presenter.isReady())return false;
    const u=reduced?8.9:Math.max(0,(now-start)/1000);
    framing=reduced?0:span(u,3.30,4.50)*(1-span(u,7.35,8.83));
    const advance=span(u,0,1.10), stepUp=span(u,1.15,1.87), onPodium=span(u,1.88,2.72);
    const walking=span(u,0,.24)*(1-span(u,2.29,2.72));
    const gx=-2.29+.45*advance+.18*stepUp+.63*onPodium;
    const gz=2.15-.81*advance-.13*stepUp+.02*onPodium;
    const fx=-2.51+.35*span(u,2.10,3.02),fz=1.86;
    const floor=deck+.234*stepUp+.226*onPodium+.005;
    const presentation=span(u,5.35,6.35);
    const release=span(u,4.64,5.06);
    // Forward travel follows the approach tangent, then turns via the audience
    // side to face the presenter, never a full spin through an unnatural posture.
    const walkingYaw=2.63-1.09*span(u,.76,1.58);
    const finalYaw=-.80*(1-span(u,4.9,5.8));
    const turning=span(u,2.23,3.1);
    guide.root.scale.setScalar(1.02);
    presenter.root.scale.setScalar(1.11);
    guide.root.position.copy(path(gx,floor,gz));
    presenter.root.position.copy(path(fx,deck,fz));
    guide.root.rotation.set(0,walkingYaw*(1-turning)+finalYaw*turning,0);
    presenter.root.rotation.set(0,1.20-.90*presentation,0);
    presenter.root.visible=true;
    // Do not layer generic narration gestures over the prop hand or the wave.
    const smile=span(u,5.42,6.17)*(1-span(u,8.1,9.4));
    const nod=span(u,5.34,5.80)*(1-span(u,5.97,6.70));
    const face=speech?{...speech,gestures:false,smile:.42+.25*smile}:{level:0,shape:0,beat:0,time:u,cue:0,gestures:false,smile:.42+.25*smile};
    guide.move(reduced?0:now,walking,face,false);
    presenter.move(reduced?0:now,.35*span(u,2.10,2.40)*(1-span(u,2.72,3.02)),null,false);
    presenter.root.rotation.x=.05*nod;

    const offering=span(u,2.92,3.93), recover=span(u,5.04,5.67);
    const baseHand=path(fx+.20,1.44,1.88);
    const offeredHand=path(-1.75,1.75,1.55);
    const pWrist=baseHand.lerp(offeredHand,offering).lerp(path(-1.94,1.25,1.80),recover);
    // The near hands meet the opposite ends of the same certificate.
    const fHand=presenter.reach('right',pWrist,.58*(1-release),.12,u,.16);
    const taking=span(u,3.72,4.48);
    const gWrist=path(gx-.19,floor+.95,gz+.13).lerp(path(-1.27,1.65,1.81),taking);
    gWrist.lerp(path(-.93,1.86,1.94),presentation);
    const gHand=guide.reach('left',gWrist,.08+.53*span(u,4.39,4.80),.12,u,-.14);
    let center=null;
    if(fHand&&gHand){
      const from=fHand.clone().add(new T.Vector3(.229,.012,.034));
      const to=gHand.clone().add(new T.Vector3(-.228,.022,.034));
      center=from.lerp(to,release);
      // Keep the full card in front of the torso, including its tilted rear
      // corners. The wrist is already placed forward, so correction is small.
      frontClearance(center,span(u,4.55,4.91));
      prop.position.copy(chunk.worldToLocal(propWorld.copy(center)));
      prop.rotation.set(-.075+.035*presentation,.09-.06*presentation,-.055+.055*presentation);
      prop.visible=true;
    }
    const cheer=span(u,5.84,6.36)*(1-span(u,7.13,7.93));
    if(cheer>.001){
      // The free palm moves out to the side before rising. Its envelope never
      // intersects the other hand, certificate, presenter, or the guide’s face.
      const wave=reduced?0:Math.sin((u-6.0)*7.8)*.075;
      const relaxed=path(-.80,1.48,1.38),raised=path(-.55+wave,2.30+.025*Math.cos(u*7.8),1.55);
      const fanning=1.26+.20*Math.sin((u-6.1)*7.8);
      guide.reach('right',relaxed.lerp(raised,cheer),.105+.034*Math.cos(u*5),fanning,u,.21+.37*wave,0,true);
    }
    phase=u<2.75?'Approaching the second-place podium':u<5.19?'Presenter hands over the certificate':u<8.70?'Celebrating with the VeraSign team':'VeraSign team · Second place';
    return true;
  }
  return {enter,leave,show,root:set,get phase(){return phase;},get framing(){return framing;}};
};

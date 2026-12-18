/* A single tracked diploma transfers from the presenter’s grip to the graduate’s. */
window.makeCommencementAction=function(T,scene,graduate,faculty,z){
 const floor=.36;
 const color=(c,roughness=.64,metalness=0)=>new T.MeshStandardMaterial({color:c,roughness,metalness});
 const diploma=new T.Group(),paper=color(0xf4e3be,.86),binding=color(0x6a2337,.46),foil=color(0xd7ac64,.39,.44);
 scene.add(diploma);diploma.visible=false;
 function box(w,h,d,x,y,zz,material){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),material);m.position.set(x,y,zz);diploma.add(m);
 }
 box(.345,.233,.024,0,0,0,binding);
 box(.322,.213,.011,0,0,.012,paper);
 box(.292,.006,.004,0,.087,.019,foil);box(.292,.006,.004,0,-.087,.019,foil);
 box(.005,.174,.004,-.141,0,.019,foil);box(.005,.174,.004,.141,0,.019,foil);
 for(let i=0;i<3;i++)box(i===0?.112:.144,i===0?.011:.004,.003,0,.033-i*.028,.021,foil);
 const seal=new T.Mesh(new T.CircleGeometry(.022,18),foil);seal.position.set(0,-.057,.023);diploma.add(seal);
 const p=(x,y,depth)=>new T.Vector3(x,y,z+depth);
 const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
 const span=(t,a,b)=>smooth((t-a)/(b-a));
 // Use the travel vector as the character’s forward direction (+Z), not the camera.
 const startX=.03,startDepth=.89,stopX=-1.31,stopDepth=-.24;
 const pathYaw=Math.atan2(stopX-startX,stopDepth-startDepth);
 const presenterYaw=Math.atan2(-2.33-stopX,-.38-stopDepth);
 const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
 let arrive=0, active=false,phaseName='',framing=0;
 function enter(now){arrive=now;active=true;phaseName='';}
 function leave(){active=false;framing=0;diploma.visible=false;faculty.root.visible=false;}
 function show(now,reduced,speech,voiceTime){
  if(!active||!graduate.isReady()||!faculty.isReady())return false;
  const u=reduced?13:Math.max(0,voiceTime??(now-arrive)/1000);
  framing=reduced?0:span(u,2.18,3.62)*(1-span(u,7.14,9.24));
  const milliseconds=reduced?0:now, stride=span(u,0,1.15)*(1-span(u,1.95,2.7));
  const approach=span(u,0,2.75),accept=span(u,5.02,5.58),presentation=span(u,6.25,8.02),wave=span(u,7.8,8.6)*(1-span(u,13,14.3));
  const gx=startX+(stopX-startX)*approach, gz=startDepth+(stopDepth-startDepth)*approach;
  const fx=-2.33,fz=-.38;
  graduate.root.scale.setScalar(1.22);faculty.root.scale.setScalar(1.25);
  graduate.root.position.set(gx,floor+.015*Math.abs(Math.sin(u*10))*stride,z+gz);
  faculty.root.position.set(fx,floor,z+fz);
  const arrivalTurn=span(u,2.44,3.18), audienceTurn=span(u,5.62,7.33);
  const heading=turn(turn(pathYaw,presenterYaw,arrivalTurn),.102,audienceTurn);
  graduate.root.rotation.set(0,heading,0);
  faculty.root.rotation.set(0,.85*(1-span(u,5.2,7.8))+.19,0);
  faculty.root.visible=true;diploma.visible=true;
  graduate.move(reduced?0:(u*1000),stride,speech,true);faculty.move(milliseconds,0,null,true);
  // Move the presenter’s wrist to the handoff, then lower it after release.
  const offer=span(u,2.54,4.06),recover=span(u,5.63,7.38);
  const fOffer=p(-1.86,1.70,.11),fRest=p(-2.11,1.53,.06),fRelease=p(-2.28,1.09,-.03);
  const fTarget=fRest.lerp(fOffer,offer).lerp(fRelease,recover);
  const fGrip=(1-span(u,5.02,5.60))*.94;
  const fHand=faculty.reach('left',fTarget,fGrip,.25,u);
  // The graduate grasps the opposite edge, opens their other hand, then waves.
  const gMeet=p(-1.49,1.70,.11),gCarry=p(-1.01,1.61,.19),gLift=p(-.98,1.94,.09);
  const gRest=p(gx+.16,1.02,gz+.04);
  const gTarget=gRest.lerp(gMeet,span(u,3.35,4.82)).lerp(gCarry,span(u,5.63,6.7)).lerp(gLift,presentation);
  const squeeze=.12+.83*span(u,4.74,5.26);
  const gHand=graduate.reach('right',gTarget,squeeze,.24,u);
  const swing=reduced?0:Math.sin((u-8.1)*5.0)*wave;
  const waveTarget=p(-1.88+swing*.12,2.25+swing*.06,.05);
  if(wave>.001)graduate.reach('left',p(gx-.22,1.02,gz).lerp(waveTarget,wave),.06,1.3,u);
  if(fHand&&gHand){
   const from=fHand.clone().add(new T.Vector3(.143,.005,.014));
   const to=gHand.clone().add(new T.Vector3(-.139,.010,.012));
   diploma.position.copy(from.lerp(to,accept));
   diploma.rotation.set(-.12+presentation*.08,.23*(1-accept)+presentation*.14,(-.14+.30*presentation)+swing*.04);
  }
  const next=u<3?'Approaching the stage':u<5.45?'Diploma handoff':u<8.2?'Receiving the diploma':u<14.5?'Celebration':'Looking ahead';
  if(next!==phaseName){phaseName=next;}
  return true;
 }
 return {enter,leave,show,get phase(){return phaseName;},get framing(){return framing;}};
};

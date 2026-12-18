(() => {
'use strict';
const T=window.THREE, data=window.portfolioTrainSkills, stage=document.querySelector('#skills-train-stage');
if(!stage||!Array.isArray(data)||!data.length)return;
const shell=stage.parentElement, topic=document.querySelector('#skills-train-topic'), skill=document.querySelector('#skills-train-skill');
const evidence=document.querySelector('#skills-train-evidence'), button=document.querySelector('#skills-train-play'), list=document.querySelector('#skills-train-list');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), span=7.5, step=3.45;
let time=0,last=0,rAF=0,ready=false,inView=false,paused=reduced.matches,key='',width=1,height=1,webGL=true;
let renderer,scene,camera,train,riders=[];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function evidenceLink(anchor,entry){
 anchor.href=entry.link;
 if(entry.link.startsWith('https://')){anchor.target='_blank';anchor.rel='noopener';}
 else{anchor.removeAttribute('target');anchor.removeAttribute('rel');}
 anchor.title=entry.evidence;
}
for(const [i,item] of data.entries()){
 const li=document.createElement('li'), name=document.createElement('strong'), proof=document.createElement('a'), caption=document.createElement('p');
 name.textContent=item.title;caption.textContent=item.skills.join(' · ');proof.textContent='See project';evidenceLink(proof,item);
 li.append(name,caption,proof);li.dataset.car=String(i);list.append(li);
}
function state(i,j){
 const id=i+':'+j;if(id===key)return;key=id;
 const x=data[i];topic.textContent=x.title;skill.textContent=x.skills[j];evidenceLink(evidence,x);
 shell.dataset.skillCar=String(i+1);shell.dataset.skillName=x.skills[j];
 shell.style.setProperty('--train-accent','#'+x.tone.toString(16).padStart(6,'0'));
}
state(0,0);
if(!T||!window.makeSkillsTrainModel||!window.makeGalleryGuide){
 shell.classList.add('skills-static');return;
}
function makeBanner(){
 const group=new T.Group();scene.add(group);group.visible=false;
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=246;
 const ctx=canvas.getContext('2d');
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 const back=new T.MeshStandardMaterial({color:0x23433c,roughness:.58,metalness:.24});
 const brass=new T.MeshStandardMaterial({color:0xd9b676,roughness:.35,metalness:.5});
 function box(x,y,z,w,h,d,mat){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);group.add(m);return m;}
 box(.98,.31,.036,1.89,.63,.058,back);
 box(.98,.31,.078,1.91,.65,.022,brass);
 const face=new T.Mesh(new T.PlaneGeometry(1.855,.602),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
 face.position.set(.98,.31,.092);group.add(face);
 const pole=new T.Mesh(new T.CylinderGeometry(.013,.015,.50,12),brass);
 pole.position.set(.034,.177,.041);pole.rotation.z=-.079;group.add(pole);
 const top=new T.Mesh(new T.SphereGeometry(.025,12,9),brass);top.position.set(.055,.418,.041);group.add(top);
 let stamp='';
 function label(entry,whose,i){
  const name=entry.skills[whose];const id=i+':'+name;if(id===stamp)return;stamp=id;
  const col='#'+entry.tone.toString(16).padStart(6,'0');
  const bg=ctx.createLinearGradient(0,0,768,246);
  bg.addColorStop(0,'#0e2825');bg.addColorStop(1,'#1d3836');
  ctx.fillStyle=bg;ctx.fillRect(0,0,768,246);
  ctx.fillStyle=col;ctx.fillRect(0,0,15,246);ctx.fillRect(42,222,104,6);
  ctx.fillStyle='#eed2a5';ctx.font='720 28px system-ui,sans-serif';
  ctx.fillText(entry.title.toUpperCase(),42,49,678);
  ctx.fillStyle='#fafffb';ctx.font='790 102px system-ui,sans-serif';
  if(ctx.measureText(name).width>685&&name.includes(' ')){
   const words=name.split(' '),m=Math.ceil(words.length/2);
   ctx.font='790 75px system-ui,sans-serif';
   ctx.fillText(words.slice(0,m).join(' '),42,126,681);
   ctx.fillText(words.slice(m).join(' '),42,201,681);
  }else ctx.fillText(name,42,165,680);
  tex.needsUpdate=true;
 }
 return {group,label,texture:tex};
}
const resize=()=>{
 if(!renderer)return;
 const r=stage.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
 if(w===width&&h===height)return;width=w;height=h;
 const aspect=w/h;
 const v=aspect<1.43?4.23:3.70,y=v/2;
 camera.left=-y*aspect;camera.right=y*aspect;camera.top=y;camera.bottom=-y;
 camera.updateProjectionMatrix();renderer.setSize(w,h,false);frame();
};
function launch(){
 if(ready||!webGL)return;
 try{
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  renderer.outputColorSpace=T.SRGBColorSpace;
  scene=new T.Scene();
  camera=new T.OrthographicCamera(-6,6,2,-2,.1,72);
  camera.position.set(.42,4.50,12.5);camera.lookAt(.42,1.50,0);
  scene.add(new T.HemisphereLight(0xfffbeb,0x94a4a9,2.05));
  const keyLight=new T.DirectionalLight(0xfff5da,2.5);keyLight.position.set(-3,7,9);scene.add(keyLight);
  const rim=new T.DirectionalLight(0xbde7ff,1.05);rim.position.set(3,4,-6);scene.add(rim);
  train=window.makeSkillsTrainModel(T,scene,data);
  riders=[];
  stage.append(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden','true');
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();webGL=false;stage.classList.add('train-context-lost');button.hidden=true;});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{webGL=true;stage.classList.remove('train-context-lost');for(const rider of riders)rider.banner.texture.needsUpdate=true;button.hidden=false;frame();});
  button.hidden=false;ready=true;shell.classList.add('skills-3d-ready');
  new ResizeObserver(resize).observe(stage);resize();
 }catch(err){shell.classList.add('skills-static');webGL=false;renderer?.dispose();}
}
function showRiders(ms){
 const left=camera.left+.42-1.44,right=camera.right+.42+1.44;
 const onScreen=train.anchors.map((_,car)=>car)
  .filter(car=>train.root.position.x-car*step>=left&&train.root.position.x-car*step<=right);
 const needed=new Set(onScreen);
 for(const r of riders)if(!needed.has(r.car)){r.car=-1;r.guide.root.visible=false;r.banner.group.visible=false;}
 for(const idx of onScreen){
  const seat=train.anchors[idx];
  let r=riders.find(x=>x.car===idx);
  if(!r){
   r=riders.find(x=>x.car===-1);
   if(!r){r={guide:window.makeGalleryGuide(T,scene),banner:makeBanner(),car:-1};riders.push(r);}
   r.car=idx;seat.add(r.guide.root);
  }
  if(!r.guide.isReady()){r.banner.group.visible=false;continue;}
  r.guide.root.visible=true;r.guide.root.scale.setScalar(.84);
  r.guide.root.position.set(-.55,-.72,.105);
  r.guide.root.rotation.set(0,.33,0);
  const cadence=reduced.matches?0:(time+idx*.39)/2.13;
  const displayed=Math.floor(cadence)%data[idx].skills.length;
  const phase=cadence-Math.floor(cadence);
  const lift=.55+.40*Math.sin(Math.PI*phase)**.70;
  const at=r.guide.ride(reduced.matches?0:ms,lift);
  const part=r.banner.group;
  if(!at){part.visible=false;continue;}
  r.banner.label(data[idx],displayed,idx);
  part.visible=true;part.position.copy(at);
  const tilt=reduced.matches?0:Math.sin(ms*.0035+idx)*.032*lift;
  part.rotation.set(-.04,-.08+tilt,tilt*.7);
 }
 shell.dataset.visibleRiders=String(riders.filter(r=>r.car!==-1&&r.guide.isReady()).length);
}
function draw(ms){
 rAF=0;if(!ready||!inView||!webGL)return;
 const anim=!paused&&!reduced.matches;
 if(last&&anim)time+=Math.min(.065,Math.max(0,(ms-last)*.001));
 last=ms;
 const end=data.length*span;
 if(time>=end+1.50)time=0;
 const i=clamp(Math.floor(time/span),0,data.length-1),piece=reduced.matches?0:(time+i*.39)/2.13;
 const j=Math.floor(piece)%data[i].skills.length;
 const tail=clamp((time-end)/1.5,0,1);
 const start=Math.min(1,.3+time*2.4);
 renderer.domElement.style.opacity=String(Math.min(start,1-tail));
 train.root.position.x=time/span*step-1.44+tail*1.1;
 train.animate(time,anim);
 state(i,j);
 showRiders(ms);
 renderer.render(scene,camera);
 if(anim||riders.some(r=>!r.guide.isReady()&&ms<initialTry+5500))frame();
}
function frame(){if(inView&&!rAF&&ready&&webGL)rAF=requestAnimationFrame(draw);}
let initialTry=0;
function syncButton(){
 const text=button.querySelector('.train-toggle-text');
 if(text)text.textContent=paused?'Play':'Pause';
 button.setAttribute('aria-pressed',String(paused));
 button.hidden=!ready||reduced.matches;
}
button.addEventListener('click',()=>{paused=!paused;last=0;syncButton();frame();});
reduced.addEventListener('change',()=>{paused=reduced.matches;last=0;syncButton();frame();});
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting;
 if(inView){initialTry=performance.now();launch();syncButton();frame();}
 else{if(rAF)cancelAnimationFrame(rAF);rAF=0;last=0;}
},{threshold:.08}).observe(stage);
})();

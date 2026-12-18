(() => {
'use strict';
const D=window.portfolioAtlasContent||{}, $=(s,p=document)=>p.querySelector(s), viewport=$('#atlas-viewport'), host=$('#atlas-world');
if(!viewport||!host)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)'), T=window.THREE;
const byProduct=new Map((D.products||[]).map(x=>[x.title,x]));
const product=(key,title,subtitle,when='Independent product')=>({...(byProduct.get(title)||{}),key,title,kind:'products',subtitle,when});
const items=[
 {key:'stevens',short:'Academic journey',title:'Stevens Institute of Technology',subtitle:'I joined Stevens in Fall 2025 to pursue my M.S. in Business Analytics & Artificial Intelligence.',anchor:'stevens-coursework',kind:'stevens',when:'Fall 2025 · Academic journey'},
 {key:'leadership',title:'Marketing Head',subtitle:'I supported event promotion, communications, and outreach across the semester.',image:D.leadership,url:D.leadershipUrl,anchor:'atlas-tour',kind:'stevens',when:'Jan–Apr 2026 · Leadership'},
 {key:'vera',title:'VeraSign · Second place',subtitle:'Second place at the Stevens Product Management Pro Hackathon. Our team designed a way to screen rental listings before paying a deposit.',anchor:'case-vera',kind:'stevens',when:'2026 · Achievement'},
 {key:'research',title:'Summer Research Fellowship',subtitle:'I built AI Research Hub for this fellowship: PDF discovery, organized sources, ZIP downloads, and an Excel tracker.',url:'https://github.com/abhishek6966/AI_Research_Hub',anchor:'stevens-coursework',kind:'analytics',when:'Summer 2026 · Awarded fellowship'},
 {key:'devlin',title:'Devlin Hair capstone',subtitle:'Industry Capstone Experience. My focus was the sales data workflow and Power BI reporting.',anchor:'case-pipeline',kind:'analytics',when:'2026 · Industry capstone'},
 product('splitus','Splitus','Split shared items by quantity, settle with different payers, and see where your money goes.'),
 product('authrent','Authrent','Discover whole homes, individual rooms, or potential roommates.'),
 product('bipplo','Bipplo','Autofill supported applications, review your entries, and track what you’ve sent.','December 2026 · Published extension'),
 product('hamroo','Hamroo','Watch supported YouTube videos together, talk over group voice, and discover music based on your taste.'),
 product('nurabilt','Nurabilt','Separate patient and clinician workspaces for healthcare information and documentation.'),
 product('earbridge','EarBridge','Route phone microphone audio to an earbud and tune the listening controls.'),
 product('transcript','YouTube Transcribe Downloader','Original text, transliteration, and timed transcript views.'),
 {key:'pagefossil',title:'PageFossil',subtitle:'Save observed form states for offline replay and export structured field data.',anchor:'app-pagefossil',kind:'products',when:'Open source · GitHub Pages'},
 product('atlasbi','Atlas BI','Turn spreadsheets, documents, and scans into traceable business dashboards.','Independent product · GitHub'),
 product('kibotai','KibotAI','A local-first workspace for chat, agents, images, and presentations.','Independent product · GitHub'),
 {key:'finale',short:'Future commencement',title:'Looking ahead',subtitle:'Expected graduation: May 2027. Open to opportunities in analytics, AI, product, and supply chain.',anchor:'contact',kind:'next',when:'On the road to graduation · Expected May 2027'},
];
const zones={
 analytics:['Stevens · Analytics waterfront','#ffc29b'],
 stevens:['Stevens · Campus pavilion','#f7a8c2'],
 products:['Product harbor','#7ee7e3'],
 engineering:['Engineering docks','#f7d482'],
 next:['Looking ahead','#ffd597']
};
let index=0, sceneSelect=()=>{}, restartAward=()=>{}, mode='off', timer=0, serial=0, requested=false, finished=false;
const next=$('#atlas-next'),prev=$('#atlas-prev'),link=$('#atlas-open'),play=$('#atlas-play'),notes=$('#atlas-notes'),progress=$('#atlas-progress');
const audio=$('#atlas-audio'),listen=$('#atlas-listen'),status=$('#atlas-audio-status'),caption=$('#atlas-caption'),transcript=$('#atlas-transcript');
const transcriptButton=$('#atlas-transcript-toggle');
function setTranscript(open){
 transcript.hidden=!open;caption.hidden=open;
 transcriptButton.setAttribute('aria-expanded',String(open));
 transcriptButton.textContent=open?'Back to caption':'Transcript';
 if(open)transcript.firstElementChild.scrollTop=0;
 else caption.scrollTop=0;
}
const tracks=window.atlasTracks||[];
const endCard=$('#atlas-end-card');
const publicContact=D.contact||{};
let finaleNarrationStarted=false;
const isFinale=()=>items[index].key==='finale';
if(publicContact.resume&&/^media\//.test(publicContact.resume))$('#atlas-end-resume').href=publicContact.resume;
if(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(publicContact.email||''))$('#atlas-end-email').href='mailto:'+publicContact.email;
if(/^https:\/\/(?:www\.)?linkedin\.com\/in\//i.test(publicContact.linkedin||''))$('#atlas-end-linkedin').href=publicContact.linkedin;
function showEndCard(show=true){
 if(!endCard)return;
 endCard.hidden=!(show&&isFinale());
 link.hidden=isFinale();
}
const links={stevens:'View coursework',leadership:'View the club announcement',vera:'Explore the VeraSign case study',research:'View AI Research Hub',devlin:'Try the Power BI workflow demo',splitus:'Try the quantity-split example',hamroo:'Explore the Hamroo features',pagefossil:'Explore PageFossil',atlasbi:'Explore Atlas BI',kibotai:'Explore KibotAI',finale:'Resume and contact'};
const boardPrev=$('#atlas-board-prev'),boardNext=$('#atlas-board-next'),boardCount=$('#atlas-board-count');
let boardStep=0,boardLock=false,boardChangedAt=performance.now(),boardUpdate=()=>{},openBoard=()=>{},syncFullBoard=()=>{};
const modal=$('#atlas-board-dialog'), modalPrev=$('#atlas-modal-prev'),modalNext=$('#atlas-modal-next');
function showBoard(step,elapsed=0){
 const slides=window.stevensBoards[items[index].key];
 const to=Math.max(0,Math.min(slides.length-1,step));
 if(to!==boardStep){boardChangedAt=performance.now();}
 boardStep=to;
 const label=String(boardStep+1)+' / '+slides.length+' · '+slides[boardStep].title;
 if(boardCount.textContent!==label){
  boardCount.textContent=label;
  boardCount.setAttribute('aria-label','Expand exhibit: '+label);
  $('#atlas-board-dialog-title').textContent=slides[boardStep].title;
 }
 boardPrev.disabled=modalPrev.disabled=boardStep===0;
 boardNext.disabled=modalNext.disabled=boardStep===slides.length-1;
 boardUpdate();if(modal.open)syncFullBoard();
}
for(const b of [boardPrev,modalPrev])b.addEventListener('click',()=>{boardLock=true;makeManual();showBoard(boardStep-1);});
for(const b of [boardNext,modalNext])b.addEventListener('click',()=>{boardLock=true;makeManual();showBoard(boardStep+1);});
boardCount.addEventListener('click',()=>openBoard());
function currentCue(t){
 const arr=tracks[index]?.cues||[];
 let n=0;while(n+1<arr.length&&arr[n+1][0]<=t)n++;
 return [n,arr[n]?.[0]||0,arr[n]?.[1]||''];
}
function updateAudioUI(){
 const speaking=!audio.paused&&!audio.ended;
 notes.classList.toggle('is-speaking',speaking);
 play.textContent=mode==='auto'?'Pause tour':finished?'Replay tour':'Play narrated tour';
 play.setAttribute('aria-pressed',String(mode==='auto'));
 listen.textContent=(speaking||requested)?'Pause':(audio.currentTime>0&&!audio.ended?'Resume':'Listen');
}
function stopAudio(message){
 ++serial;clearTimeout(timer);requested=false;mode='off';audio.pause();updateAudioUI();
 if(message)status.textContent=message;
}
function makeManual(){
 if(mode==='auto'){mode='manual';if(audio.ended){clearTimeout(timer);requested=false;}updateAudioUI();}
}
function revealFinaleContact(){
 if(!isFinale()||!finaleNarrationStarted)return;
 const cue=tracks[index]?.cues?.find(([_,text])=>/^(?:thank you|thanks)\b/i.test(text));
 if(cue&&audio.currentTime>=cue[0])showEndCard();
}
function updateCaption(){
 if(!tracks[index])return;
 const [cue,start,phrase]=currentCue(audio.currentTime);
 revealFinaleContact();
 if(phrase&&caption.textContent!==phrase){caption.textContent=phrase;caption.scrollTop=0;}
 if(!boardLock){
  const slide=items[index].key==='splitus'?(audio.currentTime<2.65?0:cue+1):cue;
  showBoard(slide,audio.currentTime-start);
 }

}
function playAudio(){
 const track=tracks[index];
 if(!track){stopAudio('Audio unavailable. You can still read the exhibit.');return;}
 if(audio.ended){
  audio.currentTime=0;
  if(isFinale()){finaleNarrationStarted=false;showEndCard(false);}
 }
 const request=++serial;
 requested=true;updateAudioUI();status.textContent='Loading narration…';
 audio.play().catch(()=>{
  if(request!==serial)return;
  stopAudio(isFinale()?'Tap Listen to start the closing narration.':'Tap Listen to start audio.');
 });
}
function queueAudio(){
 clearTimeout(timer);
 if(mode==='off')return;
 // Start the finale on the same media element immediately, without another timer.
 if(isFinale()){playAudio();return;}
 requested=true;updateAudioUI();status.textContent='Narration starts when you arrive…';
 const request=serial;
 timer=setTimeout(()=>{if(request===serial&&mode!=='off'&&!document.hidden)playAudio();},motion.matches||!viewport.classList.contains('world-ready')?0:1430);
}
function setExhibitLink(x){
 const external=/^https:\/\//i.test(x.url||'');
 link.href=external?x.url:'#'+x.anchor;
 if(external){link.target='_blank';link.rel='noopener';}
 else{link.removeAttribute('target');link.removeAttribute('rel');}
}
function prepareAudio(x){
 const track=tracks[index];audio.pause();
 audio.preload=isFinale()?'auto':'none';
 if(track){audio.src=track.src;}else{audio.removeAttribute('src');audio.load();}
 $('#atlas-transcript-text').textContent=track?.cues.map(x=>x[1]).join(' ')||x.subtitle;
 setTranscript(false);
 caption.textContent=x.subtitle;
 status.textContent=mode==='off'?'Off until you press play':'Ready to play';
 progress.max=items.length;progress.value=index+1;
 link.textContent=links[x.key]||'Explore this project';
 setExhibitLink(x);
 updateAudioUI();
}
play.addEventListener('click',()=>{
 if(mode==='auto'){stopAudio('Tour paused');return;}
 mode='auto';
 if(finished){finished=false;select(0,false);}
 clearTimeout(timer);playAudio();
});
listen.addEventListener('click',()=>{
 if(!audio.paused||requested){stopAudio('Narration paused');return;}
 mode='manual';finished=false;clearTimeout(timer);playAudio();
});
audio.addEventListener('playing',()=>{requested=false;if(isFinale())finaleNarrationStarted=true;status.textContent='Playing this stop';if(items[index].key==='vera'&&audio.currentTime<.25)restartAward();updateAudioUI();});
audio.addEventListener('pause',()=>{
 if(isFinale()&&finaleNarrationStarted&&!audio.ended&&audio.currentTime>0){
  status.textContent='Closing narration paused';
 }
 updateAudioUI();
});
audio.addEventListener('timeupdate',updateCaption);
audio.addEventListener('ended',()=>{
 if(!audio.ended)return;
 requested=false;updateCaption();
 if(mode==='auto'&&index<items.length-1){
  if(index===items.length-2&&!document.hidden){select(index+1);return;}
  status.textContent='Moving to the next stop';
  const request=serial;
  timer=setTimeout(()=>{if(mode==='auto'&&request===serial&&!document.hidden)select(index+1);},480);
 }else if(index===items.length-1){
  finished=mode==='auto';mode='off';
  status.textContent='Tour complete';
  revealFinaleContact();
 }else status.textContent='Narration finished';
 updateAudioUI();
});
audio.addEventListener('error',()=>{if(mode!=='off')stopAudio('Audio unavailable. Open the transcript.');});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode!=='off')stopAudio('Tour paused');});
transcriptButton.addEventListener('click',()=>{const open=transcript.hidden;if(open)makeManual();setTranscript(open);});
function select(i, speak=true){
 ++serial;clearTimeout(timer);requested=false;finished=false;finaleNarrationStarted=false;
 const jump=Math.abs(i-index)>1;
 index=Math.max(0,Math.min(items.length-1,i));
 const x=items[index],zone=zones[x.kind];
 showEndCard(false);
 $('#atlas-region').textContent=x.when||zone[0];$('#atlas-title').textContent=x.title;
 $('#atlas-count').value=(index+1)+' / '+items.length;
 setExhibitLink(x);prev.disabled=index===0;next.disabled=index===items.length-1;
 viewport.style.setProperty('--zone',zone[1]);host.closest('.atlas-front').style.setProperty('--zone',zone[1]);
 boardLock=false;boardChangedAt=performance.now();showBoard(0);prepareAudio(x);sceneSelect(index,jump);if(speak)queueAudio();
}
prev.addEventListener('click',()=>select(index-1));next.addEventListener('click',()=>select(index+1));
viewport.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1));}});
link.addEventListener('click',e=>{
 stopAudio('Tour paused');
 const x=items[index];
 if(x.kind==='products'){
   const input=$('#project-search');
   if(input?.value){input.value='';input.dispatchEvent(new Event('input'));}
   if(x.key==='hamroo'){const details=$('#app-hamroo [data-product-expand]');if(details?.getAttribute('aria-expanded')==='false')details.click();}
 }
 const target=document.getElementById(x.anchor);
 if(target&&x.anchor.startsWith('project-'))target.querySelector('details')?.setAttribute('open','');
});
const fallbackArt=$('#atlas-fallback-art'),fallbackLabel=$('#atlas-fallback-label'),reload3d=$('#atlas-reload-3d');
const lightRender=matchMedia('(pointer:coarse)').matches||/iP(?:hone|ad|od)/.test(navigator.userAgent);
let fallbackActive=false,fallbackKey=-1,fallbackPanel=null;
reload3d.addEventListener('click',()=>location.reload());
function renderFallback(){
 if(!fallbackActive)return;
 const stop=items[index],zone=zones[stop.kind],s=window.stevensBoards?.[stop.key]?.[boardStep];
 if(T&&window.makeStevensBoard&&s){
  if(fallbackKey!==index){
   fallbackPanel?.tex.dispose();fallbackPanel=window.makeStevensBoard(T,stop,index,zone);fallbackKey=index;
   fallbackArt.replaceChildren(fallbackPanel.canvas);
  }
  fallbackPanel.draw(boardStep,0,false);
  fallbackPanel.canvas.setAttribute('role','img');fallbackPanel.canvas.setAttribute('aria-label',s.title);
  if(modal.open)syncFallbackModal();
 }else if(fallbackKey!==index){
  fallbackKey=index;const copy=document.createElement('div');copy.className='atlas-fallback-copy';
  const heading=document.createElement('strong'),summary=document.createElement('p');
  heading.textContent=stop.title;summary.textContent=stop.subtitle;copy.append(heading,summary);
  fallbackArt.replaceChildren(copy);
 }
}
function syncFallbackModal(){
 if(!fallbackPanel)return;
 const wrap=$('#atlas-board-full');let c=wrap.querySelector('canvas[data-fallback]');
 if(!c){c=document.createElement('canvas');c.dataset.fallback='true';c.width=1024;c.height=576;c.setAttribute('role','img');wrap.replaceChildren(c);}
 c.setAttribute('aria-label',window.stevensBoards[items[index].key][boardStep].title);
 c.getContext('2d').drawImage(fallbackPanel.canvas,0,0);
}
function openFallback(){
 if(!fallbackPanel||modal.open)return;
 makeManual();boardLock=true;syncFallbackModal();modal.showModal();
}
function enableFallback(message){
 fallbackActive=true;viewport.classList.remove('world-ready');
 fallbackLabel.textContent=message;reload3d.hidden=false;
 $('#atlas-hint').textContent='You can still use Previous, Next, and narration.';
 renderFallback();
}
select(0);
const unavailable=()=>{
 boardUpdate=renderFallback;openBoard=openFallback;syncFullBoard=syncFallbackModal;
 window.requestAtlasFrame=renderFallback;enableFallback('Showing exhibit preview · 3D unavailable');
};
if(!T){unavailable();return;}
let renderer;
try {
 renderer=new T.WebGLRenderer({alpha:true,antialias:!lightRender||Math.min(screen.width,screen.height)<=820,precision:'highp',powerPreference:lightRender?'low-power':'default'});
}
catch {unavailable();return;}
renderer.setClearColor(0x000000,0);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.19;
const preferredTourDpr=Math.min(Math.max(devicePixelRatio||1,1.35),lightRender?1.75:2);
renderer.setPixelRatio(1);
renderer.domElement.setAttribute('aria-hidden','true');host.appendChild(renderer.domElement);
const scene=new T.Scene();
scene.fog=new T.FogExp2(0xb09ba4,.0085);
const camera=new T.PerspectiveCamera(50,1,.18,185);
scene.add(new T.HemisphereLight(0xe7efff,0x8c6c67,1.85));
const sun=new T.DirectionalLight(0xffd2a7,2.8);sun.position.set(-22,23,14);scene.add(sun);
const rand=(()=>{let n=17451;return()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};})();
const cube=new T.BoxGeometry(1,1,1);
const cyl=new T.CylinderGeometry(1,1,1,12);
const orb=new T.SphereGeometry(1,12,7);
const foliageGeo=new T.IcosahedronGeometry(1,1);
const mat=(c,r=.76,m=.08)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const colors={deck:mat(0x3d5267),base:mat(0x273347),tileA:mat(0x54657a),tileB:mat(0x465a71),frame:mat(0x2d394d,.43,.42),brass:mat(0xb38567,.55,.37),glass:mat(0x758ca7,.38,.42),timber:mat(0x765445),leaf:mat(0x345d64),leaf2:mat(0x527680),white:mat(0xd3d3dd),warm:glow(0xffdaba)};
function stoneTexture(){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 const d=g.createImageData(256,256);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   const r=(y*256+x)*4;
   const mineral=Math.sin(x*.116+Math.sin(y*.041)*3)*Math.sin(y*.088)*15;
   const pale=rand()*15+mineral+140;
   d.data[r]=pale*.94;d.data[r+1]=pale*.98;d.data[r+2]=pale*1.07;d.data[r+3]=255;
 }g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
colors.deck.map=stoneTexture();colors.tileA.map=colors.deck.map;colors.tileB.map=colors.deck.map;
const windowGlass=new T.MeshPhysicalMaterial({color:0xadcbe8,roughness:.12,metalness:.19,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide});
const stageTint={};const lightTint={};
Object.entries(zones).forEach(([k,z])=>{stageTint[k]=mat(new T.Color(z[1]).multiplyScalar(.68),.45,.28);lightTint[k]=glow(z[1]);});
function mesh(geo,material,x,y,z,w,h,d,parent=scene){
 const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
}
const spacing=9.5, chunks=[], boards=[], beacons=[];
const routeZ=items.map((_,i)=>-i*spacing);
const sea=new T.ShaderMaterial({
 uniforms:{time:{value:0}},
 vertexShader:`varying vec3 p; void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`precision mediump float; varying vec3 p; uniform float time;
 void main(){vec2 q=p.xz;float w=sin(q.x*.42+q.y*1.65+time*.65)*.18+sin(q.y*4.8-q.x*.31-time*1.12)*.13+sin(q.y*7.7+q.x*.9+time*.5)*.075;
 float d=length(p.xz-cameraPosition.xz);float shore=exp(-abs(q.x+11.+sin(q.y*.21)*2.)*.075);
 float glitter=pow(max(0.,sin(q.y*5.0+sin(q.x*2.)+time*.9)*sin(q.x*1.9-q.y*.31)),7.);
 vec3 c=mix(vec3(.035,.19,.27),vec3(.22,.36,.52),clamp(d/130.,0.,1.))+w*vec3(.14,.19,.26);
 c+=shore*glitter*vec3(.43,.26,.095); c=mix(c,vec3(.59,.57,.67),smoothstep(55.,140.,d));gl_FragColor=vec4(c,1.);}`
});
const lake=new T.Mesh(new T.PlaneGeometry(330,spacing*(items.length+11)),sea);
lake.rotation.x=-Math.PI/2;lake.position.set(0,-.58,-spacing*items.length/2);scene.add(lake);

function facadeTexture(){
 const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');
 const bg=g.createLinearGradient(0,0,128,0);bg.addColorStop(0,'#405670');bg.addColorStop(.45,'#293e61');bg.addColorStop(1,'#535873');g.fillStyle=bg;g.fillRect(0,0,128,256);
 for(let y=6;y<254;y+=15)for(let x=7;x<125;x+=16){
  const r=rand();g.fillStyle=r<.23?'#e8b18a':r<.52?'#8fa7ba':'#344963';g.fillRect(x,y,8,8);g.fillStyle='#20344c';g.fillRect(x,y+7,8,2);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
const facade=facadeTexture(), skyline=new T.MeshStandardMaterial({map:facade,emissiveMap:facade,emissive:0x8494ab,emissiveIntensity:.45,roughness:.79});
const shore=mat(0x4d556f);
mesh(cube,shore,-51,-1.3,-spacing*items.length*.5,21,2,spacing*(items.length+5));
for(let i=0;i<items.length*3+16;i++){
 const z=27-i*5.05;const x=-37-rand()*20;const h=3+rand()*18,w=2.2+rand()*5;
 mesh(cube,skyline,x,h/2-.25,z,w,h,2.8+rand()*4);
 if(i%3===0)mesh(cube,colors.frame,x,h-.05,z,w+0.17,.3,3.6);
}
// The near shoreline gives the camera city silhouettes in either direction.
mesh(cube,shore,37,-1.05,-spacing*items.length*.5,19,1.55,spacing*(items.length+5));
const skylineGlass=new T.MeshStandardMaterial({map:facade,emissiveMap:facade,emissive:0x9a819e,emissiveIntensity:.57,metalness:.12,roughness:.51});
for(let i=0;i<items.length*2+16;i++){
 const z=11-i*6.35;
 const x=29+rand()*13;
 const height=5+rand()*18, width=2.8+rand()*3.8, depth=3.2+rand()*3.2;
 mesh(cube,i%3?skylineGlass:skyline,x,height*.5-.14,z,width,height,depth);
 if(i%3===0){
   mesh(cube,skylineGlass,x,height+.44,z,width*.72,.96,depth*.73);
   mesh(cube,colors.frame,x,height+.98,z,width*.77,.16,depth*.76);
 }else if(i%4===0){
   mesh(cyl,colors.frame,x,height+.55,z,.10,1.4,.10);
   mesh(orb,colors.warm,x,height+1.3,z,.09,.09,.09);
 }
}
const ferry=new T.Group();scene.add(ferry);
const hull=mat(0x284455,.4,.32), boatWhite=mat(0xe5dfd4,.43,.2);
mesh(cube,hull,0,.01,0,1.58,.58,5.55,ferry);
const prow=mesh(new T.ConeGeometry(.91,1.6,4),hull,0,.04,-3.32,1,.90,.42,ferry);prow.rotation.x=-Math.PI/2;
mesh(cube,boatWhite,0,.40,-.25,1.47,.13,4.65,ferry);
mesh(cube,boatWhite,0,.84,-.40,1.28,.65,2.45,ferry);
mesh(cube,colors.glass,0,.89,-1.64,1.13,.24,.07,ferry);
for(const x of [-.65,.65])for(let z=-1.37;z<.57;z+=.44)mesh(cube,colors.warm,x,.91,z,.027,.16,.26,ferry);
mesh(cyl,colors.frame,0,1.48,-.8,.035,.68,.035,ferry);
mesh(orb,colors.warm,0,1.84,-.8,.06,.06,.06,ferry);
const truss=new T.TorusGeometry(1,.045,8,28,Math.PI);
function landmark(g,kind,x,z,side,tint,lit){
 if(kind==='analytics'){
  // A sales/analytics pavilion with an open, stepped roof silhouette.
  for(let j=0;j<4;j++){
   const h=1.05+j*.58;
   mesh(cube,colors.glass,x+side*j*.60,h/2,z, .46,h,.9,g);
   mesh(cube,lit,x+side*j*.60,h,z,.43,.025,.88,g);
  }
 }else if(kind==='stevens'){
  mesh(truss,tint,x,1.66,z,2.35,1.62,1,g);
  mesh(truss,lit,x,1.70,z+.03,2.32,1.57,.64,g);
  for(const dx of [-2.32,2.32])mesh(cyl,colors.frame,x+dx,.81,z,.09,1.62,.09,g);
 }else if(kind==='products'){
  for(const d of [-.72,.72]){
   mesh(cube,colors.frame,x+side*2.1,.43,z+d,.82,.82,1.29,g);
   mesh(cube,tint,x+side*2.1,.87,z+d,.74,.08,1.21,g);
  }
 }else if(kind==='engineering'){
  mesh(cube,tint,x+side*1.39,1.7,z,.20,3.46,.20,g);
  mesh(cube,tint,x+side*.42,3.42,z,2.14,.15,.15,g);
  mesh(cyl,colors.frame,x-side*.63,2.91,z,.04,1.03,.04,g);
  mesh(orb,lit,x-side*.63,2.35,z,.105,.105,.105,g);
 }else{
  mesh(truss,tint,x,1.96,z,2.42,1.49,1,g);
  mesh(truss,lit,x,2.01,z+.03,2.36,1.44,.64,g);
 }
}
function lamp(g,x,z){
 mesh(cyl,colors.frame,x,1.11,z,.07,2.18,.07,g);
 mesh(cube,colors.frame,x,.10,z,.3,.19,.3,g);
 mesh(cube,colors.warm,x,2.25,z,.22,.35,.22,g);
 mesh(cube,colors.brass,x,2.46,z,.31,.09,.31,g);
}
function tree(g,x,z,i){
 const h=1.4+(i%3)*.2;
 mesh(cyl,colors.timber,x,h/2,z,.12,h,.12,g);
 mesh(foliageGeo,colors.leaf,x,h+.32,z,.69,.83,.69,g);
 mesh(foliageGeo,colors.leaf2,x+.34,h+.56,z-.2,.51,.59,.52,g);
 mesh(foliageGeo,colors.leaf,x-.35,h+.30,z,.44,.49,.44,g);
}
const panels=[];
const audience=[];const festive=[];
function buildCommencement(g,side){
 const c=side*3.56;
 window.makeCommencementStage?.(T,g,{centerX:c});
 mesh(cube,colors.frame,c+.18,-.19,3.93,14.15,.20,2.12,g);
 mesh(cube,colors.tileB,c+.18,-.087,3.93,14.08,.023,2.05,g);
 const banner=document.createElement('canvas');banner.width=1024;banner.height=112;
 const ctx=banner.getContext('2d');ctx.fillStyle='#70263c';ctx.fillRect(0,0,1024,112);
 ctx.fillStyle='#d4aa7a';ctx.fillRect(0,0,1024,6);ctx.fillRect(0,106,1024,6);
 ctx.textAlign='center';ctx.fillStyle='#fff8f0';ctx.font='720 48px system-ui';
 ctx.fillText('STEVENS INSTITUTE OF TECHNOLOGY',512,72,960);
 const mark=new T.CanvasTexture(banner);mark.colorSpace=T.SRGBColorSpace;
 mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:mark,toneMapped:false}),side*5.16,4.18,-2.54,6.72,.73,1,g);
 const skin=[mat(0xcf986e),mat(0x8b543b),mat(0xe5b393),mat(0x68432f)];
 const suit=[mat(0x273a55),mat(0x402f4e),mat(0x593442),mat(0x2f5144)];
 for(let i=0;i<22;i++){
  const row=i%2, wing=i<11?-1:1;
  const px=side*1.50+wing*(2.00+(i%11)*.28),z=3.70+row*.82+((i%3)-1)*.15;
  const u=new T.Group();u.position.set(px,-.09,z);g.add(u);
  mesh(cube,suit[i%4],0,.49,0,.27,.49,.20,u);
  mesh(orb,skin[i%4],0,.85,0,.091,.112,.09,u);
  const arms=[];
  for(const dir of [-1,1]){
   const h=new T.Group();h.position.set(dir*.13,.62,0);u.add(h);arms.push(h);
   mesh(cube,suit[i%4],0,.135,0,.065,.27,.071,h);
   mesh(orb,skin[i%4],0,.287,0,.038,.054,.037,h);
  }
  audience.push({u,arms,phase:i*.71});
 }
 const geo=new T.PlaneGeometry(.055,.096);
 for(let k=0;k<94;k++){
  const f=mesh(geo,new T.MeshBasicMaterial({color:[0xe96c68,0xffdc83,0xeaf6fa,0xacd0ff][k%4],side:T.DoubleSide}),0,0,0,1,1,1,g);
  f.userData={x:c+(rand()-.5)*9.6,y:rand()*5.2,z:-2.7+rand()*4.2,spin:rand()*7,spd:.48+rand()*.64};festive.push(f);
 }
}
const faceGeo=new T.PlaneGeometry(1,1);
const ordinaryScreen=6.09,veraBackdrop=[];
items.forEach((x,i)=>{
 const z=routeZ[i], side=i%2===0?1:-1, px=5.35*side;
 const g=new T.Group();g.position.z=z;scene.add(g);chunks.push(g);
 const gl=lightTint[x.kind],trim=stageTint[x.kind], zone=zones[x.kind];
 mesh(cube,colors.base,0,-.30,0,5.6,.5,spacing+.03,g);
 mesh(cube,colors.deck,0,-.055,0,5.1,.12,spacing+.03,g);
 for(let k=0;k<12;k++)mesh(cube,k%3?colors.tileA:colors.tileB,0,.014,-4.35+k*.79,4.94,.075,.77,g);
 for(const s of [-1,1]){
   mesh(cube,colors.frame,s*2.51,.046,0,.071,.05,spacing+.02,g);
   mesh(cube,gl,s*2.55,.072,0,.032,.018,spacing+.02,g);
 }
 if(x.key!=='finale'){
 const ceilingX=side*2.95;
 mesh(cube,colors.frame,ceilingX,5.50,-1.7,8.5,.16,7.05,g);
 mesh(cube,colors.white,ceilingX,5.59,-1.7,8.66,.08,7.17,g);
 for(const outer of [-1,1]){
  const postX=ceilingX+outer*5.25;
  if(outer===side&&x.key!=='vera')for(const pz of [-5.12,1.82])mesh(cube,colors.frame,postX,2.72,pz,.13,5.45,.19,g);
  if(outer===side&&x.key!=='vera'){
   mesh(cube,windowGlass,postX,2.58,-1.65,.04,5.15,6.84,g);
   for(let k=1;k<5;k++)mesh(cube,colors.frame,postX,2.58,-5.12+k*1.388,.035,5.20,.06,g);
   mesh(cube,colors.brass,postX,1.15,-1.65,.046,.042,6.84,g);
  }
 }
 for(const k of [-2.8,0,2.8])mesh(cube,colors.warm,ceilingX+k,5.40,-1.7,.045,.03,6.94,g);
 mesh(cube,colors.base,px,-.20,0,5.7,.46,7.0,g);
 mesh(cube,colors.deck,px,.07,0,5.55,.13,6.86,g);
 mesh(cube,colors.frame,px,.17,-1.91,5.68,.14,.21,g);
 for(const s of [-1,1]){
  mesh(cube,colors.frame,px+2.48*s,1.61,-2.43,.17,3.18,.18,g);
  mesh(cube,trim,px+2.49*s,.13,0,.045,.065,6.46,g);
 }
 mesh(cube,trim,px,3.27,-2.43,5.3,.13,.48,g);
 mesh(cube,gl,px,3.20,-2.17,4.78,.045,.055,g);
 }else buildCommencement(g,side);
 const marker=mesh(orb,gl,px,3.72,-1.95,.115,.115,.115,g);beacons.push(marker);
 const screenW=x.key==='finale'?5.86:ordinaryScreen,screenH=screenW*9/16;
 const b=new T.Group();b.position.set(x.key==='vera'?px+.47:px,x.key==='finale'?2.12:x.key==='vera'?3.78:2.24,-1.80);g.add(b);
 mesh(cube,colors.frame,0,0,0,screenW+.17,screenH+.145,.22,b);
 mesh(cube,trim,0,0,.13,screenW+.085,screenH+.07,.04,b);
 const panel=window.makeStevensBoard(T,x,i,zone);panels.push(panel);
 const mb=new T.MeshBasicMaterial({map:panel.tex,color:0xffffff,toneMapped:false});
 const p=mesh(faceGeo,mb,0,0,.16,screenW,screenH,1,b);p.userData.stop=i;boards.push(p);
 if(x.key==='vera'){
  // Accent lamps are behind the display plane and outside the award path.
  for(const [xPos,start] of [[2.6,.30],[8.42,1.21]]){
   for(let j=0;j<8;j++){
    const mat=new T.MeshBasicMaterial({color:j%2?0xf0a7c3:0xecc68d,transparent:true,opacity:.22,depthWrite:false,toneMapped:false});
    const dot=mesh(orb,mat,xPos,1.13+j*.36,-2.08,.031,.031,.031,g);
    veraBackdrop.push({dot,y:dot.position.y,phase:start+j*.38});
   }
  }
 }
 // Keep display foreground empty. Low accent lights are built into the floor.
 for(let j=0;j<5;j++)mesh(cube,colors.warm,side*3.06,.084,-4.0+j*1.84,.10,.024,.18,g);
 for(let j=0;j<3;j++){
  const tx=px+side*2.64,tz=-3.85+j*.61;
  mesh(cube,colors.brass,tx,.21,tz,.42,.22,.52,g);
  const plant=mesh(foliageGeo,j%2?colors.leaf:colors.leaf2,tx,.63,tz,.17,.40,.19,g);plant.rotation.z=side*.16;
 }
 if(x.key!=='finale')landmark(g,x.kind,px,-4.2,side,trim,gl);
 if(i%3===0){
   mesh(cube,colors.glass,-side*9,2.1,-3.1,1.64,4.13,2.3,g);
   mesh(cube,colors.frame,-side*9,4.2,-3.1,1.9,.16,2.5,g);
   for(let j=0;j<5;j++)mesh(cube,colors.brass,-side*9, .52+j*.64,-1.94,1.62,.035,.045,g);
 }
});
const guide=window.makeGalleryGuide?.(T,scene);
const faculty=window.makeGalleryGuide?.(T,scene,{faculty:true});
const finaleIndex=items.findIndex(x=>x.key==='finale'),veraIndex=items.findIndex(x=>x.key==='vera');
const ceremony=guide&&faculty?window.makeCommencementAction?.(T,scene,guide,faculty,routeZ[finaleIndex]):null;
const award=guide&&faculty?window.makeVeraSignAwards?.(T,chunks[veraIndex],guide,faculty,{centerX:5.35,routeZ:routeZ[veraIndex]}):null;
if(faculty){faculty.root.visible=false;faculty.root.position.z=routeZ[finaleIndex];}

const v=new T.Vector3(), current=new T.Vector3(), look=new T.Vector3(), desired=new T.Vector3(), q=new T.Vector3(), camStart=new T.Vector3(), lookStart=new T.Vector3(), guideStart=new T.Vector3(), guideGoal=new T.Vector3();
const guideFocus=new T.Vector3(), ceremonyClose=new T.Vector3(), ceremonyAim=new T.Vector3(), shine=new T.PointLight(0xffdfc8,15,10);
scene.add(shine);
let yaw=0,last=0,visible=false,intersecting=false,contextLost=false,raf=0,drag=null,transitionStart=0,duration=1420;
 const mobile=matchMedia('(pointer:coarse)').matches;
const ray=new T.Raycaster(), ptr=new T.Vector2();
function pose(i,instant){
 const z=routeZ[i],side=i%2===0?1:-1;
 const extraDepth=Math.max(0,1.05-camera.aspect)*2.25, finale=i===finaleIndex,vera=i===veraIndex;
 camStart.copy(current);lookStart.copy(look);if(guide)guideStart.copy(guide.root.position);
 desired.set(finale?-3.55:vera?4.8:side*3.55,finale?3.0:vera?3.2:2.72,z+(finale?8.4:vera?9.5:8.0)+extraDepth);
 q.set(finale?-3.1:vera?5.30:side*3.62,finale?1.95:vera?2.46:1.77,z-(finale?.86:vera?.54:1.87));
 guideGoal.set(vera?3.06:finale?.03:side*1.39,vera?.216:finale?.36:.087,z+(vera?2.15:finale?.89:.68));
 transitionStart=performance.now();
 if(instant){current.copy(desired);look.copy(q);camStart.copy(desired);lookStart.copy(q);if(guide){guide.root.position.copy(guideGoal);guideStart.copy(guideGoal);} transitionStart-=duration;}
}
pose(0,true);
let lastW=0,lastH=0;
function resize(){
 const r=host.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
 if(Math.abs(w-lastW)<2&&Math.abs(h-lastH)<2)return;
 lastW=w;lastH=h;camera.aspect=w/h;
 const pixelBudget=lightRender?970000:1750000;
 renderer.setPixelRatio(Math.max(1,Math.min(preferredTourDpr,Math.sqrt(pixelBudget/(w*h)))));
 camera.fov=camera.aspect<1?Math.min(82,2*Math.atan(.64/camera.aspect)*180/Math.PI):(w<530?48:39);
 camera.updateProjectionMatrix();pose(index,true);renderer.setSize(w,h,false);frame();
}
sceneSelect=(i,jump)=>{
 yaw=0;ceremony?.leave();award?.leave();viewport.removeAttribute('data-ceremony-phase');viewport.removeAttribute('data-award-phase');
 pose(i,motion.matches||jump);
 const arrival=performance.now()+(jump||motion.matches?0:duration);
 if(i===finaleIndex)ceremony?.enter(arrival);
 if(i===veraIndex)award?.enter(arrival);
 frame();
};
restartAward=()=>{if(award){award.enter(Math.max(performance.now(),transitionStart+duration));frame();}};
function loop(t){
 raf=0;if(!visible)return;
 if(mobile&&last&&t-last<28){frame();return;}
 last=t;
 const phase=motion.matches?1:Math.min(1,Math.max(0,(t-transitionStart)/duration));
 const eased=phase*phase*(3-2*phase);
 current.copy(camStart).lerp(desired,eased);look.copy(lookStart).lerp(q,eased);
 if(guide){
   const moving=phase<1&&guideStart.distanceToSquared(guideGoal)>.005;
   const speaking=!moving&&!motion.matches&&!audio.paused&&!audio.ended,talk=audio.currentTime;
   const [cue,start]=currentCue(talk),env=tracks[index]?.mouth||'';
   const pointer=Math.min(Math.max(0,env.length-2),Math.round(talk*25)*2);
   const line=tracks[index]?.cues?.[cue]?.[1]||'';
   const next=tracks[index]?.cues?.[cue+1]?.[0]??tracks[index]?.duration??(start+4);
   const letters=line.replace(/[^a-z]/gi,'');
   const letter=letters[Math.min(letters.length-1,Math.max(0,Math.floor((talk-start)/Math.max(.5,next-start)*letters.length)))]||'';
   const speech=speaking?{time:talk,beat:talk-start,cue,level:Number(env.slice(pointer,pointer+2))/99,
     shape:/[oOwWuU]/.test(letter)?.8:0,gesture:/dashboard|click|board|page|chart|export|view|screen/i.test(line)?'point':'explain'}:null;
   if(index===finaleIndex&&phase>.96&&ceremony?.show(t,motion.matches,speech,finaleNarrationStarted||requested?talk:undefined)){
    revealFinaleContact();
    if(viewport.dataset.ceremonyPhase!==ceremony.phase)viewport.dataset.ceremonyPhase=ceremony.phase;
    if(ceremony.phase==='Looking ahead')showQuietFinale();
   }else if(index===veraIndex&&phase>.96&&award?.show(t,motion.matches,speech)){
    if(viewport.dataset.awardPhase!==award.phase)viewport.dataset.awardPhase=award.phase;
   }else{
    guide.root.scale.setScalar(1.09+.072*eased);
    guide.root.position.copy(guideStart).lerp(guideGoal,eased);
    if(!moving&&index!==finaleIndex&&index!==veraIndex)guide.root.position.z+=.32;
    guideFocus.set(current.x,guide.root.position.y,current.z);
    if(moving&&phase<.84)guideFocus.set(guideGoal.x,guide.root.position.y,guideGoal.z);
    guide.root.lookAt(guideFocus);
    guide.move(t,moving?Math.sin(phase*Math.PI):0,speech,false);
   }
   shine.position.set(guide.root.position.x-.45,2.66,guide.root.position.z+2.15);
 }
 camera.position.copy(current);v.copy(look);
 if(index===finaleIndex&&ceremony?.framing&&Math.abs(yaw)<.1){
  const z=routeZ[finaleIndex],close=ceremony.framing;
  // A brief close shot makes the grip legible, then the frame opens back out for the celebration.
  ceremonyClose.set(-1.70,2.24,z+(camera.aspect<1?3.10:3.56));
  ceremonyAim.set(-1.72,1.78,z-.24);
  camera.position.lerp(ceremonyClose,close);v.lerp(ceremonyAim,close);
 }
 if(index===veraIndex&&award?.framing&&Math.abs(yaw)<.1){
  const z=routeZ[veraIndex],close=award.framing;
  ceremonyClose.set(4.20,2.13,z+(camera.aspect<1?5.40:4.94));
  ceremonyAim.set(4.10,1.87,z+1.32);
  camera.position.lerp(ceremonyClose,close*.90);v.lerp(ceremonyAim,close*.90);
 }
 v.x+=yaw;camera.lookAt(v);
 if(index===veraIndex)for(const {dot,y,phase:seed} of veraBackdrop){
  const breathe=motion.matches?0:Math.sin(t*.00155+seed);
  dot.position.y=y+breathe*.065;
  dot.material.opacity=.23+breathe*.11;
 }
 if(!motion.matches)sea.uniforms.time.value=t*.001;
 const relative=(t*.0016)%31;
 ferry.position.set(13.2,-.27+(motion.matches?0:Math.sin(t*.002)*.06),current.z-(motion.matches?19:9+relative));
 ferry.rotation.z=motion.matches?0:Math.sin(t*.0013)*.016;
 const near=Math.max(0,Math.min(items.length-1,Math.round(-current.z/spacing)));
 for(let i=0;i<chunks.length;i++){
   chunks[i].visible=Math.abs(i-near)<6||i===index;
   if(!chunks[i].visible)continue;
   const marker=beacons[i],b=boards[i].parent;
   marker.scale.setScalar(i===index?(motion.matches?.15:.15+.025*Math.sin(t*.004)):.085);
   b.rotation.y=Math.atan2(camera.position.x-b.position.x,camera.position.z-(routeZ[i]+b.position.z))*.40;
 }
 if(items[index].key==='finale'){
  for(const {u,arms,phase} of audience){
   const bounce=motion.matches?0:Math.sin(t*.004+phase);
   u.position.y=-.09+Math.max(0,bounce)*.065;
   arms[0].rotation.z=-.68-.34*bounce;arms[1].rotation.z=.68+.34*bounce;
  }
  festive.forEach(f=>{const v=f.userData, tt=motion.matches?0:t*.001;f.position.set(v.x+.24*Math.sin(tt*1.8+v.spin),4.7-((v.y+tt*v.spd)%4.55),v.z);f.rotation.set(tt+v.spin,v.spin,tt*.5);});
 }
 const [,offset]=currentCue(audio.currentTime);
 const live=!audio.paused&&!audio.ended&&!boardLock;
 const stageTime=live?audio.currentTime-offset:(performance.now()-boardChangedAt)/1000;
 panels[index].draw(boardStep,motion.matches?0:stageTime,!motion.matches);
 try{
  renderer.render(scene,camera);
  if(!fallbackActive)viewport.classList.add('world-ready');
 }catch(err){
  visible=false;
  enableFallback('Showing exhibit preview · 3D paused');
  return;
 }
 if(!motion.matches||current.distanceToSquared(desired)>.001)frame();
}
function frame(){if(visible&&!raf)raf=requestAnimationFrame(loop);}
boardUpdate=()=>fallbackActive?renderFallback():frame();window.requestAtlasFrame=boardUpdate;
syncFullBoard=()=>{
 if(fallbackActive){syncFallbackModal();return;}
 const panel=panels[index], title=window.stevensBoards[items[index].key][boardStep].title;
 const wrap=$('#atlas-board-full'),source=panel.original(boardStep);
 if(source){
  if(wrap.firstElementChild?.getAttribute('src')===source&&wrap.firstElementChild?.alt===title)return;
  const image=new Image();image.alt=title;image.decoding='async';image.src=source;
  wrap.replaceChildren(image);
 }else{
  const canvas=panel.canvas;canvas.setAttribute('aria-label',title);canvas.setAttribute('role','img');
  if(wrap.firstElementChild!==canvas)wrap.replaceChildren(canvas);
 }
};
openBoard=()=>{
 if(fallbackActive){openFallback();return;}
 if(modal.open||typeof modal.showModal!=='function')return;
 makeManual();boardLock=true;
 syncFullBoard();
 modal.showModal();
};
new ResizeObserver(resize).observe(host);
new IntersectionObserver(([e])=>{intersecting=e.isIntersecting;visible=intersecting&&!contextLost;if(visible)frame();else{if(raf)cancelAnimationFrame(raf);raf=0;last=0;}},{threshold:.04}).observe(viewport);
motion.addEventListener('change',()=>{pose(index,true);frame();});
const canvas=renderer.domElement;
canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;makeManual();drag={id:e.pointerId,x:e.clientX,total:0};if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId);viewport.classList.add('atlas-drag');});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;drag.total+=Math.abs(dx);drag.x=e.clientX;yaw=Math.min(7,Math.max(-7,yaw-dx*.035));frame();});
canvas.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.total<8){const r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,camera);
 const hit=ray.intersectObjects(boards.filter(b=>b.parent.parent.visible),false)[0];
 if(hit){const i=hit.object.userData.stop;if(i===index)openBoard();else select(i);}}
 drag=null;viewport.classList.remove('atlas-drag');
});
for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{drag=null;viewport.classList.remove('atlas-drag');});
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();contextLost=true;visible=false;if(raf)cancelAnimationFrame(raf);raf=0;last=0;
 enableFallback('Showing exhibit preview · 3D recovering');
});
canvas.addEventListener('webglcontextrestored',()=>{
 contextLost=false;fallbackActive=false;visible=intersecting;
 fallbackArt.replaceChildren();fallbackPanel?.tex.dispose();fallbackPanel=null;fallbackKey=-1;
 viewport.classList.add('world-ready');reload3d.hidden=true;
 $('#atlas-hint').textContent='Swipe horizontally to look around. Scroll vertically to continue down the page.';
 renderer.setSize(lastW||1,lastH||1,false);panels.forEach(p=>p.tex.needsUpdate=true);frame();
});
})();

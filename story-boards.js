/* Original captured art is framed as footage, not live product UI. */
window.stevensBoards=(()=>{
 const m='story-media/', a=n=>'media/award'+n+'.jpg';
 const S=(title,sub,steps=[],img='',kind='flow',detail='')=>({title,sub,steps,img,kind,detail});
 return {
 stevens:[
  S('Stevens Institute of Technology','Hoboken, New Jersey · Fall 2025',[],m+'stevens-campus-seal.jpg','campus','I joined Stevens in Fall 2025'),
  S('My master’s at Stevens','Business Analytics & Artificial Intelligence',[],m+'stevens-campus-hudson.jpg','campus','From the classroom to research, client work, and products')],
 leadership:[
  S('Marketing Head','Stevens analytics club',[],null,'leadership-poster'),
  S('How I supported club events','Marketing and outreach across the semester', ['Plan communications','Promote events','Reach out to students and alumni']),
  S('A semester of club events','Stevens analytics club · January–April 2026',[],null,'club-semester','Healthcare Industry in the AI Era')],
 vera:[
  S('Second place · VeraSign','Stevens Product Management Pro Hackathon',[],a(0),'vera-portrait'),
  S('Before sending a deposit','The problem VeraSign was built to address',['See a rental listing','Get a deposit request','Check the listing first']),
  S('The VeraSign screening flow','Three questions before paying',['Who posted it?','Can they rent it out?','Do the details match?']),
  S('From design to the pitch','Stevens Product Management Pro Hackathon',['Designed the flow','Presented to judges','Team placed second'])],
 research:[
  S('Summer Research Fellowship','Awarded by Stevens · Summer 2026',['AI governance','Public company filings','Faculty-supervised research']),
  S('AI Research Hub','Built for this fellowship',['Search for PDFs','Save source links','Organize document types']),
  S('ZIP + Excel tracker','Batch files and index them',['Download the collected PDFs','Export links and file types','Reopen source documents']),
  S('Fellowship research scope','Research figures, not app benchmarks',[['100','companies'],['8','document types'],['15+','filing systems'],['1,200+','documents processed']],null,'metrics')],
 devlin:[
  S('Devlin Hair capstone','Industry Capstone Experience',['Discover sources','Standardize deal records','Define reporting needs']),
  S('Sales pipeline data flow','My focus within the capstone team',['Pipedrive export','Analytics Hub','Power BI semantic model']),
  S('From deal to forecast','Illustrative figures, not client data',[['$500K','sample deal'],['50%','sample probability'],['$250K','weighted forecast']],null,'metrics','Forecast is not booked revenue · no historic stage inference')],
 splitus:[
  S('Splitus webpage','Splitus website capture',[],m+'splitus-home.jpg','scroll','See how Splitus works'),
  S('Split an item by quantity','One person paid · six people took different amounts',[['Asha',4],['Ben',5],['Maya',3],['Leo',2],['Priya',1],['Sam',1]],null,'split-quantity'),
  S('Claim items in a live room','Friends choose their own items from the same bill',['Join with a code','Claim items or units','Review your share'],null,'flow','Example room workflow'),
  S('Settle a trip with multiple payers','Log who paid at each stop · split room rent separately',[['$120','Hotel · Asha'],['$60','Fuel · Ben'],['$60','Dinner · Maya']],null,'metrics','Sample trip: $240 across six people · one balance per person'),
  S('Track spending and ask the advisor','Review categories, trends and specific dates',[['Dining',180],['Groceries',130],['Transport',110]],null,'split-trends'),
  S('Splitus features','Splitus website capture',[],m+'splitus-scroll.jpg','scroll','Explore the live product')],
 authrent:[
  S('Choose your search','Authrent · product screenshot',[],null,'scroll','Whole home · room · roommate'),
  S('Narrow the results','Rental and roommate discovery',['Select a search type','Apply relevant filters','Compare options']),
  S('Review the listing','Authrent · product screenshot',[],null,'scroll','Find a place or explore roommate options')],
 bipplo:[
  S('Stop retyping job forms','Bipplo · product screenshot',[],null,'scroll','Save your profile once'),
  S('Fill, review, track','Application workflow',['Fill supported fields','Review before submitting','Track application status']),
  S('Optional AI assistance','Bipplo · product screenshot',[],null,'scroll','Application drafts · resume tailoring · interview practice')],
 hamroo:[
  S('Watch YouTube together','Hamroo landing page · join or create a room',[],'media/hamroo.jpg','photo'),
  S('Talk while you watch','A room for friends and family',['Paste a supported YouTube link','Host plays · guests follow','Switch group voice on'],null,'hamroo-room'),
  S('Music that fits your taste','Discovery shaped by what you listen to',['Listening history','Favourite songs and artists','For You or Surprise Me'],null,'flow'),
  S('Listen beyond YouTube','Choose the source that fits the session',[['Audius','Music discovery'],['Jamendo','Independent music']],null,'hamroo-music','Background audio on supported devices')],
 nurabilt:[
  S('Separate workspaces','Nurabilt · product screenshot',[],null,'scroll','Patients and clinicians need different tools'),
  S('Patient workflow','Health information tools, not medical advice',['Ask a health question','Review lab information','Look up medication info']),
  S('Clinician workflow','Human review remains in control',['Organize records','Draft SOAP notes','Review the drafts'])],
 earbridge:[
  S('Control browser audio','EarBridge · product screenshot',[],null,'scroll','Route the phone microphone to an earbud'),
  S('Shape the signal','Illustrative signal display',['Gain','Voice focus','Noise reduction'],null,'signal'),
  S('Listen and adjust','EarBridge · product screenshot',[],null,'scroll','One-ear listening prototype')],
 transcript:[
  S('Follow the recording','YouTube Transcribe Downloader · screenshot',[],null,'scroll','Load a transcript or compatible recording'),
  S('Keep the original words','Text, transliteration and timing',['Original script','Latin-script transliteration','Align when timing exists']),
  S('Find the useful moment','Product screenshot',[],null,'scroll','Read and revisit the relevant portion')],
 pagefossil:[
  S('Capture a dynamic form','PageFossil · real GitHub Pages capture',[],m+'pagefossil-home.jpg','scroll','Record observed menus and conditional fields'),
  S('Preserve supported choices','PageFossil · real GitHub Pages capture',[],m+'pagefossil-features.jpg','scroll','Nested dropdowns and dependent fields'),
  S('Review it offline','Open-source, browser-first tool',['Replay observed HTML states','Inspect JSON and CSV','Review capture limitations'])],
 atlasbi:[
  S('Atlas BI','From mixed business files to a governed report',['Import files','Detect and clean','Model the data']),
  S('From upload to analysis','Atlas BI · repository screenshot',[],m+'atlas-steps.jpg','scroll','Document extraction · reconciliation · semantic model'),
  S('Executive dashboard','Atlas BI · repository screenshot',[],m+'atlas-dashboard.jpg','scroll','Sample data · trace findings back to the source')],
 kibotai:[
  S('KibotAI workspace','KibotAI · repository screenshot',[],m+'kibot-dashboard.jpg','scroll','Chat · agents · images · presentations'),
  S('Route and create','Northstar · workflow illustration',['Connect a provider','Route the task','Review and edit the output']),
  S('Web and Windows','KibotAI · project architecture',['Next.js interface','Electron desktop shell','PowerPoint and PDF export'])],
 finale:[
  S('Stevens Institute of Technology','Looking ahead · Expected May 2027',['M.S. Business Analytics & AI','My graduation goal']),
  S('Open to opportunities','Business analytics · AI strategy',['Product design & development','Supply chain management','Resume and contact below']),
  S('Thank you for visiting','Abhishek Mishra',['Resume','LinkedIn','Email'])]
 };
})();
window.makeStevensBoard=function(T,item,index,zone){
 const scenes=window.stevensBoards[item.key], W=1024,H=576;
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const x=c.getContext('2d');const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const images=new Map();let dirty=true,lastStep=-1,lastTime=-1;
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 function get(src){
  if(!src)return null;
  if(!images.has(src)){const img=new Image();img.decoding='async';img.onload=()=>{dirty=true;window.requestAtlasFrame?.();};img.src=src;images.set(src,img);}
  const i=images.get(src);return i.complete&&i.naturalWidth?i:null;
 }
 function rect(a,b,w,h,r,fill,stroke){x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill();}if(stroke){x.strokeStyle=stroke;x.stroke();}}
 function txt(s,a,b,max,size=29,col='#f6fbff',weight=650){x.fillStyle=col;x.font=weight+' '+size+'px system-ui,sans-serif';x.fillText(s,a,b,max);}
 function fullImage(img,focus=[.5,.5],zoom=1,area=[0,0,W,H]){
  if(!img)return;
  const [l,t,aw,ah]=area;
  const scale=Math.max(aw/img.naturalWidth,ah/img.naturalHeight)*zoom;
  const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  const dx=clamp(aw*.5-focus[0]*w,aw-w,0),dy=clamp(ah*.5-focus[1]*h,ah-h,0);
  x.imageSmoothingQuality='high';
  x.save();x.beginPath();x.rect(l,t,aw,ah);x.clip();
  x.drawImage(img,l+dx,t+dy,w,h);x.restore();
 }
 function ease(n){const p=clamp(n);return p*p*(3-2*p);}
 function photoList(d){
   if(!['scroll','photo','photos','focus','campus','leadership-poster'].includes(d.kind))return [];
   return d.kind==='photos'?[d.img,...d.steps].filter(Boolean):[d.img||item.image].filter(Boolean);
 }
 function photoFocus(d,src){
  if(d.focus)return d.focus;
  if(src?.endsWith('award2.jpg'))return [.42,.48];
  if(src?.endsWith('award3.jpg'))return [.5,.47];
  if(item.key==='leadership')return [.5,.49];
  if(item.key==='hamroo')return [.5,.49];
  if(d.kind==='scroll')return [.5,.42];
  return [.5,.49];
 }
 function draw(step,time=0,motion=true){
  const j=Math.max(0,Math.min(scenes.length-1,step)), d=scenes[j], animated=motion&&time>0;
  const frame=['scroll','photo','campus','leadership-poster'].includes(d.kind)?0:Math.floor(time*16);
  if(!dirty&&lastStep===j&&(!animated||lastTime===frame))return;
  dirty=false;lastStep=j;lastTime=frame;
  const accent=zone[1],dark=item.key==='finale'?'#39202b':'#0e1c2e';
  x.fillStyle=dark;x.fillRect(0,0,W,H);
  const grad=x.createLinearGradient(0,0,W,H);grad.addColorStop(0,'#1c3750');grad.addColorStop(1,dark);
  x.fillStyle=grad;x.fillRect(0,0,W,H);
  x.lineWidth=1;x.strokeStyle='#d2edfc10';
  for(let k=38;k<1024;k+=56){x.beginPath();x.moveTo(k,0);x.lineTo(k,H);x.stroke();}
  for(let k=26;k<H;k+=56){x.beginPath();x.moveTo(0,k);x.lineTo(W,k);x.stroke();}
  x.fillStyle=accent;x.fillRect(0,0,W,8);
  txt((item.short||item.title).toUpperCase(),35,50,920,26,accent,750);
  txt(d.title,35,108,950,55,'#f6fbff',790);
  txt(d.sub,35,145,950,26,'#d1e4eb',580);
  const lay=animated?clamp(time/.65):1;
  const y=175+(1-lay)*13;
  if(d.kind==='campus'){
   const img=get(d.img);
   x.fillStyle='#10242e';x.fillRect(0,0,W,H);
   if(img){
    if(j===0){
      fullImage(img,[.5,.5],1,[544,0,480,H]);
    }else fullImage(img);
   }
   const shade=x.createLinearGradient(0,0,j===0?650:1024,0);
   shade.addColorStop(0,'#0b1828');shade.addColorStop(.67,j===0?'#0b1828':'#0b18285c');shade.addColorStop(1,'#0b182800');
   x.fillStyle=shade;x.fillRect(0,0,W,H);
   x.fillStyle='#a3364c';x.fillRect(0,0,W,9);
   txt('ABHISHEK MISHRA  /  ACADEMIC JOURNEY',39,63,900,26,'#f9bdc6',760);
   if(j===0){
    txt('Stevens Institute',39,207,500,61,'#ffffff',780);
    txt('of Technology',39,280,500,61,'#ffffff',780);
    txt('Joined in Fall 2025',42,347,495,38,'#f5b7c3',720);
    txt('Hoboken, New Jersey',42,401,490,29,'#dfebef',560);
   }else{
    txt('My master’s at Stevens',39,217,740,59,'#ffffff',780);
    txt('Business Analytics &',42,299,740,46,'#ffffff',740);
    txt('Artificial Intelligence',42,353,740,46,'#ffffff',740);
   }
   txt('Campus photo · Stevens Institute of Technology',39,543,940,20,'#f1f7f8',570);
   tex.needsUpdate=true;return;
  }
  if(d.kind==='vera-portrait'){
   // award0: Abhishek is on the right, wearing the cap. This dedicated source
   // rectangle contains only him and retains room around the crown of the cap.
   const photo=get(d.img);
   const bg=x.createLinearGradient(0,0,W,H);
   bg.addColorStop(0,'#142538');bg.addColorStop(1,'#271d32');
   x.fillStyle=bg;x.fillRect(0,0,W,H);
   // A low-contrast moving wash stays behind the text and photo.
   const orbit=motion?.5+.5*Math.sin(time*.64):.43;
   const wash=x.createRadialGradient(104+orbit*405,362,18,104+orbit*405,362,440);
   wash.addColorStop(0,'#97537c54');wash.addColorStop(1,'#34243a00');
   x.fillStyle=wash;x.fillRect(0,0,542,H);
   x.strokeStyle='#e8b0ca27';x.lineWidth=1.15;
   for(let k=0;k<5;k++){x.beginPath();x.moveTo(0,488+k*13);x.lineTo(338+orbit*128,512+k*9);x.lineTo(530,424+k*11);x.stroke();}
   x.fillStyle='#f5a9c6';x.fillRect(0,0,W,8);
   rect(544,38,442,497,18,'#172538','#b27493');
   if(photo){
    x.save();x.beginPath();x.roundRect(553,47,424,479,13);x.clip();
    x.imageSmoothingQuality='high';
    x.drawImage(photo,photo.naturalWidth*.532,photo.naturalHeight*.126,photo.naturalWidth*.435,photo.naturalHeight*.425,553,47,424,479);
    x.restore();
   }
   txt('STEVENS PRODUCT MANAGEMENT',39,135,480,23,'#f4b6cb',740);
   txt('PRO HACKATHON',39,168,480,23,'#f4b6cb',740);
   txt('VeraSign',35,283,488,91,'#fff3f8',790);
   txt('Second place',40,363,467,49,'#ffd2e5',740);
   txt('Abhishek Mishra',42,448,457,31,'#e4e8f3',650);
   tex.needsUpdate=true;return;
  }
  if(d.kind==='leadership-poster'){
   // This printed announcement is a document: preserve the logos, portrait,
   // and role line. Use the rest of the widescreen frame for legible context.
   const bg=x.createLinearGradient(0,0,W,H);
   bg.addColorStop(0,'#102338');bg.addColorStop(1,'#222033');
   x.fillStyle=bg;x.fillRect(0,0,W,H);
   x.fillStyle=accent;x.fillRect(0,0,W,7);
   const poster=get(d.img||item.image);
   rect(24,26,436,524,18,'#121d2b','#6d7186');
   if(poster){
    const scale=Math.min(400/poster.naturalWidth,488/poster.naturalHeight);
    const w=poster.naturalWidth*scale,h=poster.naturalHeight*scale;
    x.imageSmoothingQuality='high';x.drawImage(poster,242-w/2,288-h/2,w,h);
   }
   txt('STEVENS INSTITUTE OF TECHNOLOGY',496,106,480,24,accent,760);
   txt('Marketing Head',490,198,485,61,'#fdf8f8',790);
   txt('Abhishek Mishra',495,247,474,34,'#f0e7ee',660);
   txt('Stevens analytics club · Jan–Apr 2026',496,302,476,25,'#e8b5ce',660);
   x.strokeStyle='#9d6c87';x.beginPath();x.moveTo(498,328);x.lineTo(954,328);x.stroke();
   txt('Marketing for multiple club events',496,374,477,29,'#ebf0f5',630);
   txt('200+ members in the student community',496,430,476,25,'#dae5ed',555);
   txt('Original club announcement',496,516,474,21,'#b6c7d6',540);
   tex.needsUpdate=true;return;
  }
  if(['scroll','photo','photos','focus'].includes(d.kind)){
   // Use a subject-aware cover crop on the 3D screen, from the very first frame.
   // The dialog retains the original full image without a crop.
   x.fillStyle='#0c1725';x.fillRect(0,0,W,H);
   const photos=photoList(d);
   if(!photos.length){tex.needsUpdate=true;return;}
   const slideTime=animated?time:0, order=Math.floor(slideTime/4.6)%photos.length;
   const now=get(photos[order]), prev=get(photos[(order+photos.length-1)%photos.length]);
   const here=photoFocus(d,photos[order]),before=photoFocus(d,photos[(order+photos.length-1)%photos.length]);
   if(d.kind==='photos'&&order>0&&animated&&slideTime%4.6<.34&&now&&prev){
    fullImage(prev,before);x.globalAlpha=ease((slideTime%4.6)/.34);fullImage(now,here);x.globalAlpha=1;
   }else fullImage(now||prev,now?here:before,d.kind==='focus'?1.12:1);
   if(item.key==='vera'&&j===0&&now){
    const band=x.createLinearGradient(0,H-115,0,H);
    band.addColorStop(0,'#120c1800');band.addColorStop(.55,'#120c18cc');band.addColorStop(1,'#120c18f5');
    x.fillStyle=band;x.fillRect(0,H-115,W,115);
    txt('VERASIGN',34,H-31,245,37,'#fff5f7',800);
    txt('SECOND PLACE · STEVENS PRO HACKATHON',275,H-31,710,25,'#ffd9e5',750);
   }
   tex.needsUpdate=true;
   return;
  }else if(d.kind==='split-quantity'){
   d.steps.forEach(([name,q],k)=>{
    const a=34+(k%3)*323, b=188+Math.floor(k/3)*139;
    const p=animated?clamp((time-k*.13)/.58):1;
    rect(a,b,306,122,12,'#173547','#618688');
    txt(name+(k===0?' · PAYER':''),a+16,b+34,280,25,'#d8f0ee',720);
    txt(q+' × $3',a+16,b+87,152,36,'#f2ffff',750);
    txt('$'+(q*3),a+174,b+87,119,39,accent,790);
    for(let i=0;i<q;i++)rect(a+16+i*20,b+103,14,5,2,i<q*p?accent:'#446276');
   });
   txt('Sample bill: $48 paid · 16 packs at $3 each',35,509,942,28,'#c7e9e5',650);
  }else if(d.kind==='split-trends'){
   d.steps.forEach(([name,money],i)=>{
    const top=206+i*70, amt=animated?ease((time-i*.18)/.69):1;
    txt(name,46,top+20,163,24,'#f0ffff',680);
    rect(214,top,276,19,8,'#255265');
    rect(214,top,(276*money/200)*amt,19,7,accent);
    txt('$'+money,495,top+20,94,25,'#d8fffa');
   });
   rect(605,188,380,239,16,'#172d42','#547988');
   txt('AI ADVISOR · EXAMPLE',623,230,342,24,accent,720);
   txt('“Where did I spend more?”',623,286,342,24,'#f0ffff',760);
   txt('Dining rose by $60 in this',623,339,342,22,'#d0e2ec',580);
   txt('sample month.',623,374,342,22,'#d0e2ec',580);
   txt('Sample transactions · compare any saved date range',35,509,950,26,'#c7e9e5',650);
  }else if(d.kind==='hamroo-room'){
   rect(33,196,551,289,16,'#191e45','#716596');
   rect(57,224,502,149,12,'#232855','#816daf');
   x.beginPath();x.arc(308,299,35,0,Math.PI*2);x.fillStyle='#b388fd';x.fill();
   x.fillStyle='#29174b';x.beginPath();x.moveTo(300,285);x.lineTo(323,299);x.lineTo(300,314);x.closePath();x.fill();
   txt('Host controls YouTube playback',57,417,506,31,'#f5ecff',770);
   txt('Guests follow in sync',57,453,502,25,'#cfbfea',580);
   rect(605,196,386,289,16,'#211c44','#76669b');
   txt('GROUP VOICE',632,248,321,28,'#d7b5ff',770);
   for(let i=0;i<21;i++){
    const amp=18+(animated?17*Math.sin(time*6+i*.68)**2:11*Math.sin(i*.68)**2);
    rect(632+i*15,309-amp,5,amp*2,2,i%4===0?'#f09dc8':'#af95fc');
   }
   txt('Talk without leaving the room',632,407,327,26,'#f9eaff',650);
   txt('Optional for every guest',632,448,324,24,'#cfbfea',560);
  }else if(d.kind==='hamroo-music'){
   d.steps.forEach(([brand,k],i)=>{
    const a=33+i*486, col=i===0?'#a990ff':'#fd9cc8';
    rect(a,215,463,213,16,'#201f44','#74628f');
    txt(brand,a+24,298,410,60,col,810);
    txt(k,a+25,375,407,33,'#f4ecff',670);
   });
   txt('Keep supported audio playing while using other apps or with the screen off',37,505,951,27,'#d9cdf5',620);
  }else if(d.kind==='club-semester'){
   const months=['JAN','FEB','MAR','APR'];
   for(let i=0;i<months.length;i++){
    const a=36+i*243,fade=animated?.77+.23*clamp((time-i*.12)/.5):1;
    x.globalAlpha=fade;
    rect(a,209,222,94,13,'#192e42','#557085');
    txt(months[i],a+19,267,188,35,accent,740);
   }
   x.globalAlpha=1;
   rect(36,346,950,146,14,'#142b3d','#617488');
   txt('ONE EVENT WE PROMOTED',59,382,898,19,accent,730);
   txt(d.detail,59,426,898,33,'#f3f1f4',720);
   txt('A discussion about healthcare careers and the practical use of AI.',59,463,898,22,'#cad5e2',560);
  }else if(d.kind==='metrics'){
   const n=d.steps.length,gap=16,w=(956-(n-1)*gap)/n;
   d.steps.forEach(([v,s],k)=>{
    const a=34+k*(w+gap), phase=animated?clamp((time-k*.17)/.65):1, yy=y+28+(1-phase)*17;
    x.globalAlpha=.38+.62*phase;rect(a,yy,w,220,15,'#162e43','#587385');
    txt(v,a+16,yy+104,w-32,75,accent,790);txt(s,a+16,yy+161,w-32,28);x.globalAlpha=1;
   });
   if(d.detail)txt(d.detail,36,505,945,27,'#c8d9e7');
  }else if(d.kind==='signal'){
   rect(33,y,958,219,14,'#152d42','#466579');
   for(let l=0;l<3;l++){
    x.strokeStyle=l===1?accent:'#9bc0cc77';x.lineWidth=3;x.beginPath();
    for(let g=0;g<=880;g+=5){const yy=y+61+l*47+Math.sin(g*.05-(animated?time*4:0)+l)*(.54+.46*Math.sin(g*.028))*23;g?x.lineTo(65+g,yy):x.moveTo(65,yy);}
    x.stroke();
   }
   d.steps.forEach((a,i)=>txt(a,37+i*320,475,290,33,accent));
  }else {
   const n=d.steps.length,w=(960-(n-1)*21)/n;
   x.fillStyle='#6d8b9e';x.fillRect(62,y+137,885,3);
   x.fillStyle=accent;x.fillRect(62,y+137,885*(animated?clamp(time/3):1),3);
   d.steps.forEach((s,k)=>{
    const a=32+k*(w+21),p=animated?clamp((time-k*.23)/.62):1;
    x.globalAlpha=.45+.55*p;rect(a,y+72+(1-p)*11,w,152,14,'#142c40','#648393');
    txt(String(k+1).padStart(2,'0'),a+18,y+121+(1-p)*11,w-36,25,accent,750);
    txt(s,a+18,y+174+(1-p)*11,w-36,32);x.globalAlpha=1;
   });
  }
  for(let k=0;k<scenes.length;k++)rect(36+25*k,550,16,5,2,k===j?accent:'#59717f');
  txt(String(index+1).padStart(2,'0'),952,557,33,21,'#b3c8d2',730);
  tex.needsUpdate=true;
 }
 draw(0);
 return {tex,canvas:c,draw,length:scenes.length,original:step=>photoList(scenes[step])[0]||null};
};

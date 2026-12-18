'use strict';
const D=JSON.parse(document.getElementById('workbenchData').textContent);
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const items=(key)=>Array.isArray(D[key])?D[key]:[];
const media=v=>/^\/(media|assets|clips|story-media)\/[a-z0-9_.-]+$/i.test(v||'')?v.slice(1):'';
function external(v){
 try{const u=new URL(v);return /^(https?):$/.test(u.protocol)?u.href:''}catch{return ''}
}
const href=v=>h(media(v)||external(v));
const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const tags=s=>String(s||'').split('|').filter(Boolean).slice(0,5).map(t=>`<span>${h(t)}</span>`).join('');
const product=name=>items('products').find(x=>x.title===name)||{};
const caseStudy=name=>items('cases').find(x=>x.title===name)||{};
const picture=(x,caption='')=>media(x?.image)?`<figure class="evidence-image"><a href="${h(media(x.image))}" target="_blank" rel="noopener"><img src="${h(media(x.image))}" alt="${h(x.title||'Project evidence')}" loading="lazy" decoding="async"></a>${caption?`<figcaption>${h(caption)}</figcaption>`:''}</figure>`:'';
const link=(u,title,css='text-link')=>href(u)?`<a class="${css}" href="${href(u)}" target="_blank" rel="noopener">${h(title)}</a>`:'';
const steps=(list,css='flow')=>`<ol class="${css}">${list.map(([a,b],i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><div><strong>${h(a)}</strong><p>${h(b)}</p></div></li>`).join('')}</ol>`;
const open=s=>`<details><summary>${h(s)}</summary>`;
const resume=media(D.contact?.resume);
if(resume)$$('[data-resume]').forEach(a=>a.href=resume);
if(/^#(?:tour\/|world$|overview$)/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#work');


const motion=matchMedia('(prefers-reduced-motion: reduce)');
const cap=caseStudy('DevlinHair'), bip=product('Bipplo'), risk=caseStudy('Supplier risk'), vera=caseStudy('VeraSign'), report=caseStudy('Reporting automation');
const solar=items('experience').find(x=>x.title==='Solar Industries India Ltd.')||{};
$('#engineering-evidence').innerHTML=media(solar.video)?`<figure class="engineering-screen"><video controls playsinline preload="none" poster="${h(media(solar.image))}" src="${h(media(solar.video))}" aria-label="Original FlexSim production-line recording"></video><figcaption>Solar Industries · Original production-line simulation</figcaption></figure>`:'';
const ink={
 pipeline:'<path d="M4 19V5m0 14h17M8 16v-4m5 4V8m5 8V5"/>',
 bipplo:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 8h8m-8 4h4m1 4 2 2 4-4"/>',
 risk:'<path d="M3 17a9 9 0 0 1 18 0M12 17l5-5M4 20h16"/><circle cx="12" cy="17" r="1"/>',
 vera:'<path d="M12 3l8 3v6c0 4-8 9-8 9s-8-5-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
};
const lab=[
 {id:'pipeline',role:'BI & business analytics',name:'Devlin Hair capstone',evidence:'Stevens industry capstone · Devlin Hair Production Company',outcome:'Integrated data from multiple sources into a Power BI reporting solution',body:'My team worked with Devlin Hair Production Company on data discovery, integration, modeling, and reporting. I focused on sales pipeline analytics, including how we distinguished open deal value from probability-weighted forecasts and what the available exports could support.',tools:'Pipedrive|Analytics Hub|Power BI|Semantic modeling|KPI design',try:'Try the sales pipeline example using sample data.'},
 {id:'bipplo',role:'Product design & AI',name:'Bipplo',evidence:'Published Chrome extension',outcome:'Shipped a tool that fills supported job forms and tracks applications',body:bip.body,tools:bip.tags,try:'Run autofill with a demo profile.'},
 {id:'risk',role:'Data analytics',name:'Supplier Risk & Data Integration Dashboard',evidence:'Stevens · Graduate team project',outcome:'Showed which suppliers needed follow-up and why',body:'Our team combined supplier records, issues, and remediation tasks in one dashboard. I defined score components and documented the validation checks and exception handling. Reviewers could compare vendors, find missed remediation deadlines, and trace a score back to its inputs.',tools:'Data integration|Validation checks|Risk methodology|Issue tracking',try:'Change overdue tasks to see how they affect a sample supplier’s score.'},
 {id:'vera',role:'Product design & strategy',name:'VeraSign',evidence:'2nd place · Stevens Pro-Hackathon',outcome:'Designed and pitched a pre-deposit screening prototype with my teammate',body:vera.body,tools:vera.tags,try:'Walk through the three checks in a sample rental scenario.'}
];
const sections={
 pipeline:()=>`<div class="lab-widget"><div class="widget-top"><strong>Forecast trace</strong><span>Sample deal</span></div>
 <div class="trace" role="group" aria-label="Explore the data workflow"><button type="button" data-trace="0" aria-pressed="true"><small>PIPEDRIVE</small><strong>Export</strong></button><i aria-hidden="true"></i><button type="button" data-trace="1" aria-pressed="false"><small>ANALYTICS HUB</small><strong>Clean</strong></button><i aria-hidden="true"></i><button type="button" data-trace="2" aria-pressed="false"><small>POWER BI</small><strong>Report</strong></button></div><div class="pipeline-motion" id="pipeline-motion" data-step="0" aria-hidden="true"><span class="pipe-cell pipe-export"><i></i><i></i><i></i></span><span class="pipe-cell pipe-clean"><i></i><i></i><i></i></span><span class="pipe-cell pipe-report"><i></i><i></i><i></i></span></div><p class="trace-note" id="trace-note" aria-live="polite">Start with a CRM export: each row is a deal as of the export date.</p>
 <label for="lab-stage" class="widget-label">Deal stage</label><select id="lab-stage"><option value="25">Qualified · 25%</option><option value="50" selected>Proposal · 50%</option><option value="85">Awarded · 85%</option></select>
 <div class="formula"><span>$500,000 × <b id="lab-rate">50%</b></span><output id="lab-total" aria-live="polite">$250,000</output></div>
 <div class="forecast-meter" aria-hidden="true"><i style="--value:50%"></i></div>
 <p class="widget-note">Forecast, not booked revenue. Sample values and weights; snapshots do not reconstruct stage history.</p></div>`,
 bipplo:()=>`<div class="lab-widget"><div class="widget-top"><strong>Application preview</strong><span>Demo profile</span></div>
 <div class="lab-form">${['Name','Email','School','Program'].map((x,i)=>`<div data-form-row="${i}"><span>${x}</span><strong>Not filled</strong><i aria-hidden="true"></i></div>`).join('')}</div>
 <div class="widget-actions"><button id="run-fill" class="lab-button" type="button">Run autofill</button><button id="reset-fill" class="lab-button secondary" type="button">Reset</button><output id="fill-status" aria-live="polite">0 / 4 fields</output></div>
 <p class="widget-note">Illustrative preview. Nothing is submitted. The real extension is linked alongside it.</p></div>`,
 risk:()=>`<div class="lab-widget"><div class="widget-top"><strong>Score breakdown</strong><span>Sample supplier</span></div>
 <label for="lab-overdue" class="widget-label">Overdue tasks <output id="task-count">3 / 5</output></label><input type="range" id="lab-overdue" min="0" max="5" value="3">
 <div class="risk-chart">${['Seriousness','Overdue tasks','Supplier importance','Time to fix'].map((x,i)=>`<div><span>${x}</span><div aria-hidden="true"><i style="--value:${[80,60,80,38][i]}%"></i></div><b>${['28.0','18.0','16.0','5.7'][i]}</b></div>`).join('')}</div>
 <div class="formula"><span>Weighted score / 100</span><output id="lab-score" aria-live="polite">67.7</output></div><p class="widget-note">Each bar shows the percentage of its own possible contribution. The value at right is points out of 100.</p></div>`,
 vera:()=>`<div class="lab-widget"><div class="widget-top"><strong>Before the deposit</strong><span>Prototype scenario</span></div>
 <p class="scenario">A renter is asked to pay a deposit before viewing an apartment. What evidence is missing?</p>
 <div class="lab-checks" role="group" aria-label="Checks to reveal">${['Check identity','Check authority','Check listing'].map((x,i)=>`<button type="button" data-check="${i}" aria-pressed="${i===0}">${x}</button>`).join('')}</div>
 <p id="lab-finding" class="lab-finding" aria-live="polite"></p><p class="widget-note">Explore the three screening checks our team designed.</p></div>`
};
const academicLab=['pipeline','vera','risk'].map(id=>lab.find(p=>p.id===id));
const caseNames={pipeline:'Devlin Hair capstone',vera:'VeraSign',risk:'Supplier Risk Dashboard'};
const caseOutline=$('#case-outline');
caseOutline.innerHTML=academicLab.map(x=>`<a href="#case-${x.id}" data-case-link="${x.id}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none">${ink[x.id]}</svg><span>${h(caseNames[x.id])}</span></a>`).join('');
$('#lab-panel').innerHTML=academicLab.map(x=>`<section id="case-${x.id}" class="case-anchor" aria-labelledby="case-title-${x.id}"></section>`).join('');
let fillToken=0;
function pulse(el,name='-pulse'){
 if(motion.matches||!el)return;
 el.classList.remove(name);
 requestAnimationFrame(()=>el.isConnected&&el.classList.add(name));
}
const capstoneSummary=`<section class="capstone-work" aria-label="Devlin Hair project workflow">
 <h3>What our team built</h3>
 <ol><li><strong>Data discovery</strong><p>Inventoried the files and system exports provided by the client, assessed what each source could answer, and flagged gaps.</p></li>
 <li><strong>Data pipeline and integration</strong><p>Cleaned and standardized fields such as dates, stages, client names, and deal values. Integrated sources into datasets the reports could use.</p></li>
 <li><strong>Schemas and semantic models</strong><p>Defined reporting tables and their relationships, then built Power BI semantic models so visuals used consistent definitions.</p></li>
 <li><strong>KPIs and dashboards</strong><p>Defined business metrics and built Power BI reports with KPI cards, charts, filters, and drill-downs. The sales views show open and weighted pipeline, won/lost outcomes, and client and deal-type breakdowns.</p></li></ol>
 <p class="capstone-limit"><strong>Data limitation:</strong> The Pipedrive snapshots did not contain full stage history, so they could not support reliable time-in-stage or stage-to-stage conversion metrics. The portfolio demo uses sample values, not client records.</p>
 </section>`;
function showLab(id,slot){
 const x=lab.find(p=>p.id===id)||lab[0];
 const evidence=x.id==='bipplo'?picture(bip,'Bipplo interface'):(x.id==='vera'?picture({image:'/media/award0.jpg',title:'The VeraSign team at the Stevens Pro Hackathon'},'VeraSign team · Second place'):'');
 const proofLink=x.id==='bipplo'?link(bip.url,'Open Chrome Web Store'):x.id==='vera'?link('https://lnkd.in/p/gdfbEbtF','View the original VeraSign post'):'';
 $(slot).innerHTML=`<article class="lab-case" data-case="${x.id}">
 <div class="lab-explain"><p class="kicker"><svg viewBox="0 0 24 24" aria-hidden="true">${ink[x.id]}</svg>${h(x.role)}</p><h2 id="case-title-${x.id}">${h(x.name)}</h2><p class="lab-outcome">${h(x.outcome)}</p><p class="lab-evidence">${h(x.evidence)}</p><p class="lab-try">${h(x.try)}</p>
 <details class="lab-details"><summary>My contribution and tools</summary><p>${h(x.body)}</p><div class="tagrow">${tags(x.tools)}</div></details>
 ${evidence}${proofLink}</div><div class="lab-interaction">${sections[x.id]()}</div>${x.id==='pipeline'?capstoneSummary:''}</article>`;
 if(x.id==='pipeline'){
 const traceNotes=[
  'Start with a CRM export: each row is a deal as of the export date.',
  'Standardize stages, dates, values, and client names before the report refreshes.',
  'Publish the cleaned records, refresh Power BI, and compare open value with a weighted forecast.'
 ];
 $$('[data-trace]').forEach((b,i)=>b.addEventListener('click',()=>{
  $$('[data-trace]').forEach((c,k)=>c.setAttribute('aria-pressed',String(i===k)));
  const pipeline=$('#pipeline-motion');pipeline.dataset.step=i;pulse(pipeline,'pipeline-traverse');
  $('#trace-note').textContent=traceNotes[i];pulse($('#trace-note'));
 }));
 $('#lab-stage').addEventListener('change',e=>{
   const n=Number(e.target.value);$('#lab-rate').textContent=n+'%';$('#lab-total').value=usd(5000*n);
   $('.forecast-meter i').style.setProperty('--value',n+'%');pulse($('.trace'),'trace-run');pulse($('#case-pipeline .formula'));
 });
 }
 if(x.id==='risk')$('#lab-overdue').addEventListener('input',e=>{
   const n=Number(e.target.value), v=n*6, bar=$$('.risk-chart>div')[1];
   $('#task-count').value=n+' / 5'; $('i',bar).style.setProperty('--value',20*n+'%'); $('b',bar).textContent=v.toFixed(1);
   $('#lab-score').value=(49.7+v).toFixed(1);
 });
 if(x.id==='vera'){
   const checks=[
    'Identity: The listing shows a name, but no evidence that it matches the person requesting payment.',
    'Authority: There is no evidence that the person owns the property or is authorized to rent it.',
    'Listing: The address and listing details should be checked against independent records before committing.'
   ];
   const activate=i=>{$$('[data-check]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));$('#lab-finding').textContent=checks[i];pulse($('#lab-finding'));};
   $$('[data-check]').forEach((b,i)=>b.addEventListener('click',()=>activate(i)));activate(0);
 }
}
academicLab.forEach(x=>showLab(x.id,'#case-'+x.id));

const moreUnsorted=[
 ...items('products').filter(x=>x.title!=='Bipplo').map(x=>({...x,group:'Product',illustration:''})),
 ...items('cases').filter(x=>!['DevlinHair','Supplier risk','VeraSign'].includes(x.title)).map((x,i)=>({...x,group:'Analytics',illustration:['Constraints → Solver → Price','Train → Compare → Evaluate','SQL → Check → Explain'][i]})),
 {title:'AI governance research',group:'Research',subtitle:'From public filings to reviewable evidence',illustration:'Collect → Standardize → Verify',custom:steps(items('research').map(x=>[x.title,x.body]))},
 ...items('experience').filter(x=>!['DevlinHair','Research Assistant'].includes(x.title)).map(x=>({...x,group:'Engineering',subtitle:x.meta,illustration:x.video?'':x.tags?.split('|').slice(0,3).join(' · ')})),
 ...items('journey').filter(x=>/cansat/i.test(x.title)).map(x=>({...x,group:'Engineering',subtitle:'Satellite telemetry',illustration:'Sensor → Telemetry → Dashboard'}))
];
function card(x,i){
 const detailMedia=x.title==='Solar Industries India Ltd.'?'<a class="text-link" href="#engineering">Watch the original simulation</a>':media(x.video)?`<video controls playsinline preload="none" ${media(x.image)?`poster="${h(media(x.image))}"`:''} src="${h(media(x.video))}" aria-label="${h(x.title)} project recording"></video><p class="footnote">Original project recording.</p>`:'';
 return `<article class="project-card" id="project-${i+1}">${picture(x)||`<div class="project-art" aria-label="Project workflow"><span>${h(x.group)}</span><strong>${h(x.illustration||x.subtitle||x.title)}</strong></div>`}<div class="project-copy"><p class="kicker">${h(x.group)}</p><h3>${h(x.title)}</h3><p>${h(x.subtitle||x.meta)}</p><details><summary>${x.video?'Watch and read about the project':'Project details'}</summary>${detailMedia}${x.custom||`<p>${h(x.body)}</p>`}<div class="tagrow">${tags(x.tags)}</div>${link(x.url,'Open project source')}</details></div></article>`;
}
const priority=['Splitus','Authrent','Bipplo','Hamroo','Nurabilt','EarBridge','YouTube Transcribe Downloader','PageFossil','Atlas BI','KibotAI'];
const pageFossil={title:'PageFossil',subtitle:'Offline replay for dynamic web forms',image:'/story-media/pagefossil-home.jpg',url:'https://abhishek6966.github.io/pagefossil/',tags:'Offline HTML|Conditional fields|JSON and CSV',body:'A browser-first tool that preserves observed dropdown choices and conditional forms as a replayable HTML snapshot, with structured JSON and CSV exports. Capture coverage depends on the states accessible on the original site.'};
const atlasBI={title:'Atlas BI',subtitle:'Business documents to traceable dashboards',image:'/story-media/atlas-dashboard.jpg',imageNote:'Repository screenshot · sample data',url:'https://github.com/abhishek6966/Atlas-BI',tags:'Data integration|OCR|Semantic models|Interactive dashboards|Source evidence',body:'A self-hosted business intelligence workspace for mixed business files. Atlas detects and reads spreadsheets, PDFs, documents and scans, standardizes fields, reconciles records, and builds a shared metric model. It generates an executive overview, dashboards by business area, and findings with the source, calculation, and record count. Users can ask metric questions or find cited passages, and export dashboards and the project for offline review.'};
const kibotAI={title:'KibotAI',subtitle:'Local-first AI workspace for chat and creative tools',image:'/story-media/kibot-dashboard.jpg',imageNote:'Repository screenshot · demo workspace',url:'https://github.com/abhishek6966/KibotAI',tags:'Next.js|Electron|Model routing|Slide editor|Image library',body:'A local-first workspace that brings chat, agents, images and presentations together. Its Northstar router picks models from connected provider keys. It includes an image library, editable presentation canvas, and PowerPoint and PDF export. The project has a Next.js web interface and a Windows desktop shell; some drafting tools work without a provider key.'};
const personal=[...items('products').map(x=>x.title==='Splitus'?{...x,subtitle:'Item-level bill splitting, group expenses, and spending insights',body:'Allocate quantities within a single item, split rent, use live bill rooms, handle different payers on group trips, and review expense categories, trends, and AI advisor answers based on saved transactions.',tags:'Quantity-based split|Live bill rooms|Group trips|Rent|Expense analytics|AI advisor'}:x.title==='Hamroo'?{...x,subtitle:'Watch YouTube together, talk in-room, and discover music you’ll want to replay.',body:'I built Hamroo for friends and family who want to watch or listen together from different places. It combines synchronized YouTube playback, real-time group voice, personalized music discovery, and audio from Audius and Jamendo.',tags:'YouTube watch rooms|Group voice|Personalized recommendations|Audius|Jamendo',image:'/media/hamroo.jpg',imageNote:'Hamroo landing page · shared listening rooms'}:x.title==='EarBridge'?{...x,subtitle:'One-ear listening accessibility prototype',body:'Routes phone microphone audio toward an earbud on the hearing side. The prototype exposes gain, voice focus and noise cleanup; it is not a medical device.'}:x),pageFossil,atlasBI,kibotAI].sort((a,b)=>(priority.indexOf(a.title)+priority.length)%priority.length-(priority.indexOf(b.title)+priority.length)%priority.length);
const academics=[
 {title:'Business Reporting Automation',group:'Analytics',subtitle:'LLM-enabled reporting workflow',body:'Designed a workflow that translates SQL query outputs into plain-language business narratives for non-technical readers. The goal was more consistent reports with fewer manual steps.',tags:'SQL|LLM workflows|Reporting'},
 {title:'Predictive Risk Modeling – Credit & Health Analytics',group:'Analytics',subtitle:'Model comparison and decision trade-offs',body:'Built and evaluated logistic regression, random forest, and XGBoost models in project settings. Compared AUC, precision, and recall to explain the trade-offs between model choices.',tags:'Logistic regression|Random forest|XGBoost|Model evaluation'},
 {title:'Dynamic Pricing & Profitability Analytics',group:'Analytics',subtitle:'Excel Solver optimization and executive dashboard',body:'Built an Excel Solver model and executive dashboard to evaluate prices under business constraints. Used what-if, sensitivity, and scenario analysis to compare profitability and resource trade-offs.',tags:'Excel Solver|Optimization|Scenario analysis'}
 ];
const earlier=moreUnsorted.filter(x=>x.group==='Engineering');
$('#academic-grid').innerHTML=academics.map((x,i)=>card(x,i)).join('');
$('#engineering-grid').innerHTML=earlier.map((x,i)=>card(x,100+i)).join('');
const productDemos={
 Authrent:'<div class="product-mini" id="authrent-preview"><strong>Explore the search types</strong><div class="rental-switch" role="group" aria-label="Search type"><button type="button" data-atype="0">Homes</button><button type="button" data-atype="1">Rooms</button><button type="button" data-atype="2">Roommates</button></div><p id="rental-summary" aria-live="polite"></p><p class="footnote">Illustrative paths, not live listings.</p></div>'
};
function mountBipploExample(){
 if(!$('#run-fill'))return;
   const vals=['Alex Rivera','alex@example.com','Stevens Institute of Technology','Business Analytics']; const rows=$$('.lab-form>div');
   function reset(){
    ++fillToken;
    rows.forEach(r=>{r.classList.remove('lab-filled');$('strong',r).textContent='Not filled';});
    $('#fill-status').value='0 / 4 fields';$('#run-fill').disabled=false;
   }
   $('#reset-fill').addEventListener('click',reset);
   $('#run-fill').addEventListener('click',()=>{
    reset();const seq=fillToken;$('#run-fill').disabled=true;
    function next(i){
     if(seq!==fillToken)return;
     rows[i].classList.add('lab-filled');$('strong',rows[i]).textContent=vals[i];$('#fill-status').value=(i+1)+' / 4 fields';
     if(i<3){if(motion.matches)next(i+1);else setTimeout(()=>next(i+1),190);}
     else $('#run-fill').disabled=false;
    }next(0);
   });
}
function mountPersonalExamples(){
 mountBipploExample();
 $$('[data-product-expand]').forEach(button=>button.addEventListener('click',()=>{
   const drawer=document.getElementById(button.getAttribute('aria-controls'));
   const expanded=button.getAttribute('aria-expanded')==='true';
   drawer.hidden=expanded;
   button.setAttribute('aria-expanded',String(!expanded));
   button.textContent=expanded?'What I built':'Hide details';
   if(!expanded)pulse(drawer,'product-drawer-in');
 }));
 const split=$('#app-splitus');
 if(split)window.splitusExhibit?.mount(split);
 const hamroo=$('#app-hamroo'); if(hamroo)window.hamrooExhibit?.mount(hamroo);
 const rent=$$('[data-atype]');
 if(rent.length){
  const line=['Homes: search for a whole property.','Rooms: look for an open room in a shared property.','Roommates: find people looking to share a place.'];
  const show=i=>{rent.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));$('#rental-summary').textContent=line[i];pulse($('#rental-summary'));};
  rent.forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0);
 }
}
function productCard(x,i){
 const split=x.title==='Splitus',bip=x.title==='Bipplo';
 const key=x.title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
 const id=bip?'personal-bipplo':'app-'+key, drawer='product-details-'+key;
 const visual=split?{...x,image:'/story-media/splitus-home.jpg'}:x;
 const summary=bip?'Autofill supported job applications and keep track of each submission.':(x.subtitle||x.meta);
 const routeLabel=bip?'Open Chrome Web Store':x.title==='Atlas BI'||x.title==='KibotAI'?'View GitHub repository':'Open '+x.title;
 const moreText=split?'I built Splitus for bills an equal split can’t handle: one person pays while friends take different quantities. It also manages trips with different payers, rent, and spending insights.':x.body;
 const detail=split?window.splitusExhibit?.render()||'':bip?sections.bipplo():x.title==='Hamroo'?window.hamrooExhibit?.render()||'':productDemos[x.title]||'';
 return `<article class="product-row product-lineup-row product-unified" id="${h(id)}" data-image-side="${i%2===0?'left':'right'}" aria-labelledby="product-title-${h(key)}">
   <div class="product-summary">
    <div class="product-thumb">${picture(visual)||'<div class="product-image-placeholder" aria-hidden="true"></div>'}</div>
    <div class="product-body">
     <h3 id="product-title-${h(key)}">${h(x.title)}</h3>
     <p>${h(summary)}</p>
     <div class="product-card-actions"><button type="button" data-product-expand aria-expanded="false" aria-controls="${h(drawer)}">What I built</button>${link(x.url,routeLabel,'product-open')}</div>
    </div>
   </div>
   <div id="${h(drawer)}" class="product-drawer${split?' splitus-case':''}" hidden>
    <div class="product-drawer-copy"><p>${h(moreText||'')}</p><div class="tagrow">${tags(x.tags)}</div>
    ${x.imageNote?`<p class="footnote">${h(x.imageNote)}</p>`:''}
    ${x.title==='PageFossil'?link('https://github.com/abhishek6966/pagefossil','View source on GitHub'):''}</div>${detail}
   </div>
 </article>`;
}
function filterProjects(){
 ++fillToken;
 const q=$('#project-search').value.trim().toLowerCase().split(/\s+/);
 const shown=personal.filter(x=>q.every(n=>[x.title,x.subtitle,x.tags,x.body].join(' ').toLowerCase().includes(n)));
 $('#project-grid').innerHTML=shown.map(productCard).join('');
 mountPersonalExamples();
 $('#project-count').textContent=shown.length?shown.length+' '+(shown.length===1?'product':'products'):'No products match that search.';
}
$('#project-search').addEventListener('input',filterProjects);
filterProjects();
const profile=D.profile||{};
const portrait=media(profile.portrait);
if(portrait&&$('.main-portrait').getAttribute('src')!==portrait) $('.main-portrait').src=portrait;
function records(list){return `<ul class="records">${list.map(x=>`<li><strong>${h(x.title)}</strong>${x.meta||x.provider?`<span>${h(x.meta||x.provider)}</span>`:''}${x.body?`<p>${h(x.body)}</p>`:''}${link(x.url,'View source')}</li>`).join('')}</ul>`;}
const experience=items('experience');
function careerTimeline(list){
 return `<ol class="career-timeline">${list.map(x=>{
  const labels=String(x.meta||'').split(' · '),first=labels[0]||'';
  const dated=/\d{4}|six months/i.test(first),when=dated?first:'',where=dated?labels.slice(1).join(' · '):labels.join(' · ');
  return `<li><div>${when?`<span class="career-date">${h(when)}</span>`:''}<strong>${h(x.title)}</strong>${where?`<span class="career-place">${h(where)}</span>`:''}</div></li>`;
 }).join('')}</ol>`;
}
const leadership=items('posts').find(x=>/marketing head/i.test(x.title));
$('#earlier-credentials').innerHTML=`<div class="earlier-degree">${records(items('degrees').filter(x=>!/M\.S\./i.test(x.title)))}</div>`;
const c=D.contact||{};
const contactEmail=!c.email||c.email==='abhishekmishra2983@gmail.com'?'amishra10@stevens.edu':c.email;
const email=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(contactEmail)?contactEmail:'';
$('#contact-links').innerHTML=[resume?`<a class="action" href="${h(resume)}">Download resume</a>`:'',email?`<a href="mailto:${h(email)}">Email</a>`:'',link(c.linkedin,'LinkedIn'),link(c.github,'GitHub')].filter(Boolean).join('');

const careerPath=$('.career-timeline');
const journeyItems=careerPath?$$('li',careerPath):[];
if(careerPath&&journeyItems.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let scheduled=false;
 const change=()=>{
  scheduled=false;
  const bounds=careerPath.getBoundingClientRect();
  if(bounds.top>innerHeight||bounds.bottom<0)return;
  const view=innerHeight*.71;
  const pct=Math.max(0,Math.min(1,(view-bounds.top)/Math.max(1,bounds.height)));
  careerPath.style.setProperty('--journey',Math.round(pct*100)+'%');
  journeyItems.forEach(el=>el.classList.toggle('reached',el.getBoundingClientRect().top<view));
 };
 const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(change);}};
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();
}

// Native swipe, keyboard, and buttons all share one active chapter.
// Academic case studies follow normal page scrolling. Never intercept scroll or
// hide a case; the desktop outline simply tracks whichever case is being read.
const flowingCases=academicLab.map(x=>$('#case-'+x.id));
const caseLinks=$$('[data-case-link]',caseOutline);
const caseFlow=$('#case-editorial');
let readingCase=-1;
function syncCaseFlow(height){
 const cursor=height*.48;
 let selected=0;
 for(let i=0;i<flowingCases.length;i++){
  const card=flowingCases[i],b=card.getBoundingClientRect();
  if(b.top<=cursor)selected=i;
  if(!motion.matches&&b.bottom>0&&b.top<height){
   const progress=Math.max(0,Math.min(1,(height-b.top)/(height*.61)));
   card.style.setProperty('--case-entry',progress.toFixed(3));
  }
 }
 if(selected!==readingCase){
  readingCase=selected;
  caseLinks.forEach((a,i)=>{if(i===selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  flowingCases.forEach((el,i)=>el.classList.toggle('case-reading',i===selected));
 }
 const b=caseFlow.getBoundingClientRect();
 const pct=Math.max(0,Math.min(1,(cursor-b.top)/Math.max(1,b.height)));
 caseOutline.style.setProperty('--case-read',pct.toFixed(4));
}
const topMeter=$('.reading-line'),chapters=$$('.chapter-nav a');
const origins=chapters.map(a=>document.querySelector(a.getAttribute('href')));
const ornaments=$$('.portrait-plate,.course-summary');
let scheduledScroll=false,activeChapter=-2;
function updatePageScroll(){
 scheduledScroll=false;
 const height=innerHeight||1,max=document.documentElement.scrollHeight-height;
 syncCaseFlow(height);
 topMeter.style.setProperty('--progress',max>0?Math.min(1,Math.max(0,scrollY/max)):0);
 let active=-1;
 origins.forEach((node,i)=>{if(node&&node.getBoundingClientRect().top<=height*.38)active=i;});
 if(active!==activeChapter){
  activeChapter=active;
  chapters.forEach((a,i)=>{if(active===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 }
 if(!motion.matches){
  const stops=$$('.product-lineup-row').map(el=>[el,el.getBoundingClientRect()]);
  stops.forEach(([el,b])=>{
   if(b.bottom<=0||b.top>=height)return;
   const amount=Math.max(0,Math.min(1,(height-b.top)/(height*.58)));
   el.style.setProperty('--product-reveal',amount.toFixed(3));
  });
 }
 if(!motion.matches)ornaments.forEach(el=>{
  const b=el.getBoundingClientRect();
  if(b.bottom>=0&&b.top<=height)el.style.setProperty('--drift',Math.max(-18,Math.min(18,(b.top-height*.44)*.06))+'px');
 });
}
function queuePageScroll(){if(!scheduledScroll){scheduledScroll=true;requestAnimationFrame(updatePageScroll);}}
addEventListener('scroll',queuePageScroll,{passive:true});addEventListener('resize',queuePageScroll);
new ResizeObserver(queuePageScroll).observe(document.body);
motion.addEventListener('change',queuePageScroll);queuePageScroll();
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;entry.target.classList.add('scroll-arrived');reveal.unobserve(entry.target);
 }),{threshold:.05,rootMargin:'0px 0px -4% 0px'});
 function observeReveals(){
  $$('.section-title,.course-card,.project-card,.background-grid>article,.product-row,.product-bipplo,.contact-panel,.engineering-screen').forEach(el=>{
   if(!el.classList.contains('scroll-arrived')){el.classList.add('scroll-reveal');reveal.observe(el);}
  });
 }
 observeReveals();new MutationObserver(observeReveals).observe($('#project-grid'),{childList:true});
}

// Make the same verified data available to the explorer without fetching twice.
window.portfolioAtlasContent={
 portrait:media(profile.portrait),
 contact:{resume,email,linkedin:c.linkedin||""},
 academic:academics.map((x,i)=>({title:x.title,subtitle:x.subtitle,anchor:'project-'+(i+1)})),
 products:personal.map(x=>({title:x.title,subtitle:x.subtitle,image:media(x.image),anchor:x.title==='Bipplo'?'personal-bipplo':'app-'+x.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')})),
 leadership:media(leadership?.image),
 leadershipUrl:leadership?.url||'',
 engineering:media(solar.image),
 vera:media("/media/award0.jpg")
};

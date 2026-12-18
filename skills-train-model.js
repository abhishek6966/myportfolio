/* An original electric metro profile with animated instrumentation on each car. */
window.makeSkillsTrainModel = function(T,scene,skills){
 const root=new T.Group();root.name='Skills metro';scene.add(root);
 const anchors=[], wheels=[], cues=[];
 const metal=(color,roughness=.52,metalness=.24)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const basic=color=>new T.MeshBasicMaterial({color});
 const frame=metal(0x192436), shell=metal(0x33495c), black=metal(0x111a28,.7,.04);
 const alloy=metal(0x8396a5,.39,.48), pale=metal(0xc9d7de,.36,.31), glass=metal(0x142b42,.24,.35);
 const white=basic(0xeefaff), railMetal=metal(0x526679,.5,.42), ballast=metal(0x212d3c,.88,0);
 const cube=new T.BoxGeometry(), cylinder=new T.CylinderGeometry(1,1,1,18), orb=new T.SphereGeometry(1,12,8);
 function put(geo,mat,p,x,y,z,w,h,d){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m;}
 const box=(p,m,x,y,z,w,h,d)=>put(cube,m,p,x,y,z,w,h,d);
 const dot=(p,m,x,y,z,r)=>put(orb,m,p,x,y,z,r,r,r);
 function rod(p,m,x,y,xx,yy,z,th=.018){const o=box(p,m,(x+xx)/2,(y+yy)/2,z,Math.hypot(xx-x,yy-y),th,th);o.rotation.z=Math.atan2(yy-y,xx-x);return o;}
 function body(p,x,y,w,h,top,bottom,m){
   const s=new T.Shape(),a=w*.5,b=h*.5;
   s.moveTo(-a+bottom,-b);s.lineTo(a-bottom,-b);s.quadraticCurveTo(a,-b,a,-b+bottom);
   s.lineTo(a,b-top);s.quadraticCurveTo(a,b,a-top,b);s.lineTo(-a+top,b);
   s.quadraticCurveTo(-a,b,-a,b-top);s.lineTo(-a,-b+bottom);s.quadraticCurveTo(-a,-b,-a+bottom,-b);
   const g=new T.ExtrudeGeometry(s,{depth:1.06,steps:1,curveSegments:3,bevelEnabled:true,bevelSize:.042,bevelThickness:.044,bevelSegments:1});
   const mesh=new T.Mesh(g,m);mesh.position.set(x,y,-.53);p.add(mesh);
 }
 function axle(p,x,z){
   const w=new T.Group();w.position.set(x,.30,z);p.add(w);wheels.push(w);w.userData.dynamic=true;
   let o=put(cylinder,black,w,0,0,0,.275,.158,.275);o.rotation.x=Math.PI/2;
   o=put(cylinder,alloy,w,0,0,Math.sign(z)*.086,.190,.018,.190);o.rotation.x=Math.PI/2;
   box(w,frame,0,0,Math.sign(z)*.100,.031,.325,.015);
   box(w,frame,0,0,Math.sign(z)*.100,.325,.031,.015);
   dot(w,pale,0,0,Math.sign(z)*.104,.050);
 }
 const line=new T.Group();scene.add(line);line.name='Twin metro rails';
 const rightEnd=16, length=rightEnd+(skills.length+2)*3.45, trackX=rightEnd-length*.5;
 box(line,ballast,trackX,.015,0,length,.08,1.80);
 for(const z of [-.54,.54]){
   box(line,frame,trackX,.075,z,length,.085,.093);
   box(line,railMetal,trackX,.120,z,length,.019,.075);
 }
 const ties=new T.InstancedMesh(cube,black,Math.ceil(length/.51));
 const matrix=new T.Matrix4(),q=new T.Quaternion(),vec=new T.Vector3();
 for(let i=0;i<ties.count;i++){matrix.compose(vec.set(rightEnd-i*.51,.059,0),q,new T.Vector3(.075,.035,1.55));ties.setMatrixAt(i,matrix);}
 line.add(ties);
 function motif(q,data,ink){
   const name=String(data.motif||data.title||'').toLowerCase();
   const z=.624;
   if(/pipeline|etl|integration/.test(name)){
     const xs=[-.50,-.20,.10,.40];
     xs.forEach((v,i)=>{box(q,ink,v,1.005,z,.21,.16,.016);if(i<3)rod(q,alloy,v+.09,1.005,v+.23,1.005,z);});
     const pulse=dot(q,white,-.51,1.005,z+.035,.036);
     pulse.userData.dynamic=true;
     cues.push((t,m)=>pulse.position.x=-.51+(m?(t*.54)%1:0)*.91);
   }else if(/model|learning|experiment/.test(name)){
     const points=[[-.53,.88],[-.33,.98],[-.13,.92],[.06,1.11],[.27,1.02],[.50,1.20]];
     points.forEach(([x,y],i)=>{if(i)rod(q,ink,...points[i-1],x,y,z);dot(q,ink,x,y,z,.029);});
     const pulse=dot(q,white,-.53,.88,z+.025,.033);
     pulse.userData.dynamic=true;
     cues.push((t,m)=>{const u=m?(t*.55)%1:0,i=Math.floor(u*5),r=u*5-i; pulse.position.set(points[i][0]*(1-r)+points[i+1][0]*r,points[i][1]*(1-r)+points[i+1][1]*r,z+.025);});
   }else if(/(^|\W)ai|agent|automation/.test(name)){
     const pts=[[-.46,.89],[-.38,1.17],[-.13,1.03],[.08,.86],[.18,1.16],[.42,1.04]];
     [[0,2],[1,2],[2,3],[2,4],[3,5],[4,5]].forEach(([a,b])=>rod(q,ink,...pts[a],...pts[b],z));
     pts.forEach(([x,y],i)=>{const n=dot(q,i%3===0?white:ink,x,y,z+.016,.038);n.userData.dynamic=true;cues.push((t,m)=>n.scale.setScalar(.033+(m?.008*Math.sin(t*3+i):0)));});
   }else if(/ux|product|interface|design/.test(name)){
     const a=box(q,ink,-.27,.99,z,.40,.36,.016);
     box(q,ink,.23,1.075,z,.48,.17,.016);box(q,alloy,.23,.895,z,.48,.14,.016);
     const highlight=box(q,white,-.27,.98,z+.025,.30,.032,.009);
     highlight.userData.dynamic=true;
     cues.push((t,m)=>highlight.position.y=.99+(m?.104*Math.sin(t*1.9):0));
   }else if(/operation|supply|process|optimization/.test(name)){
     for(let i=0;i<5;i++){const h=[.12,.18,.26,.15,.20][i];box(q,ink,-.44+i*.22,.87+h/2,z,.14,h,.025);}
     rod(q,alloy,-.57,.84,.55,.84,z);
     const scan=box(q,white,-.54,1.02,z+.035,.026,.35,.008);
     scan.userData.dynamic=true;
     cues.push((t,m)=>scan.position.x=-.52+(m?(1+Math.sin(t*1.65))*.52:0));
   }else if(/engineer|cad|system/.test(name)){
     const gear=new T.Group();gear.position.set(-.12,1.02,z);q.add(gear);
     const ring=new T.Mesh(new T.TorusGeometry(.14,.024,6,18),ink);gear.add(ring);
     for(let j=0;j<8;j++){const c=Math.cos(j*Math.PI/4),s=Math.sin(j*Math.PI/4);const tooth=box(gear,ink,c*.16,s*.16,0,.08,.047,.022);tooth.rotation.z=j*Math.PI/4;}
     rod(q,alloy,.16,1.17,.52,1.17,z);rod(q,ink,.16,1.05,.43,1.05,z);rod(q,alloy,.16,.93,.52,.93,z);
     gear.userData.dynamic=true;
     cues.push((t,m)=>gear.rotation.z=m?-t*.9:0);
   }else{
     for(let i=0;i<7;i++){const h=[.09,.17,.15,.26,.21,.30,.36][i];const b=box(q,ink,-.49+i*.16,.83+h/2,z,.098,h,.017);
       b.userData.dynamic=true;cues.push((t,m)=>{b.scale.y=h*(m?.87+.13*Math.sin(t*2+i*.61):1);b.position.y=.83+b.scale.y/2;});}
   }
 }
 skills.forEach((data,i)=>{
   const x=-i*3.45, car=new T.Group();car.position.x=x;root.add(car);
   const hex=/^#[0-9a-f]{6}$/i.test(data.tone||'')?data.tone:[0x63e1d7,0x86b8ff,0xab9bff,0xf2a580,0x8de0a3][i%5];
   const trim=basic(hex);
   body(car,0,1.035,3.14,1.12,.20,.10,shell);
   box(car,frame,0,.514,0,2.97,.13,1.22);
   box(car,alloy,0,1.546,0,2.82,.035,1.07);
   box(car,frame,0,1.590,0,1.58,.085,.91);
   box(car,black,0,1.638,.20,.84,.028,.68);
   for(const z of [-.593,.593]){
     box(car,trim,0,.667,z,2.93,.029,.020);
     for(const dx of [-1.02,1.02]){
       box(car,frame,dx,1.011,z,.58,.48,.032);
       box(car,glass,dx,1.011,z+Math.sign(z)*.022,.501,.399,.024);
       box(car,alloy,dx-.18,1.02,z+Math.sign(z)*.038,.025,.294,.018);
     }
     box(car,black,0,1.015,z,1.29,.45,.038);
     box(car,alloy,0,1.262,z,1.31,.013,.037);
   }
   motif(car,data,trim);
   for(const dx of [-1.02,1.02])for(const z of [-.53,.53])axle(car,dx,z);
   box(car,frame,1.71,.49,0,.35,.11,.30);
   const seat=new T.Group();seat.name='Skill seat '+(i+1);seat.position.set(0,1.652,.20);car.add(seat);anchors.push(seat);
 });
 const head=new T.Group();head.position.x=3.43;root.add(head);
 body(head,0,1.030,3.20,1.17,.37,.17,alloy);
 box(head,frame,-.60,.571,0,1.85,.18,1.20);
 box(head,shell,-.44,1.628,0,1.55,.097,.91);
 box(head,frame,.69,1.158,.580,1.42,.49,.041);
 box(head,glass,.72,1.156,.616,1.31,.399,.020);
 box(head,pale,.14,1.156,.632,.027,.374,.015).rotation.z=.15;
 box(head,glass,-.76,1.157,.589,.60,.36,.038);
 box(head,white,.95,.726,.592,.85,.039,.020);
 for(const z of [-.32,.32]){
   box(head,frame,1.613,.88,z,.038,.158,.228);
   box(head,white,1.640,.88,z,.027,.053,.156);
 }
 for(const dx of [-1.02,1.02])for(const z of [-.53,.53])axle(head,dx,z);
 // Instance static pieces by geometry/material to keep mobile draw calls low.
 root.updateMatrixWorld(true);
 const batches=new Map(), inv=new T.Matrix4().copy(root.matrixWorld).invert();
 root.traverse(o=>{
   if(!o.isMesh)return;
   for(let node=o;node&&node!==root;node=node.parent)if(node.userData.dynamic)return;
   const key=o.geometry.uuid+':'+o.material.uuid;
   if(!batches.has(key))batches.set(key,[]);
   batches.get(key).push(o);
 });
 for(const group of batches.values()){
   if(group.length<3)continue;
   const batch=new T.InstancedMesh(group[0].geometry,group[0].material,group.length);
   group.forEach((o,i)=>{batch.setMatrixAt(i,matrix.multiplyMatrices(inv,o.matrixWorld));o.removeFromParent();});
   batch.computeBoundingSphere();root.add(batch);
 }
 function animate(time,motion=true){
   const t=Math.max(0,Number(time)||0);
   for(const wheel of wheels)wheel.rotation.z=motion?-t*2.65:0;
   for(const cue of cues)cue(t,motion);
 }
 return {root,anchors,animate};
};

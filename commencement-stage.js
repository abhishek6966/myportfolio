/* Commencement set for the finale. Coordinates are local to its route stop. */
window.makeCommencementStage = function makeCommencementStage(T, root, {centerX = -3.6} = {}) {
  const set = new T.Group();
  set.name = 'Commencement stage v28';
  set.position.x = centerX;
  root.add(set);

  const cube = new T.BoxGeometry(1, 1, 1);
  const orb = new T.SphereGeometry(1, 8, 6);
  const potGeo = new T.CylinderGeometry(.78, .52, 1, 12);
  const material = (color, roughness = .65, metalness = 0) =>
    new T.MeshStandardMaterial({color, roughness, metalness});
  const black = material(0x1a1620), ebony = material(0x281c22);
  const maple = material(0x85543e, .61), paleMaple = material(0xa47350, .56);
  const brass = material(0xa8804d, .42, .55);
  const cardinal = material(0x752137, .85), hem = material(0x3a1827, .84);
  const fabric = [0x311725, 0x442030, 0x552437, 0x3c1a2a].map(c => material(c, .96));
  const planks = [0x674530, 0x6c482f, 0x79513a, 0x76513c, 0x6e4936, 0x70503d].map(c => material(c, .62));
  const lamp = new T.MeshStandardMaterial({color:0xffe4b5, emissive:0xffbd77, emissiveIntensity:.75, roughness:.43});
  const put = (geo, mat, x, y, z, w, h, d, parent = set) => {
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    parent.add(o);
    return o;
  };
  const box = (mat, x,y,z,w,h,d,parent) => put(cube,mat,x,y,z,w,h,d,parent);

  // Subfloor and wood deck. All walkable top planks finish at y=.36.
  box(black,0,.125,-.65,13.3,.35,6.70);
  box(cardinal,0,.145,2.692,13.24,.224,.035);
  box(maple,0,.275,2.698,13.30,.053,.042);
  box(brass,0,.229,2.716,13.16,.013,.012);
  for (let i=0;i<24;i++) {
    const z=-3.862+i*(6.70/24);
    box(planks[(i*5+Math.floor(i/4))%planks.length],0,.33,z,13.30,.060,6.70/24-.004);
  }
  for (const s of [-1,1]) {
    box(maple,s*6.638,.333,-.65,.024,.054,6.70);
    box(hem,s*6.655,.145,-.65,.019,.224,6.64);
  }

  // Two shallow tiers; the existing audience and camera stay in front of them.
  box(ebony,0,.014,2.91,7.05,.104,.62);
  box(maple,0,.071,3.158,7.05,.024,.12);
  box(paleMaple,0,.082,3.173,6.98,.009,.051);
  box(ebony,0,.102,2.75,6.66,.132,.54);
  box(maple,0,.174,2.965,6.66,.021,.12);
  box(paleMaple,0,.185,2.986,6.59,.010,.052);

  // Rear frame and pleats. The existing Stevens sign is a separate layer
  // at z=-2.54; all these pieces are behind it and the 16:9 exhibit board.
  box(black,0,2.45,-3.94,13.28,4.23,.12);
  box(ebony,0,.445,-3.80,13.2,.17,.19);
  box(hem,0,4.59,-3.82,13.28,.36,.29);
  box(brass,0,4.408,-3.655,13.24,.028,.035);
  for(let n=0;n<40;n++){
    const x=-6.42+n*.329;
    const fold=put(orb,fabric[n%4],x,2.42,-3.836,.225,2.08,.219+(n%3)*.024);
    fold.rotation.z=Math.sin(n*.81)*.010;
  }
  for(const s of [-1,1]){
    const wing=s*6.50;
    box(ebony,wing,2.47,-3.56,.17,4.22,.28);
    box(brass,wing,2.47,-3.39,.025,4.04,.025);
    box(cardinal,wing-s*.21,2.45,-3.67,.36,4.13,.24);
  }

  // Recessed practicals sit above and behind the performers.
  for(const x of [-5.62,-2.87,.0,2.88,5.65]){
    box(black,x,4.32,-3.58,.38,.15,.26);
    box(lamp,x,4.258,-3.45,.26,.024,.05);
    box(brass,x,4.33,-3.427,.37,.021,.029);
  }

  // Low, original arrangements at the rear corners, not in the sight lines.
  const foliage = [material(0x314e38),material(0x536746),material(0x6a724a)];
  const flowers = [material(0xa03e53),material(0xc9807d),material(0xd9b896),material(0x702b42)];
  for (const s of [-1,1]){
    const x=s*5.10, z=-2.13;
    put(potGeo,ebony,x,.505,z,.44,.29,.41);
    put(potGeo,brass,x,.637,z,.445,.040,.43);
    for(let j=0;j<12;j++){
      const a=j*2.399963, r=.08+((j*7)%11)*.028;
      const vx=Math.cos(a)*r, vz=Math.sin(a)*r;
      const leaf=put(orb,foliage[j%3],x+vx,.68+(j%5)*.045,z+vz,.050,.128,.044);
      leaf.rotation.z=-Math.cos(a)*.52;
      if(j<9) put(orb,flowers[j%4],x+vx,.774+(j%5)*.047,z+vz,.049,.052,.047);
    }
  }

  // Lectern stays at the exterior right edge, away from ceremony gestures.
  const px=5.79, pz=-2.87;
  box(black,px,.403,pz,.72,.086,.44);
  box(maple,px,.87,pz,.57,.85,.34);
  box(cardinal,px,.896,pz+.177,.37,.55,.018);
  box(brass,px,.608,pz+.188,.38,.018,.027);
  box(brass,px,1.201,pz+.188,.38,.018,.027);
  const reading = box(ebony,px,1.332,pz,.76,.124,.55);
  reading.rotation.x=-.16;
  const across = box(paleMaple,px,1.397,pz+.22,.74,.033,.036);
  across.rotation.x=-.16;
  const mic=box(black,px-.17,1.495,pz-.125,.018,.18,.018);
  mic.rotation.x=.26;
  put(orb,black,px-.17,1.579,pz-.103,.031,.024,.026);

  return {root:set};
};

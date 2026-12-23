import * as THREE from "https://esm.sh/three@0.170.0";

const stage = document.getElementById("cabinetStage");
const cabinetState = document.querySelector(".cabinet");
if (!stage || !cabinetState) throw new Error("Elora cabinet mount not found");

const scene = new THREE.Scene();
scene.background = null;
const camera = new THREE.OrthographicCamera(-3.55, 3.55, 3.35, -3.35, 0.1, 50);
camera.position.set(0, 0, 18);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.domElement.className = "cabinet-3d";
renderer.setAttribute("aria-label", "Interactive three-dimensional Elora perfume cabinet");
stage.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffd9a6, 1.15));
const key = new THREE.DirectionalLight(0xffd09a, 3.1);
key.position.set(-4, 7, 8); scene.add(key);
const fill = new THREE.PointLight(0xffb968, 65, 12);
fill.position.set(0, 1.8, 2.4); scene.add(fill);
const leftRim = new THREE.PointLight(0xc1844b, 35, 10);
leftRim.position.set(-3, 1, 1.5); scene.add(leftRim);
const rightRim = new THREE.PointLight(0xe5b978, 30, 10);
rightRim.position.set(3, 1, 1.5); scene.add(rightRim);

const wood = new THREE.MeshStandardMaterial({ color: 0x382014, roughness: .34, metalness: .12 });
const darkWood = new THREE.MeshStandardMaterial({ color: 0x160c08, roughness: .29, metalness: .08 });
const edgeWood = new THREE.MeshStandardMaterial({ color: 0x684329, roughness: .3, metalness: .2 });
const brass = new THREE.MeshStandardMaterial({ color: 0xb58a50, roughness: .24, metalness: .78 });
const goldLight = new THREE.MeshStandardMaterial({ color: 0xe1bd7e, emissive: 0x7b4318, emissiveIntensity: .42, metalness: .68, roughness: .25 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0x10171a, roughness: .12, metalness: .15, transmission: .22, transparent: true, opacity: .78, thickness: .12, clearcoat: 1, clearcoatRoughness: .08 });
const innerGlow = new THREE.MeshStandardMaterial({ color: 0x6a3d1d, emissive: 0x9b4c17, emissiveIntensity: .42, roughness: .65 });
const bottleGlass = new THREE.MeshPhysicalMaterial({ color: 0x9b5728, roughness: .13, metalness: .12, transmission: .38, transparent: true, opacity: .92, thickness: .5, clearcoat: 1 });
const bottleGold = new THREE.MeshStandardMaterial({ color: 0xc89c5e, roughness: .18, metalness: .82 });

function box(parent, w, h, d, material, x, y, z, bevel=0) {
  const geo = new THREE.BoxGeometry(w,h,d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x,y,z); parent.add(mesh); return mesh;
}
function archShape(width, height, spring, material, depth, z) {
  const shape = new THREE.Shape();
  shape.moveTo(-width/2, 0); shape.lineTo(width/2, 0); shape.lineTo(width/2, spring);
  shape.quadraticCurveTo(width/2, height, 0, height);
  shape.quadraticCurveTo(-width/2, height, -width/2, spring);
  shape.lineTo(-width/2,0);
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035}),material);
  mesh.position.z=z; parent.add(mesh); return mesh;
}
function archLine(width, spring, height, radius, material, z) {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-width/2,spring,z),
    new THREE.Vector3(-width/2,height,z),
    new THREE.Vector3(0,height,z)
  );
  const right = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0,height,z),
    new THREE.Vector3(width/2,height,z),
    new THREE.Vector3(width/2,spring,z)
  );
  for (const c of [curve,right]) {
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(c,36,radius,8,false),material);
    parentCabinet.add(mesh);
  }
}
const parentCabinet = new THREE.Group();
scene.add(parentCabinet);

// One continuous arched carcass, with a recessed, illuminated opening.
archShape(4.7,5.55,4.15,wood,.42,-.18);
archShape(4.18,5.12,3.88,darkWood,.08,.08);
const back = new THREE.Mesh(new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();s.moveTo(-1.98,.35);s.lineTo(1.98,.35);s.lineTo(1.98,3.85);s.quadraticCurveTo(1.98,5.03,0,5.03);s.quadraticCurveTo(-1.98,5.03,-1.98,3.85);s.closePath();return s;})()),innerGlow);
back.position.z=.13; parentCabinet.add(back);

// Inner fluted walnut wall and fine vertical gilded reeds.
for(let i=0;i<19;i++){
  const x=-1.82+i*.202;
  const flute=box(parentCabinet,.028,3.65,.035,i%3===0?edgeWood:wood,x,2.42,.2);
  flute.material= i%3===0 ? edgeWood : wood;
}
// Side stiles and carved arch mouldings.
for(const x of [-2.17,2.17]){
  box(parentCabinet,.22,4.05,.28,edgeWood,x,2.05,.2);
  box(parentCabinet,.055,3.9,.3,brass,x+(x<0?.11:-.11),2.05,.23);
}
const archBand = new THREE.Mesh(new THREE.TorusGeometry(1.95,.075,10,96,Math.PI),brass);
archBand.rotation.z=Math.PI; archBand.scale.y=.84; archBand.position.set(0,4.03,.28); parentCabinet.add(archBand);

// Crown mouldings and a small floral crest above the arch.
box(parentCabinet,4.9,.16,.5,edgeWood,0,5.52,.05);
box(parentCabinet,4.78,.055,.52,brass,0,5.62,.06);
const crest = new THREE.Group(); crest.position.set(0,5.83,.34); parentCabinet.add(crest);
for(let i=0;i<8;i++){
  const petal=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),goldLight);
  petal.scale.set(.55,1.4,.34); petal.rotation.z=i*Math.PI/4; petal.position.set(Math.cos(i*Math.PI/4)*.16,Math.sin(i*Math.PI/4)*.16,0); crest.add(petal);
}
const crestCore=new THREE.Mesh(new THREE.SphereGeometry(.095,18,14),brass); crest.add(crestCore);

// Warm concealed lights below the arch and along the shelves.
const archLamp=new THREE.PointLight(0xffbd70,42,5); archLamp.position.set(0,4.55,.75); parentCabinet.add(archLamp);
for(const y of [3.38,1.92,.55]){
  const strip=box(parentCabinet,3.55,.035,.12,goldLight,0,y,.45);
  const lamp=new THREE.PointLight(0xffc27a,19,4); lamp.position.set(0,y-.12,.75); parentCabinet.add(lamp);
  box(parentCabinet,3.7,.12,.42,edgeWood,0,y-.08,.24);
  box(parentCabinet,3.72,.035,.43,brass,0,y-.015,.25);
}

// Five selectable perfume bottles arranged on the shelves.
const bottleTargets=[];
const tones=[0xb06a35,0x42342b,0x98734c,0x9c5d54,0x352219];
for(let i=0;i<5;i++){
  const x=(i-2)*.68;
  const y=i===2?2.02:(i%2===0?1.05:3.45);
  const group=new THREE.Group(); group.position.set(x,y,.63); parentCabinet.add(group);
  const mat=new THREE.MeshPhysicalMaterial({color:tones[i],roughness:.13,metalness:.08,transmission:.24,transparent:true,opacity:.94,thickness:.35,clearcoat:1});
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.19,.23,.62,8,1),mat); body.scale.y=1.05; group.add(body);
  const shoulder=new THREE.Mesh(new THREE.CylinderGeometry(.115,.19,.13,8),mat); shoulder.position.y=.37; group.add(shoulder);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.13,12),brass); neck.position.y=.49; group.add(neck);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.18,8),bottleGold); cap.position.y=.64; group.add(cap);
  const label=box(group,.24,.17,.012,brass,0,-.02,.205);
  group.userData.productIndex=i; bottleTargets.push(group);
}

// Heavy marble-like foot and brass inlay.
box(parentCabinet,4.98,.28,.78,darkWood,0,-.12,.05);
box(parentCabinet,5.05,.1,.8,brass,0,-.29,.06);
box(parentCabinet,4.92,.23,.76,new THREE.MeshStandardMaterial({color:0x352b25,roughness:.24,metalness:.18}),0,-.45,.06);
box(parentCabinet,5.12,.08,.82,edgeWood,0,-.6,.06);

// Door panels: dark smoked glass in substantial carved walnut frames.
function makeDoor(side){
  const pivot=new THREE.Group();
  pivot.position.set(side*2.27,0,.58); parentCabinet.add(pivot);
  const door=new THREE.Group(); door.position.x=-side*1.12; pivot.add(door);
  const w=2.24,h=5.18;
  box(door,w,h,.18,wood,0,2.58,0);
  box(door,w-.13,h-.13,.07,edgeWood,0,2.58,.105);
  const pane=box(door,w-.42,h-.52,.035,glass,0,2.58,.16);
  // The inner glass follows the cabinet's arched crown using a shaped top inset.
  const innerArch=new THREE.Shape(); innerArch.moveTo(-.86,.25); innerArch.lineTo(.86,.25); innerArch.lineTo(.86,4.1); innerArch.quadraticCurveTo(.86,4.62,0,4.62); innerArch.quadraticCurveTo(-.86,4.62,-.86,4.1); innerArch.closePath();
  const paneArch=new THREE.Mesh(new THREE.ShapeGeometry(innerArch),glass); paneArch.position.set(0,.32,.2); door.add(paneArch);
  for(const xx of [-1.02,1.02]) box(door,.095,h-.2,.12,brass,xx,2.58,.2);
  for(const yy of [.28,4.82]) box(door,w-.16,.11,.14,brass,0,yy,.2);
  // A fine central vertical muntin and two cross rails.
  box(door,.035,4.45,.045,edgeWood,0,2.58,.23);
  for(const yy of [1.55,3.65]) box(door,w-.34,.045,.05,edgeWood,0,yy,.23);
  // Raised arch moulding and subtle floral medallion.
  const topCurve=new THREE.Mesh(new THREE.TorusGeometry(.82,.045,8,48,Math.PI),brass);
  topCurve.rotation.z=Math.PI; topCurve.position.set(0,4.25,.24); door.add(topCurve);
  const handle=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.52,12),brass);
  handle.position.set(side<0?1.0:-1.0,2.55,.3); door.add(handle);
  const handleEnd1=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),goldLight); handleEnd1.position.set(handle.position.x,2.84,.3); door.add(handleEnd1);
  const handleEnd2=handleEnd1.clone(); handleEnd2.position.y=2.26; door.add(handleEnd2);
  const medallion=new THREE.Mesh(new THREE.TorusGeometry(.18,.025,8,36),goldLight);
  medallion.position.set(0,3.12,.24); door.add(medallion);
  return pivot;
}
const leftDoor=makeDoor(-1), rightDoor=makeDoor(1);
let doorProgress=0, doorTarget=0;
const observer=new MutationObserver(()=>{doorTarget=cabinetState.classList.contains("open")?1:0;});
observer.observe(cabinetState,{attributes:true,attributeFilter:["class"]});
doorTarget=cabinetState.classList.contains("open")?1:0;

const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
renderer.domElement.addEventListener("click",event=>{
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(bottleTargets,true);
  if(hits.length){
    let node=hits[0].object;
    while(node && node.userData.productIndex===undefined) node=node.parent;
    if(node) document.querySelector(`.bottle-wrap[data-product="${node.userData.productIndex}"]`)?.click();
  }
});

function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;
  renderer.setSize(w,h);
  const aspect=w/h, viewH=6.9;
  camera.left=-viewH*aspect/2; camera.right=viewH*aspect/2;
  camera.top=viewH/2; camera.bottom=-viewH/2; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);
function animate(){
  requestAnimationFrame(animate);
  doorProgress+=(doorTarget-doorProgress)*.055;
  const eased=doorProgress*doorProgress*(3-2*doorProgress);
  leftDoor.rotation.y=-eased*1.12;
  rightDoor.rotation.y=eased*1.12;
  renderer.render(scene,camera);
}
animate();

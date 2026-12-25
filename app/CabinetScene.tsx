"use client";
import { useEffect } from "react";
import * as THREE from "three";

export default function CabinetScene() {
  useEffect(() => {
    const stage = document.getElementById("cabinetStage");
    const state = document.querySelector(".cabinet");
    if (!stage || !state) throw new Error("Cabinet stage unavailable");
    
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-3.65,3.65,3.65,-3.65,.1,40);
    camera.position.set(0,0,18);
    const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.28;
    renderer.domElement.className="cabinet-3d";
    renderer.setSize(stage.clientWidth,stage.clientHeight);
    stage.appendChild(renderer.domElement);
    
    scene.add(new THREE.AmbientLight(0xffd7ad,1.25));
    const key=new THREE.DirectionalLight(0xffd29b,3.4);key.position.set(-4,7,9);scene.add(key);
    const warm=new THREE.PointLight(0xffa84d,78,10);warm.position.set(0,2.4,2.3);scene.add(warm);
    const rim=new THREE.PointLight(0xc27a3d,45,9);rim.position.set(-3,1,2);scene.add(rim);
    const rim2=new THREE.PointLight(0xd69b5a,42,9);rim2.position.set(3,1,2);scene.add(rim2);
    
    const wood=new THREE.MeshStandardMaterial({color:0x25130c,roughness:.31,metalness:.12});
    const woodMid=new THREE.MeshStandardMaterial({color:0x492a18,roughness:.29,metalness:.14});
    const woodEdge=new THREE.MeshStandardMaterial({color:0x71482a,roughness:.28,metalness:.25});
    const dark=new THREE.MeshStandardMaterial({color:0x100906,roughness:.24,metalness:.12});
    const brass=new THREE.MeshStandardMaterial({color:0xc39a60,roughness:.22,metalness:.82});
    const brassGlow=new THREE.MeshStandardMaterial({color:0xe6c68c,emissive:0x8b4c1c,emissiveIntensity:.5,metalness:.72,roughness:.2});
    const glass=new THREE.MeshPhysicalMaterial({color:0x1b1712,roughness:.13,metalness:.08,transmission:.12,transparent:true,opacity:.34,thickness:.12,clearcoat:1,clearcoatRoughness:.06,side:THREE.DoubleSide});
    const niche=new THREE.MeshStandardMaterial({color:0x4a2815,roughness:.6,emissive:0x4c210d,emissiveIntensity:.35});
    const bottleGold=new THREE.MeshStandardMaterial({color:0xd0aa70,roughness:.18,metalness:.78});
    const bottleMat=new THREE.MeshPhysicalMaterial({color:0x94603b,roughness:.12,metalness:.08,transmission:.3,transparent:true,opacity:.94,thickness:.35,clearcoat:1});
    
    const cabinet=new THREE.Group();scene.add(cabinet);
    function cube(parent,w,h,d,mat,x,y,z){
     const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);parent.add(m);return m;
    }
    function archPath(w,h,spring){
     const p=new THREE.Path();p.moveTo(-w/2,0);p.lineTo(w/2,0);p.lineTo(w/2,spring);
     p.quadraticCurveTo(w/2,h,0,h);p.quadraticCurveTo(-w/2,h,-w/2,spring);p.lineTo(-w/2,0);return p;
    }
    function archRing(parent,ow,oh,os,iw,ih,is,mat,z,depth){
     const shape=archPath(ow,oh,os);
     const hole=archPath(iw,ih,is);hole.getPoints(48).reverse();shape.holes.push(hole);
     const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,bevelSize:.025,bevelThickness:.025,curveSegments:36}),mat);
     mesh.position.z=z;parent.add(mesh);return mesh;
    }
    function archCurve(parent,w,spring,top,r,mat,z){
     const points=[];
     const left=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-w/2,spring,z),new THREE.Vector3(-w/2,top,z),new THREE.Vector3(0,top,z));
     const right=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,top,z),new THREE.Vector3(w/2,top,z),new THREE.Vector3(w/2,spring,z));
     for(const curve of [left,right]){const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,48,r,8,false),mat);parent.add(mesh);}
    }
    function sphere(parent,r,mat,x,y,z,sx=1,sy=1,sz=1){
     const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;
    }
    
    // The cabinet is a single arched carcass with a real recessed opening.
    archRing(cabinet,4.55,5.55,4.0,3.45,4.95,3.55,wood,-.12,.48);
    archRing(cabinet,4.28,5.34,3.88,3.62,5.05,3.62,woodEdge,.03,.12);
    archCurve(cabinet,3.62,3.62,5.05,.035,brass,.19);
    archCurve(cabinet,3.42,3.55,4.95,.025,brassGlow,.2);
    
    // Deep, curved-looking inner back with vertical illuminated fluting.
    const backShape=archPath(3.35,4.9,3.48);
    const back=new THREE.Mesh(new THREE.ShapeGeometry(backShape,40),niche);back.position.set(0,.12,.02);cabinet.add(back);
    for(let i=0;i<17;i++){
     const x=-1.48+i*.185;
     const flute=cube(cabinet,.025,3.35,.025,i%4===0?woodEdge:brass,x,2.02,.15);
     flute.material=i%4===0?woodEdge:new THREE.MeshStandardMaterial({color:0x9b6336,emissive:0x7c3b16,emissiveIntensity:.22,roughness:.42,metalness:.28});
    }
    cube(cabinet,3.55,.1,.28,woodEdge,0,3.5,.34);
    cube(cabinet,3.52,.045,.3,brass,0,3.56,.37);
    cube(cabinet,3.55,.1,.28,woodEdge,0,2.05,.34);
    cube(cabinet,3.52,.045,.3,brass,0,2.11,.37);
    cube(cabinet,3.5,.1,.3,woodEdge,0,.62,.34);
    cube(cabinet,3.52,.045,.3,brass,0,.68,.37);
    
    // Shelf lighting and warm vertical illumination.
    for(const y of [3.62,2.18,.74]){
     const light=new THREE.PointLight(0xffb45f,24,3.8);light.position.set(0,y-.13,.8);cabinet.add(light);
     cube(cabinet,3.38,.025,.06,brassGlow,0,y,.42);
    }
    for(let i=0;i<7;i++){
     const y=.65+i*.49;
     const lamp=new THREE.PointLight(0xffa64f,3.5,2.6);lamp.position.set(-1.35,y,.45);cabinet.add(lamp);
    }
    
    // Crown, floral crest, carved side pillars and plinth.
    cube(cabinet,4.8,.13,.58,woodEdge,0,5.52,0);
    cube(cabinet,4.68,.045,.6,brass,0,5.62,.02);
    cube(cabinet,4.82,.16,.62,wood,0,-.05,.03);
    cube(cabinet,5.0,.11,.68,brass,0,-.18,.05);
    cube(cabinet,4.86,.25,.64,woodMid,0,-.35,.04);
    cube(cabinet,4.6,.09,.58,woodEdge,0,-.51,.04);
    for(const x of [-2.04,2.04]){
     cube(cabinet,.16,3.95,.34,woodEdge,x,2.03,.28);
     cube(cabinet,.035,3.78,.37,brass,x+(x<0?.095:-.095),2.03,.3);
    }
    const crest=new THREE.Group();crest.position.set(0,5.04,.33);cabinet.add(crest);
    for(let i=0;i<6;i++)sphere(crest,.095,brassGlow,Math.cos(i*Math.PI/3)*.13,Math.sin(i*Math.PI/3)*.16,0,.7,1.55,.45);
    sphere(crest,.07,brassGlow,0,0,.02,1,1,.55);
    
    // Five perfume bottles arranged in the main niche.
    const pickTargets=[];
    const bottlePositions=[[-1.02,3.88],[-.35,3.88],[.35,3.88],[-.72,2.43],[.72,2.43]];
    for(let i=0;i<5;i++){
     const [x,y]=bottlePositions[i];
     const group=new THREE.Group();group.position.set(x,y,.62);group.userData.productIndex=i;cabinet.add(group);
     const body=new THREE.Mesh(new THREE.BoxGeometry(.32,.53,.22),bottleMat);group.add(body);
     const shoulder=new THREE.Mesh(new THREE.CylinderGeometry(.09,.15,.12,8),bottleMat);shoulder.position.y=.31;group.add(shoulder);
     cube(group,.1,.12,.1,bottleGold,0,.42,0);
     cube(group,.16,.17,.16,bottleGold,0,.56,0);
     cube(group,.23,.13,.012,brass,0,-.03,.118);
     pickTargets.push(group);
    }
    
    // Two tall, individually hinged glazed doors. Each has its own slim display shelves.
    function createDoor(side){
     const hinge=new THREE.Group();hinge.position.set(side*2.17,.12,.48);cabinet.add(hinge);
     const door=new THREE.Group();door.position.x=-side*.72;hinge.add(door);
     const width=1.44,height=4.72;
     cube(door,width,height,.2,wood,0,2.38,0);
     cube(door,width-.12,height-.12,.08,woodEdge,0,2.38,.12);
     cube(door,width-.34,height-.36,.035,glass,0,2.38,.19);
     // Dark wood glazing bead and thin brass perimeter.
     for(const x of [-.56,.56])cube(door,.055,height-.25,.11,brass,x,2.38,.22);
     for(const y of [.22,4.54])cube(door,width-.18,.055,.11,brass,0,y,.22);
     for(const y of [1.55,2.75,3.85]){
      cube(door,.96,.045,.16,woodEdge,0,y,.28);
      cube(door,.98,.018,.17,brass,0,y+.035,.3);
      const mini=new THREE.PointLight(0xffb96b,5,1.6);mini.position.set(0,y+.12,.42);door.add(mini);
     }
     // Small display bottles in the door leaves.
     for(const y of [1.88,3.12,4.18]){
      const vial=new THREE.Group();vial.position.set(0,y,.39);door.add(vial);
      const vm=new THREE.MeshPhysicalMaterial({color:0x9a653d,roughness:.12,metalness:.12,transmission:.28,transparent:true,opacity:.9,thickness:.2});
      const vb=new THREE.Mesh(new THREE.BoxGeometry(.18,.28,.12),vm);vial.add(vb);
      cube(vial,.08,.09,.08,bottleGold,0,.19,0);
      cube(vial,.11,.05,.1,bottleGold,0,.26,0);
     }
     // Slim brass pull and hinge barrels.
     cube(door,.045,.46,.075,brass,side<0?.55:-.55,2.35,.32);
     for(const y of [.55,4.22]){
      const pin=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.18,12),brass);pin.rotation.z=Math.PI/2;pin.position.set(side<0?-.7:.7,y,.05);door.add(pin);
     }
     return hinge;
    }
    const leftDoor=createDoor(-1),rightDoor=createDoor(1);
    let progress=0,target=state.classList.contains("open")?1:0;
    const observer=new MutationObserver(()=>{target=state.classList.contains("open")?1:0;});
    observer.observe(state,{attributes:true,attributeFilter:["class"]});
    
    const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
    renderer.domElement.addEventListener("click",e=>{
     const r=renderer.domElement.getBoundingClientRect();
     pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));
     raycaster.setFromCamera(pointer,camera);
     const hits=raycaster.intersectObjects(pickTargets,true);
     if(hits.length){
      let obj=hits[0].object;while(obj&&obj.userData.productIndex===undefined)obj=obj.parent;
      if(obj)document.querySelector(`.bottle-wrap[data-product="${obj.userData.productIndex}"]`)?.click();
     }
    });
    function resize(){
     const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h,view=7.35;
     camera.left=-view*aspect/2;camera.right=view*aspect/2;camera.top=view/2;camera.bottom=-view/2;camera.updateProjectionMatrix();
     renderer.setSize(w,h);
    }
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);resize();
    let animationFrame=0;
    function render(){
     animationFrame=requestAnimationFrame(render);
     progress+=(target-progress)*.045;
     const ease=progress*progress*(3-2*progress);
     leftDoor.rotation.y=ease*1.02;
     rightDoor.rotation.y=-ease*1.02;
     renderer.render(scene,camera);
    }
    render();
    
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrame);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return null;
}

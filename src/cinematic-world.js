import {surfacePBR,groundDetail,wet} from './realism.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
let seed=2230;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const rnd=(a,b)=>a+(b-a)*random();
function weatherTexture(road=false){
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d'),im=ctx.createImageData(512,512);
 const cloud=(x,y)=>Math.sin(x*.037+Math.sin(y*.016)*2)*Math.sin(y*.025+Math.cos(x*.022)*1.7);
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const i=(y*512+x)*4,n=road?145:196,v=n+cloud(x,y)*25+(random()-.5)*54+Math.sin(x*.18)*6;
  im.data[i]=v;im.data[i+1]=v*.96;im.data[i+2]=v*.9;im.data[i+3]=255;
 }ctx.putImageData(im,0,0);
 for(let i=0;i<90;i++){
  let x=rnd(0,512),y=rnd(0,512);
  ctx.strokeStyle=road?'rgba(26,22,19,.5)':'rgba(42,36,30,.17)';ctx.lineWidth=rnd(.65,2.4);
  ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=rnd(-35,35);y+=rnd(6,38);ctx.lineTo(x,y)}ctx.stroke();
 }
 if(road)for(let i=0;i<200;i++){ctx.fillStyle='rgba(175,151,112,.30)';ctx.fillRect(rnd(0,512),rnd(0,512),rnd(1,8),rnd(1,5));}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
const concrete=weatherTexture(),asphalt=weatherTexture(true);
function texturedMaterial(m,texture){if(!m?.isMeshStandardMaterial||m.map||m.emissiveIntensity>.9&&m.emissive?.getHex())return;m.map=texture;m.bumpMap=texture;m.bumpScale=.045;m.needsUpdate=true;}
// Collapse static exported geometry into material batches while preserving its real authored world transforms.
export function batchEnvironment(root){
 root.updateMatrixWorld(true);
 const buckets=new Map();
 root.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return;
  const material=o.material;
  if(!buckets.has(material))buckets.set(material,[]);
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  g.applyMatrix4(o.matrixWorld);
  if(!g.getAttribute('normal'))g.computeVertexNormals();
  // World-space surface UVs keep scratches and patina at a consistent scale.
  const p=g.getAttribute('position'),n=g.getAttribute('normal'),uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));uv[i*2]=(nx>ny&&nx>nz?z:x)/3;uv[i*2+1]=(ny>nx&&ny>nz?z:y)/3;}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  for(const a of Object.keys(g.attributes))if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);
  buckets.get(material).push(g);
 });
 const result=new THREE.Group();result.name=root.name+'-baked';
 for(const [m,gs]of buckets){surfacePBR(m);const geometry=mergeGeometries(gs);if(!geometry)continue;const o=new THREE.Mesh(geometry,m);o.castShadow=true;o.receiveShadow=true;result.add(o);gs.forEach(g=>g.dispose());}
 return result;
}
function sign(text,sub,x,y,z,ry,wide=3.4){
 const c=document.createElement('canvas');c.width=768;c.height=256;const ctx=c.getContext('2d');
 ctx.fillStyle='#363b36';ctx.fillRect(0,0,768,256);ctx.strokeStyle='#b79a6b';ctx.lineWidth=8;ctx.strokeRect(12,12,744,232);
 ctx.fillStyle='#d8c4a0';ctx.font='bold 64px sans-serif';ctx.textAlign='center';ctx.fillText(text,384,109);
 ctx.font='26px monospace';ctx.fillText(sub,384,174);
 for(let i=0;i<1500;i++){ctx.fillStyle=random()>.55?'#71563e70':'#20242250';ctx.fillRect(rnd(10,758),rnd(10,246),rnd(1,9),rnd(1,4));}
 const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;const obj=new THREE.Mesh(new THREE.PlaneGeometry(wide,wide/3),new THREE.MeshStandardMaterial({map,roughness:.92,side:THREE.DoubleSide}));obj.position.set(x,y,z);obj.rotation.y=ry;return obj;
}
export function cinematicStage(scene,camera,sun,hemi){
 const ground=scene.children.find(o=>o.isMesh&&o.geometry?.type==='PlaneGeometry');
 if(ground){texturedMaterial(ground.material,concrete);ground.material.map=concrete.clone();ground.material.map.repeat.set(70,70);ground.material.bumpMap=ground.material.map;}
 const road=scene.children.find(o=>o.isMesh&&o.geometry?.parameters?.width===17&&o.geometry?.parameters?.depth===130);
 if(road){road.material.map=asphalt;asphalt.repeat.set(5,37);road.material.bumpMap=asphalt;road.material.bumpScale=.12;road.material.color.setHex(0x726d63);road.material.needsUpdate=true;}
 scene.add(sign('TRANSIT 07','EVACUATION ROUTE  /  CLOSED',-11.0,4.6,-3,.13));
 scene.add(sign('EDEN RESEARCH','RESTRICTED  /  AUTHORIZED PERSONNEL',0,5.65,-75.4,0,6));
 scene.add(sign('TEMPORAL CORE','PROJECT EDEN  /  2230',0,3.9,-98.28,0,4.4));
 // Industrial emergency lights; retain the original interactable positions.
 const lamp=new THREE.MeshBasicMaterial({color:new THREE.Color(0x7be2dc).multiplyScalar(3.2)});
 for(let i=0;i<6;i++){
  const z=-79-i*3.5;const o=new THREE.Mesh(new THREE.BoxGeometry(3.2,.045,.075),lamp);o.position.set(0,4.24,z);scene.add(o);
  if(i%2===0){const light=new THREE.PointLight(i===0?0xf9b374:0x74e4ed,10,10,1.65);light.position.set(0,3.7,z);scene.add(light);}
 }
 // Cracked asphalt decals, lane fragments and shallow windblown sand drifts.
 const crackMat=new THREE.LineBasicMaterial({color:0x302b24,transparent:true,opacity:.7});
 const points=[];
 for(let i=0;i<49;i++){let x=rnd(-8.1,8.1),z=rnd(-73,25);for(let j=0;j<4;j++){const nx=x+rnd(-1.1,1.1),nz=z+rnd(.3,1.5);points.push(x,.085,z,nx,.085,nz);x=nx;z=nz;}}
 const cracks=new THREE.BufferGeometry();cracks.setAttribute('position',new THREE.Float32BufferAttribute(points,3));scene.add(new THREE.LineSegments(cracks,crackMat));
 // Floating atmospheric dust layered over real space, not a screen overlay.
 const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,30);g.addColorStop(0,'rgba(255,220,170,.25)');g.addColorStop(1,'rgba(255,220,170,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 const map=new THREE.CanvasTexture(c),positions=new Float32Array(160*3);for(let i=0;i<160;i++){positions[i*3]=rnd(-15,15);positions[i*3+1]=rnd(.12,5);positions[i*3+2]=rnd(-74,22);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
 const haze=new THREE.Points(geo,new THREE.PointsMaterial({map,color:0xd4aa7d,size:2.4,transparent:true,opacity:.20,depthWrite:false,blending:THREE.NormalBlending}));scene.add(haze);
 groundDetail(scene);
 const outdoor=new THREE.Color(wet?0x687e87:0xc0a37a),indoor=new THREE.Color(0x14272c);
 scene.onBeforeRender=()=>{const t=THREE.MathUtils.smoothstep(-camera.position.z,74,80);scene.fog.color.copy(outdoor).lerp(indoor,t);scene.fog.density=THREE.MathUtils.lerp(wet?.018:.011,.023,t);hemi.intensity=THREE.MathUtils.lerp(wet?1.85:1.55,.70,t);sun.intensity=THREE.MathUtils.lerp(wet?1.7:3.6,.39,t);haze.position.x=Math.sin(performance.now()*.00014)*1.2;};
}

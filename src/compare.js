import {batchEnvironment} from './cinematic-world.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const names=['cinematic-street','vehicles','cinematic-lab','eli-character'];
export async function installComparison(scene,eli) {
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const files=await Promise.all(names.map(n=>loader.loadAsync('/comparison/'+n+'.glb')));
  // Keep the existing physics, interaction targets and camera behaviour identical.
  for(let i=0;i<3;i++){
    const root=files[i].scene;root.name='comparison-'+names[i];
    root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.isCamera||o.isLight)o.visible=false;});
    scene.add(batchEnvironment(root));
  }
  const detail=await loader.loadAsync('/comparison/native-detail.glb');
  detail.scene.name='native-renderer-geometry';
  detail.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;for(const m of (Array.isArray(o.material)?o.material:[o.material])){m.color.setHex(/iron|rust|corrod/i.test(m.name)?0x72503c:0x81786a);m.roughness=.84;}}if(o.isCamera||o.isLight)o.visible=false;});
  scene.add(detail.scene);
  const actor=files[3].scene;actor.name='comparison-eli-character';
  let meshCount=0;actor.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;meshCount++;}});
  eli.add(actor);eli.updateMatrixWorld(true);
  const original=eli.children.find(o=>o.isSkinnedMesh);
  const mapping=['Pelvis','Spine','Head','ThighL','ThighR','ShinL','ShinR','BootL','BootR','ShoulderL','ShoulderR','ElbowL','ElbowR','HandL','HandR'];
  const bindings=mapping.map(name=>[eli.getObjectByName(name),actor.getObjectByName(name.toLowerCase())]);
  if(bindings.some(([bone,group])=>!bone||!group))throw new Error('Character export is missing a joint group');
  for(const [bone,group] of bindings)bone.attach(group);
  original.material.visible=false;original.castShadow=false;eli.remove(actor);
  files[3].count=meshCount;
  return [...files,detail].map(f=>{let meshCount=0;f.scene.traverse(o=>{if(o.isMesh)meshCount++});return f.count??meshCount;});
}
const shots=[
 {name:'01 / THE WASTELAND',eye:[1,3.4,11],end:[-1,2.5,1],look:[-9,3,-15]},
 {name:'02 / ABANDONED TRANSIT',eye:[-2,3.1,-5],end:[-3,2.4,-17],look:[-10,1.5,-18]},
 {name:'03 / ELI',eye:[2.4,1.7,6.5],end:[-2,1.85,6.6],look:[0,1.15,9]},
 {name:'04 / TEMPORAL LABORATORY',eye:[0,2.25,-79],end:[0,1.85,-89],look:[0,2.6,-96]}
];
const V=a=>new THREE.Vector3(...a);
let active=false, began=0;
export function setupComparisonTour(camera,eli,restore) {
  const overlay=document.querySelector('#comparison-tour'),intro=document.querySelector('#intro'),label=document.querySelector('#tour-label');
  function stop(){active=false;overlay.classList.add('hidden');intro.classList.remove('hidden');restore();}
  document.querySelector('#tour-start').onclick=()=>{active=true;began=performance.now();intro.classList.add('hidden');overlay.classList.remove('hidden');};
  document.querySelector('#tour-exit').onclick=stop;
  return ()=>{if(!active)return false;let elapsed=(performance.now()-began)/1000;let i=Math.floor(elapsed/5);
    if(i>=shots.length){stop();return false;}const p=shots[i];let t=(elapsed%5)/5;t=t*t*(3-2*t);camera.position.copy(V(p.eye).lerp(V(p.end),t));camera.lookAt(V(p.look));eli.visible=(i===2);label.textContent=p.name;return true;
  };
}

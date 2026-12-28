import {atmosphere,createPipeline,wet} from './realism.js';
import {cinematicStage} from './cinematic-world.js';
import {installComparison,setupComparisonTour} from './compare.js';
import {createEli} from './eli.js';

import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

const mount = document.querySelector('#game');
const errorBox = document.querySelector('#error');
let renderer, scene, camera, clock, controls, tour, pipeline;
let physicsWorld, characterBody, characterCollider, characterController, gateCollider;
let started = false, ended = false, dialogueOpen = false;
let yaw = 0, pitch = 0, velocityY = 0, onGround = true;
let cameraMode = 'first', eliAvatar, cameraTarget = new THREE.Vector3(), relayUnlocked = false, suitIntegrity = 100, low=false,boom=3.15,reachTime=0,turn=0,lootMesh;
const patrolDrones = [], toxicZones = [], solidBounds = [];
const keys = {}, interactables = [], collected = new Set();
const inventory = { scrap:0, cells:0, data:0, key:0 };
const player = new THREE.Vector3(0,1.72,9);
let respawnPoint={x:0,z:9};
const world = { objective:0, signalFound:false, partsFound:0, professorFound:false };
const $ = id => document.getElementById(id);

function showError(message){errorBox.textContent=message;errorBox.classList.remove('hidden')}
async function boot(){
  try {
    await RAPIER.init();
    physicsWorld = new RAPIER.World({x:0,y:-14,z:0});
    characterController = physicsWorld.createCharacterController(.08);
    characterController.setSlideEnabled(true);
    characterController.enableAutostep(.35,.18,true);
    characterController.enableSnapToGround(.22);
    init();
    initPhysics();
    const meshes=await installComparison(scene,eliAvatar);
    document.body.dataset.comparisonReady=meshes.join(",");
    tour=setupComparisonTour(camera,eliAvatar,updateCameraPose);
    document.getElementById("start").disabled=false;
    document.getElementById("tour-start").disabled=false;
    animate();
  } catch(e){showError('Unable to initialise the 3D scene: '+e.message);console.error(e)}
}
boot();

let capturing=false;
async function captureMouse(){
  const canvas=renderer.domElement;
  if(capturing || document.pointerLockElement || !matchMedia('(pointer:fine)').matches)return;
  capturing=true;
  try{await canvas.requestPointerLock?.();}
  catch{ /* Focus or user activation was lost. The next canvas click retries. */ }
  finally{capturing=false;}
}
function init(){
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdba074);
  scene.fog = new THREE.FogExp2(0xdba074,0.018);
  camera = new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.08,260);
  camera.position.copy(player);
  renderer = new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.setSize(innerWidth,innerHeight);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=wet?1.10:1.24;
  mount.appendChild(renderer.domElement);
  clock = new THREE.Clock();
  const hemi=new THREE.HemisphereLight(wet?0xc5d7e5:0xffdfb5,wet?0x3b5353:0x78624c,1.65);scene.add(hemi);
  const sun = new THREE.DirectionalLight(wet?0xbccfe2:0xffc18a,3.2);sun.position.set(-32,29,-65);sun.target.position.set(0,0,-36);scene.add(sun.target);Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035;sun.shadow.radius=3;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
  buildWorld();
  cinematicStage(scene,camera,sun,hemi);
  atmosphere(scene,camera,renderer);pipeline=createPipeline(renderer,scene,camera);
  eliAvatar=createEli();scene.add(eliAvatar);updateCameraPose();
  window.addEventListener('resize',resize);
  document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.repeat)return;if(e.code==='KeyX')keys.low=!keys.low;if(e.code==='KeyE'){if(dialogueOpen)nextDialogue();else interact();}if(e.code==='KeyC'&&!e.repeat)toggleCamera();});
  document.addEventListener('keyup',e=>keys[e.code]=false);
  renderer.domElement.addEventListener('click',()=>{if(started&&!ended&&!dialogueOpen&&document.pointerLockElement!==renderer.domElement)captureMouse();});
  document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&!dialogueOpen){yaw-=e.movementX*.0022;pitch-=e.movementY*.0018;pitch=Math.max(-1.35,Math.min(1.35,pitch));}});
  $('start').onclick=()=>{$('intro').classList.add('hidden');$('briefing').classList.remove('hidden');};
  $('begin').onclick=()=>{$('briefing').classList.add('hidden');$('hud').classList.remove('hidden');$('mobile-controls').classList.remove('hidden');started=true;showDialogue('ELI','The signal came from somewhere beyond the old transit line. If there is still power out here, there might be something worth salvaging.');};
  $('continue').onclick=nextDialogue;
  $('restart').onclick=()=>location.reload();
  $('mobile-interact').onclick=interact;
  $('camera-toggle').onclick=toggleCamera;
  $('duck').onclick=()=>keys.low=!keys.low;
  window.addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));
  $('mobile-run').addEventListener('touchstart',()=>keys.ShiftLeft=true);$('mobile-run').addEventListener('touchend',()=>keys.ShiftLeft=false);
  setupJoystick();
}
function addStaticBox(x,y,z,hx,hy,hz){
  const body=physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(x,y,z));
  return physicsWorld.createCollider(RAPIER.ColliderDesc.cuboid(hx,hy,hz),body);
}
function initPhysics(){
  addStaticBox(0,-.28,0,140,.2,140);
  // Major traversable obstacles use real Rapier colliders, not hand-written overlap checks.
  addStaticBox(-10,1.35,-18,2.7,1.3,6);
  addStaticBox(13,1.2,-47,2.5,1.2,4.5);
  // Checkpoint architecture: two side pillars and a lintel leave a central passage.
  addStaticBox(-9.25,2.5,-76,6.25,2.5,.45);
  addStaticBox(9.25,2.5,-76,6.25,2.5,.45);
  addStaticBox(0,4.8,-76,5.5,.55,.45);
  gateCollider=addStaticBox(0,2,-75.2,3,2,.23);
  characterBody=physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(player.x,.88,player.z));
  characterCollider=physicsWorld.createCollider(RAPIER.ColliderDesc.capsule(.55,.32).setFriction(0).setCollisionGroups(0x00010001),characterBody);
  characterController.setApplyImpulsesToDynamicBodies(true);
}
function toggleCamera(){
  cameraMode=cameraMode==='first'?'third':'first';
  $('camera-toggle').textContent=cameraMode==='first'?'CAM: FIRST':'CAM: THIRD';
  updateCameraPose();
}
function updateCameraPose(dt=.016){
  eliAvatar.position.set(player.x,player.y-(low?1.17:1.72),player.z);
  eliAvatar.rotation.y=yaw+turn;
  camera.rotation.set(pitch,yaw,0,'YXZ');
  eliAvatar.visible=false;
  camera.position.copy(player);
  if(cameraMode==='first')return;
  cameraTarget.copy(player);cameraTarget.y-=.29;
  const delta=new THREE.Vector3(.58,.47,3.15).applyEuler(camera.rotation);
  const limit=delta.length();
  delta.normalize();
  const hit=physicsWorld.castRay(new RAPIER.Ray(cameraTarget,delta),limit,true,undefined,undefined,characterCollider);
  const safe=hit?Math.max(0,hit.timeOfImpact-.22):limit;
  boom=Math.min(safe,THREE.MathUtils.damp(boom,safe,9,dt));
  if(boom<.78)return;
  camera.position.copy(cameraTarget).addScaledVector(delta,boom);
  camera.rotation.x-=.115;
  eliAvatar.visible=true;
}
function mat(color,rough=.85,metal=0){return new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});}
function box(x,y,z,sx,sy,sz,material,rot=0){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.rotation.y=rot;m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}
function cylinder(x,y,z,r1,r2,h,material,segments=8){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m;}
function buildWorld(){
  const ground= new THREE.Mesh(new THREE.PlaneGeometry(260,260),mat(0x65513e));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(184,48,24),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,
    vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v; void main(){
      vec3 d=normalize(v);float a=distance(d,normalize(vec3(.19,.25,-1.)));
      gl_FragColor=vec4(mix(vec3(.82,.57,.32),vec3(.20,.31,.39),smoothstep(.02,.8,d.y))+vec3(1.,.86,.68)*(.038/(a+.014)+1.4*(1.-smoothstep(.032,.039,a))),1.);
      #include <colorspace_fragment>
    }`
  }));
  scene.add(sky);sky.onBeforeRender=()=>sky.position.copy(camera.position);
  // Broken asphalt road and rusted lane remnants.
  box(0,.005,-25,17,.12,130,mat(0x393632));
  for(let z=-80;z<35;z+=12)box(0,.07,z,.18,.015,5,mat(0x9b8060));
  // Repeatable staging for visual regression captures.
  let seed=2230;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Distant ruined skyline.
  const windows=[];const rng=(a,b)=>a+random()*(b-a);
  for(let i=0;i<54;i++){const side=i%2?1:-1,x=side*rng(23,82),z=rng(-100,24),h=rng(9,42),w=rng(5,13),d=rng(5,12);
    const b=box(x,h/2-.1,z,w,h,d,mat([0x49443d,0x5b4a3c,0x383c3b,0x6b5948][i%4]));b.rotation.z=rng(-.08,.08);
    for(let wy=3;wy<h-2;wy+=4)for(let wx=-w/2+1;wx<w/2-1;wx+=2.8)if(random()>.38)windows.push(new THREE.Matrix4().makeTranslation(x+wx,wy,z+d/2+.03));
    if(i%4===0){const mast=cylinder(x+w*.35,h+2,z,0.12,.18,4,mat(0x292b28));}
  }
  const glass=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,1.4,.06),mat(0x171e20),windows.length);
  windows.forEach((matrix,i)=>glass.setMatrixAt(i,matrix));scene.add(glass);
  // Broken pylons, scrap, concrete chunks.
  for(let i=0;i<70;i++){const x=rng(-16,16),z=rng(-75,30);if(Math.abs(x)<9&&z<10&&z>-55)continue;
    const o=box(x,rng(.2,.8),z,rng(.3,2),rng(.3,1.5),rng(.3,2),mat([0x49423a,0x6c5742,0x343b3a][i%3]),rng(0,3));}
  solidBounds.push({x:-10,z:-18,hx:3.1,hz:6.4});
  for(let z=-67;z<15;z+=15){
    for(const x of [-8.2,8.2]){
      cylinder(x,3,z,.044,.097,6,mat(0x29292a));
      box(x*.91,6,z,1.61,.088,.14,mat(0x323234));
      box(x*.84,5.91,z,.62,.12,.35,new THREE.MeshBasicMaterial({color:0xffd187}));
    }
  }
  // Power lines and bent poles.
  for(let x of [-24,24]){cylinder(x,6,-10,.18,.3,12,mat(0x39352f));box(x,11,-10,5,.2,.2,mat(0x292c2a));}
  // Toxic puddles.
  const toxic=new THREE.MeshStandardMaterial({color:0x65724b,roughness:.22,metalness:.2,transparent:true,opacity:.8,emissive:0x252e12});
  for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(rng(1,3),20),toxic);p.rotation.x=-Math.PI/2;p.position.set(rng(-14,14),.085,rng(-65,22));scene.add(p);toxicZones.push({x:p.position.x,z:p.position.z,r:p.geometry.parameters.radius});}
  // Signal beacon.
  const beacon= new THREE.Group();beacon.position.set(5,0,-39);scene.add(beacon);
  box(0,1.4,0,1.2,2.8,1.2,mat(0x353b39)).position.add(beacon.position);
  const glow=new THREE.PointLight(0x6bc7d7,4,18);glow.position.set(5,3,-39);scene.add(glow);
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.28,16,16),new THREE.MeshBasicMaterial({color:0x8beeff}));orb.position.set(5,3,-39);scene.add(orb);
  addInteractable('signal',new THREE.Vector3(5,1.2,-39),'INSPECT THE SIGNAL BEACON','data',1,'A cracked receiver loops a distress signal. The voice is old, strained — but unmistakably human.');
  // Scavenge nodes.
  addInteractable('scrap1',new THREE.Vector3(-5,.9,-9),'SEARCH THE WRECKAGE','scrap',3,'You pull copper wiring and a handful of intact fasteners from the wreck.');
  addInteractable('cell1',new THREE.Vector3(10,.8,-28),'TAKE THE POWER CELL','cells',1,'A sealed power cell. Still holding a charge. Someone left this in a hurry.');
  addInteractable('scrap2',new THREE.Vector3(-8,.7,-45),'SEARCH THE SUPPLY CRATE','scrap',2,'Useful scrap. The crate was marked with a corporate security seal.');
  addInteractable('data1',new THREE.Vector3(2,.8,-56),'RECOVER THE DATA DRIVE','data',2,'A damaged research drive. One directory is still readable: PROJECT EDEN.');
  // Laboratory entrance and interior tunnel.


  const labLight=new THREE.PointLight(0x4bb6ca,5,26);labLight.position.set(0,3,-78);scene.add(labLight);
  box(0,-.02,-83,14,.15,25,mat(0x292f30));
  for(let z=-77;z>-98;z-=5){box(-7,2,z,.3,4,.3,mat(0x59615d));box(7,2,z,.3,4,.3,mat(0x59615d));box(0,4,z,14,.3,.3,mat(0x59615d));}
  box(0,2,-99,14,4,.5,mat(0x222b2f));
  // Lab console and time machine ring.
  box(0,.65,-90,3,.9,1.2,mat(0x303a3d));box(0,1.14,-90,2.6,.08,.9,mat(0x5d7371,.4,.35));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.18,12,48),new THREE.MeshStandardMaterial({color:0x347f8b,metalness:.7,roughness:.25,emissive:0x0b3541}));ring.position.set(0,2.8,-96);scene.add(ring);
  const ringLight=new THREE.PointLight(0x3bbbd2,0,20);ringLight.position.set(0,2.8,-96);scene.add(ringLight);
  const professor= new THREE.Group();professor.position.set(-2,0,-91);scene.add(professor);
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,1.0,4,8),mat(0x424c4c));body.position.y=1;professor.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),mat(0x9a755b));head.position.y=1.85;professor.add(head);
  const coat=new THREE.Mesh(new THREE.BoxGeometry(.9,1.2,.42),mat(0x4d5551));coat.position.y=1.05;professor.add(coat);
  addInteractable('professor',new THREE.Vector3(-2,1,-91),'SPEAK TO PROFESSOR MICHAEL','story',0,'Professor Michael is alive. And he has been waiting for someone like you.');
  addInteractable('nodeA',new THREE.Vector3(-5,.9,-86),'SYNCHRONISE GENERATOR NODE','node',0,'');
  addInteractable('nodeB',new THREE.Vector3(5,.9,-92),'SYNCHRONISE OBSERVATION NODE','node',0,'');
  addInteractable('nodeC',new THREE.Vector3(0,.9,-98),'SYNCHRONISE TEMPORAL CORE','node',0,'');
  // Expanded transit yard and research checkpoint: side routes reward exploration.
  solidBounds.push({x:13,z:-47,hx:2.8,hz:4.8});
  box(-9.25,2.5,-76,12.5,5,.9,mat(0x353b3b));
  box(9.25,2.5,-76,12.5,5,.9,mat(0x353b3b));
  box(0,4.8,-76,11,1.1,.9,mat(0x353b3b));
  const securityGate=box(0,2,-75.2,6,4,.45,mat(0x283b40,.55,.6));securityGate.name='securityGate';
  for(const x of [-2.5,2.5]){const lamp=new THREE.PointLight(0xe18a48,1.1,5);lamp.position.set(x,3.5,-74.5);scene.add(lamp);}
  const relayTower=new THREE.Group();relayTower.position.set(11,0,-62);scene.add(relayTower);
  const relayBase=new THREE.Mesh(new THREE.BoxGeometry(2.2,3.8,2.2),mat(0x303b3c));relayBase.position.y=1.9;relayTower.add(relayBase);
  const relayCore=new THREE.Mesh(new THREE.OctahedronGeometry(.65,1),new THREE.MeshStandardMaterial({color:0x55b9c7,emissive:0x0b5962,emissiveIntensity:.8,metalness:.55,roughness:.25}));relayCore.position.y=4.2;relayTower.add(relayCore);
  const relayLight=new THREE.PointLight(0x4fc7d6,2.5,18);relayLight.position.set(11,4.2,-62);scene.add(relayLight);
  addInteractable('scrap3',new THREE.Vector3(9,.6,-46),'STRIP THE OVERTURNED TRUCK','scrap',3,'You strip a wheel hub, copper loom and intact fasteners from the delivery truck.');
  addInteractable('scrap4',new THREE.Vector3(-13,.7,-60),'SEARCH THE COLLAPSED WORKSHOP','scrap',2,'A workbench is buried under concrete. You salvage tools and reinforced alloy.');
  addInteractable('scrap5',new THREE.Vector3(7,.7,-68),'SEARCH THE CHECKPOINT STORES','scrap',2,'The checkpoint stores are nearly empty, but the structural parts are still useful.');
  addInteractable('cell2',new THREE.Vector3(-12,.8,-33),'RECOVER THE EMERGENCY BATTERY','cells',1,'An emergency battery, sealed in a fireproof case.');
  addInteractable('cell3',new THREE.Vector3(13,.8,-58),'TAKE THE BACKUP POWER UNIT','cells',1,'A military-grade backup unit. Its casing is scorched but the charge is stable.');
  addInteractable('data2',new THREE.Vector3(-13,.8,-50),'DOWNLOAD THE CHECKPOINT ARCHIVE','data',2,'A cached security archive reveals that the research district was evacuated before the public warning.');
  addInteractable('data3',new THREE.Vector3(10,.8,-93),'RECOVER THE FIELD RESEARCH LOG','data',1,'A field log names the same company that cancelled Michael’s funding.');
  addInteractable('keycard',new THREE.Vector3(-10,.8,-69),'TAKE THE SECURITY ACCESS CARD','key',1,'The card is still paired to the old research district security network.');
  addInteractable('relay',new THREE.Vector3(11,1,-62),'RESTORE THE TRANSIT RELAY','relay',0,'');
  // Floating dust motes.
  const dustGeo=new THREE.BufferGeometry(),dustCount=550,positions=new Float32Array(dustCount*3);
  for(let i=0;i<dustCount;i++){positions[i*3]=rng(-35,35);positions[i*3+1]=rng(.2,18);positions[i*3+2]=rng(-100,30);}
  dustGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xe8b47f,size:.075,transparent:true,opacity:.5}));scene.add(dust);
  createPatrolDrone(-1,-48,0);
  createPatrolDrone(2,-82,Math.PI);

}
function createPatrolDrone(x,z,phase){
  const drone=new THREE.Group();
  const shell=new THREE.Mesh(new THREE.SphereGeometry(.55,14,10),mat(0x343f42,.4,.65));drone.add(shell);
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),new THREE.MeshBasicMaterial({color:0xff493b}));eye.position.set(0,0,-.48);drone.add(eye);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.78,.055,6,24),mat(0x67777a,.35,.7));ring.rotation.x=Math.PI/2;drone.add(ring);
  drone.position.set(x,4.2,z);scene.add(drone);
  const light=new THREE.PointLight(0xff3f32,1.6,9);light.position.set(x,4.2,z);scene.add(light);
  patrolDrones.push({mesh:drone,light,x,z,phase,alert:false});
}
function addInteractable(id,pos,label,type,amount,text){const geometry=type==='node'?new THREE.BoxGeometry(1.15,1.35,.65):new THREE.BoxGeometry(.75,.75,.75);const o=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:type==='cells'?0x4ba5b5:type==='data'?0x9a6cbb:type==='key'?0xd8b35c:type==='relay'||type==='node'?0x5fcbd5:0xb37c48,emissive:type==='cells'?0x123b44:type==='relay'||type==='node'?0x12414a:0x24150c,roughness:.35,metalness:.4}));o.position.copy(pos);o.position.y+=.45;o.castShadow=true;scene.add(o);interactables.push({id,pos:pos.clone(),mesh:o,label,type,amount,text,active:true});}
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);pipeline?.resize();}
function showDialogue(speaker,text){dialogueOpen=true;$('speaker').textContent=speaker;$('dialogue-text').textContent=text;$('dialogue').classList.remove('hidden');document.exitPointerLock?.();}
const lines=[];
function nextDialogue(){if(world.partsFound===3)return finishChapter();if(lines.length){const l=lines.shift();$('speaker').textContent=l[0];$('dialogue-text').textContent=l[1];return;}dialogueOpen=false;$('dialogue').classList.add('hidden');if(started)captureMouse();}
function interact(){
 if(!started||dialogueOpen||ended)return;
 const target=nearestTarget();if(!target||reachTime>0)return;
 if(target.id==='signal'){
  target.active=false;target.mesh.visible=false;world.signalFound=true;
  $('objective').textContent='SCAVENGE 12 SCRAP / 3 CELLS / 4 DATA';$('progress').style.width='18%';
  showDialogue('UNKNOWN TRANSMISSION','...if anyone can hear this... this is Professor Michael. They cut the funding. They sent security. The machine is real. I need twelve units of structural scrap, three stable power cells and four data fragments. The old transit relay controls access to the research district. Find its security card. Do not use the main road — patrol systems still scan it.');return;
 }
 if(target.id==='relay'){
  if(!world.signalFound){showDialogue('RELAY','Find the distress beacon first.');return;}
  if(inventory.key<1){showDialogue('TRANSIT RELAY','ACCESS DENIED. A security access card is required. Search the checkpoint stores or collapsed workshop.');return;}
  if(inventory.scrap<12||inventory.cells<3||inventory.data<4){
   showDialogue('TRANSIT RELAY',`POWER INSUFFICIENT. Required: 12 scrap, 3 cells and 4 data. Current: ${inventory.scrap} scrap, ${inventory.cells} cells and ${inventory.data} data.`);return;
  }
  target.active=false;target.mesh.visible=false;relayUnlocked=true;respawnPoint={x:0,z:-69};
  const gate=scene.getObjectByName('securityGate');if(gate)gate.visible=false;
  if(gateCollider){physicsWorld.removeCollider(gateCollider,true);gateCollider=null;}
  $('objective').textContent='ENTER THE RESEARCH DISTRICT';$('progress').style.width='72%';
  showDialogue('TRANSIT RELAY','ACCESS RESTORED. CHECKPOINT GATE OPEN. SECURITY NETWORK OFFLINE. A final transmission is repeating from the underground laboratory.');return;
 }
 if(target.id==='professor'){
  if(!relayUnlocked){showDialogue('PROFESSOR MICHAEL','The checkpoint is sealed. Restore the transit relay and shut down its security lock before you come back.');return;}
  target.active=false;target.mesh.visible=false;world.professorFound=true;
  $('objective').textContent='ACTIVATE THE TEMPORAL CORE';$('progress').style.width='90%';
  lines.push(['PROFESSOR MICHAEL','You made it through the checkpoint. I thought the signal would die before anyone found it.']);
  lines.push(['ELI','I found the access logs. They evacuated this district before the warning.']);
  lines.push(['PROFESSOR MICHAEL','They knew. Project Eden was never meant to save everyone.']);
  lines.push(['PROFESSOR MICHAEL','They chose who deserved tomorrow. The selection process began in 2091. The rest of us were left here to disappear.']);
  lines.push(['ELI','Then we go back and stop it.']);
  lines.push(['PROFESSOR MICHAEL','The core is damaged. We need to synchronise the three control stations before it can open a stable passage.']);
  lines.push(['SYSTEM','TEMPORAL CORE: THREE SYNCHRONISATION NODES OFFLINE.']);
  lines.push(['PROFESSOR MICHAEL','One node is in the generator room, one in the observation bay, and the last is beside the core.']);
  showDialogue('PROFESSOR MICHAEL',lines.shift()[1]);
  return;
 }
 if(['nodeA','nodeB','nodeC'].includes(target.id)){
  if(!world.professorFound){showDialogue('SYSTEM','CONTROL NODE LOCKED. Speak to Professor Michael first.');return;}
  const required=['nodeA','nodeB','nodeC'][world.partsFound];
  if(target.id!==required){world.partsFound=0;for(const id of ['nodeA','nodeB','nodeC']){const n=interactables.find(o=>o.id===id);if(n){n.active=true;n.mesh.visible=true;}}$('objective').textContent='CORE SEQUENCE RESET — START AT GENERATOR';$('progress').style.width='90%';showDialogue('SYSTEM','SYNCHRONISATION ERROR. The nodes must be activated in the correct order: GENERATOR → OBSERVATION → CORE. The sequence has reset.');return;}
  target.active=false;target.mesh.visible=false;world.partsFound++;
  $('objective').textContent=`SYNCHRONISE CORE NODES (${world.partsFound}/3)`;$('progress').style.width=`${90+world.partsFound*3}%`;
  if(world.partsFound===1)showDialogue('ELI','Generator node is live. The data log mentioned an observation relay next.');
  else if(world.partsFound===2)showDialogue('ELI','Observation node synchronised. The core is responding.');
  else{showDialogue('SYSTEM','ALL NODES SYNCHRONISED. TEMPORAL CORE STABLE. DESTINATION COORDINATES: 2026. UNKNOWN SIGNATURE DETECTED.');$('continue').onclick=finishChapter;}
  return;
 }
 target.active=false;target.mesh.visible=false;
 if(target.type==='relay'||target.type==='story'||target.type==='node')return;
 inventory[target.type]+=target.amount;
 eliAvatar.reach();reachTime=.86;
 lootMesh=target.mesh;lootMesh.visible=true;
 turn=Math.atan2(player.x-target.pos.x,player.z-target.pos.z)-yaw;
 turn=Math.atan2(Math.sin(turn),Math.cos(turn));
 $('loot').textContent='+'+target.amount+'  '+target.type.toUpperCase()+'   /   '+target.label;
 $('loot').animate([{opacity:1},{opacity:1,offset:.65},{opacity:0}],1600);
 if($(target.type))$(target.type).textContent=String(inventory[target.type]).padStart(2,'0');
 if(target.type==='key')showDialogue('ELI','Security access card recovered. That should get the transit relay talking.');
 const ready=inventory.scrap>=12&&inventory.cells>=3&&inventory.data>=4&&inventory.key>=1;
 if(ready){$('objective').textContent='RESTORE THE TRANSIT RELAY';$('progress').style.width='55%';}
 else if(world.signalFound)$('objective').textContent=`SCAVENGE SUPPLIES (${Math.min(inventory.scrap,12)}/12 SCRAP · ${Math.min(inventory.cells,3)}/3 CELLS · ${Math.min(inventory.data,4)}/4 DATA)`;
}
function finishChapter(){dialogueOpen=false;$('dialogue').classList.add('hidden');ended=true;document.exitPointerLock?.();$('final-scrap').textContent=inventory.scrap;$('final-cells').textContent=inventory.cells;$('final-data').textContent=inventory.data;$('chapter-end').classList.remove('hidden');$('hud').classList.add('hidden');}
function nearestTarget(){let best=null,dist=4.0;for(const o of interactables){if(!o.active)continue;const d=o.pos.distanceTo(player);if(d<dist){dist=d;best=o;}}return best;}
function updateMovement(dt){
 const dir=new THREE.Vector3();
 if(keys.KeyW||keys.ArrowUp)dir.z-=1;
 if(keys.KeyS||keys.ArrowDown)dir.z+=1;
 if(keys.KeyA||keys.ArrowLeft)dir.x-=1;
 if(keys.KeyD||keys.ArrowRight)dir.x+=1;
 dir.normalize();
 reachTime=Math.max(0,reachTime-dt);
 if(lootMesh && reachTime<.46){lootMesh.visible=false;lootMesh=null;}
 if(reachTime<.25)turn=THREE.MathUtils.damp(turn,Math.atan2(-dir.x,Math.abs(dir.z)),12,dt);
 if(onGround && low!==!!keys.low){
   const here=characterBody.translation();
   low=!!keys.low;characterCollider.setHalfHeight(low?.275:.55);
   characterBody.setTranslation({...here,y:here.y+(low?-.275:.275)},true);
 }
 $('duck').textContent=low?'STAND':'CROUCH';
 const speed=reachTime>.16?0:low?1.9:(keys.ShiftLeft||keys.ShiftRight?7.4:4.6);
 const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
 const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 const desired=forward.multiplyScalar(-dir.z*speed*dt).add(right.multiplyScalar(dir.x*speed*dt));
 let vertical=0;
 if(keys.Space&&onGround&&!low&&!reachTime){velocityY=5.2;onGround=false;}
 velocityY-=14*dt;vertical=velocityY*dt;
 characterController.computeColliderMovement(characterCollider,new RAPIER.Vector3(desired.x,vertical,desired.z));
 const corrected=characterController.computedMovement();
 const current=characterBody.translation();
 const next={x:current.x+corrected.x,y:current.y+corrected.y,z:current.z+corrected.z};
 next.x=THREE.MathUtils.clamp(next.x,-15,15);
 next.z=THREE.MathUtils.clamp(next.z,-98,20);
 characterBody.setNextKinematicTranslation(next);
 physicsWorld.step();
 const actual=characterBody.translation();
 player.set(actual.x,actual.y+(low?.565:.84),actual.z);
 onGround=characterController.computedGrounded();
 if(onGround&&velocityY<0)velocityY=0;
 eliAvatar.pose(dt,clock.elapsedTime,Math.hypot(corrected.x,corrected.z)/Math.max(dt,.001),low,onGround,-dir.z);
 updateCameraPose(dt);
 for(const zone of toxicZones){const d=Math.hypot(player.x-zone.x,player.z-zone.z);if(d<zone.r*.72)suitIntegrity=Math.max(0,suitIntegrity-7*dt);}
}
function updatePatrols(dt,t){
  let detected=false;
  for(const drone of patrolDrones){
    const dx=Math.sin(t*.48+drone.phase)*7.5;
    drone.mesh.position.set(drone.x+dx,4.2+Math.sin(t*1.7+drone.phase)*.35,drone.z);
    drone.mesh.rotation.y=Math.sin(t*.48+drone.phase)*.35;
    drone.light.position.copy(drone.mesh.position);
    const distance=drone.mesh.position.distanceTo(new THREE.Vector3(player.x,player.y,player.z));
    const toPlayer=new THREE.Vector3(player.x,player.y,player.z).sub(drone.mesh.position);
    const blocked=physicsWorld.castRay(new RAPIER.Ray(drone.mesh.position,toPlayer.clone().normalize()),toPlayer.length(),true,undefined,undefined,characterCollider);
    drone.alert=distance<(low?4.1:10)&&!blocked;
    if(drone.alert)detected=true;
    if(drone.alert&&distance<4.8)suitIntegrity=Math.max(0,suitIntegrity-18*dt);
  }
  if(detected){$('threat').classList.remove('hidden');}else $('threat').classList.add('hidden');
  $('suit-bar').style.width=`${suitIntegrity}%`;
  $('suit-bar').style.background=suitIntegrity<30?'#e34f43':'#d58a4b';
  if(suitIntegrity<=0){
    low=keys.low=false;velocityY=0;characterCollider.setHalfHeight(.55);suitIntegrity=65;player.set(respawnPoint.x,1.72,respawnPoint.z);if(characterBody)characterBody.setTranslation({x:respawnPoint.x,y:.88,z:respawnPoint.z},true);
    $('scrap').textContent=String(inventory.scrap).padStart(2,'0');
    showDialogue('SUIT FAILURE','A patrol drone breached your suit seal. You were brought back to safety before the exposure became fatal. Your salvage is secure. Avoid the red scanning lights and use the side routes.');
  }
}
function updateTargets(t){
 let target=nearestTarget();if(target){$('prompt').classList.remove('hidden');$('prompt-text').textContent=target.label;}else $('prompt').classList.add('hidden');
 for(const o of interactables)if(o.active){o.mesh.rotation.y+=.008;o.mesh.position.y=o.pos.y+.45+Math.sin(t*2+o.pos.x)*.08;}
}
function setupJoystick(){
 const joy=$('joystick'),stick=$('stick');let active=false,origin=null;
 joy.addEventListener('touchstart',e=>{active=true;const r=joy.getBoundingClientRect();origin={x:r.left+r.width/2,y:r.top+r.height/2};e.preventDefault();},{passive:false});
 joy.addEventListener('touchmove',e=>{if(!active)return;const t=e.touches[0],dx=t.clientX-origin.x,dy=t.clientY-origin.y;const x=THREE.MathUtils.clamp(dx,-35,35),y=THREE.MathUtils.clamp(dy,-35,35);stick.style.transform=`translate(${x}px,${y}px)`;keys.KeyA=x<-10;keys.KeyD=x>10;keys.KeyW=y<-10;keys.KeyS=y>10;e.preventDefault();},{passive:false});
 joy.addEventListener('touchend',()=>{active=false;stick.style.transform='';['KeyA','KeyD','KeyW','KeyS'].forEach(k=>keys[k]=false);});
 renderer.domElement.addEventListener('touchstart',e=>{if(e.touches.length===1&&e.touches[0].clientX>innerWidth*.42){window._lookTouch={x:e.touches[0].clientX,y:e.touches[0].clientY};}},{passive:true});
 renderer.domElement.addEventListener('touchmove',e=>{if(window._lookTouch){const t=e.touches[0];yaw-=(t.clientX-window._lookTouch.x)*.006;pitch-=(t.clientY-window._lookTouch.y)*.005;pitch=THREE.MathUtils.clamp(pitch,-1.3,1.3);window._lookTouch={x:t.clientX,y:t.clientY};}},{passive:true});
 renderer.domElement.addEventListener('touchend',()=>window._lookTouch=null);
}
function animate(){
 requestAnimationFrame(animate);if(!renderer)return;const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;
 if(started&&!dialogueOpen&&!ended){updateMovement(dt);updatePatrols(dt,t);}
 if(tour?.()){pipeline.render();return;}
 updateTargets(t);
 pipeline.render();
}

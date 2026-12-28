import {airPass,updateWeather,flood} from './weather.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as THREE from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
export const wet=false;
const S=512;
let seed=2230;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function texture(channels,linear=false) {
 const c=document.createElement('canvas');c.width=c.height=S;const ctx=c.getContext('2d');const im=ctx.createImageData(S,S);
 for(let i=0;i<S*S;i++){let v=channels(i);im.data.set([v[0],v[1],v[2],255],i*4)}
 ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=linear?THREE.NoColorSpace:THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
function pbrSet(road=false){
 const heights=new Float32Array(S*S);
 const layers=[4,11,29,64].map(n=>({n,v:Float32Array.from({length:n*n},()=>random())}));
 const noise=(x,y,L)=>{let dx=x/S*L.n,dy=y/S*L.n,i=Math.floor(dx),j=Math.floor(dy),a=dx-i,b=dy-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const at=(xx,yy)=>L.v[(yy%L.n)*L.n+(xx%L.n)];return THREE.MathUtils.lerp(THREE.MathUtils.lerp(at(i,j),at(i+1,j),a),THREE.MathUtils.lerp(at(i,j+1),at(i+1,j+1),a),b)};
 for(let y=0;y<S;y++)for(let x=0;x<S;x++)heights[y*S+x]=.15+.34*noise(x,y,layers[0])+.24*noise(x,y,layers[1])+.14*noise(x,y,layers[2])+.07*noise(x,y,layers[3])+.06*random();
 const get=(x,y)=>heights[(y+S)%S*S+(x+S)%S];
 const maps={};
 maps.map=texture(i=>{let v=heights[i]*104+(road?120:156);return wet?[v*.93,v*.97,v]:[v,v*.94,v*.83]});
 maps.normalMap=texture(i=>{let x=i%S,y=Math.floor(i/S),dx=(get(x+1,y)-get(x-1,y))*1.25,dy=(get(x,y+1)-get(x,y-1))*1.25,k=1/Math.hypot(dx,dy,1);return [128+dx*k*127,128+dy*k*127,128+k*127]},true);
 maps.roughnessMap=texture(i=>{let v=(wet&&road?50:150)+heights[i]*(wet&&road?105:90);return [v,v,v]},true);
 maps.aoMap=texture(i=>{let v=160+heights[i]*94;return [v,v,v]},true);
 return maps;
}
const stone=pbrSet(),road=pbrSet(true);
export function surfacePBR(m,asphalt=false){
 if(!m?.isMeshStandardMaterial||m.emissiveIntensity>.9&&m.emissive?.getHex())return;
 const source=asphalt?road:stone;
 // User-authored GLTF textures stay intact; use detailed maps only on untextured material.
 if(!m.map)m.map=source.map;
 if(!m.normalMap){m.normalMap=source.normalMap;m.normalScale.set(asphalt?.31:.56,asphalt?.31:.56)}
 if(!m.roughnessMap)m.roughnessMap=source.roughnessMap;
 if(!m.aoMap){m.aoMap=source.aoMap;m.aoMapIntensity=.6;}
 m.bumpMap=null;m.roughness=asphalt?(wet?.34:.94):Math.min(1,Math.max(.5,m.roughness));
 m.envMapIntensity=wet?.75:.37;m.needsUpdate=true;
}
export function atmosphere(scene,camera,renderer){
 // Original equirectangular storm/heat sky baked into a PMREM radiance map.
 const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
 g.addColorStop(0,wet?'#40546a':'#8c9da1');g.addColorStop(.47,wet?'#9fa7a9':'#ebc28b');g.addColorStop(.53,wet?'#525e61':'#bba47c');g.addColorStop(1,wet?'#1e292d':'#4f4435');ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
 const light=ctx.createRadialGradient(740,204,6,740,204,104);light.addColorStop(0,'#fff8db');light.addColorStop(.18,'#e5cbb8');light.addColorStop(1,'#d3c7b000');ctx.fillStyle=light;ctx.fillRect(0,0,1024,512);
 const sky=new THREE.CanvasTexture(c);sky.mapping=THREE.EquirectangularReflectionMapping;sky.colorSpace=THREE.SRGBColorSpace;
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromEquirectangular(sky).texture;scene.environmentIntensity=wet?.7:.6;sky.dispose();pmrem.dispose();
}
export function groundDetail(scene){
 const route=scene.children.find(o=>o.isMesh&&o.geometry?.parameters?.width===17&&o.geometry?.parameters?.depth===130);
 if(route){surfacePBR(route.material,true);route.material.color.setHex(wet?0x5a605b:0x817261);for(const key of ['map','normalMap','roughnessMap','aoMap']){const t=route.material[key].clone();t.repeat.set(6.5,51);t.needsUpdate=true;route.material[key]=t;}}
 // Puddles use organic outlines; the gameplay hazard radii remain unchanged.
 for(const p of scene.children.filter(o=>o.geometry?.type==='CircleGeometry')){
  const r=p.geometry.parameters.radius;const s=new THREE.Shape();for(let i=0;i<=48;i++){let a=i*Math.PI*2/48,q=r*(.91+.11*Math.sin(a*5+1)+.055*Math.cos(a*9));let x=Math.cos(a)*q,y=Math.sin(a)*q;i?s.lineTo(x,y):s.moveTo(x,y)}p.geometry.dispose();p.geometry=new THREE.ShapeGeometry(s,48);
  p.material=new THREE.MeshPhysicalMaterial({color:wet?0x4c5741:0x564731,roughness:wet?.21:.55,metalness:.16,clearcoat:wet?.9:.2,clearcoatRoughness:.15,envMapIntensity:1,transparent:true,opacity:.86});
 }
 if(wet){
  // A reduced-resolution true planar reflection for standing floodwater; kept at road edge.
  const shape=new THREE.Shape();for(let i=0;i<=80;i++){let a=i*Math.PI*2/80,q=1+.13*Math.sin(5*a)+.07*Math.cos(9*a);i?shape.lineTo(1.5*q*Math.cos(a),8*q*Math.sin(a)):shape.moveTo(1.5*q*Math.cos(a),8*q*Math.sin(a))}
  const pools=[];
  for(const [x,z,w,h] of [[5.7,-10,1,1],[-4,3,1.45,.64],[2.9,5,1.15,.31],[-2,-22,1.3,.45],[4,-46,1.2,.74]]){
   pools.push(new THREE.ShapeGeometry(shape,48).scale(w,h,1).translate(x,-z,0));
  }
  const refl=new Reflector(mergeGeometries(pools),{color:0x657b80,textureWidth:384,textureHeight:256,clipBias:.005});refl.rotation.x=-Math.PI/2;refl.position.y=.095;flood(refl);scene.add(refl);
 }
 // Scattered stones with instancing and out-of-route placement. Dry scene gets many more.
 const n=wet?180:480,geo=new THREE.IcosahedronGeometry(1,0),mat=new THREE.MeshStandardMaterial({color:wet?0x656968:0x82715e,roughness:.93});const mesh=new THREE.InstancedMesh(geo,mat,n),o=new THREE.Object3D();
 for(let i=0;i<n;i++){const side=i%2?1:-1,x=side*(6.5+random()*7),z=10-random()*88,s=.055+Math.pow(random(),2)*.44;o.position.set(x,s*.23,z);o.rotation.set(random()*2,random()*5,random()*3);o.scale.set(s,s*.42,s*(.6+random()));o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new THREE.Color(wet?0x606565:0xb9a184).multiplyScalar(.55+random()*.65));}mesh.receiveShadow=true;scene.add(mesh);
}
export function createPipeline(renderer,scene,camera){
 const size=renderer.getDrawingBufferSize(new THREE.Vector2());
 const target=new THREE.WebGLRenderTarget(size.x,size.y,{type:THREE.HalfFloatType,depthTexture:new THREE.DepthTexture(size.x,size.y)});
 const composer=new EffectComposer(renderer,target);
 composer.setSize(innerWidth,innerHeight);
 composer.addPass(new RenderPass(scene,camera));
 // AO is toggled on desktop high quality; avoid expensive passes on low-end/mobile.
 const high=!matchMedia('(pointer: coarse)').matches&&new URLSearchParams(location.search).get('quality')==='high';
 composer.addPass(airPass(camera,wet,high?14:matchMedia("(pointer: coarse)").matches?4:8));
 if(high){const ao=new GTAOPass(scene,camera,innerWidth,innerHeight);ao.blendIntensity=.65;ao.updateGtaoMaterial({radius:1.4,distanceExponent:1.8,thickness:1.2,scale:1});composer.addPass(ao)}
 const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),wet?.34:.24,.4,.96);composer.addPass(bloom);composer.addPass(new OutputPass());
 return {render:()=>{updateWeather();composer.render()},resize:()=>{composer.setPixelRatio(Math.min(devicePixelRatio,1.5));composer.setSize(innerWidth,innerHeight)}};
}

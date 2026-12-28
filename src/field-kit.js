import {fibres} from './weather.js';
import {wet} from './realism.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Tailored sections in bone-local metres. Weld each material batch at the joint level.
export function fieldKit(eli,scene){
 const parts=new Map(), bone=n=>eli.getObjectByName(n);
 const fabric=color=>new T.MeshStandardMaterial({color,roughness:.88});
 const shell=fabric(0x395353), pants=fabric(0x393834), web=fabric(0x211f1c),
 canvas=fabric(0x825739), trim=fabric(0xc98b46), steel=fabric(0x777769);
 fibres(shell,wet);
 steel.metalness=.72;steel.roughness=.38;
 const glass=new T.MeshPhysicalMaterial({color:0x102224,clearcoat:1,roughness:.13});
 const light=new T.MeshStandardMaterial({emissive:0x79efe3,emissiveIntensity:1.4});
 function add(b,m,g,x=0,y=0,z=0){
   if(!parts.has(b))parts.set(b,new Map());
   const map=parts.get(b);
   if(!map.has(m))map.set(m,[]);
   map.get(m).push((g.index?g.toNonIndexed():g).translate(x,y,z));
 }
 const pad=(b,m,x,y,z,w,h,d,r=.013)=>add(b,m,new RoundedBoxGeometry(w,h,d,2,r),x,y,z);
 const oval=(b,m,x,y,z,w,h,d)=>add(b,m,new T.SphereGeometry(1,24,16).scale(w,h,d),x,y,z);
 function cord(b,m,r,...pts){
   add(b,m,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),20,r,7));
 }
 function cloth(b,m,rows){
   const g=new T.LatheGeometry(rows.map(([y,w])=>new T.Vector2(w,y)),32);
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++){
     const j=i%rows.length,[y,w,d]=rows[j],a=Math.floor(i/rows.length)*Math.PI/16;
     const fold=.025*Math.sin(7*a+30*y)+.018*Math.sin(3*a-69*y);
     p.setXYZ(i,w*Math.sin(a)*(1+fold),y+.006*Math.sin(3*a+17*y),d*Math.cos(a)*(1+fold));
   }
   g.computeVertexNormals();add(b,m,g);
 }
 // Ambient contact at the road plane, faded during a jump.
 const mask=document.createElement('canvas');mask.width=mask.height=128;
 const ctx=mask.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'#000c');gradient.addColorStop(.38,'#0007');gradient.addColorStop(1,'#0000');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
 const shadow=new T.Mesh(new T.PlaneGeometry(1.17,.87),new T.MeshBasicMaterial({
   map:new T.CanvasTexture(mask),transparent:true,depthWrite:false
 }));
 shadow.rotation.x=-Math.PI/2;
 eli.add(shadow);
 const pose=eli.pose;
 eli.pose=(...args)=>{
   pose(...args);
   shadow.position.y=.082-eli.position.y;
   shadow.material.opacity=T.MathUtils.clamp(1-eli.position.y,0,1);
   shadow.visible=Math.abs(eli.position.x)<8.45;
 };
 // Service gantries run above the navigable street. Wet scenes carry a
 // pressurised water main. Dry scenes carry torn solar screens.
 for(const z of [-5,-33,-58]){
   for(const x of [-8.2,8.2]){
     pad(scene,steel,x,5.4,z,.16,1.9,.2);
     cord(scene,steel,.065,[x,4.6,z],[x*.86,5.35,z],[x*.75,6,z]);
   }
   pad(scene,pants,0,6,z,16.7,.18,.26);
   if(wet){
     for(const h of [6.32,6.75]){
       add(scene,canvas,new T.CylinderGeometry(.19,.19,16.8,20).rotateZ(Math.PI/2),0,h,z);
       for(let i=-8;i<=8;i+=2)add(scene,steel,new T.CylinderGeometry(.225,.225,.11,20).rotateZ(Math.PI/2),i,h,z);
     }
     for(const x of [-6,6])pad(scene,light,x,5.89,z,.79,.055,.18);
   }else{
     pad(scene,steel,0,8.8,z,16.7,.12,.12);
     for(const side of [-1,1]){
       pad(scene,steel,side*8.2,7.4,z,.12,2.85,.12);
       cord(scene,steel,.033,[side*8.2,8.8,z],[side*7.1,7.4,z],[side*6,6,z]);
     }
     for(let i=-8;i<8;i++){
       if((i-z)%4===0)continue;
       const geo=new T.PlaneGeometry(.97,2.8,5,12),p=geo.attributes.position;
       for(let j=0;j<p.count;j++){
         const drop=1.4-p.getY(j),a=i+p.getX(j);
         p.setXYZ(j,p.getX(j)+.17*drop,1.4-drop*(.54+.31*Math.sin(i+z)+.05*Math.sin(a*12)),drop*(.24+.09*Math.cos(5*a)));
       }
       geo.computeVertexNormals();add(scene,i%3?canvas:pants,geo,i+.5,7.4,z);
     }
   }
 }
 const torso=bone('Spine'), head=bone('Head');
 oval(bone('Pelvis'),pants,0,.01,0,.195,.133,.135);
 cloth(torso,shell,[[-.106,0,0],[-.09,.213,.15],[-.06,.217,.154],[-.04,.197,.145],[.02,.21,.154],[.06,.19,.14],[.12,.192,.138],[.29,.224,.156],[.365,.258,.138],[.412,.218,.12],[.46,.1,.097],[.48,0,0]]);
 oval(torso,web,0,.454,0,.18,.085,.144);
 oval(head,shell,0,.013,.019,.158,.196,.174);
 oval(head,web,0,.007,-.075,.14,.163,.13);
 pad(head,web,0,.035,-.167,.27,.105,.092,.044);
 pad(head,glass,0,.035,-.192,.251,.085,.061,.03);
 oval(head,pants,0,-.044,-.177,.09,.084,.067);
 cord(head,pants,.005,[0,-.11,.158],[0,.05,.192],[0,.206,.02],[0,.16,-.095]);
 pad(torso,web,0,.205,.192,.36,.436,.19,.058);
 pad(torso,canvas,0,.197,.24,.349,.416,.164,.053);
 pad(torso,canvas,0,.15,.324,.292,.224,.088,.031);
 pad(torso,pants,0,.294,.335,.313,.108,.063,.026);
 pad(torso,web,0,.165,.372,.119,.056,.013);
 pad(torso,light,0,.165,.381,.084,.013,.007);
 add(torso,pants,new T.CylinderGeometry(.069,.069,.406,32).rotateZ(Math.PI/2),0,.416,.247);
 for(const s of [-1,1]){
   const limb=n=>bone(n+(s<0?'L':'R'));
   const arm=limb('Shoulder'),lower=limb('Elbow'),hand=limb('Hand');
   const leg=limb('Thigh'),shin=limb('Shin'),boot=limb('Boot');
   pad(head,steel,s*.081,-.065,-.189,.069,.074,.075,.022);
   for(let j=0;j<4;j++)pad(head,web,s*.081,-.085+j*.013,-.228,.051,.007,.006);
   cord(torso,web,.022,[s*.15,.315,.183],[s*.159,.428,0],[s*.147,.33,-.119],[s*.138,.112,-.111],[s*.172,.046,.117]);
   pad(torso,web,s*.105,.21,.371,.032,.339,.014);
   pad(torso,steel,s*.105,.254,.382,.05,.04,.013);
   pad(torso,web,s*.105,.254,.39,.028,.02,.006);
   add(torso,web,new T.CylinderGeometry(.073,.073,.03,24).rotateZ(Math.PI/2),s*.105,.416,.247);
   add(torso,steel,new T.CylinderGeometry(.042,.042,.224,18),s*.197,.164,.217);
   for(let j=0;j<3;j++)add(torso,web,new T.CylinderGeometry(.045,.045,.025,18),s*.197,.076+j*.088,.217);
   cloth(arm,shell,[[-.338,0,0],[-.288,.075,.075],[-.25,.084,.088],[-.22,.075,.08],[-.165,.089,.09],[-.04,.094,.105],[.022,.08,.083],[.065,0,0]]);
   add(arm,trim,new T.CylinderGeometry(.097,.096,.024,32),0,-.116,0);
   cloth(lower,shell,[[-.254,0,0],[-.23,.06,.06],[-.19,.071,.07],[-.167,.058,.061],[-.15,.073,.077],[-.087,.08,.08],[-.03,.071,.078],[.006,.077,.074],[.049,0,0]]);
   add(lower,web,new T.CylinderGeometry(.062,.055,.064,24),0,-.23,0);
   oval(hand,web,0,-.051,0,.048,.095,.056);
   oval(hand,web,-s*.034,-.045,-.04,.026,.05,.025);
   cloth(leg,pants,[[-.442,0,0],[-.4,.084,.087],[-.356,.093,.09],[-.32,.083,.086],[-.283,.095,.098],[-.144,.106,.119],[.009,.109,.126],[.087,0,0]]);
   pad(leg,web,s*.094,-.176,.008,.047,.164,.163);
   pad(leg,canvas,s*.115,-.129,.008,.029,.06,.163);
   cloth(shin,pants,[[-.35,0,0],[-.303,.066,.065],[-.201,.081,.08],[-.17,.071,.074],[-.15,.085,.084],[-.1,.09,.092],[.017,.083,.092],[.067,0,0]]);
   pad(shin,web,0,-.016,-.076,.136,.154,.06,.029);
   pad(boot,web,0,-.029,-.049,.159,.127,.286,.045);
   pad(boot,pants,0,-.08,-.049,.165,.041,.291);
   add(boot,web,new T.CylinderGeometry(.087,.079,.159,24),0,.071,0);
   for(let j=0;j<3;j++)pad(boot,canvas,0,.03+j*.039,-.078,.11,.012,.028);
 }
 for(const x of [-8.2,8.2])for(let z=-67;z<8;z+=15){
   for(let i=0;i<2;i++)cord(scene,web,.017,[x,5.84,z],[x+.16,4.78+i*.51,z+7],[x,5.84,z+15]);
 }
 for(const [b,map] of parts)for(const [m,gs] of map){
   const mesh=new T.Mesh(mergeGeometries(gs),m);
   mesh.castShadow=mesh.receiveShadow=true;
   b.add(mesh);
 }
}

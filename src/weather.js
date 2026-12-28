import * as T from 'three';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';

const time={value:0};
export function airPass(camera,wet,steps){
 const pass=new ShaderPass({
  uniforms:{tDiffuse:{value:null},depth:{value:null},inverseProjection:{value:new T.Matrix4()},
    world:{value:new T.Matrix4()},seconds:{value:0}},
  vertexShader:`varying vec2 tex;
    void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
    uniform sampler2D tDiffuse,depth;
    uniform mat4 inverseProjection,world;
    uniform float seconds;
    varying vec2 tex;
    float field(vec3 p){
      return .5+.24*sin(p.x*.58+p.z*.43+seconds*.35)
        +.16*sin(p.y*2.7-p.z*.71+seconds*.47)+.1*sin(1.3*p.x+p.z*.85-seconds*.22);
    }
    void main(){
      vec4 pixel=texture2D(tDiffuse,tex);
      vec4 v=inverseProjection*vec4(tex*2.-1.,texture2D(depth,tex).x*2.-1.,1.);
      vec3 ray=mat3(world)*(v.xyz/v.w), eye=world[3].xyz;
      float reach=min(length(ray),48.);
      vec3 dir=normalize(ray);
      float sun=pow(max(dot(dir,normalize(vec3(.19,.25,-1.))),0.),10.);
      float haze=0.,light=0.;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
      for(int i=0;i<${steps};i++){
        vec3 p=eye+dir*((float(i)+jitter)*reach/${steps}.);
        float fog=field(p)*exp(-max(p.y-.45,0.)*.65)*smoothstep(-80.,-70.,p.z);
        haze+=fog;
        light+=fog*smoothstep(.3,.86,sin(p.x*.65+p.y*1.4+p.z*.31));
      }
      float k=reach/${steps}.;
      vec3 scatter=${wet?'vec3(.39,.55,.6)':'vec3(.91,.53,.21)'};
      vec3 rgb=mix(pixel.rgb,scatter,1.-exp(-haze*k*.027));
      rgb+=k*light*sun*vec3(1.,.76,.48)*.064;
      gl_FragColor=vec4(rgb,pixel.a);
    }`
 });
 const draw=pass.render.bind(pass);
 pass.render=(renderer,write,read,...rest)=>{
   pass.uniforms.depth.value=read.depthTexture;
   pass.uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
   pass.uniforms.world.value.copy(camera.matrixWorld);
   pass.uniforms.seconds.value=time.value;
   draw(renderer,write,read,...rest);
 };
 return pass;
}
export function updateWeather(){time.value=performance.now()*.001;}

// Thin-fibre backscatter approximation for Eli's waxed cloth and hood.
export function fibres(material,wet){
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    vec3 key=mat3(viewMatrix)*normalize(vec3(.19,.25,-1.));
    float transmission=pow(max(0.,dot(-key,normalize(vViewPosition))),4.);
    outgoingLight+=edge*(.038+.21*transmission)*${wet?'vec3(.54,.83,1.)':'vec3(1.,.64,.32)'};
    outgoingLight+=diffuseColor.rgb*transmission*max(0.,dot(-normal,key))*.55;
    #include <opaque_fragment>`);
 };
}

// Sample the planar target once per fragment. Ripple slopes also shape the
// shallow bed illumination, keeping reflected edges and caustics in phase.
export function flood(surface){
 const m=surface.material;
 m.uniforms.seconds=time;
 m.vertexShader='varying vec3 bed;\n'+m.vertexShader.replace('vUv =','bed=(modelMatrix*vec4(position,1.)).xyz; vUv =');
 m.fragmentShader='varying vec3 bed;uniform float seconds;\n'+m.fragmentShader.replace(
  /vec4 base = texture2DProj[^;]*;\s*gl_FragColor = [^;]*;/,`
    vec2 p=bed.xz;
    float a=sin(dot(p,vec2(5.,11.))+seconds*1.7+sin(p.x*4.));
    float b=sin(dot(p,vec2(-7.,8.))-seconds*1.4+sin(p.y*3.));
    vec2 slope=vec2(a+b,b-a)*.045;
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    float facing=clamp(dot(n,normalize(cameraPosition-bed)),0.,1.);
    float fresnel=.13+.84*pow(1.-facing,3.);
    vec3 reflection=texture2D(tDiffuse,clamp(vUv.xy/vUv.w+slope*.17,.002,.998)).rgb;
    float caustic=pow(max(0.,1.-abs(a+b)*.76),8.);
    vec3 silt=vec3(.032,.065,.061)+caustic*vec3(.08,.134,.093);
    gl_FragColor=vec4(mix(silt,reflection*vec3(.82,.94,.99),fresnel),1.);`);
}

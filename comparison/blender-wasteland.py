"""THE LAST TOMORROW — 2230 dust corridor, Blender Cycles authored scene."""
import bpy, math, random, sys
from pathlib import Path
from mathutils import Vector
R=random.Random(2230)
root=Path(sys.argv[sys.argv.index('--')+1])
out=root/'realism'
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
def mat(name,c1,c2,rough=.85,metal=0,scale=7,bump=.13):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c1,1);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;bs=n.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*c1,1);bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
 tex=n.new('ShaderNodeTexCoord');noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=scale;noise.inputs['Detail'].default_value=5;noise.inputs['Roughness'].default_value=.72;l.new(tex.outputs['Object'],noise.inputs['Vector'])
 ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.2;ramp.color_ramp.elements[0].color=(*c1,1);ramp.color_ramp.elements[1].position=.78;ramp.color_ramp.elements[1].color=(*c2,1);l.new(noise.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],bs.inputs['Base Color'])
 grain=n.new('ShaderNodeTexNoise');grain.inputs['Scale'].default_value=95;grain.inputs['Detail'].default_value=3;l.new(tex.outputs['Object'],grain.inputs['Vector']);b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=.45;b.inputs['Distance'].default_value=bump;l.new(grain.outputs['Fac'],b.inputs['Height']);l.new(b.outputs['Normal'],bs.inputs['Normal'])
 mult=n.new('ShaderNodeMapRange');mult.inputs['To Min'].default_value=max(.08,rough-.23);mult.inputs['To Max'].default_value=min(1,rough+.12);l.new(noise.outputs['Fac'],mult.inputs['Value']);l.new(mult.outputs['Result'],bs.inputs['Roughness'])
 return m
con=mat('Weathered aggregate',(0.10,.087,.068),(.38,.33,.25),.83,scale=2.7)
road=mat('Asphalt / ash',(0.045,.039,.033),(.15,.117,.087),.93,scale=4,bump=.07)
sand=mat('Windblown sand',(.16,.095,.05),(.46,.31,.16),.97,scale=2.5,bump=.13)
rust=mat('Corroded iron',(.07,.039,.025),(.32,.115,.042),.74,.47,scale=9)
glass=mat('Obscured broken glass',(.018,.035,.04),(.105,.19,.20),.3,.3,scale=14,bump=.02)
dark=mat('Exposed interior',(.025,.027,.025),(.09,.09,.075),.83)
yellow=mat('Faded traffic marking',(.21,.12,.035),(.42,.29,.10),.83)
def box(name,p,sz,m,rot=(0,0,0),bevel=.025):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.name=name;o.dimensions=sz;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler=rot;o.data.materials.append(m)
 if bevel:
  mod=o.modifiers.new('Broken edge','BEVEL');mod.width=min(bevel,min(sz)*.22);mod.segments=2
 return o
# import original authored playable transit assets
for n in ('cinematic-street','vehicles'):
 bpy.ops.import_scene.gltf(filepath=str(root/'game-blender'/'public'/'comparison'/(n+'.glb')))
for o in list(scene.objects):
 if o.type!='MESH':continue
 for slot in o.material_slots:
  name=slot.name.lower()
  slot.material=glass if 'glass' in name else rust if any(q in name for q in ('rust','steel','rebar','oxidized')) else dark if any(q in name for q in ('char','black','rubber')) else con
# Full compositional road with cracks and sand ridges.
box('ground',(0,20,-.18),(110,130,.3),sand,bevel=0)
box('asphalt',(0,26,-.04),(17,112,.08),road,bevel=0)
for y in range(-21,75,8):
 box('faded lane',(0,y,.015),(.16,3,.018),yellow,bevel=0)
for x in (-8.6,8.6):box('curb',(x,24,.13),(.34,112,.26),con)
# Distinct native model pass: debris chunks, buckled beams and fractured concrete walls.
rubble=[]
for i in range(155):
 x=R.choice([-1,1])*R.uniform(6.2,13.0);y=R.uniform(-20,63);sz=R.uniform(.10,.68)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=(x,y,sz*.34));o=bpy.context.object;o.name='rubble';o.scale=(sz,sz*R.uniform(.6,1.7),sz*R.uniform(.27,.70));o.rotation_euler=(R.random(),R.random(),R.random()*6);o.data.materials.append(con if i%4 else rust);rubble.append(o)
for side in (-1,1):
 for i in range(18):
  x=side*R.uniform(7.8,11.8);y=R.uniform(-12,57);h=R.uniform(.35,1.35)
  o=box('fractured girder',(x,y,h*.45),(R.uniform(.16,.32),R.uniform(.7,2.5),h*.18),rust,(R.uniform(-.8,.8),R.uniform(-.5,.5),R.uniform(0,math.tau)),.006);rubble.append(o)
# Broken wire silhouettes over the street.
for side in (-1,1):
 for i in range(4):
  y=4+i*16
  o=box('utility post',(side*8.6,y,2.8),(.14,.14,5.6),rust,(.04,side*.07,0),.015);rubble.append(o)
  o=box('crossarm',(side*8.6,y,5.2),(1.7,.12,.13),rust,(.03,0,.07),.012);rubble.append(o)
# Save only original new debris objects separately for gameplay.
bpy.ops.object.select_all(action='DESELECT')
for o in rubble:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(out/'blender-ruin-detail.glb'),export_format='GLB',use_selection=True,export_apply=True)
bpy.ops.object.select_all(action='DESELECT')
# Render with physically based Cycles path tracing, volumetric dust and soft sun.
world=bpy.data.worlds.new('Heat-haze sky');scene.world=world;world.use_nodes=True
n=world.node_tree.nodes;l=world.node_tree.links;bg=n.get('Background');sky=n.new('ShaderNodeTexSky');sky.sky_type='NISHITA';sky.sun_elevation=math.radians(11);sky.sun_rotation=math.radians(130);sky.air_density=1.2;sky.dust_density=4.2;bg.inputs['Strength'].default_value=.35;l.new(sky.outputs['Color'],bg.inputs['Color'])
bpy.ops.object.light_add(type='SUN',location=(-20,-3,25));light=bpy.context.object;light.rotation_euler=(math.radians(69),math.radians(-26),math.radians(-32));light.data.energy=3.3;light.data.angle=math.radians(4);light.data.color=(1,.79,.56)
bpy.ops.object.light_add(type='AREA',location=(3,-12,8));light=bpy.context.object;light.data.energy=600;light.data.shape='DISK';light.data.size=9;light.rotation_euler=(Vector((0,8,2))-light.location).to_track_quat('-Z','Y').to_euler()
fog=bpy.data.materials.new('Airborne dust');fog.use_nodes=True;nodes=fog.node_tree.nodes;nodes.clear();v=nodes.new('ShaderNodeVolumePrincipled');v.inputs['Density'].default_value=.010;v.inputs['Color'].default_value=(.65,.48,.29,1);v.inputs['Anisotropy'].default_value=.45;o=nodes.new('ShaderNodeOutputMaterial');fog.node_tree.links.new(v.outputs['Volume'],o.inputs['Volume']);box('dust volume',(0,25,13),(100,115,26),fog,bevel=0)
bpy.ops.object.camera_add(location=(.8,-13,2.15));camera=bpy.context.object;camera.rotation_euler=(Vector((-2.4,26,4.1))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.lens=29;camera.data.dof.use_dof=True;camera.data.dof.focus_distance=18;camera.data.dof.aperture_fstop=7;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False;scene.cycles.volume_step_rate=2;scene.render.resolution_x=960;scene.render.resolution_y=540;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.render.image_settings.file_format='PNG';scene.render.filepath=str(out/'blender-native-wasteland.png')
bpy.ops.wm.save_as_mainfile(filepath=str(out/'blender-native-wasteland.blend'));bpy.ops.render.render(write_still=True)

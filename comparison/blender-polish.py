"""Refine native Cycles composition and lighting, not a browser capture."""
import bpy, math, random
from mathutils import Vector
s=bpy.context.scene;r=random.Random(23)
for o in s.objects:
 if o.type=='LIGHT' and o.data.type=='SUN':o.data.energy=2.6;o.data.angle=math.radians(2.5);o.rotation_euler=(math.radians(73),math.radians(-37),math.radians(-17))
 if o.name.startswith('dust volume'):
  o.data.materials[0].node_tree.nodes.get('Principled Volume').inputs['Density'].default_value=.004
s.world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.31
for i in range(17):
 x=r.choice([-1,1])*r.uniform(13,40);y=r.uniform(50,100);h=r.uniform(15,58)
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,h/2));o=bpy.context.object;o.name='distant ruined tower';o.dimensions=(r.uniform(6,15),r.uniform(7,15),h);o.data.materials.append(bpy.data.materials['Weathered aggregate'])
s.camera.location=(2.7,-10,1.58);s.camera.rotation_euler=(Vector((-4.0,25,4.9))-s.camera.location).to_track_quat('-Z','Y').to_euler();s.camera.data.lens=29
s.cycles.use_denoising=False;s.cycles.samples=96;s.cycles.adaptive_threshold=.04;s.render.resolution_x=800;s.render.resolution_y=450;s.render.filepath=s.render.filepath.replace('blender-native-wasteland.png','blender-native-wasteland-final.png')
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath);bpy.ops.render.render(write_still=True)

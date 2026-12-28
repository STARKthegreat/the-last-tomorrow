import bpy, json, sys, math
from pathlib import Path
from mathutils import Vector
root=Path(sys.argv[sys.argv.index('--')+1])
out=root/'blender'
def srgb(v): return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
for source in sorted((root/'scenes').glob('*.json')):
 if len(sys.argv)>sys.argv.index('--')+2 and source.stem!=sys.argv[-1]:continue
 d=json.loads(source.read_text());bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False); mats={}
 for k,m in d['materials'].items():
  rgb=tuple(srgb(int(m['color'][i:i+2],16)/255) for i in [1,3,5])
  mat=bpy.data.materials.new(k);mat.diffuse_color=(*rgb,1);mat.use_nodes=True
  bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*rgb,1);bs.inputs['Metallic'].default_value=m['metallic'];bs.inputs['Roughness'].default_value=m['roughness']
  if 'emission' in m:bs.inputs['Emission Color'].default_value=(*rgb,1);bs.inputs['Emission Strength'].default_value=m['emission']
  mats[k]=mat
 def walk(items,origin=Vector((0,0,0)),parent=None):
  for name,a in items.items():
   pos=origin+Vector(a.get('position',[0,0,0]))
   if 'objects' in a:
    empty=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(empty);empty.location=pos
    walk(a['objects'],pos,empty);continue
   shape=a['shape']
   if shape=='box':bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
   elif shape=='cylinder':bpy.ops.mesh.primitive_cylinder_add(vertices=20,radius=.5,depth=1,location=pos)
   else:bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.5,location=pos)
   o=bpy.context.object;o.name=name;o.scale=a['scale'];bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
   o.rotation_euler=[math.radians(v) for v in a.get('rotation',[0,0,0])]
   o.data.materials.append(mats[a['material']])
   if parent: o.parent=parent;o.location=pos-origin
   if shape=='box':
    mod=o.modifiers.new('Rounded weathered edges','BEVEL');mod.width=min(.045,min(a['scale'])*.15);mod.segments=1
    mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
   else:
    for p in o.data.polygons:p.use_smooth=True
 walk(d['objects'])
 # Export before adding camera, ground and lighting.
 bpy.ops.export_scene.gltf(filepath=str(out/(source.stem+'.glb')),export_format='GLB',export_apply=True)
 if source.stem=='eli-kit':continue
 scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=12;scene.cycles.use_denoising=False
 scene.render.resolution_x=800;scene.render.resolution_y=450;scene.render.resolution_percentage=100
 w=bpy.data.worlds.new('Haze');scene.world=w;w.use_nodes=True;w.node_tree.nodes.get('Background').inputs['Color'].default_value=(*d['light']['horizon'],1);w.node_tree.nodes.get('Background').inputs['Strength'].default_value=.65
 bpy.ops.mesh.primitive_plane_add(size=180);bpy.context.object.data.materials.append(mats['road'])
 bpy.ops.object.light_add(type='SUN',location=(0,0,10));sun=bpy.context.object;sun.data.energy=2.8;sun.data.color=d['light']['color'];sun.rotation_euler=(-Vector(d['light']['direction'])).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=d['camera']['eye']);cam=bpy.context.object;cam.rotation_euler=(Vector(d['camera']['target'])-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.angle=math.radians(d['camera']['fov']);scene.camera=cam
 scene.render.filepath=str(out/(source.stem+'.png'));bpy.ops.render.render(write_still=True)

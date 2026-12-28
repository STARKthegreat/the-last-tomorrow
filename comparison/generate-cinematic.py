import bpy,json,sys,math
from pathlib import Path
from mathutils import Vector
root=Path(sys.argv[sys.argv.index('--')+1])
def srgb(v):return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
for source in sorted((root/'scenes').glob('cinematic-*.json')):
 d=json.loads(source.read_text());bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 mats={}
 for k,m in d['materials'].items():
  rgb=tuple(srgb(int(m['color'][i:i+2],16)/255) for i in [1,3,5])
  mat=bpy.data.materials.new(k);mat.diffuse_color=(*rgb,1);mat.use_nodes=True
  bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*rgb,1);bs.inputs['Metallic'].default_value=m['metallic'];bs.inputs['Roughness'].default_value=m['roughness']
  if 'emission' in m:bs.inputs['Emission Color'].default_value=(*rgb,1);bs.inputs['Emission Strength'].default_value=m['emission']
  mats[k]=mat
 prototypes={}
 for shape in ('box','cylinder','sphere'):
  if shape=='box':bpy.ops.mesh.primitive_cube_add(size=1)
  elif shape=='cylinder':bpy.ops.mesh.primitive_cylinder_add(vertices=20,radius=.5,depth=1)
  else:bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.5)
  o=bpy.context.object
  if shape=='box':
   mod=o.modifiers.new('Weathered edges','BEVEL');mod.width=.013;mod.segments=1;bpy.ops.object.modifier_apply(modifier=mod.name)
  for k,mat in mats.items():
   mesh=o.data.copy();mesh.materials.clear();mesh.materials.append(mat);prototypes[shape,k]=mesh
  bpy.data.objects.remove(o,do_unlink=True)
 def walk(items,origin=Vector((0,0,0))):
  for name,a in items.items():
   pos=origin+Vector(a.get('position',[0,0,0]))
   if 'objects'in a:walk(a['objects'],pos);continue
   obj=bpy.data.objects.new(name,prototypes[a['shape'],a['material']]);bpy.context.collection.objects.link(obj);obj.location=pos;obj.scale=a['scale'];obj.rotation_euler=[math.radians(v) for v in a.get('rotation',[0,0,0])]
 walk(d['objects'])
 bpy.ops.export_scene.gltf(filepath=str(root/'blender'/('compact-'+source.stem+'.glb')),export_format='GLB')

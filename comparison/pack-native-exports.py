"""Pack unchanged Ashen-exported static nodes into two GLB containers; no geometry reconstruction."""
import json,struct,sys
from pathlib import Path
root=Path(__file__).resolve().parent
src=Path(sys.argv[1]).resolve()
out=root.parent/'public/comparison'
def combine(name,count):
 d={'asset':{'version':'2.0','generator':'Ashen Studio City exports / static GLB pack'},'scene':0,'scenes':[{'nodes':[]}],'nodes':[],'meshes':[],'materials':[],'accessors':[],'bufferViews':[],'buffers':[{'byteLength':0}]};buf=bytearray()
 for i in range(count):
  p=src/f'cinematic-{name}-{i}.glb';b=p.read_bytes();n=struct.unpack_from('<I',b,12)[0];old=json.loads(b[20:20+n]);raw=b[28+n:]
  offset={k:len(d[k]) for k in ('nodes','meshes','materials','accessors','bufferViews')}
  for a in old['accessors']:a['bufferView']+=offset['bufferViews']
  for v in old['bufferViews']:v['byteOffset']=v.get('byteOffset',0)+len(buf)
  for m in old['meshes']:
   for pr in m['primitives']:
    pr['attributes']={k:v+offset['accessors'] for k,v in pr['attributes'].items()}
    if 'indices'in pr:pr['indices']+=offset['accessors']
    if 'material'in pr:pr['material']+=offset['materials']
  for node in old['nodes']:
   if 'children'in node:node['children']=[v+offset['nodes'] for v in node['children']]
   if 'mesh'in node:node['mesh']+=offset['meshes']
   node.pop('camera',None)
  for k in offset:d[k].extend(old[k])
  d['scenes'][0]['nodes'].extend(v+offset['nodes'] for v in old['scenes'][0]['nodes'])
  buf.extend(raw)
 d['buffers'][0]['byteLength']=len(buf)
 js=json.dumps(d,separators=(',',':')).encode();js+=b' '*((-len(js))%4)
 blob=struct.pack('<III',0x46546c67,2,12+8+len(js)+8+len(buf))+struct.pack('<II',len(js),0x4e4f534a)+js+struct.pack('<II',len(buf),0x004e4942)+buf
 (out/f'cinematic-{name}.glb').write_bytes(blob)
combine('lab',3);combine('street',7)

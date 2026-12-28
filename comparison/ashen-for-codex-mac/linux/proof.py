import sys,subprocess,json,ctypes as ct,tempfile
from pathlib import Path
import moderngl
from PIL import Image
root=Path(__file__).resolve().parents[1]
engine=Path(sys.argv[1]).resolve()/'Engine'
sys.path.insert(0,str(engine))
import renderer
cfg=json.loads((root/'film.json').read_text())
with tempfile.TemporaryDirectory() as tmp:
 lib=Path(tmp)/'scene.so'
 subprocess.run(['g++','-Wno-narrowing','-std=c++17','-O2','-shared','-fPIC','-DASHEN_FPS=24','-I'+str(root/'linux'),'-I'+str(root/'Scene'),str(engine/'Native/bridge.cpp'),'-o',str(lib)],check=True)
 dll=ct.CDLL(str(lib));build=dll.build
 build.argtypes=[ct.c_int]*4+[ct.c_float,ct.c_void_p,ct.POINTER(ct.c_void_p),ct.POINTER(ct.c_int),ct.c_int]
 build.restype=ct.c_int
 ctx=moderngl.create_standalone_context(require=410,backend='egl')
 print(ctx.info['GL_RENDERER'],flush=True)
 gpu=renderer.Renderer(root,cfg,int(sys.argv[2]),1,int(sys.argv[3]),0,prepared=(build,ctx))
 for f in (16,88):
  frame=Image.frombytes('RGB',(gpu.w,gpu.h),gpu.frame(f))
  frame.save('proof-%s.png'%f)
  print(f,gpu.frame_triangles,flush=True)

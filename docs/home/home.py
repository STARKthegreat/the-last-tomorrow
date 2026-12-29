import bpy as b, math,random,os
from mathutils import Vector
from math import sin,cos,pi
random.seed(9)
R=random.uniform
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=12;s.cycles.use_denoising=False;s.cycles.max_bounces=5
s.render.resolution_x=960;s.render.resolution_y=560;s.render.resolution_percentage=100
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.55
w=b.data.worlds.new('Marine layer');s.world=w;w.use_nodes=True
w.node_tree.nodes['Background'].inputs[0].default_value=(.63,.81,1,1)
w.node_tree.nodes['Background'].inputs[1].default_value=1.85
def group(n):
 global col
 col=b.data.collections.new(n);s.collection.children.link(col)
def color(h):return tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
def mat(name,h,h2=None,scale=5,metal=0,glow=0):
 m=b.data.materials.new(name);m.use_nodes=True;m.diffuse_color=color(h)
 t=m.node_tree; p=t.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=color(h);p.inputs['Roughness'].default_value=.42 if metal else .78;p.inputs['Metallic'].default_value=metal
 if glow:p.inputs['Emission Color'].default_value=color(h);p.inputs['Emission Strength'].default_value=glow
 if h2:
  def node(k,x,y):
   a=t.nodes.new('ShaderNode'+k);a.location=x,y;return a
  def link(a,i,c,j):t.links.new(a.outputs[i],c.inputs[j])
  tc=node('TexCoord',-1100,0);n=node('TexNoise',-870,0);n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=7;n.inputs['Roughness'].default_value=.72;link(tc,'Object',n,0)
  ramp=node('ValToRGB',-570,0);e=ramp.color_ramp.elements;e[0].color=color(h);e[1].color=color(h2);e[0].position=.32;e[1].position=.65;link(n,0,ramp,0);link(ramp,0,p,'Base Color')
  bump=node('Bump',-280,-250);bump.inputs['Strength'].default_value=.45;bump.inputs['Distance'].default_value=.016;link(n,0,bump,'Height');link(bump,0,p,'Normal')
 return m
wall=mat('Salt washed lime','719394','dfd7bf',2);teal=mat('Sea green enamel','195058','65968b',4);red=mat('Red oxide','6b3329','b56849',4);timber=mat('Iroko','42261c','a06638',8);dark=mat('Ebonised','20181a','573927',9);cream=mat('Cotton','bda887','f4edce',30);iron=mat('Iron','1c2524','705549',13,.7);gold=mat('Brass','8e5227','ebbc67',12,.65);blue=mat('Indigo','10273b','386377',24);clay=mat('Vermilion','852521','de4e30',14);amber=mat('Amber','e99c19');black=mat('Rubber','111a1d');steel=mat('Steel','abb4aa',metal=.8);leaf=mat('Leaf','22462c','749435',8);light=mat('Bulb','ffc076',glow=6);water=mat('Tide','467782','8bafb0',2,.35)
def obj(n,data,p,m):
 o=b.data.objects.new(n,data);col.objects.link(o);o.location=p
 if m:data.materials.append(m)
 return o
def mesh(n,v,f,p,m):
 a=b.data.meshes.new(n);a.from_pydata(v,[],f);a.update();return obj(n,a,p,m)
def box(n,p,d,m,r=.008,rot=(0,0,0)):
 x,y,z=[a/2 for a in d];o=mesh(n,[(i*x,j*y,k*z) for i in (-1,1) for j in (-1,1) for k in (-1,1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],p,m);o.rotation_euler=rot
 if r:
  a=o.modifiers.new('Soft arris','BEVEL');a.width=r;a.segments=3;a.harden_normals=True
 return o
def rod(n,a,c,r,m,end=None,N=20):
 a=Vector(a);c=Vector(c);v=c-a
 o=mesh(n,[(rad*cos(i*2*pi/N),rad*sin(i*2*pi/N),z) for z,rad in [(0,r),(v.length,end if end!=None else r)] for i in range(N)],[ (i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)]+[tuple(reversed(range(N))),tuple(range(N,2*N))],a,m);o.rotation_euler=v.to_track_quat('Z','Y').to_euler();return o
def cyl(n,x,y,z,r,h,m,end=None):return rod(n,(x,y,z),(x,y,z+h),r,m,end,36)
def line(n,pts,r,m,loop=False):
 a=b.data.curves.new(n,'CURVE');a.dimensions='3D';a.bevel_depth=r;a.bevel_resolution=2;sp=a.splines.new('POLY');sp.points.add(len(pts)-1);sp.use_cyclic_u=loop
 for e,v in zip(sp.points,pts):e.co=(*v,1)
 return obj(n,a,(0,0,0),m)
def ring(n,x,y,z,r,t,m,flat=False):
 line(n,[(x+r*cos(i*pi/32),y+(r*sin(i*pi/32) if flat else 0),z+(0 if flat else r*sin(i*pi/32))) for i in range(64)],t,m,True)
def fabric(n,f,m,u=50,v=36):
 o=mesh(n,[f(i/u,j/v) for i in range(u+1) for j in range(v+1)],[(a,a+v+1,a+v+2,a+1) for i in range(u) for j in range(v) for a in [i*(v+1)+j]],(0,0,0),m)
 for q in o.data.polygons:q.use_smooth=True
 o.modifiers.new('Selvedge','SOLIDIFY').thickness=.005
 return o
group('01 • Roof flat')
box('Floor',(0,.4,-.1),(6.8,7.5,.2),red)
box('Roof',(0,0,3.26),(7,6.4,.15),wall)
for i in range(9):box('Joist',(-3.2+i*.8,0,3.1),(.095,6.2,.17),dark)
for x in [-3.4,3.4]:box('Side',(x,0,1.6),(.2,6.4,3.2),wall);box('Dado',(x*.969,0,.52),(.05,6.4,1.04),teal)
box('Entry wall',(0,-3.2,1.6),(6.8,.18,3.2),teal)
def facade(x,X,z,Z,m=wall):box('Masonry',((x+X)/2,3,(z+Z)/2),(X-x,.22,Z-z),m)
facade(-3.4,3.4,2.66,3.2);facade(-3.4,-2.28,0,2.66);facade(-2.28,.68,0,.98,teal);facade(.68,1.8,0,2.66);facade(2.93,3.4,0,2.66)
for x in [-2.28,-1.42,-.54,.68]:box('Window',(x,2.91,1.82),(.068,.16,1.7),dark)
for z in [.98,2.31,2.66]:box('Lintel',(-.8,2.9,z),(3.1,.29,.082),timber)
for i in range(9):box('Louvre',(-1.85,2.9,1.07+i*.145),(.81,.065,.143),teal,.005,(.63,0,0))
for x in [1.78,2.95]:box('Jamb',(x,2.91,1.34),(.09,.3,2.7),teal)
for i in range(8):box('Open shutter',(3.03,2.8-i*.136,1.29),(.06,.133,2.58),teal)
for z in [.24,1.18,2.39]:box('Cross brace',(2.98,2.33,z),(.06,1.06,.09),timber)
for i in range(13):
 for j in range(3):
  x=-3.08+.51*i;z=.138+j*.275
  for k in [-1,1]:
   for l in [-1,1]:rod('Breeze screen',(x+k*.248,4,z),(x,4,z+l*.137),.039,wall,N=6)
box('Terrace cap',(0,4,.85),(6.8,.21,.09),wall)
group('02 • Salvage bench')
for x in [-1.67,.42]:
 for y in [2.04,2.63]:box('Leg',(x,y,.42),(.083,.085,.84),dark)
for i in range(5):box('Bench',(-.62,2.015+i*.153,.855),(2.37,.149,.065),timber)
box('Apron',(-.62,2.04,.744),(2.21,.06,.163),teal)
for i in range(3):
 x=-1.32+i*.7;box('Drawer',(x,1.99,.75),(.68,.038,.14),timber);rod('Pull',(x,1.96,.75),(x,1.923,.75),.028,gold)
x=-.32
box('Fan base',(x,2.37,.925),(.45,.4,.07),teal,.03);cyl('Pedestal',x,2.4,.95,.11,.48,teal,.049)
rod('Motor',(x,2.16,1.46),(x,2.58,1.46),.135,teal,.103)
for i in range(4):
 a=i*pi/2+.38
 box('Impeller',(x+.202*sin(a),2.16,1.46+.202*cos(a)),(.153,.027,.293),teal,.04,(0,a,.35))
for j in [-1,1]:
 for r in [.095,.19,.31,.374]:ring('Guard',x,2.16+j*(.041+.095*(1-r/.38)),1.46,r,.006,iron)
 for i in range(36):
  a=i*pi/18;line('Spoke',[(x+r*sin(a),2.16+j*(.041+.095*(1-r/.38)),1.46+r*cos(a)) for r in [.064,.37]],.0036,iron)
ring('Brass band',x,2.16,1.46,.377,.016,gold);rod('Badge',(x,2,1.46),(x,2.12,1.46),.078,gold)
for i in range(5):
 a=-1.4+i*.11;box('Manual',(a,2.42,1.08),(.1,.26,.37+R(-.05,.05)),[clay,blue,cream,dark,teal][i])
for a,d in [(-1.61,2.2),(.31,2.51)]:
 cyl('Tool tin',a,d,.89,.076,.17,iron)
 for i in range(8):rod('Pencil',(a,d,.95),(a+R(-.087,.087),d+R(-.06,.06),R(1.12,1.27)),.009,random.choice([amber,timber,clay,steel]))
line('Juma • bent wrench',[(-1.19,2.08,.902),(-1.05,2.1,.902),(-.99,2.14,.902),(-.81,2.14,.902)],.019,steel);ring('Box end',-1.217,2.08,.902,.029,.01,steel,True)
for k in [-1,1]:line('Jaw',[(-.82,2.14,.902),(-.79,2.14+k*.04,.902),(-.74,2.14+k*.04,.902)],.011,steel)
for i in range(17):ring('Washers',R(-.05,.35),R(2,2.33),.895,R(.009,.025),.004,gold,True)
group('03 • Family')
for x,y,z in [(-2.7,1.27,.35),(2.68,-1.17,.38),(2.68,-1.17,1.53)]:
 for a in [-.51,.51]:
  for d in [-1,1]:cyl('Post',x+a,y+d,0,.032,z+.37,iron)
  box('Rail',(x+a,y,z),(.06,2.08,.1),timber)
 box('Mattress',(x,y,z+.108),(1,1.98,.2),cream,.089)
 box('Pillow',(x,y+.7,z+.26),(.76,.43,.16),cream,.077,(.12,0,-.11))
 def bed(u,v):
  a=u*1.44-.72
  return x+max(-.515,min(.515,a))+.015*sin(v*28),y-1+v*1.42+.034*cos(u*16),z+.233-max(abs(a)-.49,0)*1.31+.014*sin(u*26+v*9)+.01*sin(40*v+4*sin(12*u))+.034*cos(v*17+u*3)
 fabric('Woven blanket',bed,blue if x<0 else teal)
 for d in [.79,.83,.9]:fabric('Weft',lambda u,v:tuple(a+(i==2)*.004 for i,a in enumerate(bed(u,d+v*.019))),cream,50,3)
for h in [1.36,2.3]:
 box('Shelf',(-3.125,1.48,h),(.33,1.75,.047),timber)
 for i in range(13):
  y=.8+i*.104;box('Logbook',(-3.13,y,h+.147),(.22,.095,.245),random.choice([blue,clay,cream,teal,timber]))
  box('Label',(-3.016,y,h+.195),(.006,.062,.03),cream,0)
for i in range(3):
 box('Stacked crate',(-2.57,-.34,.15+i*.3),(.72,.49,.29),[teal,timber,dark][i]);box('Latch',(-2.57,-.595,.19+i*.3),(.09,.017,.104),gold)
for i in range(35):
 y=.32+i*.046;box('Sisal weave',(-.64,y,.009),(2.24,.045,.016),clay if i%9 in (0,1) else cream if i%9==2 else timber,.002)
for x in [-1.74,.46]:
 for i in range(80):rod('Fringe',(x,.31+i*.02,.011),(x+(.14 if x>0 else -.14),.31+i*.02+R(-.016,.016),.009),.004,cream,N=5)
cyl('Stool',-.93,1.37,.47,.244,.065,timber)
for i in range(3):
 a=i*2*pi/3;rod('Foot',(-.93+.22*cos(a),1.37+.22*sin(a),.02),(-.93+.14*cos(a),1.37+.14*sin(a),.49),.032,dark)
group('04 • Shutter')
x=1.49
box('Nia’s deck',(x,2.63,.457),(.212,.024,.687),timber)
for z in [.116,.798]:rod('Kick',(x,2.618,z),(x,2.642,z),.106,timber,N=48)
for z in [.217,.699]:
 box('Truck',(x,2.58,z),(.1,.078,.052),steel);rod('Axle',(x-.09,2.54,z),(x+.09,2.54,z),.012,iron)
 for a in [-.09,.09]:
  rod('Urethane',(x+a-.019,2.54,z),(x+a+.019,2.54,z),.039,amber if z>.5 and a>0 else black)
box('Transit locker',(1,2.61,.62),(.54,.47,1.24),teal,.037)
for i in range(9):box('Vent',(1,2.368,1.09-.027*i),(.32,.013,.012),black,.004)
box('Handset',(1,2.52,1.36),(.119,.084,.24),black,.012);cyl('Antenna',.963,2.52,1.47,.009,.19,iron)
for i in range(6):box('Grille',(1,2.475,1.323+i*.012),(.09,.01,.005),iron,.001)
box('Signal',(1,2.472,1.424),(.074,.005,.023),light)
box('Water can',(2.63,1.49,.237),(.34,.234,.47),amber,.04);cyl('Cap',2.51,1.49,.47,.042,.046,clay)
line('Grip',[(2.59,1.49,.46),(2.61,1.49,.54),(2.76,1.49,.54),(2.76,1.49,.46)],.023,amber)
for a in [.85,-.85]:box('Pressed',(2.63,1.37,.244),(.31,.018,.024),amber,.006,(0,a,0))
for i in range(2):
 z=2.48-i*.22;line('Breakfast line',[(2.94,3.25,z),(3.3,4.2,z-.07),(10,10,z+.14)],.008,timber)
ring('Pulley',2.94,3.25,2.37,.111,.014,gold)
for i in range(22):ring('Bread basket',3.23,3.89,1.62+i*.009,.122+i*.004,.006,timber if i%3 else cream,True)
for a in [-1,1]:rod('Basket handle',(3.23+a*.19,3.89,1.8),(3.23,3.89,2.2),.006,timber)
for x,y,z in [(-2.61,2.68,.1),(.26,2.7,.89),(1.32,3.63,0)]:
 cyl('Pot',x,y,z,.085,.185,red,.136);ring('Lip',x,y,z+.18,.132,.012,clay,True)
 for i in range(18):
  a=i*2.4;h=R(.16,.55);r=R(.14,.31)
  fabric('Spider plant',lambda u,v:(x+cos(a)*r*u+sin(a)*.033*(v-.5)*sin(pi*u),y+sin(a)*r*u-cos(a)*.033*(v-.5)*sin(pi*u),z+.17+h*sin(2.5*u)),leaf,10,2)
rod('Curtain rail',(-2.61,2.69,2.77),(.82,2.69,2.77),.016,iron)
def cloth(u,v):return (-2.52+u*.82+.066*sin(v*6),2.63+.057*cos(u*30+v*1.5),2.75-v*1.98+.023*sin(10*u)*v)
fabric('Kanga',cloth,clay,76,25)
for d in [.056,.091,.89,.933]:fabric('Kanga border',lambda u,v:(cloth(u,d+v*.014)[0],cloth(u,d+v*.014)[1]-.006,cloth(u,d+v*.014)[2]),cream,76,2)
group('05 • Tidal district')
box('Sea',(0,42,-4.4),(190,100,.1),water)
for i in range(16):
 x=-44+i*6;y=R(30,55);h=R(1,6) if -20<x<4 else R(4,11)
 box('Walk-up',(x,y,h/2-2),(5.8,5,h+5),random.choice([wall,cream,teal]),0)
 for j in range(int((h+4)/2.6)):
  z=-3.8+j*2.6
  box('Cantilever',(x,y-3,z),(6,1.4,.16),wall,0)
  for a in [-2,0,2]:box('Window',(x+a,y-2.53,z+1.22),(1.19,.1,1.64),blue,0)
  box('Parapet',(x,y-3.63,z+.4),(6,.15,.76),teal,0)
 cyl('Tank',x,y,h+.5,.99,1.7,iron)
 rod('Aerial',(x+1,y,h),(x+1,y,h+3),.035,iron)
for a in [-13,-7,4,9]:
 rod("Wharf",(a,22,-4),(a,22,1.1),.21,dark)
box("Pier",(-2,22,.5),(25,1,.34),timber)
for a in [-10,6]:
 rod("Crane",(a,25,.6),(a,25,6),.145,iron);rod("Jib",(a-2,25,5),(a+6,25,5),.12,amber);line("Stay",[(a-2,25,5),(a,25,6),(a+6,25,5),(a+6,25,2)],.024,iron);box("Cab",(a,25,4.6),(.85,.91,.76),amber)
group('06 • Dawn')
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(n,t,p,c,power,size,target):
 l=b.data.lights.new(n,t);l.energy=power;l.color=c;o=obj(n,l,p,None);aim(o,target)
 if t=='AREA':l.shape='DISK';l.size=size
 if t=='SUN':l.angle=.075
lamp('Early sun','SUN',(3.4,8,4.7),(1,.79,.55),7,0,(0,0,0))
lamp('Open sky','AREA',(-.1,3.68,2.4),(.75,.87,1),330,3,(0,0,.7))
lamp('Bounce','AREA',(-.2,-1.8,2.62),(1,.76,.58),132,3,(0,2,.6))
line('Cable',[(-3,2.34,3.2),(-1.59,2.23,2.88),(-1.59,2.23,2.016)],.009,black)
cyl('Shade',-1.59,2.23,1.98,.164,.146,teal,.042);cyl('Bulb',-1.59,2.23,1.925,.045,.069,light)
lamp('Task lamp','POINT',(-1.59,2.23,1.89),(1,.5,.16),10,0,(0,0,0))
def camera(n,p,end,lens):
 c=b.data.cameras.new(n);c.lens=lens;o=obj(n,c,p,None);aim(o,end);return o
wide=camera('01 • Room',(.55,-2.69,1.51),(-.19,2,1.25),24)
near=camera('02 • One more day',(-1.47,.65,1.31),(-.46,2.19,1.305),42)
near.data.dof.use_dof=True;near.data.dof.focus_distance=1.84;near.data.dof.aperture_fstop=4
s.camera=wide
# Direct-light preview with controlled interior fill on CPU
w.cycles_visibility.diffuse=False
w.cycles_visibility.glossy=False
s.cycles.max_bounces=0
s.cycles.samples=24
s.cycles.use_adaptive_sampling=False
s.cycles.sample_clamp_direct=5
lamp('Ceiling bounce','AREA',(-1.8,.18,2.96),(1,.85,.71),78,2.9,(0,1,.6))
lamp('Balcony fill','AREA',(2.32,3.55,1.87),(.73,.9,1),112,2.1,(1,0,1))
lamp('Ocean','SUN',(-2,-5,6),(.74,.85,1),1.22,0,(0,0,0))
w.cycles.sampling_method='NONE'
s.cycles.use_light_tree=False
s.cycles.samples=32
for ob in list(s.objects):
 if ob.type=='LIGHT':
  l=ob.data
  if l.type=='AREA':
   l.type='POINT';l.shadow_soft_size=.19;l.energy*=2.8
  elif l.type=='SUN':l.angle=.035
  else:l.shadow_soft_size=.035
 if ob.name.startswith(('Walk-up','Cantilever','Window.0','Parapet','Tank','Aerial')) and ob.location.y>10 and -24<ob.location.x<1:ob.location.z-=4.4
for ob in list(s.objects):
 if ob.name.startswith("Crane") or ob.name.startswith('Jib') or ob.name.startswith('Cab') or ob.name.startswith('Stay'):ob.location.z-=2.4
s.render.filepath='//Home.png'
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Eli-Home.blend'),compress=True)
for cam,path in [(wide,'Room'),(near,'Fan')]:
 s.camera=cam;s.render.filepath=os.path.abspath(path+'.png');b.ops.render.render(write_still=True)

"""Shared art direction for the two authored comparison environments. Z up; +Y into chapter."""
import json, math, random
from pathlib import Path
P=Path(__file__).resolve().parent
r=random.Random(2230)
street=json.loads((P/'scenes/street.json').read_text())
lab=json.loads((P/'scenes/laboratory.json').read_text())
palette={'sand':'#9f8260','plaster':'#71695a','char':'#34312d','rebar':'#583c2e','paper':'#c0a77c','tile':'#344343','indigo':'#243238','lamp':'#ffb569','teal':'#77d8cf','dark':'#151a1b'}
for s in (street,lab):
 for n,c in palette.items(): s['materials'][n]={'color':c,'roughness':.86,'metallic':.1,**({'emission':.6} if n in ['lamp','teal'] else {})}
def box(s,n,m,p,d,rot=(0,0,0)):
 s['objects'][n]={'shape':'box','material':m,'position':p,'scale':d,'rotation':rot}
def tube(s,n,m,p,d,rot=(0,0,0)):
 s['objects'][n]={'shape':'cylinder','material':m,'position':p,'scale':d,'rotation':rot}
# Distressed urban avenues: open skeletal floors, recesses, leaning columns, torn roof slabs.
for side in [-1,1]:
 for i in range(6):
  x=side*r.uniform(19,23); y=2+i*13.5; w=r.uniform(7,11); h=r.uniform(10,23); depth=r.uniform(9,13)
  q=f'ruined_{side}_{i}'
  box(street,q+'back','char',[x+side*depth*.38,y,h*.41],[depth*.22,w,h*.82])
  for f in range(int(h/3)):
   z=f*3+.16
   box(street,q+f'slab{f}','plaster',[x,y,z],[depth,w,.28],(0,r.uniform(-3,3),r.uniform(-2,2)))
   for j in range(3):
    yy=y-w*.4+w*.4*j
    if f==0 or r.random()>.27:
     box(street,q+f'column{f}_{j}','concrete',[x-side*depth*.4,yy,z+1.5],[.53,.53,3],(r.uniform(-3,3),0,0))
    if r.random()>.38:
     box(street,q+f'wall{f}_{j}','plaster',[x-side*depth*.35,yy+.85,z+1.4],[.32,1.35,2.6])
   if r.random()>.55:
    box(street,q+f'edge{f}','rebar',[x-side*depth*.55,y+w*.2,z+.25],[.12,w*.5,.13],(0,0,r.uniform(-15,15)))
  for k in range(5):
   box(street,q+f'roof{(k)}','concrete',[x+r.uniform(-2,2),y+r.uniform(-w*.4,w*.4),h*.81],[2.4,2.5,.28],(r.uniform(-22,22),r.uniform(-18,18),r.uniform(0,160)))
  # sidewalk debris outside interactive central route
  for k in range(10):
   box(street,q+f'debris{k}',r.choice(['char','plaster','concrete','rebar']),[side*r.uniform(11.7,16),y+r.uniform(-5,5),r.uniform(.08,.45)],[r.uniform(.25,1.3),r.uniform(.25,1.4),r.uniform(.18,.5)],(r.uniform(-18,18),r.uniform(-22,22),r.uniform(0,180)))
# abandoned elevated rail crosses above safe lane, broken deck with daylight opening
for side in [-1,1]:
 box(street,f'viaduct_pier{side}','darkconcrete',[side*12.5,37,3.9],[1.7,2,7.8])
 box(street,f'viaduct_deck{side}','concrete',[side*9.2,37,8.0],[15.8,4.4,.85],(0,side*3,0))
 for k in range(3):box(street,f'viaduct_rail{side}_{k}','rebar',[side*9.0,35.5+k*1.5,8.6],[15,.12,.15],(0,side*3,0))
# roadside concrete barriers, fragmented sign and steel debris
for i in range(12):
 y=5+i*5.7; side=(-1)**i
 box(street,f'barrier{i}','concrete',[side*10.45,y,.38],[.56,1.7,.75],(0,0,r.uniform(-12,12)))
 box(street,f'barrier_mark{i}','warning',[side*10.15,y,.43],[.04,.75,.18])
for i,y in enumerate([3,24,53,70]):
 side=(-1)**i
 tube(street,f'signpole{i}','rebar',[side*10.8,y,2.1],[.15,.15,4.2],(0,-side*6,0))
 box(street,f'sign{i}','oxidized',[side*10.8,y,4.1],[2.0,.1,.95],(0,4,side*5))
# enclosed time lab, louvred ceiling and mechanical architecture
for j in range(8):
 y=77.5+j*2.8
 box(lab,f'ceiling{j}','indigo',[0,y,4.7],[13.6,2.72,.32])
 box(lab,f'ceiling_beam{j}','steel',[0,y,4.38],[13.6,.28,.37])
 for side in [-1,1]:
  box(lab,f'wall{j}_{side}','tile',[side*7.2,y,2.2],[.35,2.72,4.4])
  box(lab,f'wallrib{j}_{side}','darkconcrete',[side*6.91,y,2.2],[.38,.25,4.4])
  box(lab,f'worklight{j}_{side}','teal' if j>2 else 'lamp',[side*5.2,y,4.4],[1.5,.17,.08])
  box(lab,f'grating{j}_{side}','black',[side*3.55,y,.075],[1.1,2.6,.06])
  for k in range(5):box(lab,f'grate{j}_{side}_{k}','steel',[side*3.55,y-1.0+k*.48,.12],[1.08,.045,.03])
  box(lab,f'floorstripe{j}_{side}','warning',[side*2.85,y,.08],[.075,2.7,.035])
for side in [-1,1]:
 for i in range(3):tube(lab,f'conduit{side}_{i}','steel',[side*(5.5+i*.3),88.9,4.12],[.18,.18,21],(90,0,0))
 for i in range(4):
  y=80.4+i*4.8 
  box(lab,f'cabinet{side}_{i}','darkconcrete',[side*6.55,y,.82],[.65,1.5,1.55])
  box(lab,f'cabinet_screen{side}_{i}','glass',[side*6.17,y,1.16],[.12,.9,.48])
# ring shroud segmented arch with illuminated ribs
for i in range(18):
 a=i*math.tau/18
 p=[2.9*math.cos(a),96.55,2.85+2.9*math.sin(a)]
 if p[2]<.33:continue
 box(lab,f'arc{i}','steel',p,[.72,.70,.45],(0,-math.degrees(a)+90,0))
 box(lab,f'arc_led{i}','teal',[p[0],96.11,p[2]],[.38,.08,.15],(0,-math.degrees(a)+90,0))
box(lab,'backplate','indigo',[0,98.65,2.3],[13.5,.45,4.6])
street['camera']={'eye':[1,-10,2.2],'target':[0,35,6.2],'fov':58}
street['tracks']={'camera.eye':[[0,[1,-10,2.2]],[2,[-.6,2,2.75]]],'camera.target':[[0,[0,35,6.2]],[2,[0,37,5.1]]]}
street['duration']=2
street['light']={'direction':[-.55,.45,.28],'power':1.65,'ambient':.38,'color':[1,.74,.49],'horizon':[.69,.45,.27],'zenith':[.15,.22,.26],'fog':.014}
lab['camera']={'eye':[0,79,1.85],'target':[0,97,2.6],'fov':58}
lab['tracks']={'camera.eye':[[0,[0,79,1.85]],[2,[0,85,1.65]]]}
lab['duration']=2
lab['light']={'direction':[.1,-.35,.6],'power':.7,'ambient':.33,'color':[.65,.85,1],'horizon':[.17,.22,.25],'zenith':[.05,.1,.15],'fog':.009}
for n,s in [('cinematic-street',street),('cinematic-lab',lab)]:
 (P/'scenes'/f'{n}.json').write_text(json.dumps(s,indent=2))

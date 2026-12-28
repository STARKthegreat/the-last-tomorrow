"""THE LAST TOMORROW - abandoned transit corridor after the floods. Native Ashen shot."""
from random import Random
DURATION=1.4

def build(s,t):
    r=Random(2230)
    s.camera((1.3,-27+1.6*t,1.55),(-1.8,11,4.1),53)
    s.world(hour=18.8, wet=.92, haze=.30, wind=(2.2,.8), rain=.12)
    s.light(direction=(-.74,.48,.24),power=1.6,color=(.92,.70,.46),ambient=.36,fog=.012,horizon=(.44,.46,.48),zenith=(.08,.15,.20),clouds=.75,air=.45,softness=2.5)
    # Native procedural city, doors, windows, weathering, and empty shops.
    s.city(town={"like":"city","streets":{"transit":[[0,-37],[0,72]]},"width":15,"kerb":1.7,"plots":4,"spacing":16,"years":-42,"style":"concrete","towers":.36,"rooms":[],"lamps":False,"trees":False},size=118,height=44,seed=2230,traffic=0,people=0,wet=True)
    # Original storm-damaged transit structures and wrecked vehicles.
    s.car((-4.7,-12,0),"#6e7166",kind="van",heading=14,name="stranded-van")
    s.car((5.0,4,0),"#77716b",kind="saloon",heading=-18,name="stranded-saloon")
    for side in [-1,1]:
        x=side*9.0
        s.box("#716c60",(x,15,0),(1.9,2.0,8.0),name=f"pier{side}",made={"like":"concrete","stain":.8,"years":42})
        s.box("#756d60",(side*7,15,7.9),(11,3.4,.8),rot=(0,side*4.5,0),made={"like":"concrete","stain":.7,"years":42})
        for j in range(5):
            s.box("#674a38",(side*3.1,13.7+j*.60,7.7),(.10,1.2,.12),rot=(0,side*12,side*13),made={"like":"iron","patina":.7})
    for i in range(48):
        x=r.choice([-1,1])*r.uniform(5.8,8.1);y=r.uniform(-25,35)
        s.box("#79756b",(x,y,.01),(r.uniform(.23,.95),r.uniform(.22,.8),r.uniform(.15,.46)),rot=(r.uniform(-20,22),r.uniform(-30,30),r.uniform(0,179)),made={"like":"concrete","years":425})
    s.lamp((-6.5,6,2.5),"#ffab55",4,.22,aim=(0,3,0),spread=75,air=1)
    s.lamp((5.7,16,3.6),"#87dbe1",5,.25,aim=(0,11,0),spread=60,air=1)
    s.volume("fog",(0,19,0),radius=11,height=4,density=.22,color="#a4b5b1")
    s.volume("smoke",(-6,3,1),radius=1.8,height=6,density=.14,color="#707675")
    # Reflective wet asphalt supplied by the city.

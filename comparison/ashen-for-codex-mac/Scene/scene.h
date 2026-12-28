// Original THE LAST TOMORROW scene for IlyaPiontek/ashen-for-codex-mac.
// Metres, Z up. Uses the fork's material atlas and native reflection pass.
// No upstream film geometry or artwork is reused.
const V concrete={105,112,108}, dirt={65,65,53}, rusted={115,65,37}, wetroad={46,55,59}, structural={59,68,72};
void transit() {
    // Storm horizon, staggered tower shells and unlit service floors.
    rect(V{0,118,42},X*124.f,Z*75.f,V{145,176,185},LIT);
    for(int i=0;i<24;i++){
        float x=-48+i*4.f,y=82+22*rnd(i+14),h=11+40*rnd(i+97);
        box(V{x,y,h*.5f},V{5,6,h},structural,WALL);
        for(float z=3;z<h;z+=2.9f)box(V{x,y-3.1f,z},V{4.8,.22,1.35},wetroad,IRON);
        cyl(V{x,y,h},V{x,y,h+6},.1,rusted,OXIDE,6);
    }
    for(int k=0;k<5;k++)for(int j=0;j<22;j++){
        auto wire=[&](float t){return V{17.5f*t-8.75f,4+14.f*k+t*.6f,5.32f-(1.2f+.28f*k)*4*t*(1-t)};};
        cyl(wire(j/22.f),wire((j+1)/22.f),.024f,wetroad,IRON,6);
    }
    for(int i=0;i<350;i++){
        Place rubble(V{(i%2?1.f:-1.f)*(2.9f+6*rnd(i)),rnd(i+333)*43,.022},Z,tau*rnd(i+93));
        float r=.04f+.44f*rnd(i+16);
        box(O,V{r,r*.53f,r*.37f},i%3?concrete:rusted,WALL);
    }
    for(int n=0;n<2;n++){
        Place wreck(V{n?5.7f:-5.f,n?27.f:9.f,-.17f},Z,n?.44f:-.39f);
        V paint={145,63,25},black={19,24,25};
        box(V{0,0,1.72},V{2.95,9,2.76},paint,OXIDE,.12);
        box(V{0,0,3.1},V{3,9,.29},structural,IRON,.1);
        for(int s:{-1,1}){
            box(V{s*.69f,-4.52,2.14},V{1.31,.09,1.44},black,PAINT,.035);
            cyl(V{s*.12f,-4.59,1.47},V{s*1.18f,-4.59,1.87},.028,structural,IRON,8);
            box(V{s*1.1f,-4.56,1},V{.41,.13,.2},s<0?concrete:V{250,151,60},s<0?IRON:LIT,.03);
            for(int j=0;j<7;j++)box(V{s*1.48f,j*1.23f-3.7f,2.2},V{.08,1.11,1.3},black,PAINT,.045);
            for(int j:{-3,3}){
                V p={s*1.42f,float(j),.59};
                ring(p,X,.44,.18,black,MAT,32,10);
                cyl(p,p+X*(s*.19f),.32,rusted,IRON,24);
            }
        }
        for(int j=0;j<7;j++)box(V{0,-4.53,.71f+.08f*j},V{1.6,.1,.046},black,IRON);
        box(V{0,-4.53,.49},V{3,.34,.21},structural,IRON,.05);
    }
    rect(V{0,20,0}, X*9.f,Y*65.f,wetroad,FLOOR);
    for (int side : {-1,1}) {
        box(V{side*9.15f,20,.12f},V{.55,112,.24},concrete,WALL,.035f);
        for (int i=0;i<6;i++) {
            float y=7+i*13.f, x=side*(13.1f+3*rnd(i+side*82));
            int stories=3+int(rnd(i*7+side*28)*6);
            float w=9+3*rnd(42+i), h=stories*3.1f;
            // Retaining structure and exposed floor plates, with empty window bays.
            box(V{x+side*2.8f,y,h*.46f},V{.4,w,h*.92f},concrete,WALL,.018f);
            for (int f=0;f<stories;f++) {
                float z=f*3.1f;
                box(V{x,y,z+.13f},V{6.5,w,.26},concrete,WALL,.035f);
                for (int j=0;j<4;j++) {
                    float yy=y-w*.44f+j*w*.293f;
                    if(f==0 || rnd(f*543+i*17+j*31)>.25f) {
                        box(V{x-side*2.7f,yy,z+1.6f},V{.46,.46,3.1},concrete,WALL,.018f);
                    }
                    if(rnd(f*134+i*13+j*26)>.66f) {
                        box(V{x-side*2.64f,yy+.7f,z+1.6f},V{.15,1.17,2.4},structural,GLAZING,.012f);
                    }
                }
            }
            for(int j=0;j<12;j++){
                float k=float(i*81+j*2+side*17);
                Place piece(V{side*(9.6f+2.5f*rnd(int(k))),y+5.f*(rnd(int(k)+11)-.5f),.1f},Z,tau*rnd(int(k)+57));
                float size=.25f+.64f*rnd(int(k)+95);
                box(O,V{size,size*.7f,size*.48f},concrete,WALL,.04f);
            }
        }
        box(V{side*12.1f,34,3.7},V{1.65,1.9,7.4},concrete,WALL,.05f);
        {Place deck(V{side*7.3f,34,7.6},Y,side*.06f);box(O,V{12.6,3.9,.83},concrete,WALL,.025f);}
        for(int i=0;i<5;i++){
            float y=34+(.5f-i*.22f);
            box(V{side*1.3f,y,7.52f},V{1.7,.09,.08},rusted,OXIDE,.012f);
        }
        for(int i=0;i<5;i++){
            float y=4+i*14.f;
            cyl(V{side*8.75f,y,0},V{side*8.56f,y,5.4},.075,rusted,OXIDE,12);
            box(V{side*8.35f,y,5.35},V{1.16,.2,.12},structural,IRON,.02f);
            if(i==2)box(V{side*7.9f,y,5.21f},V{.35,.18,.05},V{253,179,102},LIT,.01f);
        }
    }
    for(int i=0;i<12;i++){float y=-15+i*8.f;box(V{0,y,.025f},V{.15,2.6,.016},V{135,118,76},MAT);}
}
void core() {
    rect(V{0,0,0},X*7.f,Y*14.f,wetroad,FLOOR);
    for(int side:{-1,1}){
        box(V{side*7,0,2.2},V{.3,28,4.4},structural,WALL,.035f);
        for(int j=0;j<7;j++){
            float y=-12+4*j;
            box(V{side*6.65f,y,2.2},V{.4,.6,4.4},concrete,IRON,.035f);
            box(V{side*5.7f,y,1.6},V{1.1,2.4,3.2},structural,PAINT,.04f);
            box(V{side*5.05f,y,2.18f},V{.05,1.4,.24},V{90,225,223},LIT,.014f);
            cyl(V{side*5.75f,y,4.04},V{side*5.75f,y+4,4.04},.075,rusted,OXIDE,12);
        }
    }
    box(V{0,0,4.6},V{14,28,.3},structural,WALL,.03f);
    for(int i=0;i<7;i++){
        box(V{0,-12.f+i*4,4.25},V{13,.36,.3},concrete,IRON,.035f);
        box(V{0,-12.f+i*4,4.08},V{2.6,.11,.07},V{102,218,220},LIT,.016f);
    }
    V center={0,11,2.45};
    ring(center,Y,2.05,.21,structural,BRUSH,112,16);
    ring(center-Y*.29f,Y,1.77,.045,V{87,234,232},LIT,96,12);
    for(int i=0;i<16;i++){
        float a=tau*i/16;
        Place bracket(center+V{2.33f*cosf(a),0,2.33f*sinf(a)},Y,-a);
        box(O,V{.42,.51,.21},rusted,OXIDE,.025f);
    }
    box(V{0,7.5,.63},V{2.9,1.25,1.26},structural,PAINT,.04f);
    box(V{0,7.5,1.28},V{2.5,.77,.03},V{79,160,163},LIT,.012f);
}
void compose(int mode){
    // Mode 6 records a static reflection probe, then normal modes set the shot camera.
    if(S==1 || mode==6) {
        transit();
        if(mode==6){rect(V{-24,9,14},Y*12.f,Z*8.f,V{224,220,205},LIT);return;}
        camera(V{.8f,-11+6*u,1.65f+.25f*u},V{-1.1f,32,5.3f},28,5.6f,23);
    } else {
        core();
        camera(V{.25f,-10+5*u,1.7f},V{0,11,2.5f},32,4.0f,17);
    }
}

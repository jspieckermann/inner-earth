// GLSL-Szenen für scripts/render-knowledge-images.mjs. Jede Szene liefert `vec3 scene(vec2 p)`; `p` sind Pixel im
// `viewBox` der Grafik (Ursprung oben links), damit Beschriftungen und Klickflächen im SVG genau darauf passen.
import { ROCK } from './shader.mjs';

/**
 * Erde mit ausgeschnittenem Keil, von vorn und ohne Perspektive. Die Schnittflächen stehen 65° rechts und 35° links
 * der Blickrichtung; Schalengrenzen erscheinen darum als halbe Ellipsen (siehe `WEDGE` in `earth-layers.ts`).
 */
const EARTH_CUTAWAY = `
uniform sampler2D earth;
uniform vec2 center;
uniform float radius;
uniform vec4 shells;  // Innenradius Kruste, Kerngrenze, innerer Kern
const float AR=1.134464, AL=.610865;

vec3 globe(vec3 n){
  // Erde drehen und neigen: Afrika und Europa links, Afrika bleibt neben dem Schnitt sichtbar
  float t=.32; vec3 q=vec3(cos(t)*n.x+sin(t)*n.y,-sin(t)*n.x+cos(t)*n.y,n.z);
  float lon=atan(q.x,q.z)+1.02, lat=asin(clamp(q.y,-1.,1.));
  vec2 uv=vec2(fract(lon/6.2831853+.5),.5-lat/3.1415927);
  vec3 c=pow(texture2D(earth,uv).rgb,vec3(1.5))*.92;
  float sea=smoothstep(.02,.12,c.b-c.r*1.05);
  vec3 L=normalize(vec3(-.22,.50,.85)); float d=max(dot(n,L),0.);
  float w=fbm(q*3.1+fbm(q*5.)*1.6), cl=smoothstep(.53,.74,w+.07*noise(q*24.));
  c=mix(c,vec3(.95),cl*.85);
  c*=.22+1.0*d;
  c+=sea*(1.-cl)*pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),28.)*vec3(.35,.4,.42);
  float rim=pow(1.-n.z,3.2); return c+vec3(.18,.42,.85)*rim*(.25+d);
}

// Schnittfläche: r Abstand vom Mittelpunkt, q Lage auf der Fläche, side Kennung der Fläche
vec3 cut(float r,vec2 q,float side){
  float a=atan(q.y,abs(q.x)); vec3 s=vec3(q/radius,side*7.);
  if(r>shells.x+1.2*(noise(vec3(a*22.,side,0.))-.5)){
    float k=(r-shells.x)/(radius-shells.x);
    float bands=noise(vec3(k*7.+1.4*noise(vec3(a*14.,side,2.)),a*5.,side));
    vec3 c=mix(vec3(.36,.25,.17),vec3(.62,.50,.37),bands);
    c=mix(c,vec3(.30,.32,.20),smoothstep(.86,.98,k));
    return c*(.72+.5*fbm(s*55.));
  }
  if(r>shells.y){
    float k=(r-shells.y)/(shells.x-shells.y);              // 0 an der Kerngrenze, 1 unter der Kruste
    vec3 w=s*4.; w+=1.3*vec3(fbm(w+3.),fbm(w+11.),0.);
    float flow=fbm(w*1.5), grain=fbm(s*42.);
    vec3 c=glow(.50-.32*k+(flow-.5)*.36);
    c=mix(c,vec3(.23,.055,.03),smoothstep(.45,.75,ridge(w*1.2))*.40*k);
    c*=.62+.55*grain; c*=1.-.35*smoothstep(.93,1.,k);
    return c*mix(vec3(1.0,.88,.80),vec3(.92,.72,.62),k);
  }
  float k=(r-shells.z)/(shells.y-shells.z);
  vec3 w=s*9.; w+=2.1*vec3(fbm(w+1.),fbm(w+8.),0.);         // Wirbel im flüssigen Metall
  float swirl=fbm(w*1.2), vein=pow(ridge(w*.9),3.);
  vec3 c=glow(.86-.16*k+(swirl-.5)*.5)+vec3(.35,.22,.05)*vein;
  return c*(1.-.45*smoothstep(.93,1.,k));
}

vec3 scene(vec2 p){
  vec2 q=vec2(p.x-center.x,center.y-p.y); float R=length(q);
  if(R>radius){ float h=(R-radius)/radius; return space(p)+vec3(.16,.42,.9)*exp(-h*26.)*(.35+.5*smoothstep(.9,-.9,(q.x-q.y)/radius)); }
  if(R<shells.z){                                          // innerer Kern als Kugel
    vec3 n=vec3(q,sqrt(shells.z*shells.z-R*R))/shells.z;
    float g=fbm(n*7.)*.6+fbm(n*26.)*.4;
    vec3 c=mix(vec3(1.,.72,.30),vec3(1.,.95,.78),smoothstep(.3,.7,g));
    return c*(.52+.62*max(dot(n,normalize(vec3(-.35,.5,.8))),0.));
  }
  float side=q.x>=0.?1.:-1., al=side>0.?AR:AL;
  float along=q.x/sin(al)*side, r=length(vec2(along,q.y));
  if(r>radius){ vec3 n=vec3(q,sqrt(radius*radius-R*R))/radius; return globe(n); }
  vec3 c=cut(r,vec2(along*side,q.y),side);
  // Kante in der Tiefe dunkler, linke Fläche im Schatten der Kugel, Schein des Kerns
  float depth=along/radius;
  c*=side>0.?mix(.80,1.06,smoothstep(0.,.5,depth)):mix(.62,.50,depth);
  c+=vec3(1.,.42,.10)*.12*exp(-max(r-shells.y,0.)/26.)*step(shells.y,r);
  c*=1.-.55*exp(-max(R-shells.z,0.)/3.5);
  c*=.86+.2*smoothstep(-radius,radius,q.y);
  c*=1.-.35*smoothstep(radius-1.6,radius,r);
  return c;
}`;

/** Glühende junge Erde, auf die Gesteinsbrocken stürzen. */
const ACCRETION = `
float crustH(vec3 p){ return fbm(p*4.)+.5*fbm(p*13.); }
vec3 molten(vec3 n,vec3 L){
  vec3 q=n+.10*vec3(fbm(n*5.),fbm(n*5.+4.),fbm(n*5.+9.));
  vec3 a=cells(q*4.2), b=cells(q*10.);
  float crack=1.-smoothstep(.0,.16,a.y), fine=1.-smoothstep(.0,.13,b.y);
  float sea=smoothstep(.47,.60,fbm(n*2.6+2.)+.12*fbm(n*17.));
  float broken=smoothstep(.36,.60,fbm(n*3.4+7.));
  float heat=max(max(crack*(.25+.75*broken),.45*fine*broken),sea*(.50+.75*fbm(n*11.)));
  float h=crustH(n);
  vec3 rock=vec3(.13,.085,.07)*(.35+1.5*h)*(.25+1.1*max(dot(n,L),0.));
  return mix(rock,glow(.28+.62*heat)*1.15,smoothstep(.08,.7,heat));
}
vec3 boulder(vec2 q,float r,float seed,vec3 base,out float hit){
  float R=length(q)/r, a=atan(q.y,q.x);
  float edge=1.+.32*(noise(vec3(cos(a)*1.7+seed,sin(a)*1.7,seed))-.5)+.12*(noise(vec3(cos(a)*5.+seed,sin(a)*5.,seed))-.5);
  hit=smoothstep(edge+.05,edge-.02,R); if(hit<=0.) return base;
  vec3 n=normalize(vec3(q/r,sqrt(max(edge*edge-R*R,.02))));
  float e=.06; vec3 s=n*2.6+seed;
  vec3 g=vec3(fbm(s+vec3(e,0,0))-fbm(s-vec3(e,0,0)),fbm(s+vec3(0,e,0))-fbm(s-vec3(0,e,0)),0.)*4.5;
  n=normalize(n-g);
  vec3 toEarth=normalize(vec3(140.,-100.,0.));
  vec3 c=vec3(.42,.36,.31)*(.4+fbm(s*3.))*(.10+1.0*max(dot(n,normalize(vec3(-.5,.6,.6))),0.));
  return c;
}
vec3 scene(vec2 p){
  vec2 q=vec2(p.x-150.,108.-p.y); float R=length(q), rad=66.; vec3 L=normalize(vec3(-.5,.6,.6));
  vec3 c;
  if(R<rad){ vec3 n=vec3(q,sqrt(rad*rad-R*R))/rad; c=molten(n,L); c+=vec3(1.,.35,.08)*pow(1.-n.z,2.4)*.8; }
  else { c=space(p*1.2); c+=vec3(1.,.33,.07)*(.75*exp(-(R-rad)/7.)+.22*exp(-(R-rad)/34.)); }
  // Einschläge
  for(int i=0;i<3;i++){
    vec2 o=i==0?vec2(-43.,38.):i==1?vec2(38.,36.):vec2(-34.,-46.); float d=length(q-o);
    float ray=pow(noise(vec3(normalize(q-o)*4.,float(i)*3.)),2.);
    c+=vec3(1.,.72,.34)*(1.5*exp(-d/4.)+.5*exp(-d/(8.+16.*ray)));
  }
  // Anfliegende Brocken; ohne Luft kein glühender Schweif, nur ein Hauch von Staub
  for(int i=0;i<6;i++){
    vec2 o; float r; vec2 v;
    if(i==0){o=vec2(-88.,68.);r=13.;v=vec2(-.8,.6);} else if(i==1){o=vec2(78.,72.);r=9.;v=vec2(.72,.69);}
    else if(i==2){o=vec2(-86.,-62.);r=8.;v=vec2(-.85,-.5);} else if(i==3){o=vec2(104.,-18.);r=6.;v=vec2(.96,-.2);}
    else if(i==4){o=vec2(-118.,8.);r=4.;v=vec2(-1.,.1);} else {o=vec2(58.,-82.);r=4.5;v=vec2(.6,-.8);}
    vec2 w=q-o; float s=dot(w,v), t=abs(dot(w,vec2(-v.y,v.x)));
    float trail=step(0.,s)*exp(-s/(r*3.4))*smoothstep(r*(1.+s*.004),0.,t+2.5*noise(vec3(w*.25,float(i))));
    c+=vec3(1.,.42,.12)*trail*.12;
    float hit; vec3 b=boulder(w,r,float(i)*3.7+1.,c,hit);
    b+=vec3(1.,.40,.10)*smoothstep(-.1,1.1,dot(w/r,-v))*.75;
    c=mix(c,b,hit);
  }
  return c;
}`;

/** Granit im Anschliff; einzelne Atome zerfallen und erwärmen das Gestein um sich. */
const DECAY = `
vec3 scene(vec2 p){
  vec3 s=vec3(p*.052,1.); s+=.35*vec3(fbm(s*2.),fbm(s*2.+5.),0.);
  vec3 g=cells(s*1.25), f=cells(s*4.);
  float t=fbm(vec3(p*.16,4.));
  vec3 c;                                                // Feldspat, Quarz, Glimmer
  if(g.z<.42) c=mix(vec3(.62,.42,.34),vec3(.78,.60,.50),t);
  else if(g.z<.74) c=mix(vec3(.55,.54,.52),vec3(.80,.79,.76),t);
  else c=mix(vec3(.05,.05,.055),vec3(.20,.18,.17),t);
  c=mix(c,c*(.55+.7*f.z),.55);
  c*=.45+.55*smoothstep(0.,.10,g.y);
  c+=.16*pow(max(0.,noise(vec3(p*.55,9.))-.62)*2.6,2.);
  c*=.62-.30*smoothstep(60.,200.,length(p-vec2(150.,100.)));
  for(int i=0;i<4;i++){
    vec2 o=i==0?vec2(82.,64.):i==1?vec2(214.,58.):i==2?vec2(158.,136.):vec2(254.,150.); float k=i==3?.6:1.;
    vec2 w=p-o; float d=length(w), a=atan(w.y,w.x);
    c+=vec3(1.,.30,.05)*k*(.75*exp(-d/22.)+.22*exp(-d/50.));       // erwärmtes Gestein
    float ring=0.; for(int j=1;j<4;j++) ring+=exp(-pow((d-float(j)*9.5*k-2.)/.9,2.))/float(j);
    c+=vec3(1.,.66,.28)*ring*.55*k;
    // Kern aus kleinen Kugeln
    for(int j=0;j<9;j++){ float b=float(j)*2.399; vec2 u=w-vec2(cos(b),sin(b))*sqrt(float(j))*1.75*k; float r=2.5*k, D=length(u);
      if(D<r){ vec3 n=vec3(u.x,-u.y,sqrt(r*r-D*D))/r; float l=.35+.8*max(dot(n,normalize(vec3(-.5,.6,.7))),0.);
        c=(mod(float(j),2.)<.5?vec3(1.,.50,.14):vec3(1.,.86,.55))*l; } }
    // weggeschleudertes Teilchen mit Spur
    vec2 v=i==0?vec2(.86,.5):i==1?vec2(-.75,.66):i==2?vec2(.94,-.34):vec2(-.4,-.9);
    float al=dot(w,v), ac=abs(dot(w,vec2(-v.y,v.x))), len=36.*k;
    if(al>6.*k&&al<len) c+=vec3(1.,.82,.5)*smoothstep(1.7,0.,ac)*(al/len);
    c+=vec3(1.,.92,.7)*1.4*smoothstep(3.1*k,.6,length(w-v*len));
  }
  return c;
}`;

/** Schnitt durch einen Vulkan mit Aufschmelzung, Kammer, Schlot und Lavastrom. */
const MAGMA_LAVA = `${ROCK}
float ground(float x){
  float d=abs(x-300.), cone=108.*pow(clamp(1.-d/178.,0.,1.),1.45);
  return 190.-cone+.9*(fbm(vec3(x*.03,1.,1.))-.5)*2.+7.*smoothstep(15.,0.,d);
}
float slopeH(vec3 p){ return ridge(vec3((p.x-300.)*.055/(.4+.016*max(p.y-70.,1.)),p.y*.012,p.z))+.5*fbm(p*.13); }
vec3 scene(vec2 p){
  float g=ground(p.x), dx=p.x-300.; vec3 c;
  float boundary=330.-9.*sin(p.x*.011+.4)+7.*(fbm(vec3(p.x*.02,3.,1.))-.5);
  if(p.y<g){
    c=dusk(p,190.);
    float far=172.-34.*ridge(vec3(p.x*.006,2.,4.))*smoothstep(0.,1.,.9); if(p.y>far) c=mix(vec3(.23,.18,.21),vec3(.40,.27,.25),clamp((p.y-far)/40.,0.,1.));
    vec2 q=vec2(dx-14.*sin((84.-p.y)*.02)-(84.-p.y)*.32,p.y-84.);  // Dampf- und Aschewolke
    float w=9.+(-q.y)*.34, puff=fbm(vec3(p*.035,2.)+.8*fbm(vec3(p*.06,5.)));
    float m=smoothstep(1.1,.35,abs(q.x)/w+(.55-puff)*1.5)*step(q.y,4.)*smoothstep(-100.,-30.,q.y);
    c=mix(c,mix(vec3(.24,.21,.22),vec3(.74,.62,.56),puff*1.15)+vec3(.9,.28,.05)*exp(q.y/14.)*.8,m*.93);
    c+=vec3(1.,.36,.08)*.55*exp(-length(vec2(dx,p.y-82.))/20.);
  } else {
    float d=p.y-g;
    // vorderer Hang nur als schmale Haut; darunter die Schnittfläche
    vec3 P=vec3(p,1.); vec3 n=RELIEF(slopeH,P,.6,1.7);
    vec3 skin=mix(vec3(.055,.048,.045),vec3(.13,.105,.085),fbm(P*.06))*(.35+1.*max(dot(n,normalize(vec3(-.6,-.5,.6))),0.));
    if(abs(dx)>172.) skin=mix(skin,vec3(.17,.20,.10)*(.6+.9*fbm(P*.2)),.7);
    vec3 r=rock(p,smoothstep(190.,330.,p.y)*.55);
    if(p.y<196.){                                      // Schichten des Kegels folgen dem Hang
      float lay=noise(vec3(d*.30+1.5*fbm(vec3(p*.03,2.)),1.,floor(d*.2)));
      vec3 k=mix(vec3(.21,.155,.13),vec3(.45,.33,.25),lay)*(.55+.75*fbm(vec3(p*.17,3.)));
      r=mix(k,r,smoothstep(182.,196.,p.y));
    }
    c=mix(skin,r,smoothstep(5.,8.,d));
    c*=1.-.45*exp(-pow((d-6.5)/1.6,2.));
    if(p.y>boundary){                                  // Mantel: fest, warm, dicht
      vec3 w=vec3(p*.017,4.); w+=.9*vec3(fbm(w),fbm(w+7.),0.);
      vec3 m=mix(vec3(.19,.055,.03),vec3(.44,.13,.055),fbm(w*2.))*(.5+.95*fbm(vec3(p*.14,8.)));
      m*=.9+.5*(p.y-boundary)/90.; c=m;
      float melt=fbm(vec3((p.x-300.)*.06,p.y*.13,3.)); float zone=exp(-pow(dx/88.,2.))*smoothstep(boundary,boundary+16.,p.y);
      c=mix(c,magma(p,.62),smoothstep(.60,.68,melt+.10*zone)*zone);
      c+=vec3(.6,.13,.02)*zone*.22;
    }
    c*=1.-.45*exp(-pow((p.y-boundary)/2.4,2.));
    // feine Aufstiegswege zur Kammer
    for(int i=0;i<3;i++){ float o=float(i-1)*34.+15.*(fbm(vec3(p.y*.03,float(i)*4.,2.))-.5)*2.*1.3; o*=mix(.55,1.25,smoothstep(280.,390.,p.y));
      float t=abs(dx-o), on=smoothstep(272.,284.,p.y)*smoothstep(392.,350.,p.y);
      c+=vec3(.9,.22,.03)*.45*exp(-t/7.)*on; c=mix(c,magma(p,.72),smoothstep(3.0,1.6,t)*on); }
    // Magmakammer und Schlot
    vec2 k=vec2(dx/100.,(p.y-257.)/33.); float e=length(k)+.26*(fbm(vec3(p*.028,7.))-.5)*2.;
    float t=abs(dx+5.*sin(p.y*.05)*smoothstep(90.,130.,p.y))-(4.5+3.5*smoothstep(130.,230.,p.y)+1.6*(noise(vec3(p.y*.12,1.,1.))-.5)*2.);
    float pipe=step(80.,p.y)*step(p.y,250.);
    float halo=max(exp(-max(e-1.,0.)*5.),pipe*exp(-max(t,0.)/6.));
    c=mix(c,c*vec3(1.7,.75,.5),halo*.8)+vec3(.85,.20,.03)*halo*.42;
    float in1=smoothstep(1.02,.97,e), in2=pipe*smoothstep(.6,-.6,t), body=max(in1,in2);
    vec3 mg=magma(p,.70-.22*smoothstep(.45,1.,e)*(1.-in2));
    c=mix(c,mg*1.08,body);
  }
  // Lavastrom auf dem rechten Hang bis in die Ebene
  if(dx>-6.&&p.x<472.){
    float th=smoothstep(-6.,8.,dx)*mix(4.,8.,smoothstep(20.,120.,dx))*smoothstep(472.,440.,p.x)*(.75+.5*noise(vec3(p.x*.07,2.,2.)));
    float top=g-th*1.45+2.*(fbm(vec3(p.x*.12,6.,1.))-.5), d=p.y-top;
    if(d>0.&&d<th*1.5){
      float cr=fbm(vec3(p*.09,3.)+.8*fbm(vec3(p*.16,1.))), cool=smoothstep(60.,170.,dx);
      vec3 hot=glow(.70-.12*cool+(cr-.5)*.7), crust=vec3(.10,.06,.05)*(.6+cr);
      float plates=smoothstep(.0,.20,cells(vec3(vec2(dot(p,vec2(.85,.53))*.13,dot(p,vec2(-.53,.85))*.42)+.9*fbm(vec3(p*.12,2.)),1.)).y)*smoothstep(.0,.35,cool+.2);
      c=mix(c,mix(hot,crust,plates*(.45+.45*cool)),smoothstep(th*1.5,th*1.25,d)*smoothstep(0.,1.,d));
    } else if(d<=0.) c+=vec3(1.,.36,.08)*.42*exp(d/7.)*smoothstep(472.,430.,p.x);
  }
  return c;
}`;

/** Eine Meeresplatte taucht unter eine Landplatte ab; darüber wächst ein Vulkan. */
const SUBDUCTION = `${ROCK}
float land(float x){ float d=abs(x-206.); return 72.-44.*pow(clamp(1.-d/44.,0.,1.),1.35)-10.*ridge(vec3(x*.03,1.,1.))*smoothstep(120.,170.,x)+22.*smoothstep(136.,108.,x); }
float slabTop(float x){ return 98.+4.*(fbm(vec3(x*.05,4.,1.))-.5)+max(0.,x-104.)*(.30+.0036*max(0.,x-104.)); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y, s=slabTop(x), g=x>112.?min(land(x),s):s; vec3 c;
  float sea=66.;
  if(y<g){
    c=dusk(p,sea);
    vec2 q=vec2(x-206.-(30.-y)*.6,y-30.); float puff=fbm(vec3(p*.09,2.)+.7*fbm(vec3(p*.13,5.)));
    float m=smoothstep(1.1,.3,abs(q.x)/(5.+max(-q.y,0.)*.5)+(.55-puff)*1.5)*step(q.y,2.); c=mix(c,mix(vec3(.30,.26,.27),vec3(.80,.68,.60),puff),m*.92);
    if(y>sea&&x<150.){ float k=(y-sea)/34.; c=mix(vec3(.05,.30,.42),vec3(.01,.07,.14),k)*(.8+.45*fbm(vec3(p*vec2(.05,.12),2.)));
      c+=vec3(.5,.62,.66)*exp(-(y-sea)/1.); }
  } else {
    float deep=clamp((y-60.)/160.,0.,1.);
    vec3 w=vec3(p*.022,4.); w+=.9*vec3(fbm(w),fbm(w+7.),0.);
    vec3 m=mix(vec3(.20,.055,.03),vec3(.48,.14,.055),fbm(w*2.)+.25*deep)*(.5+.95*fbm(vec3(p*.25,8.))); // Mantel: fest, warm
    c=m;
    float bottom=128.+5.*(fbm(vec3(x*.03,2.,2.))-.5);
    if(y<s&&y<bottom) { c=rock(p*2.,.1)*1.12; if(y-g<4.) c=mix(vec3(.17,.20,.10)*(.6+.9*fbm(vec3(p*.4,1.))),vec3(.20,.16,.14),smoothstep(60.,50.,g)); }
    c*=1.-.4*exp(-pow((y-bottom)/1.8,2.))*step(y,s);
    float th=y-s, slope=1./(1.+.35*smoothstep(104.,200.,x));
    if(th>0.&&th*slope<30.){ float k=th*slope/30.;                                    // Meeresplatte
      vec3 b=mix(vec3(.15,.17,.19),vec3(.30,.31,.31),noise(vec3(th*.28,x*.02,2.)))*(.55+.85*fbm(vec3(p*.18,5.)));
      c=mix(b,b*vec3(1.4,.8,.6)+vec3(.12,.02,0.),k*smoothstep(90.,260.,x)); c*=1.-.45*exp(-k*18.); }
    // Schmelze entsteht im Mantel über der Platte (nicht aus der Platte selbst) und steigt zum Vulkan auf
    float cx=206.+7.*sin(y*.07)*smoothstep(60.,90.,y), t=abs(x-cx);
    float zone=exp(-pow((x-208.)/24.,2.))*smoothstep(112.,130.,y)*(1.-smoothstep(s-20.,s-12.,y));
    c=mix(c,magma(p*2.,.72),smoothstep(.50,.60,fbm(vec3(p*vec2(.13,.10),3.))+.10*zone)*zone);
    float e=length(vec2((x-206.)/21.,(y-97.)/9.))+.25*(fbm(vec3(p*.07,7.))-.5)*2.; float pipe=step(28.,y)*step(y,140.);
    float halo=max(exp(-max(e-1.,0.)*4.),pipe*exp(-max(t-2.,0.)/4.)); c+=vec3(.9,.22,.03)*halo*.5;
    c=mix(c,magma(p*2.,.78)*1.1,max(smoothstep(1.05,.95,e),pipe*smoothstep(2.9,1.7,t)));
  }
  c+=vec3(1.,.36,.08)*.6*exp(-length(p-vec2(206.,29.))/9.);
  return c;
}`;

/** Ersetzt genau eine Stelle; bricht ab, wenn es sie nicht (mehr) gibt. */
function replaced(scene, from, to) {
  if (scene.split(from).length !== 2) throw new Error(`Szene passt nicht: ${from}`);
  return scene.replace(from, () => to);
}

/**
 * Dieselbe Szene für die große Kapitelgrafik mit 600 × 420 Einheiten, mit mehr Einzelheiten: Der Meeresboden senkt sich zum
 * Tiefseegraben, und die Pflanzendecke endet an der Küste.
 */
const SUBDUCTION_LARGE = `${[
  ['return 72.-44.*', 'return 72.-8.*smoothstep(172.,146.,x)-44.*'],
  ['+22.*smoothstep(136.,108.,x)', '+40.*smoothstep(140.,108.,x)'],
  ['+max(0.,x-104.)*(', '+9.*smoothstep(82.,114.,x)+max(0.,x-104.)*('],
  ['smoothstep(60.,50.,g)); }', 'max(smoothstep(60.,50.,g),smoothstep(64.,67.,g))); }'],
  ['vec3 scene(', 'vec3 small('],
].reduce((scene, [from, to]) => replaced(scene, from, to), SUBDUCTION)}
vec3 scene(vec2 p){ return small(p*.5); }`;

/** Meer und Mantel der beiden Schnitte durch den Meeresboden. */
const OCEAN = `${ROCK}
vec3 water(vec2 p,float sea,float depth){
  float k=clamp((p.y-sea)/depth,0.,1.);
  return mix(vec3(.05,.30,.42),vec3(.01,.07,.14),k)*(.8+.45*fbm(vec3(p*vec2(.025,.06),2.)))+vec3(.5,.62,.66)*exp(-(p.y-sea)/1.5);
}
// Fester, warmer Mantel; heat 0 bis 1 hellt aufsteigendes, heißeres Gestein auf
vec3 mantle(vec2 p,float heat){
  vec3 w=vec3(p*.011,4.); w+=.9*vec3(fbm(w),fbm(w+7.),0.);
  float f=fbm(w*2.), grain=.5+.95*fbm(vec3(p*.125,8.));
  return mix(mix(vec3(.20,.055,.03),vec3(.42,.12,.05),f),mix(vec3(.50,.13,.04),vec3(.86,.34,.10),f),heat)*grain;
}
// Meeresplatte: k 0 oben bis 1 unten
vec3 plate(vec2 p,float k){
  vec3 b=mix(vec3(.15,.17,.19),vec3(.32,.33,.33),noise(vec3(k*7.,p.x*.01,2.)))*(.55+.85*fbm(vec3(p*.09,5.)));
  return mix(b,b*vec3(1.4,.8,.6)+vec3(.10,.02,0.),k*k)*(1.-.45*exp(-k*18.));
}
vec3 land(vec2 p,float h){ return mix(vec3(.20,.17,.15),vec3(.16,.20,.10),smoothstep(3.,14.,h))*(.6+.9*fbm(vec3(p*.2,1.))); }`;

/** Zwei Platten driften auseinander; dazwischen steigt Mantel auf, schmilzt zum Teil und speist Spalten auf einer Insel. */
const RIFT = `${OCEAN}
float ground(float x){
  float d=abs(x-300.);
  return 176.-74.*exp(-pow(d/78.,2.))+16.*exp(-pow(d/15.,2.))-9.*ridge(vec3(x*.018,1.,1.))+6.*smoothstep(80.,260.,d);
}
vec3 scene(vec2 p){
  float x=p.x,y=p.y,d=abs(x-300.),g=ground(x),sea=128.; vec3 c;
  float fissure=exp(-pow(d/9.,2.));
  if(y<g){
    c=dusk(p,sea);
    if(y>sea) c=water(p,sea,60.);
    else c+=vec3(1.,.36,.08)*.75*exp(-length((p-vec2(300.,g))*vec2(1.,.8))/20.);
    float jet=smoothstep(5.,1.,d+.12*(g-y))*smoothstep(38.,4.,g-y)*step(.42,fbm(vec3(p*vec2(.35,.16),2.)));
    c=mix(c,glow(.75-.010*(g-y)),jet);
    return c;
  }
  float bottom=g+13.+7.4*sqrt(d)+3.*(fbm(vec3(x*.02,2.,2.))-.5);
  // aufsteigendes Mantelgestein, oben breit unter die Platten auslaufend
  float up=exp(-pow(d/(46.+.0011*pow(max(330.-y,0.),2.)),2.))*smoothstep(430.,300.,y);
  c=mantle(p,.85*up);
  float melt=smoothstep(.0,.35,1.-d/max(8.,(y-g)*.62))*smoothstep(g+118.,g+60.,y);
  float drops=smoothstep(.54,.62,fbm(vec3(p*vec2(.085,.055),3.))+.10*melt);
  c=mix(c,magma(p,.72),drops*melt);
  if(y<bottom){
    float k=(y-g)/(bottom-g); c=plate(p,k);
    if(g<sea&&y-g<5.) c=land(p,sea-g);
  }
  c*=1.-.35*exp(-pow((y-bottom)/2.5,2.))*smoothstep(12.,40.,d);
  // kleine Kammer und Gänge unter den Spalten
  float e=length(vec2(d/20.,(y-g-46.)/11.))+.5*(fbm(vec3(p*.05,7.))-.5);
  float dike=smoothstep(3.2,1.8,abs(x-300.-3.*sin(y*.12)))*step(y,g+90.);
  float side=smoothstep(1.8,.8,abs(d-13.-.12*(g+46.-y)-2.5*sin(y*.16)))*step(y,g+42.)*step(g+8.,y);
  c+=vec3(.9,.22,.03)*.45*exp(-max(e-1.,0.)*3.);
  c=mix(c,magma(p,.80)*1.1,max(max(smoothstep(1.06,.94,e),dike),side));
  return c;
}`;

/** Heißes Mantelgestein steigt unter einer Meeresplatte auf; die Platte wandert nach links, die Inseln werden dorthin älter. */
const HOTSPOT = `${OCEAN}
// flacher Schildvulkan
float shield(float x,float at,float height,float reach){ return height*max(0.,1.-pow(abs(x-at)/reach,1.45)); }
float ground(float x){
  float h=max(max(shield(x,448.,112.,112.),shield(x,300.,84.,82.)),max(shield(x,180.,72.,66.),shield(x,76.,42.,56.)));
  return 196.-h-7.*ridge(vec3(x*.022,1.,1.))*(.4+smoothstep(0.,30.,h))+5.*exp(-pow((x-448.)/7.,2.));
}
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x),sea=130.,a=x-448.; vec3 c;
  if(y<g){
    c=dusk(p,sea);
    if(y>sea) c=water(p,sea,66.);
    else {
      vec2 q=vec2(a+(86.-y)*.45,y-86.); float puff=fbm(vec3(p*.05,2.)+.7*fbm(vec3(p*.07,5.)));
      float m=smoothstep(1.1,.3,abs(q.x)/(8.+max(-q.y,0.)*.45)+(.55-puff)*1.5)*step(q.y,3.);
      c=mix(c,mix(vec3(.30,.26,.27),vec3(.80,.68,.60),puff),m*.85);
      c+=vec3(1.,.36,.08)*.6*exp(-length(p-vec2(448.,g))/16.);
    }
    return c;
  }
  float bottom=276.+4.*(fbm(vec3(x*.02,2.,2.))-.5);
  // Aufstrom: schmaler Stamm, unter der Platte breit; die Platte zieht ihn nach links mit
  float head=smoothstep(350.,278.,y), stem=30.+8.*(fbm(vec3(y*.02,1.,1.))-.5);
  float left=mix(stem,150.,head*head), right=mix(stem,84.,head*head);
  float w=a<0.?-a/left:a/right;
  float up=smoothstep(1.15,.55,w+.35*(fbm(vec3(p*.02,6.))-.5));
  c=mantle(p,up);
  float zone=smoothstep(62.,20.,abs(a))*smoothstep(330.,300.,y)*step(bottom,y);
  c=mix(c,magma(p,.74),smoothstep(.52,.60,fbm(vec3(p*vec2(.06,.085),3.))+.08*zone)*zone);
  if(y<bottom){
    c=plate(p,clamp((y-196.)/(bottom-196.),0.,1.));
    if(y<198.) c=rock(p*1.4,.35)*.85;
    if(g<sea&&y-g<6.) c=x<380.?land(p,sea-g+6.):vec3(.17,.12,.11)*(.6+.9*fbm(vec3(p*.2,1.)));
  }
  c*=1.-.4*exp(-pow((y-bottom)/2.2,2.));
  float t=abs(a-4.*sin(y*.045)), e=length(vec2(a/22.,(y-168.)/11.))+.5*(fbm(vec3(p*.05,7.))-.5);
  float pipe=step(y,304.)*step(g,y);
  c+=vec3(.9,.22,.03)*.45*max(exp(-max(e-1.,0.)*3.),pipe*exp(-max(t-3.,0.)/6.));
  c=mix(c,magma(p,.80)*1.1,max(smoothstep(1.06,.94,e),pipe*smoothstep(4.6,3.,t)));
  return c;
}`;

/** Bildgröße in `viewBox`-Einheiten; `width` ist die Bildbreite, `responsive` schreibt `-800` und `-1600`. */
export const SCENES = {
  'earth-layers': { scene: EARTH_CUTAWAY, size: [600, 440], width: 1600, responsive: true, uniforms: { center: [240, 220], radius: [200], shells: [188, 109, 38, 0] } },
  // Kleines Bild der Kapitelübersicht: dieselbe Erde, mittig
  'earth-thumb': { scene: EARTH_CUTAWAY, size: [600, 440], width: 480, uniforms: { center: [300, 220], radius: [200], shells: [188, 109, 38, 0] } },
  'heat-accretion': { scene: ACCRETION, size: [300, 200], width: 800 },
  'heat-decay': { scene: DECAY, size: [300, 200], width: 800 },
  'magma-lava': { scene: MAGMA_LAVA, size: [600, 420], width: 1600, responsive: true },
  subduction: { scene: SUBDUCTION, size: [300, 220], width: 480 },
  // Kapitel „Wie entsteht ein Vulkan?“ (--out public/images/knowledge/how-volcanoes-form)
  rift: { scene: RIFT, size: [600, 420], width: 1600, responsive: true },
  'subduction-section': { scene: SUBDUCTION_LARGE, size: [600, 420], width: 1600, responsive: true },
  hotspot: { scene: HOTSPOT, size: [600, 420], width: 1600, responsive: true },
};

// GLSL-Szenen der Kapitel 5 bis 7: was ein Vulkan ausstößt, Gefahren und Schutz, Vulkane und wir. Aufbau wie in
// knowledge-scenes.mjs.
import { BASELINE, SIZE as HEIGHTS_SIZE, summit } from './mountain-heights.mjs';
import { reachBars, SIZE as REACH_SIZE } from './reach-scale.mjs';
import { ERUPTION } from './shader.mjs';

/** Gemeinsame Bausteine: Formen, Gelände, Häuser, Pflanzen. */
const LANDSCAPE = `${ERUPTION}
float box(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float seg(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)); }
float fill(float d){ return smoothstep(.6,-.6,d); }
vec3 meadow(vec2 p){ return mix(vec3(.10,.135,.06),vec3(.25,.27,.12),fbm(vec3(p*.09,3.)))*(.6+.8*fbm(vec3(p*vec2(.35,.6),5.))); }
vec3 soil(vec2 p){ return mix(vec3(.13,.075,.045),vec3(.30,.18,.10),fbm(vec3(p*.07,2.)))*(.55+.9*fbm(vec3(p*.35,4.))); }
// Haus mit Dach und Licht im Fenster; at Mitte der Bodenlinie, s halbe Breite
vec3 house(vec3 c,vec2 p,vec2 at,float s){
  vec2 q=(p-at)/s; float px=1./s;
  float wall=smoothstep(px,-px,box(q-vec2(0.,-.55),vec2(1.,.55)));
  float roof=smoothstep(px,-px,max(-q.y-1.95,abs(q.x)*.72+(-q.y-1.95)+.0))*step(q.y,-1.05);
  c=mix(c,vec3(.55,.50,.44)*(.7+.4*fbm(vec3(p*.4,1.)))*(q.x>0.?.72:1.),wall);
  c=mix(c,vec3(.42,.16,.10)*(.7+.5*noise(vec3(q.x*4.,q.y*14.,1.))),roof);
  c=mix(c,vec3(1.,.78,.36),smoothstep(px,-px,min(box(q-vec2(-.45,-.6),vec2(.2,.2)),box(q-vec2(.45,-.6),vec2(.2,.2)))));
  return c;
}
// Gesteinsbrocken mit rauer Oberfläche; r Radius, seed Form
vec3 stone(vec3 c,vec2 p,vec2 at,float r,float seed,vec3 tone){
  vec2 q=(p-at)/r; float R=length(q); if(R>1.4) return c;
  float a=atan(q.y,q.x), edge=.93+.34*(noise(vec3(cos(a)*1.6+seed,sin(a)*1.6,seed))-.5);
  vec3 n=normalize(vec3(q,sqrt(max(edge*edge-R*R,.03)))), s=n*2.2+seed;
  n=normalize(n-3.2*vec3(fbm(s+vec3(.07,0,0))-fbm(s-vec3(.07,0,0)),fbm(s+vec3(0,.07,0))-fbm(s-vec3(0,.07,0)),0.));
  vec3 k=tone*(.45+1.1*fbm(s*3.))*(.16+1.05*max(dot(n,normalize(vec3(-.5,-.65,.6))),0.));
  return mix(c,k,smoothstep(edge+1./r,edge-1./r,R));
}
float shadow(vec2 p,vec2 at,float r){ return 1.-.6*exp(-pow((p.x-at.x-r*.2)/(r*1.05),2.)-pow((p.y-at.y)/(r*.14+1.5),2.)); }`;

/** Asche, Lapilli und Bombe neben Sandkörnern, Haselnuss und Fußball. */
const EJECTA = `${LANDSCAPE}
vec3 scene(vec2 p){
  float x=p.x,y=p.y,k=min(floor(x/200.),2.); vec2 q=vec2(x-100.-200.*k,y);
  vec3 c=mix(vec3(.075,.07,.07),vec3(.20,.165,.145),smoothstep(420.,60.,y))*(.8+.35*fbm(vec3(p*.03,1.)));
  c=mix(c,vec3(.23,.185,.16)*(.7+.5*fbm(vec3(p*vec2(.06,.2),2.))),smoothstep(298.,306.,y));
  if(k<.5){                                              // Aschehaufen und Lupe mit scharfkantigen Splittern
    float heap=306.-58.*exp(-pow(q.x/46.,2.))+2.*(noise(vec3(x*.4,1.,1.))-.5);
    if(y>heap&&y<312.) c=vec3(.36,.345,.34)*(.55+.75*fbm(vec3(p*.6,1.)))*mix(1.15,.65,smoothstep(-40.,60.,q.x));
    vec2 m=q-vec2(4.,160.); float R=length(m);
    if(R<66.){
      c=vec3(.10,.115,.13); vec3 g=cells(vec3(m*.075,3.));
      float shard=smoothstep(.10,.20,g.y); vec3 tone=mix(vec3(.42,.41,.42),vec3(.78,.76,.74),g.z);
      c=mix(c,tone*(.45+.9*noise(vec3(m*.05+g.z*20.,g.z*9.)))*(.8+.5*step(.6,noise(vec3(m*.35,g.z*30.)))),shard*step(.18,g.z));
      c*=1.-.35*smoothstep(50.,66.,R);
    }
    c=mix(c,vec3(.72,.62,.42),smoothstep(5.,3.6,abs(R-68.)));
    c=mix(c,vec3(.40,.24,.13),smoothstep(5.5,4.,seg(q,vec2(48.,216.),vec2(78.,262.))));
  } else if(k<1.5){                                      // Lapilli und Haselnuss
    c*=shadow(q,vec2(-6.,308.),64.);
    for(int i=0;i<15;i++){ float n=float(i), row=n<7.?0.:n<12.?1.:2., col=n<7.?n:n<12.?n-7.:n-12.;
      vec2 at=vec2(-72.+row*10.+col*19.+4.*(hash(vec3(n,1.,2.))-.5),299.-row*15.);
      c=stone(c,q,at,9.+4.*hash(vec3(n,3.,1.)),n*1.7,mix(vec3(.40,.30,.26),vec3(.30,.29,.30),hash(vec3(n,5.,1.)))); }
    vec2 h=(q-vec2(78.,293.))/vec2(12.5,13.5); float R=length(h);
    if(R<1.){ vec3 n=vec3(h,sqrt(1.-R*R)); c=mix(vec3(.46,.24,.09),vec3(.72,.55,.34),smoothstep(-.35,-.6,h.y))*(.8+.35*noise(vec3(h.x*9.,h.y*2.,1.)))*(.25+1.*max(dot(n,normalize(vec3(-.5,-.6,.6))),0.)); }
  } else {                                               // Brotkrustenbombe und Fußball
    c*=shadow(q,vec2(-38.,308.),56.); c*=shadow(q,vec2(58.,308.),36.);
    vec2 b=(q-vec2(-36.,258.))/vec2(56.,50.); float R=length(b), a=atan(b.y,b.x), edge=.95+.12*(noise(vec3(cos(a)*2.,sin(a)*2.,4.))-.5);
    if(R<edge){ vec3 n=normalize(vec3(b,sqrt(max(edge*edge-R*R,.01))));
      float cr=smoothstep(.13,.0,cells(n*2.3+.25*fbm(n*5.)).y);
      vec3 k=vec3(.30,.235,.205)*(.45+1.*fbm(n*9.))*(.18+1.05*max(dot(n,normalize(vec3(-.5,-.65,.6))),0.));
      c=mix(k,vec3(.045,.03,.027),cr*.9); }
    vec2 f=(q-vec2(60.,273.))/35.; R=length(f);
    if(R<1.){ vec3 n=vec3(f,sqrt(1.-R*R)); vec3 t=n; float cs=cos(.5),sn=sin(.5); t=vec3(cs*t.x+sn*t.z,t.y,-sn*t.x+cs*t.z); t=vec3(t.x,cs*t.y-sn*t.z,sn*t.y+cs*t.z);
      float best=-1.,second=-1.;                          // Fünfecke an den Ecken eines Ikosaeders
      for(int i=0;i<12;i++){ float j=mod(float(i),4.), s1=j<2.?1.:-1., s2=mod(j,2.)<.5?1.:-1.; vec3 v=float(i)<4.?vec3(0.,s1,1.618*s2):float(i)<8.?vec3(s1,1.618*s2,0.):vec3(1.618*s2,0.,s1);
        float d=dot(t,v/1.902); if(d>best){second=best;best=d;} else second=max(second,d); }
      vec3 k=mix(vec3(.86,.85,.82),vec3(.06,.06,.065),smoothstep(.925,.935,best)); k=mix(k,vec3(.30),smoothstep(.012,.0,best-second)*step(best,.93));
      c=k*(.22+.95*max(dot(n,normalize(vec3(-.5,-.65,.6))),0.)); }
  }
  float e=min(abs(x-200.),abs(x-400.)); return mix(c,vec3(.95,.92,.88),.16*smoothstep(1.,.3,e));
}`;

/** Gasfahne über einem Krater; Kugeln darin zeigen, dass Wasserdampf überwiegt. */
const GASES = `${LANDSCAPE}
float ground(float x){ float d=abs(x-300.); return 392.-104.*pow(max(0.,1.-d/250.),1.35)+15.*exp(-pow(d/34.,2.))+2.*(fbm(vec3(x*.05,1.,1.))-.5); }
vec3 scene(vec2 p){
  float g=ground(p.x),dx=p.x-300.,h=300.-p.y; vec3 c;
  if(p.y>g) c=slope(p);
  else {
    c=dusk(p,392.); float w=30.+max(h,0.)*.62, puff=fbm(vec3(p*.018,2.)+.8*fbm(vec3(p*.03,5.)));
    float m=smoothstep(1.15,.25,abs(dx)/w+(.5-puff)*.9)*smoothstep(-8.,10.,h);
    c=mix(c,mix(vec3(.38,.36,.38),vec3(.82,.78,.76),puff),m*.62); c+=vec3(1.,.36,.08)*.4*exp(-length(vec2(dx,(p.y-300.)*1.6))/34.);
    for(int i=0;i<20;i++){                               // 17 Wasserdampf, 2 Kohlendioxid, 1 Schwefeldioxid
      float n=float(i), row=floor((sqrt(8.*n+17.)-3.)*.5), first=row*(row+3.)*.5-1.; if(i<2){row=1.;first=0.;} else {row=2.; first=2.; if(i>4){row=3.;first=5.;} if(i>8){row=4.;first=9.;} if(i>13){row=5.;first=14.;}}
      vec2 at=vec2(300.+(n-first-.5*row)*46.+9.*(hash(vec3(n,1.,4.))-.5),296.-row*48.+9.*(hash(vec3(n,2.,4.))-.5));
      vec3 tone=(i==9||i==16)?vec3(.36,.38,.42):i==13?vec3(.95,.78,.16):vec3(.42,.72,.96);
      vec2 q=(p-at)/16.5; float R=length(q);
      if(R<1.06){ float z=sqrt(max(1.-R*R,0.)); vec3 k=tone*(.42+.62*max(dot(vec3(q,z),normalize(vec3(-.5,-.65,.6))),0.))+.55*pow(max(dot(vec3(q,z),normalize(vec3(-.4,-.55,.75))),0.),24.); c=mix(c,k,smoothstep(1.05,.97,R)); }
    }
  }
  return c;
}`;

/** Glutlawine: glühend heiße, dichte Lawine am Boden, darüber eine hohe Aschewolke. */
const PYROCLASTIC_FLOW = `${LANDSCAPE}
float ground(float x){ return 118.+230.*smoothstep(-60.,430.,x)-26.*smoothstep(130.,20.,x)+3.*(fbm(vec3(x*.04,1.,1.))-.5); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x); vec3 c=dusk(p,350.);
  float far=318.-60.*ridge(vec3(x*.006,2.,4.)); if(y>far) c=mix(vec3(.20,.17,.20),vec3(.34,.24,.23),clamp((y-far)/60.,0.,1.));
  float front=smoothstep(452.,424.,x+14.*(fbm(vec3(p*.04,7.))-.5)*2.);
  float tall=mix(96.,205.,smoothstep(20.,310.,x))*pow(max(0.,1.-pow(max(0.,x-300.)/150.,2.)),.5);
  vec4 a=cloud(p*.62,(g-y)/max(tall,1.)*.92,1.12,5.);
  c=mix(c,a.rgb,a.a*front*step(y,g+3.)*smoothstep(-6.,30.,x+20.));
  float base=smoothstep(26.,5.,g-y+16.*(fbm(vec3(p*vec2(.03,.09),3.))-.5)*2.)*front*smoothstep(444.,410.,x);
  float hot=fbm(vec3(p*vec2(.05,.13),2.)+.8*fbm(vec3(p*.07,4.)));
  c=mix(c,mix(vec3(.20,.13,.115),glow(.40),smoothstep(.40,.78,hot)*.8),base*.8);
  if(y>g){ c=mix(slope(p),rock(p,.3),smoothstep(5.,9.,y-g)); if(x>430.) c=mix(meadow(p),c,smoothstep(5.,9.,y-g)); c+=vec3(1.,.32,.06)*.14*exp(-(y-g)/8.)*smoothstep(440.,400.,x); }
  if(y<g){ c=house(c,p,vec2(530.,ground(530.)+1.),13.); c=house(c,p,vec2(566.,ground(566.)+1.),11.); }
  return c;
}`;

/** Tal von vorn: Unten wälzt sich ein Schlammstrom, ein Haus steht darin, ein anderes sicher auf dem Hang. */
const LAHAR = `${LANDSCAPE}
float ground(float x){ float d=abs(x-300.); return 356.-150.*smoothstep(92.,192.,d)+3.*(fbm(vec3(x*.05,1.,1.))-.5); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x); vec3 c=dusk(p,250.);
  float d=abs(x-300.), cone=246.-172.*pow(max(0.,1.-d/250.),1.35)+8.*exp(-pow(d/13.,2.));
  if(y>cone){ c=slope(p)*1.5; float ice=164.+30.*(fbm(vec3(x*.05,1.,1.))-.5)*2.; c=mix(c,vec3(.80,.86,.92)*(.7+.4*fbm(vec3(p*.12,3.))),smoothstep(ice+3.,ice-3.,y));
    // Schlammspuren vom Eis ins Tal
    float t=min(abs(x-300.-9.*sin(y*.05)),abs(x-268.+(y-150.)*.12-6.*sin(y*.07))); c=mix(c,vec3(.27,.19,.13)*(.7+.6*fbm(vec3(p*.2,2.))),smoothstep(3.+.05*max(y-120.,0.),1.,t)*smoothstep(108.,122.,y)); }
  float mud=296.+5.*(fbm(vec3(x*.03,2.,2.))-.5)*2.+2.*sin(x*.11);
  if(y>g) c=mix(meadow(p),rock(p,.35),smoothstep(5.,10.,y-g));
  else if(y>mud-60.&&y<=mud){ c=house(c,p,vec2(228.,mud+14.),17.); }
  if(y>mud&&y<g){
    vec3 w=vec3(p*vec2(.022,.07),4.); w+=.9*vec3(fbm(w),fbm(w+7.),0.); float f=fbm(w*1.7);
    c=mix(vec3(.15,.10,.07),vec3(.44,.33,.24),f)*(.75+.5*fbm(vec3(p*.3,6.))); c+=.16*smoothstep(3.,0.,y-mud);
    for(int i=0;i<9;i++){ float n=float(i); vec2 at=vec2(206.+n*23.+8.*hash(vec3(n,1.,1.)),mud+9.+34.*hash(vec3(n,2.,1.))); c=stone(c,p,at,5.+8.*hash(vec3(n,3.,1.)),n*2.3,vec3(.40,.36,.33)); }
    float lg=min(seg(p,vec2(316.,308.),vec2(372.,300.)),seg(p,vec2(250.,330.),vec2(290.,338.))); c=mix(c,vec3(.30,.18,.10)*(.7+.5*noise(vec3(p*vec2(.1,.8),1.))),smoothstep(3.6,2.6,lg));
  }
  if(y<g){ c=house(c,p,vec2(522.,ground(522.)+3.),17.); c=house(c,p,vec2(568.,ground(568.)+3.),14.); }
  return c;
}`;

/** Vier Balken auf der Skala aus reach-scale.mjs: Lava, Glutlawine, Lahar, Asche. */
const REACH = `${LANDSCAPE}
uniform vec4 bar0, bar1, bar2, bar3;
float inBar(vec2 p,vec4 b){ return fill(box(p-vec2((b.x+b.z)*.5,b.y+b.w*.5),vec2((b.z-b.x)*.5-3.,b.w*.5-3.))-3.); }
vec3 scene(vec2 p){
  vec3 c=mix(vec3(.05,.085,.13),vec3(.13,.11,.11),p.y/340.)*(.85+.3*fbm(vec3(p*.02,1.)));
  for(int i=0;i<4;i++){ float x=bar0.x+(560.-bar0.x)*float(i)/3.; c=mix(c,vec3(.75,.72,.68),.42*smoothstep(1.,.3,abs(p.x-x))*step(46.,p.y)*step(p.y,306.)); }
  c=mix(c,vec3(.85,.82,.78),smoothstep(1.4,.6,abs(p.y-306.))*step(bar0.x,p.x)*step(p.x,560.));
  c=mix(c,mix(glow(.70+(fbm(vec3(p*.09,3.))-.5)*.9),vec3(.10,.06,.05),.7*smoothstep(.12,.3,cells(vec3(p*.09,1.)).y)),inBar(p,bar0));
  vec4 a=cloud(p*1.6,0.,1.05,4.); c=mix(c,mix(a.rgb,glow(.5),.55*smoothstep(bar1.y+10.,bar1.y+26.,p.y+8.*(fbm(vec3(p*.12,1.))-.5))),inBar(p,bar1));
  vec3 w=vec3(p*vec2(.03,.12),4.); c=mix(c,mix(vec3(.17,.11,.07),vec3(.48,.35,.25),fbm(w+fbm(w*2.))),inBar(p,bar2));
  vec4 b=cloud(p*1.1,0.,1.25,9.); c=mix(c,b.rgb,inBar(p,bar3)*(1.-.45*smoothstep(480.,600.,p.x)));
  return c;
}`;

/** Vulkan mit Messgeräten: Seismometer, GPS, Gasmessung, Kamera, Satellit. */
const MONITORING = `${LANDSCAPE}
float ground(float x){ float d=abs(x-300.); return 338.-178.*pow(max(0.,1.-d/270.),1.35)+13.*exp(-pow(d/15.,2.))+2.5*(fbm(vec3(x*.05,1.,1.))-.5); }
vec3 metal(vec2 p){ return vec3(.80,.81,.82)*(.75+.3*noise(vec3(p*.3,1.))); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x),dx=x-300.; vec3 c=dusk(p,338.);
  c+=stars(p*1.3)*smoothstep(150.,0.,y)*.8;
  float h=168.-y, puff=fbm(vec3(p*.03,2.)+.7*fbm(vec3(p*.05,5.)));
  c=mix(c,mix(vec3(.45,.42,.43),vec3(.82,.74,.70),puff),.75*smoothstep(1.1,.3,abs(dx-h*.30)/(11.+max(h,0.)*.32)+(.5-puff)*1.3)*step(0.,h+4.)*smoothstep(125.,60.,h));
  if(y>g){ c=mix(slope(p)*1.35,rock(p,smoothstep(250.,420.,y)*.6),smoothstep(4.,9.,y-g));
    float e=length(vec2(dx/74.,(y-374.)/20.))+.4*(fbm(vec3(p*.04,7.))-.5), t=abs(dx-4.*sin(y*.05))-4.; float pipe=step(y,372.)*step(172.,y);
    c+=vec3(.9,.22,.03)*.4*max(exp(-max(e-1.,0.)*4.),pipe*exp(-max(t,0.)/6.)); c=mix(c,magma(p,.72),max(smoothstep(1.05,.95,e),pipe*smoothstep(.8,-.8,t)));
    // Erschütterungen im Gestein
    float q=length(p-vec2(196.,356.)), ring=0.; for(int j=1;j<4;j++) ring+=exp(-pow((q-float(j)*11.)/1.1,2.))/float(j); c+=vec3(1.,.86,.55)*ring*.55+vec3(1.,.8,.4)*exp(-q/3.); }
  // 1 Seismometer: Kasten mit Mast und Antenne
  vec2 a=vec2(118.,ground(118.)); c=mix(c,metal(p),fill(min(box(p-a-vec2(0.,-6.),vec2(12.,7.)),min(box(p-a-vec2(8.,-26.),vec2(1.3,18.)),seg(p,a+vec2(2.,-40.),a+vec2(15.,-46.))-1.))));
  c=mix(c,vec3(.10,.22,.42),fill(box(p-a-vec2(-1.,-22.),vec2(7.,5.))));
  // 2 GPS: Dreibein mit Antennenscheibe
  a=vec2(478.,ground(478.)); c=mix(c,metal(p),fill(min(min(seg(p,a+vec2(-10.,1.),a+vec2(0.,-22.)),seg(p,a+vec2(10.,1.),a+vec2(0.,-22.)))-1.1,min(box(p-a-vec2(0.,-25.),vec2(1.5,5.)),box(p-a-vec2(0.,-32.),vec2(13.,2.5))-1.))));
  // 3 Gasmessung: kleine Drohne in der Gasfahne
  a=vec2(352.,88.); c=mix(c,vec3(.93,.92,.90),fill(min(box(p-a,vec2(9.,3.5))-1.,min(seg(p,a+vec2(-17.,-5.),a+vec2(17.,-5.))-1.1,min(box(p-a-vec2(-17.,-8.),vec2(9.,.9)),box(p-a-vec2(17.,-8.),vec2(9.,.9)))))));
  // 4 Kamera auf einem Mast, zum Krater gerichtet
  a=vec2(548.,ground(548.)); c=mix(c,metal(p),fill(min(box(p-a-vec2(0.,-19.),vec2(1.4,20.)),box(p-a-vec2(-2.,-42.),vec2(10.,5.5))))); c=mix(c,vec3(.06,.10,.16),fill(length(p-a-vec2(-13.,-42.))-4.5));
  // 5 Satellit
  a=vec2(72.,58.); vec2 q=p-a; q=vec2(.92*q.x+.39*q.y,-.39*q.x+.92*q.y); c=mix(c,vec3(.88,.80,.55),fill(box(q,vec2(9.,11.)))); 
  float wing=min(box(q-vec2(-29.,0.),vec2(17.,8.)),box(q-vec2(29.,0.),vec2(17.,8.))); c=mix(c,mix(vec3(.08,.17,.38),vec3(.42,.55,.78),step(.86,max(fract(q.x/5.7),fract(q.y/8.)))),fill(wing));
  c=mix(c,metal(p),fill(box(q,vec2(13.,1.2))));
  return c;
}`;

/** Zwei Aufzeichnungen: Unruhe, die in einem Ausbruch endet, und Unruhe, die wieder abklingt. */
const FORECASTING = `${LANDSCAPE}
float shake(float x,float seed){ return (noise(vec3(x*.62,seed,1.))-.5)*1.2+(noise(vec3(x*1.45,seed,5.))-.5)*1.1; }
float rise(float x,float row){ float a=2.+34.*pow(smoothstep(150.,430.,x),2.2); float b=2.+25.*exp(-pow((x-300.)/82.,2.)); return row<.5?a*step(x,436.):b; }
vec3 scene(vec2 p){
  float row=step(210.,p.y), mid=row<.5?112.:316.; vec2 f=vec2(p.x-300.,p.y-mid);
  vec3 c=vec3(.07,.075,.085)*(.8+.4*fbm(vec3(p*.03,1.)));
  float paper=fill(box(f,vec2(284.,74.))-4.);
  vec3 pp=vec3(.13,.15,.175)*(.88+.16*fbm(vec3(p*.05,row+2.))); pp*=1.+.45*smoothstep(1.,.2,abs(mod(p.x-16.,28.)-14.))+.45*smoothstep(1.,.2,abs(mod(f.y+14.,28.)-14.));
  float d=9.; for(int i=-4;i<4;i++){ float x0=floor(p.x*1.4)/1.4+float(i)/1.4, x1=x0+1./1.4; d=min(d,seg(p,vec2(x0,mid+shake(x0,row+3.)*rise(x0,row)*1.6),vec2(x1,mid+shake(x1,row+3.)*rise(x1,row)*1.6))); }
  pp=mix(pp,vec3(1.,.70,.42),smoothstep(1.25,.45,d)*step(p.x,row<.5?436.:572.)*step(28.,p.x));
  if(row<.5&&p.x>440.){                                    // Ausbruch am Ende der ersten Aufzeichnung
    float x=p.x-512.; vec3 s=dusk(vec2(p.x,p.y*2.2),380.); float h=128.-p.y; vec4 a=cloud(p*1.3,h>40.?length(vec2(x/46.,(h-66.)/36.)):abs(x)/(10.+h*.30),1.,3.);
    s=mix(s,a.rgb+vec3(1.,.32,.06)*exp(-max(h,0.)/10.),a.a*step(-2.,h)); float g=128.+max(0.,abs(x)-7.)*.86; if(p.y>g) s=slope(p); s+=vec3(1.,.36,.08)*.5*exp(-length(vec2(x,p.y-126.))/12.);
    pp=mix(pp,s,step(448.,p.x)); }
  return mix(c,pp,paper);
}`;

/** Vulkan, Tal mit Schlammstrom und Anhöhe mit Häusern; das gefährdete Gebiet ist rötlich getönt. */
const SAFETY = `${LANDSCAPE}
float ground(float x){ return 338.-214.*pow(max(0.,1.-abs(x-92.)/212.),1.3)+10.*exp(-pow((x-92.)/12.,2.))-112.*smoothstep(382.,500.,x)+2.5*(fbm(vec3(x*.05,1.,1.))-.5); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x),dx=x-92.; vec3 c=dusk(p,338.);
  float h=132.-y; vec4 a=cloud(p*.9,abs(dx-h*.35)/(8.+max(h,0.)*.36),.95,3.); c=mix(c,a.rgb+vec3(1.,.32,.06)*.7*exp(-max(h,0.)/12.),a.a*step(-3.,h));
  if(y>g){ c=mix(x<300.?slope(p)*1.3:meadow(p),rock(p,.4),smoothstep(5.,10.,y-g)); }
  float mud=314.; if(y>mud&&y<g+7.&&x>226.&&x<420.) c=mix(vec3(.17,.11,.07),vec3(.46,.34,.24),fbm(vec3(p*vec2(.05,.14),3.)));
  if(x<300.&&abs(y-g-3.)<5.&&x>112.) c=mix(c,vec3(.36,.26,.18)*(.6+.8*fbm(vec3(p*.15,2.))),smoothstep(5.,3.,abs(y-g-3.)));
  if(y<g){ c=house(c,p,vec2(520.,ground(520.)+2.),16.); c=house(c,p,vec2(562.,ground(562.)+2.),18.); 
    vec2 q=p-vec2(484.,ground(484.)); c=mix(c,vec3(.85),fill(box(q-vec2(0.,-20.),vec2(1.2,20.)))); c=mix(c,vec3(.12,.50,.24),fill(box(q-vec2(12.,-33.),vec2(11.,8.)))); }
  float danger=smoothstep(408.,400.,x)*step(min(g,x>226.?mud:g),y); c=mix(c,c*vec3(1.5,.62,.5)+vec3(.13,.0,.0),danger*.62);
  // Schranke an der Grenze des gesperrten Gebiets
  vec2 b=p-vec2(410.,ground(410.)); if(y<g+2.){ c=mix(c,vec3(.75),fill(box(b-vec2(12.,-11.),vec2(1.6,12.)))); c=mix(c,mix(vec3(.85,.10,.06),vec3(.95),step(.5,fract((b.x+b.y)*.09))),fill(box(b-vec2(0.,-19.),vec2(18.,3.)))); }
  return c;
}`;

/** Boden im Wandel: frische Asche, erste Pflanzen, tiefer fruchtbarer Boden mit Reben. */
const SOILS = `${LANDSCAPE}
vec3 scene(vec2 p){
  float k=min(floor(p.x/200.),2.),x=p.x-200.*k,y=p.y,g=206.+4.*(fbm(vec3(p.x*.03,1.,1.))-.5)*2.; vec3 c=dusk(p,210.);
  float far=196.-92.*pow(max(0.,1.-abs(p.x-300.)/330.),1.4); if(y>far) c=vec3(.24,.19,.21)*(.8+.4*fbm(vec3(p*.03,2.)));
  float depth=k<.5?0.:k<1.5?26.:104.; depth+=8.*(fbm(vec3(p.x*.05,3.,1.))-.5)*2.*step(.5,k);
  if(y>g){ float d=y-g; vec3 ash=vec3(.40,.385,.38)*(.55+.8*fbm(vec3(p*.3,2.)));
    vec3 lava=rock(p,.55); float layer=78.+6.*(fbm(vec3(p.x*.03,6.,1.))-.5)*2.; c=mix(ash*mix(1.,.72,step(.5,k)),lava,smoothstep(layer-2.,layer+2.,d-(k>1.5?56.:0.)));
    if(k<.5) for(int i=0;i<5;i++){ float n=float(i); c=stone(c,vec2(x,y),vec2(22.+38.*n+9.*hash(vec3(n,2.,2.)),g+16.+42.*hash(vec3(n,1.,2.))),4.+5.*hash(vec3(n,4.,2.)),n,vec3(.42,.38,.36)); }
    if(depth>9.) c=mix(c,soil(p)*mix(1.25,.95,step(1.5,k)),smoothstep(depth+5.,depth-5.,d));
    if(k>.5){ float r=9.; float reach=k<1.5?26.:92.; for(int i=0;i<5;i++){ float at=28.+36.*float(i); r=min(r,abs(x-at-7.*sin(d*.10+float(i)*2.)*smoothstep(0.,40.,d))+d*.018); } c=mix(c,vec3(.55,.42,.28),.8*smoothstep(1.7,.6,r)*smoothstep(reach,reach*.6,d)); }
  } else if(k>.5){
    float d=g-y;
    if(k<1.5){ for(int i=0;i<16;i++){ float n=float(i), at=8.+12.2*n, tall=9.+17.*hash(vec3(n,5.,1.)), lean=(hash(vec3(n,6.,1.))-.5)*14.; c=mix(c,mix(vec3(.16,.24,.08),vec3(.42,.50,.18),d/tall),smoothstep(1.6,.6,abs(x-at-lean*pow(d/tall,2.)))*step(d,tall)); } }
    else { for(int i=0;i<5;i++){ float at=28.+36.*float(i); vec2 q=vec2(x-at,d); c=mix(c,vec3(.34,.22,.13),fill(min(box(q-vec2(0.,30.),vec2(1.6,30.)),abs(q.x-2.*sin(d*.2))-2.2+step(34.,d)*9.)));
        float leaf=length((q-vec2(0.,47.))/vec2(18.,21.))+.75*(fbm(vec3(q*.16,float(i)+1.))-.5); c=mix(c,mix(vec3(.09,.17,.05),vec3(.36,.47,.15),noise(vec3(q*.35,float(i)))),smoothstep(1.,.88,leaf));
        for(int j=0;j<7;j++){ float r=j<3?0.:j<5?1.:2.; vec2 b=vec2((float(j)-(j<3?1.:j<5?3.5:5.5))*5.2,34.-r*4.8); float e=length(q-b); if(j<6) c=mix(c,vec3(.32,.13,.40)*(1.35-.12*e*e*.4),smoothstep(3.4,2.6,e)); } } }
  }
  float e=min(abs(p.x-200.),abs(p.x-400.)); return mix(c,vec3(.95,.92,.88),.22*smoothstep(1.,.3,e));
}`;

/** Erdwärme: kaltes Wasser hinab, heißes Wasser hinauf, darüber ein Kraftwerk. */
const GEOTHERMAL = `${LANDSCAPE}
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=154.+3.*(fbm(vec3(x*.03,1.,1.))-.5)*2.; vec3 c;
  if(y<g){ c=dusk(p,154.); float far=146.-46.*ridge(vec3(x*.007,3.,4.)); if(y>far) c=vec3(.26,.20,.22)*(.8+.4*fbm(vec3(p*.04,2.)));
    float h=74.-y, puff=fbm(vec3(p*.04,2.)+.7*fbm(vec3(p*.06,5.))); float at=min(abs(x-352.-h*.3),abs(x-392.-h*.3)); c=mix(c,mix(vec3(.62,.58,.58),vec3(.96,.92,.90),puff),.85*smoothstep(1.1,.25,at/(10.+max(h,0.)*.4)+(.5-puff)*1.2)*step(-2.,h)*smoothstep(80.,20.,h));
    vec3 w=vec3(.62,.62,.61)*(.75+.35*fbm(vec3(p*.2,2.))); float hall=box(p-vec2(286.,124.),vec2(46.,31.)); c=mix(c,w,fill(hall)); c=mix(c,vec3(.35,.14,.10),fill(box(p-vec2(286.,92.),vec2(49.,3.5))));
    c=mix(c,vec3(1.,.80,.42),fill(box(vec2(mod(x-240.,18.)-9.,y-116.),vec2(5.,5.)))*step(248.,x)*step(x,326.));
    for(int i=0;i<2;i++){ float d=x-352.-40.*float(i), s=13.+4.*pow((y-108.)/40.,2.); c=mix(c,w*(1.05-.35*smoothstep(-14.,16.,d)),fill(abs(d)-s)*step(74.,y)); }
    // Rohre von den Bohrungen zum Kraftwerk
    c=mix(c,vec3(.30,.56,.85),fill(min(box(p-vec2(150.,140.),vec2(3.,16.)),box(p-vec2(195.,127.),vec2(47.,3.))))); c=mix(c,vec3(.88,.25,.12),fill(min(box(p-vec2(470.,140.),vec2(3.,16.)),box(p-vec2(440.,146.),vec2(32.,3.)))));
  } else {
    float d=y-g, heat=smoothstep(230.,420.,y); c=mix(meadow(p),rock(p,.25+.4*heat),smoothstep(4.,9.,d)); c=mix(c,c*vec3(1.7,.8,.55)+vec3(.20,.035,.0),heat*.75);
    float zone=smoothstep(262.,280.,y+12.*(fbm(vec3(x*.02,4.,1.))-.5))*smoothstep(346.,328.,y+10.*(fbm(vec3(x*.03,7.,1.))-.5));      // Gestein voller heißem Wasser
    float wet=smoothstep(.10,.02,cells(vec3(p*vec2(.040,.055),2.)+.3*fbm(vec3(p*.05,1.))).y); c=mix(c,mix(vec3(.30,.56,.85),vec3(.95,.35,.16),smoothstep(170.,430.,x)),wet*zone*.9);
    c=mix(c,magma(p,.66),smoothstep(396.,408.,y+16.*(fbm(vec3(x*.02,2.,1.))-.5))); c+=vec3(.9,.22,.03)*.35*exp(-max(400.-y,0.)/20.);
    float cold=abs(x-150.)-4., hot=abs(x-470.)-4., deep=step(y,306.); c=mix(c,vec3(.12),fill(min(cold,hot)-2.)*step(y,309.)); c=mix(c,vec3(.30,.56,.85)*(.8+.3*noise(vec3(p*vec2(.4,.1),1.))),fill(cold)*deep); c=mix(c,vec3(.92,.27,.12)*(.8+.3*noise(vec3(p*vec2(.4,.1),1.))),fill(hot)*deep);
  }
  return c;
}`;

/** Große Ausbrüche bringen Schwefelgas in die Stratosphäre; der Schleier dort wirft Sonnenlicht zurück. */
const CLIMATE = `${LANDSCAPE}
float ground(float x){ float d=abs(x-430.); return 372.+.00012*pow(x-300.,2.)-62.*pow(max(0.,1.-d/92.),1.35)+6.*exp(-pow(d/8.,2.))+2.*(fbm(vec3(x*.05,1.,1.))-.5); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y,g=ground(x),k=y/372.; vec3 c=mix(vec3(.015,.035,.09),vec3(.10,.24,.42),smoothstep(0.,.55,k)); c=mix(c,vec3(.52,.56,.60),smoothstep(.6,1.,k)); c+=stars(p)*smoothstep(110.,20.,y);
  vec2 s=p-vec2(54.,46.); float R=length(s); c+=vec3(1.,.80,.45)*(.9*exp(-max(R-26.,0.)/16.)+.30*exp(-R/90.)); c=mix(c,vec3(1.,.94,.76)*1.25,smoothstep(27.,25.,R));
  float low=smoothstep(.50,.72,fbm(vec3(p*vec2(.012,.035),3.)+.5*fbm(vec3(p*.03,7.))))*smoothstep(262.,290.,y)*smoothstep(352.,322.,y); c=mix(c,vec3(.80,.82,.85),low*.75);
  float band=exp(-pow((y-156.-7.*sin(x*.012))/19.,2.)), v=fbm(vec3(p*vec2(.012,.05),2.)+.6*fbm(vec3(p*.03,5.))); c=mix(c,vec3(.93,.86,.60),band*(.42+.55*v));
  vec2 q=floor(p/8.),at=(q+.5+.7*(vec2(hash(vec3(q,4.)),hash(vec3(q,6.)))-.5))*8.; c=mix(c,vec3(1.,.97,.80),smoothstep(1.9,.8,length(p-at))*step(.45,hash(vec3(q,8.)))*band*1.1);
  float dx=x-430.,h=314.-y; vec4 a=cloud(p,min(abs(dx-3.*sin(h*.04))/(9.+max(h,0.)*.10),length(vec2(dx/92.,(y-160.)/22.))),1.,6.); if(h>0.) c=mix(c,a.rgb+vec3(1.,.32,.06)*.8*exp(-h/11.),a.a*step(138.,y)*.96);
  if(y>g){ c=mix(slope(p)*1.2,meadow(p),smoothstep(68.,104.,abs(dx)+26.*(fbm(vec3(p*.06,2.))-.5))); float coast=238.+(y-g)*.55+10.*(noise(vec3(y*.12,1.,1.))-.5); c=mix(c,vec3(.45,.40,.29),smoothstep(coast+7.,coast+2.,x)); c=mix(c,mix(vec3(.04,.17,.27),vec3(.09,.30,.42),fbm(vec3(p*vec2(.04,.25),2.))),smoothstep(coast+1.,coast-1.,x)); }
  return c;
}`;

/** Olympus Mons und Mount Everest mit maßstäblichen Höhen (mountain-heights.mjs); in der Breite gestaucht. */
const OLYMPUS_MONS = `${LANDSCAPE}
uniform vec2 olympus, everest; uniform float baseline;
float mars(float x){ float d=abs(x-olympus.x), full=baseline-olympus.y; float h=full*(1.-.80*pow(min(d/182.,1.),1.25)); h*=smoothstep(196.,182.,d); return baseline-h+7.*smoothstep(26.,20.,d)+2.*(fbm(vec3(x*.05,1.,1.))-.5)*smoothstep(1.,10.,d); }
float earth(float x){ float d=abs(x-everest.x), full=baseline-everest.y; float h=full*max(0.,1.-d/84.); h=max(h,full*.84*max(0.,1.-abs(x-everest.x-41.)/66.)); h=max(h,full*.72*max(0.,1.-abs(x-everest.x+46.)/60.)); float low=34.*ridge(vec3(x*.030,2.,1.))+8.; return baseline-max(h-9.*ridge(vec3(x*.11,3.,1.))*smoothstep(0.,16.,d),low*smoothstep(420.,440.,x)); }
vec3 scene(vec2 p){
  float x=p.x,y=p.y; vec3 c;
  if(x<410.){
    float g=mars(x); c=mix(vec3(.17,.10,.08),vec3(.72,.44,.29),pow(clamp(y/290.,0.,1.),1.4))*(.9+.2*fbm(vec3(p*.012,2.)));
    if(y>g){ vec3 P=vec3(p*vec2(1.,1.),2.); float n=fbm(vec3(p*.021,1.)), st=ridge(vec3((x-olympus.x)/(20.+.30*(y-olympus.y))*2.4,(y-olympus.y)*.012,3.)); c=mix(vec3(.30,.135,.075),vec3(.66,.35,.20),.55*n+.45*st)*(.72+.3*fbm(vec3(p*.12,3.)))*mix(1.2,.7,smoothstep(-90.,130.,x-olympus.x)); }
  } else {
    float g=earth(x); c=mix(vec3(.05,.13,.30),vec3(.62,.74,.86),pow(clamp(y/290.,0.,1.),1.2)); float cl=smoothstep(.5,.75,fbm(vec3(p*vec2(.012,.04),5.))); c=mix(c,vec3(.92),cl*.4);
    if(y>g){ float n=ridge(vec3(p*.045,1.)); vec3 r=mix(vec3(.20,.20,.22),vec3(.44,.42,.42),n)*mix(1.1,.6,smoothstep(-16.,22.,x-everest.x+8.*(n-.5))); float snow=smoothstep(-6.,6.,248.-y+36.*(n-.5)); c=mix(r,vec3(.88,.92,.97)*mix(1.,.62,smoothstep(-10.,18.,x-everest.x+14.*(n-.5))),snow); c=mix(c,meadow(p),smoothstep(272.,284.,y)); }
  }
  if(y>baseline) c=(x<410.?vec3(.34,.16,.09):vec3(.17,.14,.11))*(.6+.8*fbm(vec3(p*vec2(.06,.2),2.)))*mix(1.,.55,(y-baseline)/50.);
  return mix(c,vec3(.95,.92,.88),.7*smoothstep(1.4,.6,abs(x-410.)));
}`;

const large = (folder, scene, size = [600, 420], uniforms = undefined) => ({
  folder,
  scene,
  size,
  width: 1600,
  responsive: true,
  ...(uniforms && { uniforms }),
});
const EJECT = 'what-volcanoes-eject';
const HAZARDS = 'hazards';
const US = 'volcanoes-and-us';

export const CONSEQUENCE_SCENES = {
  ejecta: large(EJECT, EJECTA),
  gases: large(EJECT, GASES),
  'pyroclastic-flow': large(EJECT, PYROCLASTIC_FLOW),
  lahar: large(EJECT, LAHAR),
  reach: large(HAZARDS, REACH, REACH_SIZE, Object.fromEntries(reachBars().map((bar, i) => [`bar${i}`, bar]))),
  monitoring: large(HAZARDS, MONITORING),
  forecasting: large(HAZARDS, FORECASTING),
  safety: large(HAZARDS, SAFETY),
  soils: large(US, SOILS),
  geothermal: large(US, GEOTHERMAL),
  climate: large(US, CLIMATE),
  'olympus-mons': large(US, OLYMPUS_MONS, HEIGHTS_SIZE, {
    olympus: summit('olympus'),
    everest: summit('everest'),
    baseline: [BASELINE],
  }),
};

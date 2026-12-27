// Gemeinsame GLSL-Bausteine der gezeichneten Bilder (Kapitelgrafiken und Querschnitte). Eine Szene liefert
// `vec3 scene(vec2 p)`; `p` sind Pixel im `viewBox` der Grafik (Ursprung oben links).

const BASE = `
precision highp float;
uniform vec2 size;    // viewBox
uniform float scale;  // Bildpixel je viewBox-Einheit

float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<7;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
float ridge(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*(1.-abs(2.*noise(p)-1.)); p=p*2.1+4.3; a*=.5; } return s; }
// Abstand zum nächsten und Differenz zum zweitnächsten Zellpunkt (Risse, Körner)
vec3 cells(vec3 p){
  vec3 b=floor(p); float d1=9.,d2=9.,id=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
    vec3 c=b+vec3(x,y,z); vec3 o=c+vec3(hash(c),hash(c+31.7),hash(c+77.3)); float d=length(o-p);
    if(d<d1){d2=d1;d1=d;id=hash(c+5.5);} else if(d<d2) d2=d;
  }
  return vec3(d1,d2-d1,id);
}
// Farbe glühenden Gesteins: 0 dunkelrot bis 1 weißgelb
vec3 glow(float t){ t=clamp(t,0.,1.); return vec3(smoothstep(-.15,.45,t),pow(t,1.55)*.95,pow(t,4.2)*.75); }
vec3 stars(vec2 p){ vec2 c=floor(p/5.); float h=hash(vec3(c,3.)); vec2 o=vec2(hash(vec3(c,7.)),hash(vec3(c,9.)))*5.;
  return vec3(.8,.88,1.)*smoothstep(1.1,.1,length(p-c*5.-o))*step(.965,h)*(.25+.75*hash(vec3(c,11.))); }
vec3 space(vec2 p){ return vec3(.008,.02,.04)+vec3(.015,.03,.06)*fbm(vec3(p*.006,2.))+stars(p); }
// Beleuchtung einer unebenen Fläche aus einem Höhenfeld
#define RELIEF(H,P,E,K) normalize(vec3((H(P-vec3(E,0,0))-H(P+vec3(E,0,0)))*K,(H(P-vec3(0,E,0))-H(P+vec3(0,E,0)))*K,1.))
`;

/** Gestein, Magma und Himmel für Schnitte durch den Untergrund. */
export const ROCK = `
float strataH(vec3 p){ return 1.5*fbm(vec3(p.x*.012,p.y*.09,p.z))+.6*fbm(p*.09)+.25*fbm(p*.35); }
// Geschichtetes Gestein, deep 0 oben bis 1 unten
vec3 rock(vec2 p,float deep){
  float y=p.y+16.*(fbm(vec3(p*.008,1.))-.5)*2.;
  float b=noise(vec3(y*.085,p.x*.003,2.)), b2=noise(vec3(y*.36,p.x*.008,5.));
  vec3 c=mix(vec3(.25,.18,.14),vec3(.50,.39,.30),b); c=mix(c,vec3(.36,.31,.28),.45*b2);
  c=mix(c,vec3(.20,.10,.075),deep*.8);
  vec3 P=vec3(p,3.); vec3 n=RELIEF(strataH,P,.7,2.6);
  float crack=1.-smoothstep(0.,.035,cells(vec3(p*vec2(.022,.034),2.)+.3*fbm(vec3(p*.05,1.))).y);
  return c*(.38+.85*max(dot(n,normalize(vec3(-.5,-.65,.7))),0.))*(1.-.22*crack*smoothstep(.45,.7,fbm(vec3(p*.02,9.))));
}
vec3 magma(vec2 p,float heat){
  vec3 w=vec3(p*.030,6.); w+=1.4*vec3(fbm(w),fbm(w+5.),0.);
  float f=fbm(w*1.6); return glow(heat+(f-.5)*.75)*(.85+.4*fbm(vec3(p*.2,1.)));
}
vec3 dusk(vec2 p,float horizon){
  float k=clamp(p.y/horizon,0.,1.);
  vec3 c=mix(vec3(.045,.10,.19),vec3(.62,.34,.24),pow(k,2.3));
  float cl=smoothstep(.48,.78,fbm(vec3(p.x*.006,p.y*.022,8.)+.4*fbm(vec3(p*.012,3.))));
  return mix(c,mix(vec3(.16,.19,.27),vec3(.80,.46,.30),k),cl*.55);
}`;

/** Bausteine der Ausbrüche: Aschewolken, Hänge und Ebene. */
export const ERUPTION = `${ROCK}
// Quellende Wolke; e 0 in der Mitte bis 1 am Rand, light hellt sie auf
vec4 cloud(vec2 p,float e,float light,float seed){
  float puff=fbm(vec3(p*.045,seed)+.9*fbm(vec3(p*.07,seed+3.)));
  float edge=smoothstep(1.12,.72,e+(.5-puff)*1.1);
  float shade=smoothstep(.25,.75,fbm(vec3(p*.06+vec2(3.,5.),seed)+.8*fbm(vec3(p*.10,seed+7.))));
  return vec4(mix(vec3(.13,.115,.115),vec3(.60,.53,.50),shade)*light,edge);
}
// Kegel mit rauer Haut
vec3 slope(vec2 p){ return mix(vec3(.06,.05,.047),vec3(.21,.165,.14),fbm(vec3(p*.11,1.)))*(.55+.9*fbm(vec3(p*.3,4.))); }
vec3 plain(vec2 p,float horizon){ return mix(vec3(.20,.155,.13),vec3(.09,.07,.06),clamp((p.y-horizon)/70.,0.,1.))*(.6+.8*fbm(vec3(p*vec2(.05,.2),2.))); }`;

export const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

/** Fragmentshader einer Szene mit vier Abtastungen je Pixel. */
export function fragment(scene) {
  return `${BASE}${scene}
void main(){
  vec2 f=vec2(gl_FragCoord.x,size.y*scale-gl_FragCoord.y); vec3 s=vec3(0.);
  for(int i=0;i<2;i++)for(int j=0;j<2;j++) s+=clamp(scene((f+vec2(float(i),float(j))*.5-.25)/scale),0.,1.4);
  s*=.25; s=s/(1.+max(s-.8,0.)*.45);
  gl_FragColor=vec4(pow(clamp(s,0.,1.),vec3(.82)),1.);
}`;
}

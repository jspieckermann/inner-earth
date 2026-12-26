// GLSL-Szene der Querschnitte: malt jedes Material mit eigener Oberfläche. Welches Material wo liegt, sagen Masken aus
// den Umrissen der Seite; Abstandsfelder geben Tiefe unter der Oberfläche und Nähe zu heißen Teilen an.
import { ROCK } from './shader.mjs';

const HEAD = `
uniform sampler2D rockMask; // r Gelände, g Tönung des Teils, b Grenze des Teils, a Rand des Eises
uniform sampler2D hotMask;  // r Magma, g Wasser, b Schichten, a erstarrte Lava
uniform sampler2D topMask;  // r Eis, g Schlot, b Rand des Schlots
uniform sampler2D dists;    // r Tiefe unter der Oberfläche, g bis zum Magma, b bis zum Schlot, a im Wasser dessen Tiefe, sonst vom Rand ins Magma
uniform sampler2D beds;     // r Lage quer zu den Schichten des Teils, g Tiefe unter der Oberfläche des Geländes
uniform float bedded;       // 1: Gelände oben geschichtet, 0: durchgehend massig (Caldera)
uniform float flows;        // 1: erstarrte Lava aus vielen dünnen Strömen (Schildvulkan)

// Dunkle Haut an der Oberfläche, Grenze zum Nachbarteil und Schein heißer Teile
vec3 finish(vec3 c,vec2 p,vec4 D,vec4 R,float skin){
  c=mix(c,vec3(.10,.085,.07)*(.6+.9*fbm(vec3(p*.2,6.))),smoothstep(7.,1.,D.r)*skin);
  c=mix(c,vec3(.045,.035,.03),R.b*.85);
  float hot=max(exp(-D.g/11.),.75*exp(-D.b/6.));
  return mix(c,c*vec3(1.6,.75,.5),hot*.8)+vec3(.85,.20,.03)*hot*.42;
}
float light(vec2 p){ return .42+.8*max(dot(RELIEF(strataH,vec3(p,3.),.7,2.8),normalize(vec3(-.5,-.65,.7))),0.); }

// Gelände: unter der Oberfläche geschichtet, tiefer massiges Gestein
vec3 groundC(vec2 p,vec4 D,vec4 R){
  vec3 r=rock(p,smoothstep(.45,1.,p.y/size.y)*.75);
  float g=texture2D(beds,p/size).g, lay=noise(vec3(g*.24+1.3*fbm(vec3(p*.02,2.)),1.,floor(g*.16)));
  vec3 bed=mix(vec3(.20,.15,.125),vec3(.44,.33,.25),lay)*(.55+.75*fbm(vec3(p*.15,3.)));
  return finish(mix(bed,r,max(1.-bedded,smoothstep(26.,60.,g))),p,D,vec4(0.),.75);
}
vec3 waterC(vec2 p,vec4 D,vec4 R){
  float d=max(D.a-1.,0.);
  vec3 c=mix(vec3(.06,.36,.48),vec3(.012,.07,.15),smoothstep(0.,130.,d))*(.78+.5*fbm(vec3(p*vec2(.022,.06),2.)+.5*fbm(vec3(p*.04,5.))));
  c+=vec3(.10,.22,.24)*pow(noise(vec3((p.x+p.y*.55)*.035,2.,1.)),3.)*exp(-d/60.);
  return c+vec3(.5,.6,.62)*exp(-d/1.3);
}
// Wechsel aus Lava- und Ascheschichten
vec3 strataC(vec2 p,vec4 D,vec4 R){
  float y=texture2D(beds,p/size).r*1.15+40.+R.g*61.+7.*(fbm(vec3(p*.012,4.))-.5)*2.;
  float a=noise(vec3(y*.19,p.x*.004,1.)), b=noise(vec3(y*.55,p.x*.01,7.));
  vec3 c=mix(vec3(.30,.17,.12),vec3(.74,.62,.48),smoothstep(.25,.75,a));
  c=mix(c,vec3(.46,.20,.13),smoothstep(.62,.8,b)*.6);
  c=mix(c,vec3(.17,.14,.13),smoothstep(.68,.85,noise(vec3(y*.13,3.,p.x*.003)))*.7);
  c*=mix(vec3(.62,.60,.64),vec3(1.12,1.05,.98),R.g);
  return finish(c*light(p)*(1.-.35*smoothstep(.3,1.,p.y/size.y)),p,D,R,.25);
}
// Erstarrte Lava: dunkel und blockig, am Schildvulkan aus dünnen Lagen
vec3 lavaC(vec2 p,vec4 D,vec4 R){
  vec3 e=cells(vec3(p*.17,2.)+1.1*vec3(fbm(vec3(p*.07,3.)),fbm(vec3(p*.07,8.)),0.)+R.g*9.);
  vec3 c=mix(vec3(.085,.07,.065),vec3(.27,.20,.165),e.z*.6+.4*fbm(vec3(p*.2,1.)))*(.35+.75*smoothstep(0.,.22,e.y));
  float y=texture2D(beds,p/size).r+3.*fbm(vec3(p*.03,4.)), k=y*.24, id=floor(k), f=fract(k);
  vec3 s=mix(vec3(.13,.10,.09),vec3(.40,.27,.20),hash(vec3(id,floor(p.x*.012+hash(vec3(id,1.,2.))*9.),3.)))*(.55+.8*fbm(vec3(p*.22,2.)))*(.45+.75*smoothstep(0.,.28,f));
  c=mix(c,s,flows)*mix(.86,1.22,R.g);
  return finish(c*(.55+light(p)*.6),p,D,R,.75-.4*flows);
}
// Eis: hell, mit Spalten und leuchtender Kante
vec3 iceC(vec2 p,vec4 D,vec4 R){
  vec3 w=vec3(p*vec2(.05,.12),2.); float f=fbm(w+.8*fbm(w*2.)), cr=1.-smoothstep(0.,.09,cells(vec3(p*vec2(.075,.05),3.)).y);
  vec3 c=mix(vec3(.42,.62,.76),vec3(.93,.97,1.),f*1.15); c=mix(c,vec3(.13,.34,.52),cr*.6);
  return mix(c*(.80+.35*fbm(vec3(p*.3,1.))),vec3(1.05,1.12,1.18),R.a);
}
vec3 magmaC(vec2 p,vec4 D,vec4 R){ return magma(p,.46+.26*smoothstep(0.,26.,D.a))*1.05; }
// Dunkler Rand, damit sich der Schlot auch von der Magmakammer abhebt
vec3 conduitC(vec2 p,vec4 D,vec4 R){ return magma(p*1.4,.68)*1.05*mix(vec3(1.),vec3(.50,.26,.2),texture2D(topMask,p/size).b); }
`;

/** Funktion und Maske je Material. */
const MATERIALS = {
  magma: ['magmaC', 'H.r'],
  water: ['waterC', 'H.g'],
  strata: ['strataC', 'H.b'],
  lava: ['lavaC', 'H.a'],
  ice: ['iceC', 'T.r'],
  conduit: ['conduitC', 'T.g'],
};

/** Szene, die die Materialien in der Reihenfolge `order` (von hinten nach vorn) übereinanderlegt. */
export function crossSectionScene(order) {
  const layers = order.map((material) => {
    const [color, mask] = MATERIALS[material];
    return `  if(${mask}>0.) c=mix(c,${color}(p,D,R),${mask});`;
  });
  return `${ROCK}${HEAD}
vec3 scene(vec2 p){
  vec2 uv=p/size; vec4 R=texture2D(rockMask,uv),H=texture2D(hotMask,uv),T=texture2D(topMask,uv),D=texture2D(dists,uv);
  vec3 c=mix(dusk(p,size.y*.55),groundC(p,D,R),R.r);
${layers.join('\n')}
  return c;
}`;
}

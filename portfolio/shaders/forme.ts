// Shaders de la scène 3D du haut de page : une goutte de verre devant un ordinateur portable.
// Bruit simplex 3D : Ian McEwan / Ashima Arts (licence MIT), la fonction de bruit la plus répandue en GLSL.
const bruit = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const decor = /* glsl */ `
uniform vec3 uNuit; uniform vec3 uCuivre; uniform vec3 uLavande; uniform vec3 uClair;
// Décor imaginaire : un fond bleu nuit et des lumières douces (cuivre en bas à gauche, lavande en haut à droite, blanc au-dessus).
vec3 decor(vec3 d){
  // Fond : plus clair vers le haut, comme une pièce éclairée par un plafonnier.
  vec3 c = mix(uNuit * .75, uLavande * .3 + uClair * .05, smoothstep(-.6, 1., d.y));
  c += uCuivre  * pow(max(dot(d, normalize(vec3(-.75, -.35, .55))), 0.), 2.) * 1.9;
  c += uLavande * pow(max(dot(d, normalize(vec3(.8, .45, .4))), 0.), 2.4) * 1.5;
  c += uClair   * pow(max(dot(d, normalize(vec3(.1, .95, .3))), 0.), 7.) * 1.2;
  c += uClair   * pow(max(dot(d, normalize(vec3(-.5, .2, .85))), 0.), 40.) * 2.2;
  c += uClair   * pow(max(dot(d, normalize(vec3(.55, -.6, .58))), 0.), 60.) * 1.4;
  // Lumières placées derrière la forme : ce sont elles qu'on voit à travers le verre.
  c += uCuivre  * pow(max(dot(d, normalize(vec3(-.55, -.25, -.8))), 0.), 4.) * 1.05;
  c += uLavande * pow(max(dot(d, normalize(vec3(.6, .35, -.72))), 0.), 4.5) * .95;
  c += uClair   * pow(max(dot(d, normalize(vec3(.05, .7, -.7))), 0.), 14.) * .5;
  return c;
}
`

// ── La goutte ──
// uOndes : les quatre derniers clics. xyz = point touché sur la sphère, w = âge en secondes (négatif : aucune onde).
export const sommets = /* glsl */ `
uniform float uTemps; uniform float uForce; uniform vec3 uElan; uniform vec4 uOndes[4];
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying float vOnde;
${bruit}
float ondes(vec3 d){
  float s = 0.;
  for (int i = 0; i < 4; i++) {
    float age = uOndes[i].w;
    if (age < 0. || age > 3.) continue;
    float a = acos(clamp(dot(d, uOndes[i].xyz), -.9999, .9999));
    float front = a - age * 1.9;                                          // l'onde fait le tour de la goutte
    s += cos(front * 9.) * exp(-front * front * 7.) * exp(-age * 1.3) * .17;
    s -= exp(-a * a * 5.) * exp(-age * 7.) * .3;                          // creux sous le doigt, au moment du clic
  }
  return s;
}
float relief(vec3 d){
  float lent = snoise(d * .95 + vec3(0., uTemps * .16, uTemps * .11));
  float fin = snoise(d * 1.9 + vec3(uTemps * .18, 0., 0.)) * .12;
  return (lent + fin) * uForce;
}
vec3 place(vec3 d){
  vec3 p = d * (1. + relief(d) + ondes(d));
  // Étirement dans le sens du mouvement, comme une goutte qu'on tire.
  float v = length(uElan);
  if (v > .001) { vec3 s = uElan / v; float l = dot(p, s); p += s * l * v - (p - s * l) * v * .4; }
  return p;
}
void main(){
  vec3 d = normalize(position);
  vec3 ici = place(d);
  // Normale recalculée à partir de deux points voisins : l'éclairage suit la déformation.
  vec3 tangente = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.)));
  vec3 bitangente = cross(d, tangente);
  float e = .02;
  vec3 n = normalize(cross(place(normalize(d + tangente * e)) - ici, place(normalize(d + bitangente * e)) - ici));
  if (dot(n, d) < 0.) n = -n;
  vec4 monde = modelViewMatrix * vec4(ici, 1.);
  vNormale = normalize(normalMatrix * n);
  vVue = normalize(-monde.xyz);
  vRelief = relief(d);
  vOnde = ondes(d);
  gl_Position = projectionMatrix * monde;
}`

// Le verre dévie ce qu'il y a derrière : l'image de l'ordinateur (uFond) est relue avec un décalage,
// un peu différent pour le rouge, le vert et le bleu, comme dans un prisme.
export const fragments = /* glsl */ `
uniform sampler2D uFond; uniform vec2 uEcran; uniform vec3 uPage;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying float vOnde;
${decor}
void main(){
  vec3 n = normalize(vNormale);
  vec3 v = normalize(vVue);
  float fresnel = pow(1. - max(dot(n, v), 0.), 2.6);
  vec3 passe = vec3(
    decor(refract(-v, n, 1. / 1.40)).r,
    decor(refract(-v, n, 1. / 1.47)).g,
    decor(refract(-v, n, 1. / 1.55)).b);
  vec3 renvoie = decor(reflect(-v, n));
  vec3 verre = mix(passe, renvoie, .14 + .86 * fresnel);
  verre += mix(uLavande, uClair, .55) * pow(fresnel, 1.8) * .55;
  verre += uCuivre * smoothstep(.05, .3, vRelief) * .12;
  float opaque = clamp(.34 + fresnel * 1.1 + dot(verre, vec3(.33)) * .8, 0., 1.);
  vec3 couleur = mix(uPage, verre, opaque);

  vec2 ici = gl_FragCoord.xy / uEcran;
  vec2 ecart = -n.xy * vec2(uEcran.y / uEcran.x, 1.) * (.05 + .1 * (1. - n.z));
  vec4 r = texture2D(uFond, ici + ecart * .95), g = texture2D(uFond, ici + ecart), b = texture2D(uFond, ici + ecart * 1.06);
  vec3 derriere = vec3(r.r, g.g, b.b);
  float a = (r.a + g.a + b.a) / 3.;
  couleur = mix(couleur, derriere * .74 + verre * .3, a * (1. - fresnel) * .88);
  couleur += mix(uCuivre, uClair, .35) * max(vOnde, 0.) * 2.6;   // la crête de l'onde s'éclaire
  gl_FragColor = vec4(couleur, 1.);
}`

// ── L'ordinateur ──
export const sommetsObjet = /* glsl */ `
varying vec3 vNormale; varying vec3 vVue; varying vec2 vUv;
void main(){
  vec4 monde = modelViewMatrix * vec4(position, 1.);
  vNormale = normalize(normalMatrix * normal); vVue = normalize(-monde.xyz); vUv = uv;
  gl_Position = projectionMatrix * monde;
}`

// Coque en métal sombre : la même lumière que le verre s'y reflète. uTouches = 1 dessine le clavier et le pavé tactile.
export const metal = /* glsl */ `
uniform float uTouches;
varying vec3 vNormale; varying vec3 vVue; varying vec2 vUv;
${decor}
float carre(vec2 p, vec2 demi, float r){ vec2 q = abs(p) - demi + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float plein(float d){ float f = max(fwidth(d), .0005); return 1. - smoothstep(-f, f * .5, d); }
void main(){
  vec3 n = normalize(vNormale), v = normalize(vVue);
  float bord = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 c = vec3(.17, .19, .27) + decor(reflect(-v, n)) * ((uTouches > .5 ? .1 : .3) + .4 * bord);
  if (uTouches > .5) {
    vec2 p = vec2(vUv.x * 1.55, vUv.y);                         // même unité dans les deux sens
    vec2 k = vec2((vUv.x - .06) / .88 * 14., (vUv.y - .47) / .45 * 5.);
    float d = 1.;
    if (k.x > 0. && k.x < 14. && k.y > 0. && k.y < 5.) {
      vec2 f = fract(k) - .5;
      bool espace = k.y < 1. && k.x > 4. && k.x < 10.;           // barre d'espace
      if (espace) f.x = 0.;
      d = carre(f, vec2(.42, .4), .1);
    }
    c = mix(c, vec3(.045, .055, .09), plein(d));
    c = mix(c, c * .78, plein(carre(p - vec2(.775, .23), vec2(.27, .17), .02)));
  }
  gl_FragColor = vec4(c, 1.);
}`

// Écran : le site suivant s'ouvre en cercle à partir du clic.
export const ecran = /* glsl */ `
uniform sampler2D uAvant; uniform sampler2D uApres; uniform float uPasse; uniform vec2 uCentre; uniform float uJour;
varying vec3 vNormale; varying vec3 vVue; varying vec2 vUv;
${decor}
void main(){
  vec2 e = (vUv - uCentre) * vec2(1.6, 1.);
  float d = length(e), rayon = uPasse * 2.1;
  float lisiere = exp(-pow((d - rayon) * 9., 2.)) * step(.001, uPasse) * step(uPasse, .999);
  vec2 uv = clamp(vUv - e * lisiere * .12, 0., 1.);
  vec3 c = mix(texture2D(uAvant, uv).rgb, texture2D(uApres, uv).rgb, uPasse >= .999 ? 1. : 1. - smoothstep(rayon - .03, rayon, d));
  c += uCuivre * lisiere * .9;
  vec3 n = normalize(vNormale), v = normalize(vVue);
  c = c * uJour + decor(reflect(-v, n)) * .06;
  gl_FragColor = vec4(c, 1.);
}`

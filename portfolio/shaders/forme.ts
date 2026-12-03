// Shaders de la forme 3D du haut de page.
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

// Sommets : chaque point de la sphère est poussé le long de sa normale par deux couches de bruit.
export const sommets = /* glsl */ `
uniform float uTemps; uniform float uForce; uniform vec2 uSouris;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief;
${bruit}
float relief(vec3 p){
  float lent = snoise(p * .85 + vec3(0., uTemps * .14, uTemps * .1));
  float fin = snoise(p * 2.2 + vec3(uTemps * .2, 0., uSouris.x)) * .18;
  return (lent + fin) * uForce;
}
void main(){
  float d = relief(position);
  vec3 deplace = position + normal * d;
  // Normale recalculée à partir de deux points voisins, pour un éclairage juste sur la forme déformée.
  vec3 tangente = normalize(cross(normal, vec3(0., 1., 0.)) + vec3(.0001));
  vec3 bitangente = normalize(cross(normal, tangente));
  float e = .02;
  vec3 a = position + tangente * e; a += normalize(a) * relief(a);
  vec3 b = position + bitangente * e; b += normalize(b) * relief(b);
  vec3 n = normalize(cross(a - deplace, b - deplace));
  vec4 monde = modelViewMatrix * vec4(deplace, 1.);
  vNormale = normalize(normalMatrix * n);
  vVue = normalize(-monde.xyz);
  vRelief = d;
  gl_Position = projectionMatrix * monde;
}`

// Fragments : un verre irisé. La couleur glisse du bleu nuit au cuivre puis à la lavande selon l'angle de vue (effet Fresnel).
export const fragments = /* glsl */ `
uniform vec3 uNuit; uniform vec3 uCuivre; uniform vec3 uLavande; uniform vec3 uClair;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief;
void main(){
  vec3 n = normalize(vNormale);
  float fresnel = pow(1. - max(dot(n, vVue), 0.), 1.7);
  // Le cœur reste sombre ; les crêtes prennent le cuivre ; les bords tournent à la lavande.
  float bande = smoothstep(-.25, .35, vRelief + n.y * .3);
  vec3 coeur = mix(uNuit, uCuivre, bande * .55);
  vec3 bord = mix(uCuivre, uLavande, smoothstep(.05, .75, fresnel + n.x * .35 - n.y * .2));
  vec3 couleur = mix(coeur, bord, smoothstep(.0, .85, fresnel));
  couleur += uLavande * pow(fresnel, 3.) * .55;
  // Deux reflets de lumière, comme sur du verre poli.
  vec3 lumiere = normalize(vec3(.6, .8, .7));
  float reflet = pow(max(dot(reflect(-lumiere, n), vVue), 0.), 42.);
  float reflet2 = pow(max(dot(reflect(-normalize(vec3(-.7, -.3, .6)), n), vVue), 0.), 18.) * .35;
  couleur += uClair * (reflet + reflet2);
  gl_FragColor = vec4(couleur, 1.);
}`

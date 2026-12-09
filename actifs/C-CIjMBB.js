import{d as D,u as ee,o as U,l as Z,b as de,c as x,e as _,f as e,m as Me,t as u,h as o,r as S,_ as X,p as ne,q as oe,s as Te,v as ze,x as Ce,y as ie,z as qe,A as Ie,B as ce,C as Be,D as Ee,a as se,E as Le,F as $e,G as re,H as Pe,k,I as Q,J as O,g as R,K as ke,L as je,j as Se,M as ue}from"./B59RDFwO.js";import{o as Ve,e as Fe,u as Re,c as De,_ as Ae}from"./CEewyI4F.js";import{u as Ne}from"./Vzk75yk_.js";const He={class:"ouverture","aria-hidden":"true"},we="M34 13h14a2 2 0 0 1 2 2v45a14 14 0 0 1-14 14h-3a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1a2 2 0 0 0 2-2V15a2 2 0 0 1 2-2z",be="16 -1 90 90",Oe=D({__name:"Ouverture",setup(f){const{t:s}=ee(),c=S(null),r=S(null);let v=null;const d=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${be}'><path d='${we}'/><rect x='54' y='13' width='14' height='61' rx='2'/></svg>`)}")`,m=()=>{v?.kill(),v=null,document.documentElement.classList.remove("ouv");const{$lenis:h,$ScrollTrigger:t}=Z();h?.start(),t.refresh()};return U(()=>{if(!document.documentElement.classList.contains("ouv"))return;try{sessionStorage.setItem("ouverture-jl","1")}catch{}const{$gsap:h,$lenis:t}=Z();t?.stop(),window.scrollTo(0,0);const i=.4*Math.min(window.innerWidth,window.innerHeight),y=[...r.value?.children||[]];v=h.timeline({onComplete:m}).to(y,{strokeDashoffset:0,duration:.65,ease:"power1.inOut",stagger:.2},.1).set(c.value,{"--s":i+"px"},1).to(r.value,{opacity:0,duration:.25},1).to(c.value,{"--s":i*120+"px",duration:1.3,ease:"power3.inOut"},1.3)}),de(()=>{v&&m()}),(h,t)=>(x(),_("div",He,[e("div",{ref_key:"fond",ref:c,class:"fond",style:Me({"--masque":d})},null,4),(x(),_("svg",{ref_key:"dessin",ref:r,class:"trait",viewBox:be},[e("path",{pathLength:"1",d:we}),t[0]||(t[0]=e("rect",{pathLength:"1",x:"54",y:"13",width:"14",height:"61",rx:"2"},null,-1))],512)),e("button",{type:"button",class:"passer","aria-hidden":"false",onClick:m},u(o(s)("Passer","Skip")),1)]))}}),We=X(Oe,[["__scopeId","data-v-a7b5c4a0"]]),Ue=Symbol.for("nuxt:client-only"),te="<div></div>",Xe=D({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(f,{slots:s,attrs:c}){const r=ze(!1);U(()=>{r.value=!0});const v=Ce();return v&&(v._nuxtClientOnly=!0),Ie(Ue,!0),()=>{if(r.value){const t=s.default?.();return t&&t.length===1?[ne(t[0],c)]:t}const d=s.fallback||s.placeholder;if(d)return oe(d);const m=f.fallback||f.placeholder||"",h=Te(f.fallbackTag||f.placeholderTag,"span");return _(h,c,m)}}}),ae=new WeakMap;function Ye(f){if(ae.has(f))return ae.get(f);const s={...f};return s.render?s.render=(c,r,v,d,m,h)=>{if(d.mounted$??c.mounted$){const t=f.render?.bind(c)(c,r,v,d,m,h);return t.children===null||typeof t.children=="string"?ne(t):oe(t)}return ie(c._.vnode.el,te)}:s.template&&=`
      <template v-if="mounted$">${f.template}</template>
      <template v-else>${te}</template>
    `,s.setup=(c,r)=>{const v=Z(),d=ze(v.isHydrating===!1),m=Ce();if(v.isHydrating){const t={...m.attrs},i=Je(m);for(const y in t)delete m.attrs[y];U(()=>{Object.assign(m.attrs,t),m.vnode.dirs=i})}U(()=>{d.value=!0});const h=f.setup?.(c,r)||{};return qe(h)?Promise.resolve(h).then(t=>typeof t!="function"?(t||={},t.mounted$=d,t):(...i)=>{if(d.value||!v.isHydrating){const y=t(...i);return y.children===null||typeof y.children=="string"?ne(y):oe(y)}return ie(m?.vnode.el,te)}):typeof h=="function"?(...t)=>{if(d.value){const i=h(...t),y=s.inheritAttrs!==!1?r.attrs:void 0;return i.children===null||typeof i.children=="string"?ne(i,y):oe(i,y)}return ie(m?.vnode.el,te)}:Object.assign(h,{mounted$:d})},ae.set(f,s),s}function Je(f){if(!f||!f.vnode.dirs)return null;const s=f.vnode.dirs;return f.vnode.dirs=null,s}const Ge=`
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
}`,le={l:1.12,h:.7,e:.045},Ke=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${Ge}
float relief(vec3 p){
  float lent = snoise(p * .85 + vec3(0., uTemps * .14, uTemps * .1));
  float fin = snoise(p * 2.2 + vec3(uTemps * .2, 0., uSouris.x)) * .18;
  return (lent + fin) * uForce;
}
vec3 surBoite(vec3 d){
  vec3 q = abs(d) / uBoite;
  return d / max(q.x, max(q.y, q.z));
}
vec3 place(vec3 p){
  vec3 d = normalize(p);
  vec3 goutte = p + d * relief(p);
  return mix(goutte, surBoite(d), uMorph);
}
void main(){
  vec3 ici = place(position);
  // Normale recalculée à partir de deux points voisins : l'éclairage reste juste pendant toute la transformation.
  vec3 tangente = normalize(cross(normal, vec3(0., 1., 0.)) + vec3(.0001));
  vec3 bitangente = normalize(cross(normal, tangente));
  float e = .015;
  vec3 a = place(normalize(position + tangente * e) * length(position));
  vec3 b = place(normalize(position + bitangente * e) * length(position));
  vec3 n = normalize(cross(a - ici, b - ici));
  if (dot(n, normalize(ici)) < 0.) n = -n;
  vec4 monde = modelViewMatrix * vec4(ici, 1.);
  vNormale = normalize(normalMatrix * n);
  vVue = normalize(-monde.xyz);
  vRelief = relief(position);
  vBoite = surBoite(normalize(position));
  gl_Position = projectionMatrix * monde;
}`,Qe=`
uniform vec3 uNuit; uniform vec3 uCuivre; uniform vec3 uLavande; uniform vec3 uClair; uniform vec3 uSurface;
uniform float uMorph; uniform vec3 uBoite; uniform sampler2D uSite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;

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
// Distance à un rectangle aux coins arrondis (pour découper la fenêtre).
float rectangle(vec2 p, vec2 demi, float rayon){
  vec2 q = abs(p) - demi + rayon;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rayon;
}
void main(){
  vec3 n = normalize(vNormale);
  vec3 v = normalize(vVue);
  float fresnel = pow(1. - max(dot(n, v), 0.), 2.6);

  // ── Le verre ──
  // Réfraction avec dispersion : rouge, vert et bleu sont déviés un peu différemment, comme dans un prisme.
  vec3 passe = vec3(
    decor(refract(-v, n, 1. / 1.40)).r,
    decor(refract(-v, n, 1. / 1.47)).g,
    decor(refract(-v, n, 1. / 1.55)).b);
  vec3 renvoie = decor(reflect(-v, n));
  // De face, on voit à travers le verre ; sur les bords, il devient miroir (loi de Fresnel).
  vec3 verre = mix(passe, renvoie, .14 + .86 * fresnel);
  verre += mix(uLavande, uClair, .55) * pow(fresnel, 1.8) * .55;   // liseré clair sur le contour
  verre += uCuivre * smoothstep(.05, .45, vRelief) * .1;
  float alphaVerre = clamp(.34 + fresnel * 1.1 + dot(verre, vec3(.33)) * .8, 0., 1.);

  // ── L'écran (face avant de la fenêtre) ──
  vec2 uv = vBoite.xy / uBoite.xy * .5 + .5;
  float face = step(uBoite.z * .5, vBoite.z);
  float barre = step(.915, uv.y);                         // bandeau du navigateur, en haut
  vec3 page = texture2D(uSite, vec2(uv.x, uv.y / .915)).rgb;
  vec3 bandeau = uSurface;
  for (int i = 0; i < 3; i++) {                           // les trois pastilles du navigateur
    float d = length((uv - vec2(.035 + float(i) * .03, .958)) * vec2(uBoite.x / uBoite.y, 1.));
    bandeau = mix(bandeau, i == 0 ? uCuivre : (i == 1 ? uClair * .7 : uLavande), 1. - smoothstep(.011, .014, d));
  }
  vec3 ecran = mix(page, bandeau, barre) + renvoie * fresnel * .25;
  vec3 tranche = uSurface * 1.4 + renvoie * .25;           // les côtés de la fenêtre
  vec3 fenetre = mix(tranche, ecran, face);

  // ── Mélange goutte → fenêtre ──
  float m = smoothstep(.35, .95, uMorph);
  vec3 couleur = mix(verre, fenetre, m);
  float alpha = mix(alphaVerre, 1., m);
  // Coins arrondis : on efface ce qui dépasse du rectangle arrondi.
  float coins = 1. - smoothstep(-.004, .004, rectangle(vBoite.xy, uBoite.xy, .09));
  alpha *= mix(1., coins, smoothstep(.6, 1., uMorph));
  gl_FragColor = vec4(couleur * alpha, alpha);
}`,Ze=D({__name:"Forme.client",emits:["site","prete"],setup(f,{emit:s}){const c=s,r=ce("sur-forme",()=>!1),v=ce("forme-touchee",()=>!1),d=S(null),m=!window.__sans3d;let h=()=>{};return U(async()=>{if(!m)return;const t=document.documentElement;t.classList.contains("ouv")&&await new Promise(n=>{const w=new MutationObserver(()=>{t.classList.contains("ouv")||(w.disconnect(),n())});w.observe(t,{attributes:!0,attributeFilter:["class"]})}),await new Promise(n=>"requestIdleCallback"in window?Be(()=>n(),{timeout:1500}):setTimeout(n,300));const i=await Ee(()=>import("./hJOSy1iD.js"),[],import.meta.url),y=se(),j=Le().app.baseURL,$=d.value;let b;try{b=new i.WebGLRenderer({canvas:$,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}b.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const A=new i.Scene,C=new i.PerspectiveCamera(35,1,.1,50);C.position.z=5.2;const M=$e.filter(n=>n.image).slice(0,8),T=new i.TextureLoader,q=new Map,Y=n=>{if(!q.has(n)){const w=T.load(j+M[n].image);w.minFilter=i.LinearFilter,w.generateMipmaps=!1,q.set(n,w)}return q.get(n)};let I=0,a=0;const p={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new i.Vector2},uBoite:{value:new i.Vector3(le.l,le.h,le.e)},uSite:{value:Y(0)},uNuit:{value:new i.Color("#232c56")},uSurface:{value:new i.Color("#192236")},uCuivre:{value:new i.Color("#c27a5b")},uLavande:{value:new i.Color("#8994e4")},uClair:{value:new i.Color("#f3eee5")}},g=new i.Mesh(new i.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new i.ShaderMaterial({vertexShader:Ke,fragmentShader:Qe,uniforms:p,transparent:!0,premultipliedAlpha:!0}));A.add(g);let l=!0;const z=()=>{const{clientWidth:n,clientHeight:w}=$.parentElement;b.setSize(n,w,!1),C.aspect=n/w,C.updateProjectionMatrix(),l=n>900,g.position.x=l?1.5:0,g.scale.setScalar(l?.92:.62)};z(),window.addEventListener("resize",z);const L=new i.Vector2,J=new i.Vector2,E=new i.Vector3;let P=!1;const N=(n,w)=>{const H=$.getBoundingClientRect();E.copy(g.position).project(C);const F=H.left+(E.x*.5+.5)*H.width,W=H.top+(-E.y*.5+.5)*H.height;return Math.hypot(n-F,w-W)<H.height*(l?.38:.3)},V=n=>{n!==P&&(P=n,n?(a=I,p.uSite.value=Y(I),c("site",{titre:M[I].title,slug:M[I].slug}),I=(I+1)%M.length,Y(I)):c("site",null))};let B=[];const G=n=>{if(n&&!v.value){v.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}n&&(B.forEach(clearTimeout),B=[]),V(n)},K=n=>{if(J.set(n.clientX/window.innerWidth-.5,n.clientY/window.innerHeight-.5),n.pointerType!=="mouse")return;const w=N(n.clientX,n.clientY);r.value=w,(w||!B.length)&&G(w)},ve=n=>{n.pointerType!=="mouse"&&N(n.clientX,n.clientY)&&G(!P)},pe=n=>{n.pointerType!=="mouse"||n.button!==0||!P||!N(n.clientX,n.clientY)||n.target.closest("a, button, input, textarea")||(r.value=!1,Pe("/projets/"+M[a].slug))};window.addEventListener("pointermove",K),window.addEventListener("pointerdown",ve),window.addEventListener("click",pe);let me=!0;const fe=new IntersectionObserver(([n])=>{me=n.isIntersecting});fe.observe($);const he=performance.now();let _e=0,ge=he;const xe=()=>{if(_e=requestAnimationFrame(xe),!me||document.hidden)return;const n=performance.now(),w=(n-he)/1e3,H=Math.min((n-ge)/1e3,.1);ge=n,L.lerp(J,.05);const F=p;F.uTemps.value=w,F.uSouris.value.copy(L),F.uMorph.value+=((P?1:0)-F.uMorph.value)*(1-Math.exp(-H*5.5));const W=F.uMorph.value,ye=Math.min(window.scrollY/window.innerHeight,1);F.uForce.value=.26+ye*.3+Math.hypot(L.x,L.y)*.16,g.rotation.set((L.y*.6+w*.05)*(1-W)+L.y*.35*W,(L.x*.8+w*.08)*(1-W)+(L.x*.5-.18)*W,0),g.position.y=ye*1.1+(l?0:.95),b.render(A,C)};if(y?b.render(A,C):xe(),$.classList.add("pret"),!y){c("prete");try{v.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}v.value||P||(B=[setTimeout(()=>V(!0),1400),setTimeout(()=>{B=[],V(!1)},3e3)])}h=()=>{cancelAnimationFrame(_e),fe.disconnect(),window.removeEventListener("resize",z),window.removeEventListener("pointermove",K),window.removeEventListener("pointerdown",ve),window.removeEventListener("click",pe),B.forEach(clearTimeout),r.value=!1,q.forEach(n=>n.dispose()),g.geometry.dispose(),g.material.dispose(),b.dispose()}}),de(()=>h()),(t,i)=>m?(x(),_("canvas",{key:0,ref_key:"toile",ref:d,class:"forme","aria-hidden":"true"},null,512)):re("",!0)}}),et=X(Ze,[["__scopeId","data-v-8f94a5fd"]]),tt=Ye(et),nt={id:"haut",class:"accroche enveloppe"},ot={class:"accroche-fond"},st={key:1,class:"invite"},rt={class:"souris"},it={class:"doigt"},at={class:"etiquette accroche-repere"},lt={class:"titre accroche-titre"},ct={class:"accroche-bas"},ut={href:"#projets",class:"etiquette defiler"},dt=D({__name:"Accroche",setup(f){const{t:s,langue:c}=ee(),r=S(null),v=S(!1),d=ce("forme-touchee",()=>!1),m=Se(()=>v.value&&!d.value&&!r.value);return(h,t)=>{const i=tt,y=Xe,j=ke;return x(),_("section",nt,[e("div",ot,[k(y,null,{default:Q(()=>[k(i,{onSite:t[0]||(t[0]=$=>r.value=$),onPrete:t[1]||(t[1]=$=>v.value=!0)})]),_:1})]),e("p",{class:je(["etiquette accroche-site",{visible:o(r)||o(m)}]),"aria-hidden":"true"},[o(r)?(x(),_(O,{key:0},[R(u(o(s)("Idée devenue site","Idea turned website"))+" : ",1),k(j,{to:"/projets/"+o(r).slug,tabindex:"-1"},{default:Q(()=>[e("b",null,u(o(r).titre),1)]),_:1},8,["to"])],64)):o(m)?(x(),_("b",st,[e("span",rt,u(o(s)("Survole la forme","Hover the shape")),1),e("span",it,u(o(s)("Touche la forme","Tap the shape")),1)])):re("",!0)],2),e("h1",at,u(o(s)("Développeur web freelance à Abidjan","Freelance web developer in Abidjan")),1),e("p",lt,[o(c)==="fr"?(x(),_(O,{key:0},[t[2]||(t[2]=R("Je transforme des idées en produits ",-1)),t[3]||(t[3]=e("em",null,"vivants.",-1))],64)):(x(),_(O,{key:1},[t[4]||(t[4]=R("I turn ideas into ",-1)),t[5]||(t[5]=e("em",null,"living",-1)),t[6]||(t[6]=R(" products.",-1))],64))]),e("div",ct,[e("p",null,u(o(s)("Je conçois, je développe et je mets en ligne des sites et des applications web pour les entreprises de Côte d’Ivoire et d’ailleurs, du premier pixel au dernier serveur.","I design, build and ship websites and web apps for companies in Côte d’Ivoire and beyond, from the first pixel to the last server.")),1),e("a",ut,u(o(s)("Voir les projets","See the work")),1)])])}}}),vt=X(dt,[["__scopeId","data-v-fb0414c9"]]),pt=["aria-label"],mt={class:"tete-galerie enveloppe"},ft={class:"etiquette repere"},ht={class:"titre grand"},_t={class:"intro"},gt={class:"commandes"},xt={class:"etiquette compte","aria-live":"polite"},yt=["aria-label","disabled"],wt=["aria-label","disabled"],bt=["aria-label"],zt=["src","alt","loading"],Ct={class:"legende"},Lt={class:"nom"},$t=["href"],kt={class:"tech"},jt={class:"jauge","aria-hidden":"true"},St={class:"enveloppe tous"},Mt={class:"etiquette"},Tt=D({__name:"ListeProjets",setup(f){const s=Ve($e),c=s.filter(a=>Fe.includes(a.slug)),{t:r,langue:v}=ee(),{alt:d}=Re(),m=Le().app.baseURL,h=a=>De(a.slug)[0]||a.image||null,t=a=>v.value==="en"&&a.descriptionEn?a.descriptionEn:a.description,i=S(null),y=S(null),j=S(null),$=S(null),b=S(0),A=S(!1);let C=null,M=null;const T=()=>{const a=j.value;if(!a)return;const p=[...a.children],g=window.innerWidth/2,l=se();let z=0,L=1/0;p.forEach((E,P)=>{const N=E.getBoundingClientRect(),V=(N.left+N.width/2-g)/N.width,B=Math.min(1,Math.abs(V));if(Math.abs(V)<L&&(L=Math.abs(V),z=P),!l){E.style.transform=`scale(${1-B*.07})`;const K=E.querySelector("img");K&&(K.style.transform=`translateX(${(-V*4).toFixed(2)}%)`)}const G=E.querySelector(".voile");G&&(G.style.opacity=(B*.55).toFixed(3))});const J=C?C.progress():a.scrollLeft/Math.max(1,a.scrollWidth-a.clientWidth);C&&(z=Math.round(J*(p.length-1))),$.value&&($.value.style.transform=`scaleX(${Math.max(.02,J)})`),b.value=z},q=a=>{const p=c.length;a=Math.max(0,Math.min(p-1,a));const{$lenis:g}=Z(),l=C?.scrollTrigger;if(l){const z=l.start+(l.end-l.start)*(a/(p-1));g?g.scrollTo(z,{duration:1}):window.scrollTo({top:z,behavior:se()?"auto":"smooth"})}else if(j.value){const z=j.value.children[a],L=j.value.children[0];j.value.scrollTo({left:z.offsetLeft-L.offsetLeft,behavior:se()?"auto":"smooth"})}},Y=a=>{a.key==="ArrowRight"&&(a.preventDefault(),q(b.value+1)),a.key==="ArrowLeft"&&(a.preventDefault(),q(b.value-1))},I=()=>{C||requestAnimationFrame(T)};return U(()=>{const{$gsap:a}=Z();M=a.matchMedia(),M.add("(min-width: 901px)",()=>{const p=j.value;A.value=!0;const g=()=>Math.max(0,p.scrollWidth-window.innerWidth);return C=a.to(p,{x:()=>-g(),ease:"none",scrollTrigger:{trigger:i.value,pin:y.value,start:"top top",end:()=>"+="+g(),scrub:.5,invalidateOnRefresh:!0,snap:{snapTo:1/(c.length-1),inertia:!1,duration:{min:.2,max:.5},delay:.08},onRefresh:T}}),a.ticker.add(T),T(),()=>{a.ticker.remove(T),C=null,A.value=!1,p.style.transform=""}}),M.add("(max-width: 900px)",()=>{T()}),window.addEventListener("resize",T)}),de(()=>{M?.revert(),window.removeEventListener("resize",T)}),(a,p)=>{const g=ke;return x(),_(O,null,[e("section",{id:"projets",ref_key:"section",ref:i,class:"galerie","aria-label":o(r)("Projets choisis","Selected work"),"aria-roledescription":"carrousel",onKeydown:Y},[e("div",{ref_key:"scene",ref:y,class:"scene"},[e("div",mt,[e("div",null,[e("p",ft,u(o(r)("Projets choisis","Selected work")),1),e("h2",ht,[R(u(o(r)("Des projets qui vivent en","Projects that live in"))+" ",1),p[2]||(p[2]=e("em",null,"production.",-1))]),e("p",_t,u(o(r)("Sites, applications et jeux développés pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom ou FeexPay. Chaque projet est en ligne : ouvrez-le pour voir le site.","Websites, apps and games built for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom or FeexPay. Every project is live: open it to see the site.")),1)]),e("div",gt,[e("span",xt,u(o(b)+1)+" "+u(o(r)("sur","of"))+" "+u(o(c).length),1),e("button",{class:"fleche",type:"button","aria-label":o(r)("Projet précédent","Previous project"),disabled:o(b)===0,onClick:p[0]||(p[0]=l=>q(o(b)-1))},[...p[3]||(p[3]=[e("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},[e("path",{d:"M15 5l-7 7 7 7"})],-1)])],8,yt),e("button",{class:"fleche",type:"button","aria-label":o(r)("Projet suivant","Next project"),disabled:o(b)===o(c).length-1,onClick:p[1]||(p[1]=l=>q(o(b)+1))},[...p[4]||(p[4]=[e("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},[e("path",{d:"M9 5l7 7-7 7"})],-1)])],8,wt)])]),e("div",{ref_key:"piste",ref:j,class:je(["piste",{natif:!o(A)}]),onScrollPassive:I},[(x(!0),_(O,null,ue(o(c),(l,z)=>(x(),_("article",{key:l.id,class:"carte","aria-label":`${z+1} ${o(r)("sur","of")} ${o(c).length} : ${l.title}`},[k(g,{to:"/projets/"+l.slug,class:"capture",tabindex:"-1"},{default:Q(()=>[h(l)?(x(),_("img",{key:0,src:o(m)+h(l),alt:o(d)(l.title),width:"1600",height:"1000",loading:z<2?"eager":"lazy",decoding:"async"},null,8,zt)):re("",!0),p[5]||(p[5]=e("span",{class:"voile"},null,-1))]),_:2},1032,["to"]),e("div",Ct,[e("h3",Lt,[k(g,{to:"/projets/"+l.slug},{default:Q(()=>[R(u(l.title),1)]),_:2},1032,["to"])]),l.url?(x(),_("a",{key:0,class:"lien",href:l.url,target:"_blank",rel:"noopener"},u(o(r)("Voir le site","Visit the site")),9,$t)):re("",!0),e("p",null,u(t(l)),1),e("p",kt,u(l.technologies.slice(0,3).join(", ")),1)])],8,bt))),128))],34),e("div",jt,[e("i",{ref_key:"jauge",ref:$},null,512)])],512)],40,pt),e("div",St,[e("details",null,[e("summary",Mt,u(o(r)("Voir les","See all"))+" "+u(o(s).length)+" "+u(o(r)("projets","projects")),1),e("ul",null,[(x(!0),_(O,null,ue(o(s),l=>(x(),_("li",{key:l.id},[k(g,{to:"/projets/"+l.slug},{default:Q(()=>[R(u(l.title),1)]),_:2},1032,["to"])]))),128))])])])],64)}}}),qt=X(Tt,[["__scopeId","data-v-312f2026"]]),It={id:"services",class:"section enveloppe"},Bt={class:"etiquette repere"},Et={class:"titre grand"},Pt={class:"grille"},Vt={class:"titre"},Ft={class:"etiquette"},Rt=D({__name:"Services",setup(f){const{t:s}=ee(),c=Se(()=>[{nom:s("Sites et applications web","Websites and web apps"),texte:s("Sites d’entreprise, applications métier (RH, CRM terrain), jeux et applications mobiles, avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en ligne.","Company websites, business apps (HR, field CRM), games and mobile apps, with Vue, Nuxt, Laravel and PHP. From prototype to launch."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:s("Design d’interface (UI/UX)","Interface design (UI/UX)"),texte:s("Maquettes Figma et design systems, puis intégration fidèle au pixel près. Vous voyez le site avant qu’il soit codé.","Figma mockups and design systems, then pixel-faithful integration. You see the site before it is coded."),outils:"Figma · Adobe XD · UI/UX"},{nom:s("Hébergement et maintenance","Hosting and maintenance"),texte:s("Mise en ligne, déploiement continu, sécurité et suivi des serveurs Linux, aussi après la livraison.","Launch, continuous deployment, security and Linux server monitoring, after delivery too."),outils:"Docker · GitLab CI/CD · Linux"}]);return(r,v)=>(x(),_("section",It,[e("p",Bt,u(o(s)("Services de développement web","Web development services")),1),e("h2",Et,[R(u(o(s)("Du premier pixel au dernier","From first pixel to last"))+" ",1),e("em",null,u(o(s)("serveur.","server.")),1)]),e("div",Pt,[(x(!0),_(O,null,ue(o(c),d=>(x(),_("article",{key:d.nom,class:"service"},[e("h3",Vt,u(d.nom),1),e("p",null,u(d.texte),1),e("p",Ft,u(d.outils),1)]))),128))])]))}}),Dt=X(Rt,[["__scopeId","data-v-e1a5ba67"]]),At=["aria-label"],Nt={class:"blog-haut"},Ht={class:"blog-texte titre"},Ot={class:"blog-lien titre",href:"https://houedanou.com",target:"_blank",rel:"noopener"},Wt=D({__name:"Blog",setup(f){const{t:s}=ee();return(c,r)=>(x(),_("aside",{id:"blog",class:"section enveloppe blog","aria-label":o(s)("Blog","Blog")},[e("div",Nt,[r[0]||(r[0]=e("p",{class:"etiquette repere"},"Blog",-1)),e("p",Ht,u(o(s)("J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.","I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.")),1)]),e("a",Ot,[e("span",null,u(o(s)("Lire mon blog","Read my blog")),1),r[1]||(r[1]=e("span",{class:"blog-fleche","aria-hidden":"true"},"↗",-1))])],8,At))}}),Ut=X(Wt,[["__scopeId","data-v-7396d303"]]),Gt=D({__name:"index",setup(f){return Ne({link:[{rel:"canonical",href:"https://portfolio.houedanou.com/"}]}),(s,c)=>{const r=We,v=vt,d=qt,m=Dt,h=Ut,t=Ae;return x(),_("main",null,[k(r),k(v),k(d),k(m),k(h),k(t)])}}});export{Gt as default};

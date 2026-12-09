import{d as B,o as N,l as X,m as U,s as Le,e as f,p as xe,q as ge,v as Z,x as ye,y as Se,z as $e,A as ne,B as ke,C as je,a as qe,D as we,E as be,b as Te,c as m,F as se,r as A,G as Ie,_ as H,u as Y,f as r,k as z,H as oe,h as o,I,g as T,t as d,J as ze,K as W,j as Ce,w as Be,L as re,M as Me,N as Fe,O as Pe}from"./CdR1_5my.js";import{o as Ve,u as Ee,c as De,_ as Re}from"./C2MlV14E.js";import{u as Ne}from"./Vclxa6QT.js";const Ae=Symbol.for("nuxt:client-only"),O="<div></div>",He=B({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(c,{slots:n,attrs:u}){const i=xe(!1);N(()=>{i.value=!0});const v=ge();return v&&(v._nuxtClientOnly=!0),$e(Ae,!0),()=>{if(i.value){const e=n.default?.();return e&&e.length===1?[X(e[0],u)]:e}const a=n.fallback||n.placeholder;if(a)return U(a);const s=c.fallback||c.placeholder||"",_=Le(c.fallbackTag||c.placeholderTag,"span");return f(_,u,s)}}}),ee=new WeakMap;function Oe(c){if(ee.has(c))return ee.get(c);const n={...c};return n.render?n.render=(u,i,v,a,s,_)=>{if(a.mounted$??u.mounted$){const e=c.render?.bind(u)(u,i,v,a,s,_);return e.children===null||typeof e.children=="string"?X(e):U(e)}return Z(u._.vnode.el,O)}:n.template&&=`
      <template v-if="mounted$">${c.template}</template>
      <template v-else>${O}</template>
    `,n.setup=(u,i)=>{const v=ye(),a=xe(v.isHydrating===!1),s=ge();if(v.isHydrating){const e={...s.attrs},h=Xe(s);for(const x in e)delete s.attrs[x];N(()=>{Object.assign(s.attrs,e),s.vnode.dirs=h})}N(()=>{a.value=!0});const _=c.setup?.(u,i)||{};return Se(_)?Promise.resolve(_).then(e=>typeof e!="function"?(e||={},e.mounted$=a,e):(...h)=>{if(a.value||!v.isHydrating){const x=e(...h);return x.children===null||typeof x.children=="string"?X(x):U(x)}return Z(s?.vnode.el,O)}):typeof _=="function"?(...e)=>{if(a.value){const h=_(...e),x=n.inheritAttrs!==!1?i.attrs:void 0;return h.children===null||typeof h.children=="string"?X(h,x):U(h,x)}return Z(s?.vnode.el,O)}:Object.assign(_,{mounted$:a})},ee.set(c,n),n}function Xe(c){if(!c||!c.vnode.dirs)return null;const n=c.vnode.dirs;return c.vnode.dirs=null,n}const Ue=`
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
}`,te={l:1.12,h:.7,e:.045},We=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${Ue}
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
}`,Ye=`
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
}`,Ge=B({__name:"Forme.client",emits:["site","prete"],setup(c,{emit:n}){const u=n,i=ne("sur-forme",()=>!1),v=ne("forme-touchee",()=>!1),a=A(null),s=!window.__sans3d;let _=()=>{};return N(async()=>{if(!s)return;await new Promise(t=>"requestIdleCallback"in window?ke(()=>t(),{timeout:1500}):setTimeout(t,300));const e=await je(()=>import("./hJOSy1iD.js"),[],import.meta.url),h=qe(),x=we().app.baseURL,w=a.value;let y;try{y=new e.WebGLRenderer({canvas:w,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}y.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const E=new e.Scene,C=new e.PerspectiveCamera(35,1,.1,50);C.position.z=5.2;const l=be.filter(t=>t.image).slice(0,8),L=new e.TextureLoader,M=new Map,D=t=>{if(!M.has(t)){const g=L.load(x+l[t].image);g.minFilter=e.LinearFilter,g.generateMipmaps=!1,M.set(t,g)}return M.get(t)};let p=0,b=0;const j={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new e.Vector2},uBoite:{value:new e.Vector3(te.l,te.h,te.e)},uSite:{value:D(0)},uNuit:{value:new e.Color("#232c56")},uSurface:{value:new e.Color("#192236")},uCuivre:{value:new e.Color("#c27a5b")},uLavande:{value:new e.Color("#8994e4")},uClair:{value:new e.Color("#f3eee5")}},S=new e.Mesh(new e.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new e.ShaderMaterial({vertexShader:We,fragmentShader:Ye,uniforms:j,transparent:!0,premultipliedAlpha:!0}));E.add(S);let R=!0;const G=()=>{const{clientWidth:t,clientHeight:g}=w.parentElement;y.setSize(t,g,!1),C.aspect=t/g,C.updateProjectionMatrix(),R=t>900,S.position.x=R?1.5:0,S.scale.setScalar(R?.92:.62)};G(),window.addEventListener("resize",G);const $=new e.Vector2,ie=new e.Vector2,J=new e.Vector3;let F=!1;const K=(t,g)=>{const q=w.getBoundingClientRect();J.copy(S.position).project(C);const k=q.left+(J.x*.5+.5)*q.width,V=q.top+(-J.y*.5+.5)*q.height;return Math.hypot(t-k,g-V)<q.height*(R?.38:.3)},Q=t=>{t!==F&&(F=t,t?(b=p,j.uSite.value=D(p),u("site",{titre:l[p].title,slug:l[p].slug}),p=(p+1)%l.length,D(p)):u("site",null))};let P=[];const ae=t=>{if(t&&!v.value){v.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}t&&(P.forEach(clearTimeout),P=[]),Q(t)},le=t=>{if(ie.set(t.clientX/window.innerWidth-.5,t.clientY/window.innerHeight-.5),t.pointerType!=="mouse")return;const g=K(t.clientX,t.clientY);i.value=g,(g||!P.length)&&ae(g)},ce=t=>{t.pointerType!=="mouse"&&K(t.clientX,t.clientY)&&ae(!F)},ue=t=>{t.pointerType!=="mouse"||t.button!==0||!F||!K(t.clientX,t.clientY)||t.target.closest("a, button, input, textarea")||(i.value=!1,Ie("/projets/"+l[b].slug))};window.addEventListener("pointermove",le),window.addEventListener("pointerdown",ce),window.addEventListener("click",ue);let de=!0;const ve=new IntersectionObserver(([t])=>{de=t.isIntersecting});ve.observe(w);const pe=performance.now();let me=0,fe=pe;const _e=()=>{if(me=requestAnimationFrame(_e),!de||document.hidden)return;const t=performance.now(),g=(t-pe)/1e3,q=Math.min((t-fe)/1e3,.1);fe=t,$.lerp(ie,.05);const k=j;k.uTemps.value=g,k.uSouris.value.copy($),k.uMorph.value+=((F?1:0)-k.uMorph.value)*(1-Math.exp(-q*5.5));const V=k.uMorph.value,he=Math.min(window.scrollY/window.innerHeight,1);k.uForce.value=.26+he*.3+Math.hypot($.x,$.y)*.16,S.rotation.set(($.y*.6+g*.05)*(1-V)+$.y*.35*V,($.x*.8+g*.08)*(1-V)+($.x*.5-.18)*V,0),S.position.y=he*1.1+(R?0:.95),y.render(E,C)};if(h?y.render(E,C):_e(),w.classList.add("pret"),!h){u("prete");try{v.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}v.value||F||(P=[setTimeout(()=>Q(!0),1400),setTimeout(()=>{P=[],Q(!1)},3e3)])}_=()=>{cancelAnimationFrame(me),ve.disconnect(),window.removeEventListener("resize",G),window.removeEventListener("pointermove",le),window.removeEventListener("pointerdown",ce),window.removeEventListener("click",ue),P.forEach(clearTimeout),i.value=!1,M.forEach(t=>t.dispose()),S.geometry.dispose(),S.material.dispose(),y.dispose()}}),Te(()=>_()),(e,h)=>s?(m(),f("canvas",{key:0,ref_key:"toile",ref:a,class:"forme","aria-hidden":"true"},null,512)):se("",!0)}}),Je=H(Ge,[["__scopeId","data-v-fe7a3b9d"]]),Ke=Oe(Je),Qe={id:"haut",class:"accroche enveloppe"},Ze={class:"accroche-fond"},et={key:1,class:"invite"},tt={class:"souris"},nt={class:"doigt"},ot={class:"etiquette accroche-repere"},rt={class:"titre accroche-titre"},st={class:"accroche-bas"},it={href:"#projets",class:"etiquette defiler"},at=B({__name:"Accroche",setup(c){const{t:n,langue:u}=Y(),i=A(null),v=A(!1),a=ne("forme-touchee",()=>!1),s=Ce(()=>v.value&&!a.value&&!i.value);return(_,e)=>{const h=Ke,x=He,w=ze;return m(),f("section",Qe,[r("div",Ze,[z(x,null,{default:oe(()=>[z(h,{onSite:e[0]||(e[0]=y=>i.value=y),onPrete:e[1]||(e[1]=y=>v.value=!0)})]),_:1})]),r("p",{class:W(["etiquette accroche-site",{visible:o(i)||o(s)}]),"aria-hidden":"true"},[o(i)?(m(),f(I,{key:0},[T(d(o(n)("Idée devenue site","Idea turned website"))+" : ",1),z(w,{to:"/projets/"+o(i).slug,tabindex:"-1"},{default:oe(()=>[r("b",null,d(o(i).titre),1)]),_:1},8,["to"])],64)):o(s)?(m(),f("b",et,[r("span",tt,d(o(n)("Survole la forme","Hover the shape")),1),r("span",nt,d(o(n)("Touche la forme","Tap the shape")),1)])):se("",!0)],2),r("h1",ot,d(o(n)("Développeur web freelance à Abidjan","Freelance web developer in Abidjan")),1),r("p",rt,[o(u)==="fr"?(m(),f(I,{key:0},[e[2]||(e[2]=T("Je transforme des idées en produits ",-1)),e[3]||(e[3]=r("em",null,"vivants.",-1))],64)):(m(),f(I,{key:1},[e[4]||(e[4]=T("I turn ideas into ",-1)),e[5]||(e[5]=r("em",null,"living",-1)),e[6]||(e[6]=T(" products.",-1))],64))]),r("div",st,[r("p",null,d(o(n)("Je conçois, je développe et je mets en ligne des sites et des applications web pour les entreprises de Côte d’Ivoire et d’ailleurs, du premier pixel au dernier serveur.","I design, build and ship websites and web apps for companies in Côte d’Ivoire and beyond, from the first pixel to the last server.")),1),r("a",it,d(o(n)("Voir les projets","See the work")),1)])])}}}),lt=H(at,[["__scopeId","data-v-fb0414c9"]]),ct={class:"etiquette repere"},ut={class:"compte"},dt={class:"titre grand"},vt={class:"intro"},pt={class:"liste"},mt={class:"vignette","aria-hidden":"true"},ft=["src","alt"],_t={class:"etiquette num"},ht={class:"nom"},xt={class:"etiquette role"},gt={class:"etiquette pile"},yt=["src","alt"],wt=B({__name:"ListeProjets",setup(c){const n=Ve(be),{t:u,langue:i}=Y(),{alt:v}=Ee(),a=we().app.baseURL,s=A(null),_=Pe(new Set);Be(s,l=>{l!==null&&_.add(l)});const e=A(null);let h=()=>{},x=()=>{};const w=l=>l.image||De(l.slug)[0]||null,y=l=>String(l+1).padStart(2,"0"),E=l=>i.value==="en"&&l.roleEn?l.roleEn:l.role,C=l=>{h(l.clientX),x(l.clientY)};return N(()=>{const{$gsap:l}=ye();e.value&&(h=l.quickTo(e.value,"x",{duration:.6,ease:"power3"}),x=l.quickTo(e.value,"y",{duration:.6,ease:"power3"}))}),(l,L)=>{const M=Fe,D=ze;return m(),f("section",{id:"projets",class:"section enveloppe",onPointermove:C},[r("p",ct,[T(d(o(u)("Projets choisis","Selected work"))+" ",1),r("span",ut,"("+d(o(n).length)+")",1)]),r("h2",dt,[T(d(o(u)("Des projets qui vivent en","Projects that live in"))+" ",1),L[2]||(L[2]=r("em",null,"production.",-1))]),r("p",vt,d(o(u)("Sites, applications et jeux développés pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom ou FeexPay. Chaque projet est en ligne : ouvrez-le pour voir le site.","Websites, apps and games built for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom or FeexPay. Every project is live: open it to see the site.")),1),r("ol",pt,[(m(!0),f(I,null,re(o(n),(p,b)=>(m(),f("li",{key:p.id},[z(D,{to:"/projets/"+p.slug,class:W(["ligne",{estompe:o(s)!==null&&o(s)!==b}]),onPointerenter:j=>s.value=b,onPointerleave:L[0]||(L[0]=j=>s.value=null),onFocus:j=>s.value=b,onBlur:L[1]||(L[1]=j=>s.value=null)},{default:oe(()=>[r("span",mt,[w(p)?(m(),f("img",{key:0,src:o(a)+w(p),alt:o(v)(p.title),width:"88",height:"55",loading:"lazy",decoding:"async"},null,8,ft)):(m(),Me(M,{key:1}))]),r("span",_t,d(y(b)),1),r("span",ht,d(p.title),1),r("span",xt,d(E(p)),1),r("span",gt,d(p.technologies.slice(0,2).join(" · ")),1)]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),r("div",{ref_key:"apercu",ref:e,class:W(["apercu",{visible:o(s)!==null&&o(n)[o(s)]?.image}]),"aria-hidden":"true"},[(m(!0),f(I,null,re(o(n),(p,b)=>(m(),f(I,{key:p.id},[p.image&&o(_).has(b)?(m(),f("img",{key:0,src:o(a)+p.image,alt:o(v)(p.title),width:"800",height:"500",class:W({montre:o(s)===b})},null,10,yt)):se("",!0)],64))),128))],2)],32)}}}),bt=H(wt,[["__scopeId","data-v-f8b0e837"]]),zt={id:"services",class:"section enveloppe"},Ct={class:"etiquette repere"},Lt={class:"titre grand"},St={class:"grille"},$t={class:"titre"},kt={class:"etiquette"},jt=B({__name:"Services",setup(c){const{t:n}=Y(),u=Ce(()=>[{nom:n("Sites et applications web","Websites and web apps"),texte:n("Sites d’entreprise, applications métier (RH, CRM terrain), jeux et applications mobiles, avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en ligne.","Company websites, business apps (HR, field CRM), games and mobile apps, with Vue, Nuxt, Laravel and PHP. From prototype to launch."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface (UI/UX)","Interface design (UI/UX)"),texte:n("Maquettes Figma et design systems, puis intégration fidèle au pixel près. Vous voyez le site avant qu’il soit codé.","Figma mockups and design systems, then pixel-faithful integration. You see the site before it is coded."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Hébergement et maintenance","Hosting and maintenance"),texte:n("Mise en ligne, déploiement continu, sécurité et suivi des serveurs Linux, aussi après la livraison.","Launch, continuous deployment, security and Linux server monitoring, after delivery too."),outils:"Docker · GitLab CI/CD · Linux"}]);return(i,v)=>(m(),f("section",zt,[r("p",Ct,d(o(n)("Services de développement web","Web development services")),1),r("h2",Lt,[T(d(o(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),r("em",null,d(o(n)("serveur.","server.")),1)]),r("div",St,[(m(!0),f(I,null,re(o(u),a=>(m(),f("article",{key:a.nom,class:"service"},[r("h3",$t,d(a.nom),1),r("p",null,d(a.texte),1),r("p",kt,d(a.outils),1)]))),128))])]))}}),qt=H(jt,[["__scopeId","data-v-e1a5ba67"]]),Tt=["aria-label"],It={class:"blog-haut"},Bt={class:"blog-texte titre"},Mt={class:"blog-lien titre",href:"https://houedanou.com",target:"_blank",rel:"noopener"},Ft=B({__name:"Blog",setup(c){const{t:n}=Y();return(u,i)=>(m(),f("aside",{id:"blog",class:"section enveloppe blog","aria-label":o(n)("Blog","Blog")},[r("div",It,[i[0]||(i[0]=r("p",{class:"etiquette repere"},"Blog",-1)),r("p",Bt,d(o(n)("J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.","I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.")),1)]),r("a",Mt,[r("span",null,d(o(n)("Lire mon blog","Read my blog")),1),i[1]||(i[1]=r("span",{class:"blog-fleche","aria-hidden":"true"},"↗",-1))])],8,Tt))}}),Pt=H(Ft,[["__scopeId","data-v-7396d303"]]),Rt=B({__name:"index",setup(c){return Ne({link:[{rel:"canonical",href:"https://portfolio.houedanou.com/"}]}),(n,u)=>{const i=lt,v=bt,a=qt,s=Pt,_=Re;return m(),f("main",null,[z(i),z(v),z(a),z(s),z(_)])}}});export{Rt as default};

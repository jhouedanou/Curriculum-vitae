import{d as V,o as B,c as E,h as A,s as he,a as y,b as fe,g as xe,e as U,u as H,i as we,p as be,r as ze,_ as Ce,f as O,j as ye,k as K,l as ee,m as g,n as _e,q as j,t as D,v as te,w as ke,x as Q,y as i,z as M,A as ge,B as L,C as f,D as p,E as R,F as P,G as Se,H as Z,I as Le,J as Te,K as $e}from"./B4BRQ1HC.js";import{c as me,_ as Me}from"./BJMOdceF.js";const je=Symbol.for("nuxt:client-only"),N="<div></div>",Be=V({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(v,{slots:n,attrs:l}){const m=fe(!1);B(()=>{m.value=!0});const d=xe();return d&&(d._nuxtClientOnly=!0),be(je,!0),()=>{if(m.value){const s=n.default?.();return s&&s.length===1?[E(s[0],l)]:s}const o=n.fallback||n.placeholder;if(o)return A(o);const e=v.fallback||v.placeholder||"",a=he(v.fallbackTag||v.placeholderTag,"span");return y(a,l,e)}}}),G=new WeakMap;function Ie(v){if(G.has(v))return G.get(v);const n={...v};return n.render?n.render=(l,m,d,o,e,a)=>{if(o.mounted$??l.mounted$){const s=v.render?.bind(l)(l,m,d,o,e,a);return s.children===null||typeof s.children=="string"?E(s):A(s)}return U(l._.vnode.el,N)}:n.template&&=`
      <template v-if="mounted$">${v.template}</template>
      <template v-else>${N}</template>
    `,n.setup=(l,m)=>{const d=H(),o=fe(d.isHydrating===!1),e=xe();if(d.isHydrating){const s={...e.attrs},r=Pe(e);for(const u in s)delete e.attrs[u];B(()=>{Object.assign(e.attrs,s),e.vnode.dirs=r})}B(()=>{o.value=!0});const a=v.setup?.(l,m)||{};return we(a)?Promise.resolve(a).then(s=>typeof s!="function"?(s||={},s.mounted$=o,s):(...r)=>{if(o.value||!d.isHydrating){const u=s(...r);return u.children===null||typeof u.children=="string"?E(u):A(u)}return U(e?.vnode.el,N)}):typeof a=="function"?(...s)=>{if(o.value){const r=a(...s),u=n.inheritAttrs!==!1?m.attrs:void 0;return r.children===null||typeof r.children=="string"?E(r,u):A(r,u)}return U(e?.vnode.el,N)}:Object.assign(a,{mounted$:o})},G.set(v,n),n}function Pe(v){if(!v||!v.vnode.dirs)return null;const n=v.vnode.dirs;return v.vnode.dirs=null,n}const Fe=`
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
}`,J={l:1.12,h:.7,e:.045},Ve=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${Fe}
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
}`,De=`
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
}`,qe=V({__name:"Forme.client",emits:["site"],setup(v,{emit:n}){const l=n,m=j(null),d=!window.__sans3d;let o=()=>{};return B(async()=>{if(!d)return;await new Promise(t=>"requestIdleCallback"in window?ze(()=>t(),{timeout:1500}):setTimeout(t,300));const e=await Ce(()=>import("./hJOSy1iD.js"),[],import.meta.url),a=O(),s=ye().app.baseURL,r=m.value;let u;try{u=new e.WebGLRenderer({canvas:r,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}u.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const C=new e.Scene,b=new e.PerspectiveCamera(35,1,.1,50);b.position.z=5.2;const F=K.filter(t=>t.image).slice(0,8),W=new e.TextureLoader,c=new Map,_=t=>{if(!c.has(t)){const w=W.load(s+F[t].image);w.minFilter=e.LinearFilter,w.generateMipmaps=!1,c.set(t,w)}return c.get(t)};let T=0;const h={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new e.Vector2},uBoite:{value:new e.Vector3(J.l,J.h,J.e)},uSite:{value:_(0)},uNuit:{value:new e.Color("#232c56")},uSurface:{value:new e.Color("#192236")},uCuivre:{value:new e.Color("#c27a5b")},uLavande:{value:new e.Color("#8994e4")},uClair:{value:new e.Color("#f3eee5")}},x=new e.Mesh(new e.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new e.ShaderMaterial({vertexShader:Ve,fragmentShader:De,uniforms:h,transparent:!0,premultipliedAlpha:!0}));C.add(x);let z=!0;const X=()=>{const{clientWidth:t,clientHeight:w}=r.parentElement;u.setSize(t,w,!1),b.aspect=t/w,b.updateProjectionMatrix(),z=t>900,x.position.x=z?1.5:0,x.scale.setScalar(z?.92:.62)};X(),window.addEventListener("resize",X);const k=new e.Vector2,ne=new e.Vector2,Y=new e.Vector3;let q=!1;const oe=(t,w)=>{const $=r.getBoundingClientRect();Y.copy(x.position).project(b);const S=$.left+(Y.x*.5+.5)*$.width,I=$.top+(-Y.y*.5+.5)*$.height;return Math.hypot(t-S,w-I)<$.height*(z?.3:.2)},re=t=>{t!==q&&(q=t,t?(h.uSite.value=_(T),l("site",F[T].title),T=(T+1)%F.length,_(T)):l("site",null))},se=t=>{ne.set(t.clientX/window.innerWidth-.5,t.clientY/window.innerHeight-.5),t.pointerType==="mouse"&&re(oe(t.clientX,t.clientY))},ie=t=>{t.pointerType!=="mouse"&&oe(t.clientX,t.clientY)&&re(!q)};window.addEventListener("pointermove",se),window.addEventListener("pointerdown",ie);let ae=!0;const ce=new IntersectionObserver(([t])=>{ae=t.isIntersecting});ce.observe(r);const le=performance.now();let ue=0,ve=le;const de=()=>{if(ue=requestAnimationFrame(de),!ae||document.hidden)return;const t=performance.now(),w=(t-le)/1e3,$=Math.min((t-ve)/1e3,.1);ve=t,k.lerp(ne,.05);const S=h;S.uTemps.value=w,S.uSouris.value.copy(k),S.uMorph.value+=((q?1:0)-S.uMorph.value)*(1-Math.exp(-$*5.5));const I=S.uMorph.value,pe=Math.min(window.scrollY/window.innerHeight,1);S.uForce.value=.26+pe*.3+Math.hypot(k.x,k.y)*.16,x.rotation.set((k.y*.6+w*.05)*(1-I)+k.y*.35*I,(k.x*.8+w*.08)*(1-I)+(k.x*.5-.18)*I,0),x.position.y=pe*1.1+(z?0:.95),u.render(C,b)};a?u.render(C,b):de(),r.classList.add("pret"),o=()=>{cancelAnimationFrame(ue),ce.disconnect(),window.removeEventListener("resize",X),window.removeEventListener("pointermove",se),window.removeEventListener("pointerdown",ie),c.forEach(t=>t.dispose()),x.geometry.dispose(),x.material.dispose(),u.dispose()}}),ee(()=>o()),(e,a)=>d?(g(),y("canvas",{key:0,ref_key:"toile",ref:m,class:"forme","aria-hidden":"true"},null,512)):_e("",!0)}}),Ne=D(qe,[["__scopeId","data-v-89fbede9"]]),Ee=Ie(Ne),Ae={id:"haut",class:"accroche enveloppe"},Re={class:"accroche-fond"},He={class:"mono accroche-repere"},Oe={class:"accroche-bas"},We={href:"#projets",class:"mono defiler"},Xe=V({__name:"Accroche",setup(v){const{t:n,langue:l}=te(),m=ke("chargement-fini",()=>!1),d=j(null),o=j(null);let e=null;const a=async()=>{if(O()||!d.value||window.innerWidth<900)return;const{$gsap:s,$SplitText:r}=H();await Se(),e?.revert();const u=r.create(d.value,{type:"lines",mask:"lines"});e=u,s.fromTo(u.lines,{yPercent:110},{yPercent:0,duration:1.2,ease:"power4.out",stagger:.09}),s.fromTo(".accroche-bas > *",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,delay:.5})};return Q(m,s=>s&&a(),{immediate:!0}),Q(l,()=>a()),B(()=>{m.value&&a()}),(s,r)=>{const u=Ee,C=Be;return g(),y("section",Ae,[i("div",Re,[M(C,null,{default:ge(()=>[M(u,{onSite:r[0]||(r[0]=b=>o.value=b)})]),_:1})]),i("p",{class:R(["mono accroche-site",{visible:p(o)}]),"aria-hidden":"true"},[L(f(p(n)("Idée devenue site","Idea turned website"))+" : ",1),i("b",null,f(p(o)),1)],2),i("p",He,f(p(n)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),(g(),y("h1",{ref_key:"titre",ref:d,class:"titre accroche-titre",key:p(l)},[p(l)==="fr"?(g(),y(P,{key:0},[r[1]||(r[1]=L("Je transforme des idées en produits ",-1)),r[2]||(r[2]=i("em",null,"vivants.",-1))],64)):(g(),y(P,{key:1},[r[3]||(r[3]=L("I turn ideas into ",-1)),r[4]||(r[4]=i("em",null,"living",-1)),r[5]||(r[5]=L(" products.",-1))],64))])),i("div",Oe,[i("p",null,f(p(n)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),i("a",We,[L(f(p(n)("Voir les projets","See the work"))+" ",1),r[6]||(r[6]=i("span",{"aria-hidden":"true"},"↓",-1))])])])}}}),Ye=D(Xe,[["__scopeId","data-v-dd775134"]]),Ue={class:"mono repere"},Ge={class:"compte"},Je={class:"titre grand"},Ke={class:"liste"},Qe={class:"mono num"},Ze={class:"nom"},et={class:"mono role"},tt={class:"mono pile"},nt=["src"],ot=V({__name:"ListeProjets",setup(v){const n=[...K.filter(c=>me[c.slug]),...K.filter(c=>!me[c.slug])],{t:l,langue:m}=te(),d=ye().app.baseURL,o=j(null),e=Te(new Set);Q(o,c=>{c!==null&&e.add(c)});const a=j(null),s=j(null);let r=()=>{},u=()=>{},C=null;const b=c=>String(c+1).padStart(2,"0"),F=c=>m.value==="en"&&c.roleEn?c.roleEn:c.role,W=c=>{r(c.clientX),u(c.clientY)};return B(()=>{const{$gsap:c,$ScrollTrigger:_}=H();a.value&&(r=c.quickTo(a.value,"x",{duration:.6,ease:"power3"}),u=c.quickTo(a.value,"y",{duration:.6,ease:"power3"})),!O()&&(C=c.context(()=>{c.fromTo(".liste > li",{opacity:0,y:28},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.035,scrollTrigger:{trigger:s.value,start:"top 72%"}})},s.value),_.refresh())}),ee(()=>C?.revert()),(c,_)=>{const T=Le;return g(),y("section",{id:"projets",ref_key:"section",ref:s,class:"section enveloppe",onPointermove:W},[i("p",Ue,[L(f(p(l)("Projets choisis","Selected work"))+" ",1),i("span",Ge,"("+f(n.length)+")",1)]),i("h2",Je,[L(f(p(l)("Des projets qui vivent en","Projects that live in"))+" ",1),_[2]||(_[2]=i("em",null,"production.",-1))]),i("ol",Ke,[(g(),y(P,null,Z(n,(h,x)=>i("li",{key:h.id},[M(T,{to:"/projets/"+h.slug,class:R(["ligne",{estompe:p(o)!==null&&p(o)!==x}]),onPointerenter:z=>o.value=x,onPointerleave:_[0]||(_[0]=z=>o.value=null),onFocus:z=>o.value=x,onBlur:_[1]||(_[1]=z=>o.value=null)},{default:ge(()=>[i("span",Qe,f(b(x)),1),i("span",Ze,f(h.title),1),i("span",et,f(F(h)),1),i("span",tt,f(h.technologies.slice(0,2).join(" · ")),1),_[3]||(_[3]=i("span",{class:"fleche","aria-hidden":"true"},"→",-1))]),_:2},1032,["to","class","onPointerenter","onFocus"])])),64))]),i("div",{ref_key:"apercu",ref:a,class:R(["apercu",{visible:p(o)!==null&&n[p(o)]?.image}]),"aria-hidden":"true"},[(g(),y(P,null,Z(n,(h,x)=>(g(),y(P,{key:h.id},[h.image&&p(e).has(x)?(g(),y("img",{key:0,src:p(d)+h.image,alt:"",class:R({montre:p(o)===x})},null,10,nt)):_e("",!0)],64))),64))],2)],544)}}}),rt=D(ot,[["__scopeId","data-v-73d51e6d"]]),st={class:"mono repere"},it={class:"titre grand"},at={class:"grille"},ct={class:"titre"},lt={class:"mono"},ut=V({__name:"Services",setup(v){const{t:n}=te(),l=j(null);let m=null;const d=$e(()=>[{nom:n("Développement web","Web development"),texte:n("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface","Interface design"),texte:n("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Mise en ligne et serveurs","Shipping and servers"),texte:n("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return B(()=>{if(O())return;const{$gsap:o}=H();m=o.context(()=>{o.fromTo(".service",{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:l.value,start:"top 70%"}})},l.value)}),ee(()=>m?.revert()),(o,e)=>(g(),y("section",{id:"services",ref_key:"section",ref:l,class:"section enveloppe"},[i("p",st,f(p(n)("Ce que je fais","What I do")),1),i("h2",it,[L(f(p(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),i("em",null,f(p(n)("serveur.","server.")),1)]),i("div",at,[(g(!0),y(P,null,Z(p(d),a=>(g(),y("article",{key:a.nom,class:"service"},[i("h3",ct,f(a.nom),1),i("p",null,f(a.texte),1),i("p",lt,f(a.outils),1)]))),128))])],512))}}),vt=D(ut,[["__scopeId","data-v-10f3725f"]]),dt={};function pt(v,n){const l=Ye,m=rt,d=vt,o=Me;return g(),y("main",null,[M(l),M(m),M(d),M(o)])}const xt=D(dt,[["render",pt]]);export{xt as default};

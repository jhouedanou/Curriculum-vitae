import{f as D,g as B,h as E,i as q,s as ye,c as g,j as me,k as fe,l as Y,u as R,m as _e,p as he,n as we,q as H,r as xe,v as J,x as Q,o as _,y as j,_ as F,z as Z,A as be,B as de,a as s,b as M,w as ge,d as S,t as f,C as m,D as A,F as V,E as ze,G as K,e as Ce,H as ke,I as Se}from"./7n-OV_AY.js";import{c as pe,_ as $e}from"./BUDjF2nc.js";const Le=Symbol.for("nuxt:client-only"),N="<div></div>",Te=D({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(u,{slots:t,attrs:i}){const p=me(!1);B(()=>{p.value=!0});const v=fe();return v&&(v._nuxtClientOnly=!0),he(Le,!0),()=>{if(p.value){const n=t.default?.();return n&&n.length===1?[E(n[0],i)]:n}const e=t.fallback||t.placeholder;if(e)return q(e);const c=u.fallback||u.placeholder||"",a=ye(u.fallbackTag||u.placeholderTag,"span");return g(a,i,c)}}}),U=new WeakMap;function Me(u){if(U.has(u))return U.get(u);const t={...u};return t.render?t.render=(i,p,v,e,c,a)=>{if(e.mounted$??i.mounted$){const n=u.render?.bind(i)(i,p,v,e,c,a);return n.children===null||typeof n.children=="string"?E(n):q(n)}return Y(i._.vnode.el,N)}:t.template&&=`
      <template v-if="mounted$">${u.template}</template>
      <template v-else>${N}</template>
    `,t.setup=(i,p)=>{const v=R(),e=me(v.isHydrating===!1),c=fe();if(v.isHydrating){const n={...c.attrs},o=je(c);for(const d in n)delete c.attrs[d];B(()=>{Object.assign(c.attrs,n),c.vnode.dirs=o})}B(()=>{e.value=!0});const a=u.setup?.(i,p)||{};return _e(a)?Promise.resolve(a).then(n=>typeof n!="function"?(n||={},n.mounted$=e,n):(...o)=>{if(e.value||!v.isHydrating){const d=n(...o);return d.children===null||typeof d.children=="string"?E(d):q(d)}return Y(c?.vnode.el,N)}):typeof a=="function"?(...n)=>{if(e.value){const o=a(...n),d=t.inheritAttrs!==!1?p.attrs:void 0;return o.children===null||typeof o.children=="string"?E(o,d):q(o,d)}return Y(c?.vnode.el,N)}:Object.assign(a,{mounted$:e})},U.set(u,t),t}function je(u){if(!u||!u.vnode.dirs)return null;const t=u.vnode.dirs;return u.vnode.dirs=null,t}const Be=`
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
}`,G={l:1.12,h:.7,e:.045},Pe=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${Be}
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
}`,Ve=`
uniform vec3 uNuit; uniform vec3 uCuivre; uniform vec3 uLavande; uniform vec3 uClair; uniform vec3 uSurface;
uniform float uMorph; uniform vec3 uBoite; uniform sampler2D uSite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;

// Décor imaginaire : un fond bleu nuit et des lumières douces (cuivre en bas à gauche, lavande en haut à droite, blanc au-dessus).
vec3 decor(vec3 d){
  vec3 c = uNuit * (.3 + .55 * smoothstep(-1., 1., d.y));
  c += uCuivre  * pow(max(dot(d, normalize(vec3(-.75, -.35, .55))), 0.), 2.6) * 1.55;
  c += uLavande * pow(max(dot(d, normalize(vec3(.8, .45, .4))), 0.), 3.2) * 1.25;
  c += uLavande * pow(max(dot(d, normalize(vec3(-.2, .3, -.9))), 0.), 3.) * .35;
  c += uClair   * pow(max(dot(d, normalize(vec3(.1, .95, .3))), 0.), 16.) * 1.5;
  c += uClair   * pow(max(dot(d, normalize(vec3(-.5, .2, .85))), 0.), 70.) * 1.6;
  c += uClair   * pow(max(dot(d, normalize(vec3(.55, -.6, .58))), 0.), 90.) * .9;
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
  vec3 verre = mix(passe * 1.35, renvoie, .12 + .88 * fresnel);
  verre += mix(uLavande, uClair, .35) * pow(fresnel, 2.2) * .4;
  verre += uCuivre * smoothstep(.05, .45, vRelief) * .1;
  float alphaVerre = clamp(.3 + fresnel * 1.1 + dot(verre, vec3(.33)) * .9, 0., 1.);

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
}`,De=D({__name:"Forme.client",emits:["site"],setup(u,{emit:t}){const i=t,p=j(null);let v=()=>{};return B(async()=>{const e=await we(()=>import("./DECzateg.js"),[],import.meta.url),c=H(),a=xe().app.baseURL,n=p.value;let o;try{o=new e.WebGLRenderer({canvas:n,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}o.setPixelRatio(Math.min(window.devicePixelRatio,2));const d=new e.Scene,b=new e.PerspectiveCamera(35,1,.1,50);b.position.z=5.2;const $=J.filter(r=>r.image).slice(0,8),O=new e.TextureLoader,l=new Map,y=r=>{if(!l.has(r)){const w=O.load(a+$[r].image);w.minFilter=e.LinearFilter,w.generateMipmaps=!1,l.set(r,w)}return l.get(r)};let L=0;const h={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new e.Vector2},uBoite:{value:new e.Vector3(G.l,G.h,G.e)},uSite:{value:y(0)},uNuit:{value:new e.Color("#151b36")},uSurface:{value:new e.Color("#192236")},uCuivre:{value:new e.Color("#c27a5b")},uLavande:{value:new e.Color("#8994e4")},uClair:{value:new e.Color("#f3eee5")}},x=new e.Mesh(new e.IcosahedronGeometry(1.25,window.innerWidth<720?56:110),new e.ShaderMaterial({vertexShader:Pe,fragmentShader:Ve,uniforms:h,transparent:!0,premultipliedAlpha:!0}));d.add(x);let z=!0;const W=()=>{const{clientWidth:r,clientHeight:w}=n.parentElement;o.setSize(r,w,!1),b.aspect=r/w,b.updateProjectionMatrix(),z=r>900,x.position.x=z?1.5:0,x.scale.setScalar(z?.92:.62)};W(),window.addEventListener("resize",W);const C=new e.Vector2,ee=new e.Vector2,X=new e.Vector3;let I=!1;const te=(r,w)=>{const T=n.getBoundingClientRect();X.copy(x.position).project(b);const k=T.left+(X.x*.5+.5)*T.width,P=T.top+(-X.y*.5+.5)*T.height;return Math.hypot(r-k,w-P)<T.height*(z?.3:.2)},ne=r=>{r!==I&&(I=r,r?(h.uSite.value=y(L),i("site",$[L].title),L=(L+1)%$.length,y(L)):i("site",null))},oe=r=>{ee.set(r.clientX/window.innerWidth-.5,r.clientY/window.innerHeight-.5),r.pointerType==="mouse"&&ne(te(r.clientX,r.clientY))},re=r=>{r.pointerType!=="mouse"&&te(r.clientX,r.clientY)&&ne(!I)};window.addEventListener("pointermove",oe),window.addEventListener("pointerdown",re);let se=!0;const ie=new IntersectionObserver(([r])=>{se=r.isIntersecting});ie.observe(n);const ae=performance.now();let ce=0,le=ae;const ue=()=>{if(ce=requestAnimationFrame(ue),!se)return;const r=performance.now(),w=(r-ae)/1e3,T=Math.min((r-le)/1e3,.1);le=r,C.lerp(ee,.05);const k=h;k.uTemps.value=w,k.uSouris.value.copy(C),k.uMorph.value+=((I?1:0)-k.uMorph.value)*(1-Math.exp(-T*5.5));const P=k.uMorph.value,ve=Math.min(window.scrollY/window.innerHeight,1);k.uForce.value=.26+ve*.3+Math.hypot(C.x,C.y)*.16,x.rotation.set((C.y*.6+w*.05)*(1-P)+C.y*.35*P,(C.x*.8+w*.08)*(1-P)+(C.x*.5-.18)*P,0),x.position.y=ve*1.1+(z?0:.95),o.render(d,b)};c?o.render(d,b):ue(),n.classList.add("pret"),v=()=>{cancelAnimationFrame(ce),ie.disconnect(),window.removeEventListener("resize",W),window.removeEventListener("pointermove",oe),window.removeEventListener("pointerdown",re),l.forEach(r=>r.dispose()),x.geometry.dispose(),x.material.dispose(),o.dispose()}}),Q(()=>v()),(e,c)=>(_(),g("canvas",{ref_key:"toile",ref:p,class:"forme","aria-hidden":"true"},null,512))}}),Fe=F(De,[["__scopeId","data-v-5e0297b2"]]),Ie=Me(Fe),Ne={id:"haut",class:"accroche enveloppe"},Ee={class:"accroche-fond"},qe={class:"mono accroche-repere"},Ae={class:"accroche-bas"},Re={href:"#projets",class:"mono defiler"},He=D({__name:"Accroche",setup(u){const{t,langue:i}=Z(),p=be("chargement-fini",()=>!1),v=j(null),e=j(null);let c=null;const a=async()=>{if(H()||!v.value)return;const{$gsap:n,$SplitText:o}=R();await ze(),c?.revert();const d=o.create(v.value,{type:"lines",mask:"lines"});c=d,n.fromTo(d.lines,{yPercent:110},{yPercent:0,duration:1.2,ease:"power4.out",stagger:.09}),n.fromTo(".accroche-bas > *",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,delay:.5})};return de(p,n=>n&&a(),{immediate:!0}),de(i,()=>a()),B(()=>{p.value&&a()}),(n,o)=>{const d=Ie,b=Te;return _(),g("section",Ne,[s("div",Ee,[M(b,null,{default:ge(()=>[M(d,{onSite:o[0]||(o[0]=$=>e.value=$)})]),_:1})]),s("p",{class:A(["mono accroche-site",{visible:m(e)}]),"aria-hidden":"true"},[S(f(m(t)("Idée devenue site","Idea turned website"))+" : ",1),s("b",null,f(m(e)),1)],2),s("p",qe,f(m(t)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),(_(),g("h1",{ref_key:"titre",ref:v,class:"titre accroche-titre",key:m(i)},[m(i)==="fr"?(_(),g(V,{key:0},[o[1]||(o[1]=S("Je transforme des idées en produits ",-1)),o[2]||(o[2]=s("em",null,"vivants.",-1))],64)):(_(),g(V,{key:1},[o[3]||(o[3]=S("I turn ideas into ",-1)),o[4]||(o[4]=s("em",null,"living",-1)),o[5]||(o[5]=S(" products.",-1))],64))])),s("div",Ae,[s("p",null,f(m(t)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),s("a",Re,[S(f(m(t)("Voir les projets","See the work"))+" ",1),o[6]||(o[6]=s("span",{"aria-hidden":"true"},"↓",-1))])])])}}}),Oe=F(He,[["__scopeId","data-v-a3798753"]]),We={class:"mono repere"},Xe={class:"compte"},Ye={class:"titre grand"},Ue={class:"liste"},Ge={class:"mono num"},Je={class:"nom"},Ke={class:"mono role"},Qe={class:"mono pile"},Ze=["src"],et=D({__name:"ListeProjets",setup(u){const t=[...J.filter(l=>pe[l.slug]),...J.filter(l=>!pe[l.slug])],{t:i,langue:p}=Z(),v=xe().app.baseURL,e=j(null),c=j(null),a=j(null);let n=()=>{},o=()=>{},d=null;const b=l=>String(l+1).padStart(2,"0"),$=l=>p.value==="en"&&l.roleEn?l.roleEn:l.role,O=l=>{n(l.clientX),o(l.clientY)};return B(()=>{const{$gsap:l,$ScrollTrigger:y}=R();c.value&&(n=l.quickTo(c.value,"x",{duration:.6,ease:"power3"}),o=l.quickTo(c.value,"y",{duration:.6,ease:"power3"})),!H()&&(d=l.context(()=>{l.fromTo(".liste > li",{opacity:0,y:28},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.035,scrollTrigger:{trigger:a.value,start:"top 72%"}})},a.value),y.refresh())}),Q(()=>d?.revert()),(l,y)=>{const L=Ce;return _(),g("section",{id:"projets",ref_key:"section",ref:a,class:"section enveloppe",onPointermove:O},[s("p",We,[S(f(m(i)("Projets choisis","Selected work"))+" ",1),s("span",Xe,"("+f(t.length)+")",1)]),s("h2",Ye,[S(f(m(i)("Des projets qui vivent en","Projects that live in"))+" ",1),y[2]||(y[2]=s("em",null,"production.",-1))]),s("ol",Ue,[(_(),g(V,null,K(t,(h,x)=>s("li",{key:h.id},[M(L,{to:"/projets/"+h.slug,class:A(["ligne",{estompe:m(e)!==null&&m(e)!==x}]),onPointerenter:z=>e.value=x,onPointerleave:y[0]||(y[0]=z=>e.value=null),onFocus:z=>e.value=x,onBlur:y[1]||(y[1]=z=>e.value=null)},{default:ge(()=>[s("span",Ge,f(b(x)),1),s("span",Je,f(h.title),1),s("span",Ke,f($(h)),1),s("span",Qe,f(h.technologies.slice(0,2).join(" · ")),1),y[3]||(y[3]=s("span",{class:"fleche","aria-hidden":"true"},"→",-1))]),_:2},1032,["to","class","onPointerenter","onFocus"])])),64))]),s("div",{ref_key:"apercu",ref:c,class:A(["apercu",{visible:m(e)!==null&&t[m(e)]?.image}]),"aria-hidden":"true"},[(_(),g(V,null,K(t,(h,x)=>(_(),g(V,{key:h.id},[h.image?(_(),g("img",{key:0,src:m(v)+h.image,alt:"",loading:"lazy",class:A({montre:m(e)===x})},null,10,Ze)):ke("",!0)],64))),64))],2)],544)}}}),tt=F(et,[["__scopeId","data-v-a30a2869"]]),nt={class:"mono repere"},ot={class:"titre grand"},rt={class:"grille"},st={class:"titre"},it={class:"mono"},at=D({__name:"Services",setup(u){const{t}=Z(),i=j(null);let p=null;const v=Se(()=>[{nom:t("Développement web","Web development"),texte:t("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:t("Design d’interface","Interface design"),texte:t("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:t("Mise en ligne et serveurs","Shipping and servers"),texte:t("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return B(()=>{if(H())return;const{$gsap:e}=R();p=e.context(()=>{e.fromTo(".service",{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:i.value,start:"top 70%"}})},i.value)}),Q(()=>p?.revert()),(e,c)=>(_(),g("section",{id:"services",ref_key:"section",ref:i,class:"section enveloppe"},[s("p",nt,f(m(t)("Ce que je fais","What I do")),1),s("h2",ot,[S(f(m(t)("Du premier pixel au dernier","From first pixel to last"))+" ",1),s("em",null,f(m(t)("serveur.","server.")),1)]),s("div",rt,[(_(!0),g(V,null,K(m(v),a=>(_(),g("article",{key:a.nom,class:"service"},[s("h3",st,f(a.nom),1),s("p",null,f(a.texte),1),s("p",it,f(a.outils),1)]))),128))])],512))}}),ct=F(at,[["__scopeId","data-v-10f3725f"]]),lt={};function ut(u,t){const i=Oe,p=tt,v=ct,e=$e;return _(),g("main",null,[M(i),M(p),M(v),M(e)])}const pt=F(lt,[["render",ut]]);export{pt as default};

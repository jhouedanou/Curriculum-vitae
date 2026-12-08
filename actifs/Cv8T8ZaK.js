import{d as P,o as N,l as H,m as O,s as Le,e as m,p as xe,q as ge,v as Z,x as ye,y as $e,z as ke,A as ne,B as Se,C as Te,a as qe,D as we,E as be,b as je,c as p,F as se,r as A,G as Be,_ as V,u as X,f as o,k as C,H as oe,h as s,I as q,g as T,t as v,J as ze,K as W,j as Ce,w as Ie,L as re,M as Me,N as Fe,O as Pe}from"./CUA1xEjv.js";import{o as Ve,c as De,_ as Ee}from"./GbupldKx.js";const Ne=Symbol.for("nuxt:client-only"),R="<div></div>",Ae=P({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(c,{slots:n,attrs:l}){const i=xe(!1);N(()=>{i.value=!0});const u=ge();return u&&(u._nuxtClientOnly=!0),ke(Ne,!0),()=>{if(i.value){const e=n.default?.();return e&&e.length===1?[H(e[0],l)]:e}const r=n.fallback||n.placeholder;if(r)return O(r);const d=c.fallback||c.placeholder||"",f=Le(c.fallbackTag||c.placeholderTag,"span");return m(f,l,d)}}}),ee=new WeakMap;function Re(c){if(ee.has(c))return ee.get(c);const n={...c};return n.render?n.render=(l,i,u,r,d,f)=>{if(r.mounted$??l.mounted$){const e=c.render?.bind(l)(l,i,u,r,d,f);return e.children===null||typeof e.children=="string"?H(e):O(e)}return Z(l._.vnode.el,R)}:n.template&&=`
      <template v-if="mounted$">${c.template}</template>
      <template v-else>${R}</template>
    `,n.setup=(l,i)=>{const u=ye(),r=xe(u.isHydrating===!1),d=ge();if(u.isHydrating){const e={...d.attrs},_=He(d);for(const h in e)delete d.attrs[h];N(()=>{Object.assign(d.attrs,e),d.vnode.dirs=_})}N(()=>{r.value=!0});const f=c.setup?.(l,i)||{};return $e(f)?Promise.resolve(f).then(e=>typeof e!="function"?(e||={},e.mounted$=r,e):(..._)=>{if(r.value||!u.isHydrating){const h=e(..._);return h.children===null||typeof h.children=="string"?H(h):O(h)}return Z(d?.vnode.el,R)}):typeof f=="function"?(...e)=>{if(r.value){const _=f(...e),h=n.inheritAttrs!==!1?i.attrs:void 0;return _.children===null||typeof _.children=="string"?H(_,h):O(_,h)}return Z(d?.vnode.el,R)}:Object.assign(f,{mounted$:r})},ee.set(c,n),n}function He(c){if(!c||!c.vnode.dirs)return null;const n=c.vnode.dirs;return c.vnode.dirs=null,n}const Oe=`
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
${Oe}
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
}`,Xe=`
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
}`,Ye=P({__name:"Forme.client",emits:["site","prete"],setup(c,{emit:n}){const l=n,i=ne("sur-forme",()=>!1),u=ne("forme-touchee",()=>!1),r=A(null),d=!window.__sans3d;let f=()=>{};return N(async()=>{if(!d)return;await new Promise(t=>"requestIdleCallback"in window?Se(()=>t(),{timeout:1500}):setTimeout(t,300));const e=await Te(()=>import("./hJOSy1iD.js"),[],import.meta.url),_=qe(),h=we().app.baseURL,z=r.value;let b;try{b=new e.WebGLRenderer({canvas:z,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}b.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const D=new e.Scene,a=new e.PerspectiveCamera(35,1,.1,50);a.position.z=5.2;const w=be.filter(t=>t.image).slice(0,8),Y=new e.TextureLoader,j=new Map,g=t=>{if(!j.has(t)){const x=Y.load(h+w[t].image);x.minFilter=e.LinearFilter,x.generateMipmaps=!1,j.set(t,x)}return j.get(t)};let y=0,B=0;const U={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new e.Vector2},uBoite:{value:new e.Vector3(te.l,te.h,te.e)},uSite:{value:g(0)},uNuit:{value:new e.Color("#232c56")},uSurface:{value:new e.Color("#192236")},uCuivre:{value:new e.Color("#c27a5b")},uLavande:{value:new e.Color("#8994e4")},uClair:{value:new e.Color("#f3eee5")}},L=new e.Mesh(new e.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new e.ShaderMaterial({vertexShader:We,fragmentShader:Xe,uniforms:U,transparent:!0,premultipliedAlpha:!0}));D.add(L);let E=!0;const G=()=>{const{clientWidth:t,clientHeight:x}=z.parentElement;b.setSize(t,x,!1),a.aspect=t/x,a.updateProjectionMatrix(),E=t>900,L.position.x=E?1.5:0,L.scale.setScalar(E?.92:.62)};G(),window.addEventListener("resize",G);const $=new e.Vector2,ie=new e.Vector2,J=new e.Vector3;let I=!1;const K=(t,x)=>{const S=z.getBoundingClientRect();J.copy(L.position).project(a);const k=S.left+(J.x*.5+.5)*S.width,F=S.top+(-J.y*.5+.5)*S.height;return Math.hypot(t-k,x-F)<S.height*(E?.38:.3)},Q=t=>{t!==I&&(I=t,t?(B=y,U.uSite.value=g(y),l("site",{titre:w[y].title,slug:w[y].slug}),y=(y+1)%w.length,g(y)):l("site",null))};let M=[];const ae=t=>{if(t&&!u.value){u.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}t&&(M.forEach(clearTimeout),M=[]),Q(t)},ce=t=>{if(ie.set(t.clientX/window.innerWidth-.5,t.clientY/window.innerHeight-.5),t.pointerType!=="mouse")return;const x=K(t.clientX,t.clientY);i.value=x,(x||!M.length)&&ae(x)},le=t=>{t.pointerType!=="mouse"&&K(t.clientX,t.clientY)&&ae(!I)},ue=t=>{t.pointerType!=="mouse"||t.button!==0||!I||!K(t.clientX,t.clientY)||t.target.closest("a, button, input, textarea")||(i.value=!1,Be("/projets/"+w[B].slug))};window.addEventListener("pointermove",ce),window.addEventListener("pointerdown",le),window.addEventListener("click",ue);let de=!0;const ve=new IntersectionObserver(([t])=>{de=t.isIntersecting});ve.observe(z);const pe=performance.now();let me=0,fe=pe;const _e=()=>{if(me=requestAnimationFrame(_e),!de||document.hidden)return;const t=performance.now(),x=(t-pe)/1e3,S=Math.min((t-fe)/1e3,.1);fe=t,$.lerp(ie,.05);const k=U;k.uTemps.value=x,k.uSouris.value.copy($),k.uMorph.value+=((I?1:0)-k.uMorph.value)*(1-Math.exp(-S*5.5));const F=k.uMorph.value,he=Math.min(window.scrollY/window.innerHeight,1);k.uForce.value=.26+he*.3+Math.hypot($.x,$.y)*.16,L.rotation.set(($.y*.6+x*.05)*(1-F)+$.y*.35*F,($.x*.8+x*.08)*(1-F)+($.x*.5-.18)*F,0),L.position.y=he*1.1+(E?0:.95),b.render(D,a)};if(_?b.render(D,a):_e(),z.classList.add("pret"),!_){l("prete");try{u.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}u.value||I||(M=[setTimeout(()=>Q(!0),1400),setTimeout(()=>{M=[],Q(!1)},3e3)])}f=()=>{cancelAnimationFrame(me),ve.disconnect(),window.removeEventListener("resize",G),window.removeEventListener("pointermove",ce),window.removeEventListener("pointerdown",le),window.removeEventListener("click",ue),M.forEach(clearTimeout),i.value=!1,j.forEach(t=>t.dispose()),L.geometry.dispose(),L.material.dispose(),b.dispose()}}),je(()=>f()),(e,_)=>d?(p(),m("canvas",{key:0,ref_key:"toile",ref:r,class:"forme","aria-hidden":"true"},null,512)):se("",!0)}}),Ue=V(Ye,[["__scopeId","data-v-fe7a3b9d"]]),Ge=Re(Ue),Je={id:"haut",class:"accroche enveloppe"},Ke={class:"accroche-fond"},Qe={key:1,class:"invite"},Ze={class:"souris"},et={class:"doigt"},tt={class:"etiquette accroche-repere"},nt={class:"titre accroche-titre"},ot={class:"accroche-bas"},rt={href:"#projets",class:"etiquette defiler"},st=P({__name:"Accroche",setup(c){const{t:n,langue:l}=X(),i=A(null),u=A(!1),r=ne("forme-touchee",()=>!1),d=Ce(()=>u.value&&!r.value&&!i.value);return(f,e)=>{const _=Ge,h=Ae,z=ze;return p(),m("section",Je,[o("div",Ke,[C(h,null,{default:oe(()=>[C(_,{onSite:e[0]||(e[0]=b=>i.value=b),onPrete:e[1]||(e[1]=b=>u.value=!0)})]),_:1})]),o("p",{class:W(["etiquette accroche-site",{visible:s(i)||s(d)}]),"aria-hidden":"true"},[s(i)?(p(),m(q,{key:0},[T(v(s(n)("Idée devenue site","Idea turned website"))+" : ",1),C(z,{to:"/projets/"+s(i).slug,tabindex:"-1"},{default:oe(()=>[o("b",null,v(s(i).titre),1)]),_:1},8,["to"])],64)):s(d)?(p(),m("b",Qe,[o("span",Ze,v(s(n)("Survole la forme","Hover the shape")),1),o("span",et,v(s(n)("Touche la forme","Tap the shape")),1)])):se("",!0)],2),o("p",tt,v(s(n)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),o("h1",nt,[s(l)==="fr"?(p(),m(q,{key:0},[e[2]||(e[2]=T("Je transforme des idées en produits ",-1)),e[3]||(e[3]=o("em",null,"vivants.",-1))],64)):(p(),m(q,{key:1},[e[4]||(e[4]=T("I turn ideas into ",-1)),e[5]||(e[5]=o("em",null,"living",-1)),e[6]||(e[6]=T(" products.",-1))],64))]),o("div",ot,[o("p",null,v(s(n)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),o("a",rt,v(s(n)("Voir les projets","See the work")),1)])])}}}),it=V(st,[["__scopeId","data-v-5697ba14"]]),at={class:"etiquette repere"},ct={class:"compte"},lt={class:"titre grand"},ut={class:"liste"},dt={class:"vignette","aria-hidden":"true"},vt=["src"],pt={class:"etiquette num"},mt={class:"nom"},ft={class:"etiquette role"},_t={class:"etiquette pile"},ht=["src"],xt=P({__name:"ListeProjets",setup(c){const n=Ve(be),{t:l,langue:i}=X(),u=we().app.baseURL,r=A(null),d=Pe(new Set);Ie(r,a=>{a!==null&&d.add(a)});const f=A(null);let e=()=>{},_=()=>{};const h=a=>a.image||De(a.slug)[0]||null,z=a=>String(a+1).padStart(2,"0"),b=a=>i.value==="en"&&a.roleEn?a.roleEn:a.role,D=a=>{e(a.clientX),_(a.clientY)};return N(()=>{const{$gsap:a}=ye();f.value&&(e=a.quickTo(f.value,"x",{duration:.6,ease:"power3"}),_=a.quickTo(f.value,"y",{duration:.6,ease:"power3"}))}),(a,w)=>{const Y=Fe,j=ze;return p(),m("section",{id:"projets",class:"section enveloppe",onPointermove:D},[o("p",at,[T(v(s(l)("Projets choisis","Selected work"))+" ",1),o("span",ct,"("+v(s(n).length)+")",1)]),o("h2",lt,[T(v(s(l)("Des projets qui vivent en","Projects that live in"))+" ",1),w[2]||(w[2]=o("em",null,"production.",-1))]),o("ol",ut,[(p(!0),m(q,null,re(s(n),(g,y)=>(p(),m("li",{key:g.id},[C(j,{to:"/projets/"+g.slug,class:W(["ligne",{estompe:s(r)!==null&&s(r)!==y}]),onPointerenter:B=>r.value=y,onPointerleave:w[0]||(w[0]=B=>r.value=null),onFocus:B=>r.value=y,onBlur:w[1]||(w[1]=B=>r.value=null)},{default:oe(()=>[o("span",dt,[h(g)?(p(),m("img",{key:0,src:s(u)+h(g),alt:"",width:"88",height:"55",loading:"lazy",decoding:"async"},null,8,vt)):(p(),Me(Y,{key:1}))]),o("span",pt,v(z(y)),1),o("span",mt,v(g.title),1),o("span",ft,v(b(g)),1),o("span",_t,v(g.technologies.slice(0,2).join(" · ")),1)]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),o("div",{ref_key:"apercu",ref:f,class:W(["apercu",{visible:s(r)!==null&&s(n)[s(r)]?.image}]),"aria-hidden":"true"},[(p(!0),m(q,null,re(s(n),(g,y)=>(p(),m(q,{key:g.id},[g.image&&s(d).has(y)?(p(),m("img",{key:0,src:s(u)+g.image,alt:"",width:"800",height:"500",class:W({montre:s(r)===y})},null,10,ht)):se("",!0)],64))),128))],2)],32)}}}),gt=V(xt,[["__scopeId","data-v-8c745480"]]),yt={id:"services",class:"section enveloppe"},wt={class:"etiquette repere"},bt={class:"titre grand"},zt={class:"grille"},Ct={class:"titre"},Lt={class:"etiquette"},$t=P({__name:"Services",setup(c){const{t:n}=X(),l=Ce(()=>[{nom:n("Développement web","Web development"),texte:n("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface","Interface design"),texte:n("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Mise en ligne et serveurs","Shipping and servers"),texte:n("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return(i,u)=>(p(),m("section",yt,[o("p",wt,v(s(n)("Ce que je fais","What I do")),1),o("h2",bt,[T(v(s(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),o("em",null,v(s(n)("serveur.","server.")),1)]),o("div",zt,[(p(!0),m(q,null,re(s(l),r=>(p(),m("article",{key:r.nom,class:"service"},[o("h3",Ct,v(r.nom),1),o("p",null,v(r.texte),1),o("p",Lt,v(r.outils),1)]))),128))])]))}}),kt=V($t,[["__scopeId","data-v-c91d19ae"]]),St=["aria-label"],Tt={class:"blog-haut"},qt={class:"blog-texte titre"},jt={class:"blog-lien titre",href:"https://houedanou.com",target:"_blank",rel:"noopener"},Bt=P({__name:"Blog",setup(c){const{t:n}=X();return(l,i)=>(p(),m("aside",{id:"blog",class:"section enveloppe blog","aria-label":s(n)("Blog","Blog")},[o("div",Tt,[i[0]||(i[0]=o("p",{class:"etiquette repere"},"Blog",-1)),o("p",qt,v(s(n)("J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.","I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.")),1)]),o("a",jt,[o("span",null,v(s(n)("Lire mon blog","Read my blog")),1),i[1]||(i[1]=o("span",{class:"blog-fleche","aria-hidden":"true"},"↗",-1))])],8,St))}}),It=V(Bt,[["__scopeId","data-v-7396d303"]]),Mt={};function Ft(c,n){const l=it,i=gt,u=kt,r=It,d=Ee;return p(),m("main",null,[C(l),C(i),C(u),C(r),C(d)])}const Dt=V(Mt,[["render",Ft]]);export{Dt as default};

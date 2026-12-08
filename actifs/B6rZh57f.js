import{d as T,o as D,l as H,m as O,s as Le,e as f,p as xe,q as ge,v as Z,x as ye,y as Se,z as $e,A as ne,B as ke,C as je,a as qe,D as we,E as be,b as Te,c as m,F as se,r as R,G as Ie,_ as N,u as U,f as o,k as C,H as oe,h as r,I as q,g as j,t as u,J as ze,K as X,j as Ce,w as Be,L as re,M as Me,N as Fe,O as Pe}from"./CC4B9x8P.js";import{o as Ve,c as Ee,_ as De}from"./9CGk99e5.js";import{u as Re}from"./QTur4cQS.js";const Ne=Symbol.for("nuxt:client-only"),A="<div></div>",Ae=T({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(c,{slots:n,attrs:l}){const i=xe(!1);D(()=>{i.value=!0});const d=ge();return d&&(d._nuxtClientOnly=!0),$e(Ne,!0),()=>{if(i.value){const e=n.default?.();return e&&e.length===1?[H(e[0],l)]:e}const s=n.fallback||n.placeholder;if(s)return O(s);const v=c.fallback||c.placeholder||"",p=Le(c.fallbackTag||c.placeholderTag,"span");return f(p,l,v)}}}),ee=new WeakMap;function He(c){if(ee.has(c))return ee.get(c);const n={...c};return n.render?n.render=(l,i,d,s,v,p)=>{if(s.mounted$??l.mounted$){const e=c.render?.bind(l)(l,i,d,s,v,p);return e.children===null||typeof e.children=="string"?H(e):O(e)}return Z(l._.vnode.el,A)}:n.template&&=`
      <template v-if="mounted$">${c.template}</template>
      <template v-else>${A}</template>
    `,n.setup=(l,i)=>{const d=ye(),s=xe(d.isHydrating===!1),v=ge();if(d.isHydrating){const e={...v.attrs},_=Oe(v);for(const h in e)delete v.attrs[h];D(()=>{Object.assign(v.attrs,e),v.vnode.dirs=_})}D(()=>{s.value=!0});const p=c.setup?.(l,i)||{};return Se(p)?Promise.resolve(p).then(e=>typeof e!="function"?(e||={},e.mounted$=s,e):(..._)=>{if(s.value||!d.isHydrating){const h=e(..._);return h.children===null||typeof h.children=="string"?H(h):O(h)}return Z(v?.vnode.el,A)}):typeof p=="function"?(...e)=>{if(s.value){const _=p(...e),h=n.inheritAttrs!==!1?i.attrs:void 0;return _.children===null||typeof _.children=="string"?H(_,h):O(_,h)}return Z(v?.vnode.el,A)}:Object.assign(p,{mounted$:s})},ee.set(c,n),n}function Oe(c){if(!c||!c.vnode.dirs)return null;const n=c.vnode.dirs;return c.vnode.dirs=null,n}const Xe=`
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
}`,te={l:1.12,h:.7,e:.045},Ue=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${Xe}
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
}`,We=`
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
}`,Ye=T({__name:"Forme.client",emits:["site","prete"],setup(c,{emit:n}){const l=n,i=ne("sur-forme",()=>!1),d=ne("forme-touchee",()=>!1),s=R(null),v=!window.__sans3d;let p=()=>{};return D(async()=>{if(!v)return;await new Promise(t=>"requestIdleCallback"in window?ke(()=>t(),{timeout:1500}):setTimeout(t,300));const e=await je(()=>import("./hJOSy1iD.js"),[],import.meta.url),_=qe(),h=we().app.baseURL,z=s.value;let b;try{b=new e.WebGLRenderer({canvas:z,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}b.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const V=new e.Scene,a=new e.PerspectiveCamera(35,1,.1,50);a.position.z=5.2;const w=be.filter(t=>t.image).slice(0,8),W=new e.TextureLoader,I=new Map,g=t=>{if(!I.has(t)){const x=W.load(h+w[t].image);x.minFilter=e.LinearFilter,x.generateMipmaps=!1,I.set(t,x)}return I.get(t)};let y=0,B=0;const Y={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new e.Vector2},uBoite:{value:new e.Vector3(te.l,te.h,te.e)},uSite:{value:g(0)},uNuit:{value:new e.Color("#232c56")},uSurface:{value:new e.Color("#192236")},uCuivre:{value:new e.Color("#c27a5b")},uLavande:{value:new e.Color("#8994e4")},uClair:{value:new e.Color("#f3eee5")}},L=new e.Mesh(new e.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new e.ShaderMaterial({vertexShader:Ue,fragmentShader:We,uniforms:Y,transparent:!0,premultipliedAlpha:!0}));V.add(L);let E=!0;const G=()=>{const{clientWidth:t,clientHeight:x}=z.parentElement;b.setSize(t,x,!1),a.aspect=t/x,a.updateProjectionMatrix(),E=t>900,L.position.x=E?1.5:0,L.scale.setScalar(E?.92:.62)};G(),window.addEventListener("resize",G);const S=new e.Vector2,ie=new e.Vector2,J=new e.Vector3;let M=!1;const K=(t,x)=>{const k=z.getBoundingClientRect();J.copy(L.position).project(a);const $=k.left+(J.x*.5+.5)*k.width,P=k.top+(-J.y*.5+.5)*k.height;return Math.hypot(t-$,x-P)<k.height*(E?.38:.3)},Q=t=>{t!==M&&(M=t,t?(B=y,Y.uSite.value=g(y),l("site",{titre:w[y].title,slug:w[y].slug}),y=(y+1)%w.length,g(y)):l("site",null))};let F=[];const ae=t=>{if(t&&!d.value){d.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}t&&(F.forEach(clearTimeout),F=[]),Q(t)},ce=t=>{if(ie.set(t.clientX/window.innerWidth-.5,t.clientY/window.innerHeight-.5),t.pointerType!=="mouse")return;const x=K(t.clientX,t.clientY);i.value=x,(x||!F.length)&&ae(x)},le=t=>{t.pointerType!=="mouse"&&K(t.clientX,t.clientY)&&ae(!M)},ue=t=>{t.pointerType!=="mouse"||t.button!==0||!M||!K(t.clientX,t.clientY)||t.target.closest("a, button, input, textarea")||(i.value=!1,Ie("/projets/"+w[B].slug))};window.addEventListener("pointermove",ce),window.addEventListener("pointerdown",le),window.addEventListener("click",ue);let de=!0;const ve=new IntersectionObserver(([t])=>{de=t.isIntersecting});ve.observe(z);const pe=performance.now();let me=0,fe=pe;const _e=()=>{if(me=requestAnimationFrame(_e),!de||document.hidden)return;const t=performance.now(),x=(t-pe)/1e3,k=Math.min((t-fe)/1e3,.1);fe=t,S.lerp(ie,.05);const $=Y;$.uTemps.value=x,$.uSouris.value.copy(S),$.uMorph.value+=((M?1:0)-$.uMorph.value)*(1-Math.exp(-k*5.5));const P=$.uMorph.value,he=Math.min(window.scrollY/window.innerHeight,1);$.uForce.value=.26+he*.3+Math.hypot(S.x,S.y)*.16,L.rotation.set((S.y*.6+x*.05)*(1-P)+S.y*.35*P,(S.x*.8+x*.08)*(1-P)+(S.x*.5-.18)*P,0),L.position.y=he*1.1+(E?0:.95),b.render(V,a)};if(_?b.render(V,a):_e(),z.classList.add("pret"),!_){l("prete");try{d.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}d.value||M||(F=[setTimeout(()=>Q(!0),1400),setTimeout(()=>{F=[],Q(!1)},3e3)])}p=()=>{cancelAnimationFrame(me),ve.disconnect(),window.removeEventListener("resize",G),window.removeEventListener("pointermove",ce),window.removeEventListener("pointerdown",le),window.removeEventListener("click",ue),F.forEach(clearTimeout),i.value=!1,I.forEach(t=>t.dispose()),L.geometry.dispose(),L.material.dispose(),b.dispose()}}),Te(()=>p()),(e,_)=>v?(m(),f("canvas",{key:0,ref_key:"toile",ref:s,class:"forme","aria-hidden":"true"},null,512)):se("",!0)}}),Ge=N(Ye,[["__scopeId","data-v-fe7a3b9d"]]),Je=He(Ge),Ke={id:"haut",class:"accroche enveloppe"},Qe={class:"accroche-fond"},Ze={key:1,class:"invite"},et={class:"souris"},tt={class:"doigt"},nt={class:"etiquette accroche-repere"},ot={class:"titre accroche-titre"},rt={class:"accroche-bas"},st={href:"#projets",class:"etiquette defiler"},it=T({__name:"Accroche",setup(c){const{t:n,langue:l}=U(),i=R(null),d=R(!1),s=ne("forme-touchee",()=>!1),v=Ce(()=>d.value&&!s.value&&!i.value);return(p,e)=>{const _=Je,h=Ae,z=ze;return m(),f("section",Ke,[o("div",Qe,[C(h,null,{default:oe(()=>[C(_,{onSite:e[0]||(e[0]=b=>i.value=b),onPrete:e[1]||(e[1]=b=>d.value=!0)})]),_:1})]),o("p",{class:X(["etiquette accroche-site",{visible:r(i)||r(v)}]),"aria-hidden":"true"},[r(i)?(m(),f(q,{key:0},[j(u(r(n)("Idée devenue site","Idea turned website"))+" : ",1),C(z,{to:"/projets/"+r(i).slug,tabindex:"-1"},{default:oe(()=>[o("b",null,u(r(i).titre),1)]),_:1},8,["to"])],64)):r(v)?(m(),f("b",Ze,[o("span",et,u(r(n)("Survole la forme","Hover the shape")),1),o("span",tt,u(r(n)("Touche la forme","Tap the shape")),1)])):se("",!0)],2),o("h1",nt,u(r(n)("Développeur web freelance à Abidjan","Freelance web developer in Abidjan")),1),o("p",ot,[r(l)==="fr"?(m(),f(q,{key:0},[e[2]||(e[2]=j("Je transforme des idées en produits ",-1)),e[3]||(e[3]=o("em",null,"vivants.",-1))],64)):(m(),f(q,{key:1},[e[4]||(e[4]=j("I turn ideas into ",-1)),e[5]||(e[5]=o("em",null,"living",-1)),e[6]||(e[6]=j(" products.",-1))],64))]),o("div",rt,[o("p",null,u(r(n)("Je conçois, je développe et je mets en ligne des sites et des applications web pour les entreprises de Côte d’Ivoire et d’ailleurs, du premier pixel au dernier serveur.","I design, build and ship websites and web apps for companies in Côte d’Ivoire and beyond, from the first pixel to the last server.")),1),o("a",st,u(r(n)("Voir les projets","See the work")),1)])])}}}),at=N(it,[["__scopeId","data-v-fb0414c9"]]),ct={class:"etiquette repere"},lt={class:"compte"},ut={class:"titre grand"},dt={class:"intro"},vt={class:"liste"},pt={class:"vignette","aria-hidden":"true"},mt=["src"],ft={class:"etiquette num"},_t={class:"nom"},ht={class:"etiquette role"},xt={class:"etiquette pile"},gt=["src"],yt=T({__name:"ListeProjets",setup(c){const n=Ve(be),{t:l,langue:i}=U(),d=we().app.baseURL,s=R(null),v=Pe(new Set);Be(s,a=>{a!==null&&v.add(a)});const p=R(null);let e=()=>{},_=()=>{};const h=a=>a.image||Ee(a.slug)[0]||null,z=a=>String(a+1).padStart(2,"0"),b=a=>i.value==="en"&&a.roleEn?a.roleEn:a.role,V=a=>{e(a.clientX),_(a.clientY)};return D(()=>{const{$gsap:a}=ye();p.value&&(e=a.quickTo(p.value,"x",{duration:.6,ease:"power3"}),_=a.quickTo(p.value,"y",{duration:.6,ease:"power3"}))}),(a,w)=>{const W=Fe,I=ze;return m(),f("section",{id:"projets",class:"section enveloppe",onPointermove:V},[o("p",ct,[j(u(r(l)("Projets choisis","Selected work"))+" ",1),o("span",lt,"("+u(r(n).length)+")",1)]),o("h2",ut,[j(u(r(l)("Des projets qui vivent en","Projects that live in"))+" ",1),w[2]||(w[2]=o("em",null,"production.",-1))]),o("p",dt,u(r(l)("Sites, applications et jeux développés pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom ou FeexPay. Chaque projet est en ligne : ouvrez-le pour voir le site.","Websites, apps and games built for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom or FeexPay. Every project is live: open it to see the site.")),1),o("ol",vt,[(m(!0),f(q,null,re(r(n),(g,y)=>(m(),f("li",{key:g.id},[C(I,{to:"/projets/"+g.slug,class:X(["ligne",{estompe:r(s)!==null&&r(s)!==y}]),onPointerenter:B=>s.value=y,onPointerleave:w[0]||(w[0]=B=>s.value=null),onFocus:B=>s.value=y,onBlur:w[1]||(w[1]=B=>s.value=null)},{default:oe(()=>[o("span",pt,[h(g)?(m(),f("img",{key:0,src:r(d)+h(g),alt:"",width:"88",height:"55",loading:"lazy",decoding:"async"},null,8,mt)):(m(),Me(W,{key:1}))]),o("span",ft,u(z(y)),1),o("span",_t,u(g.title),1),o("span",ht,u(b(g)),1),o("span",xt,u(g.technologies.slice(0,2).join(" · ")),1)]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),o("div",{ref_key:"apercu",ref:p,class:X(["apercu",{visible:r(s)!==null&&r(n)[r(s)]?.image}]),"aria-hidden":"true"},[(m(!0),f(q,null,re(r(n),(g,y)=>(m(),f(q,{key:g.id},[g.image&&r(v).has(y)?(m(),f("img",{key:0,src:r(d)+g.image,alt:"",width:"800",height:"500",class:X({montre:r(s)===y})},null,10,gt)):se("",!0)],64))),128))],2)],32)}}}),wt=N(yt,[["__scopeId","data-v-6ed027c8"]]),bt={id:"services",class:"section enveloppe"},zt={class:"etiquette repere"},Ct={class:"titre grand"},Lt={class:"grille"},St={class:"titre"},$t={class:"etiquette"},kt=T({__name:"Services",setup(c){const{t:n}=U(),l=Ce(()=>[{nom:n("Sites et applications web","Websites and web apps"),texte:n("Sites d’entreprise, applications métier (RH, CRM terrain), jeux et applications mobiles, avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en ligne.","Company websites, business apps (HR, field CRM), games and mobile apps, with Vue, Nuxt, Laravel and PHP. From prototype to launch."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface (UI/UX)","Interface design (UI/UX)"),texte:n("Maquettes Figma et design systems, puis intégration fidèle au pixel près. Vous voyez le site avant qu’il soit codé.","Figma mockups and design systems, then pixel-faithful integration. You see the site before it is coded."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Hébergement et maintenance","Hosting and maintenance"),texte:n("Mise en ligne, déploiement continu, sécurité et suivi des serveurs Linux, aussi après la livraison.","Launch, continuous deployment, security and Linux server monitoring, after delivery too."),outils:"Docker · GitLab CI/CD · Linux"}]);return(i,d)=>(m(),f("section",bt,[o("p",zt,u(r(n)("Services de développement web","Web development services")),1),o("h2",Ct,[j(u(r(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),o("em",null,u(r(n)("serveur.","server.")),1)]),o("div",Lt,[(m(!0),f(q,null,re(r(l),s=>(m(),f("article",{key:s.nom,class:"service"},[o("h3",St,u(s.nom),1),o("p",null,u(s.texte),1),o("p",$t,u(s.outils),1)]))),128))])]))}}),jt=N(kt,[["__scopeId","data-v-e1a5ba67"]]),qt=["aria-label"],Tt={class:"blog-haut"},It={class:"blog-texte titre"},Bt={class:"blog-lien titre",href:"https://houedanou.com",target:"_blank",rel:"noopener"},Mt=T({__name:"Blog",setup(c){const{t:n}=U();return(l,i)=>(m(),f("aside",{id:"blog",class:"section enveloppe blog","aria-label":r(n)("Blog","Blog")},[o("div",Tt,[i[0]||(i[0]=o("p",{class:"etiquette repere"},"Blog",-1)),o("p",It,u(r(n)("J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.","I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.")),1)]),o("a",Bt,[o("span",null,u(r(n)("Lire mon blog","Read my blog")),1),i[1]||(i[1]=o("span",{class:"blog-fleche","aria-hidden":"true"},"↗",-1))])],8,qt))}}),Ft=N(Mt,[["__scopeId","data-v-7396d303"]]),Dt=T({__name:"index",setup(c){return Re({link:[{rel:"canonical",href:"https://portfolio.houedanou.com/"}]}),(n,l)=>{const i=at,d=wt,s=jt,v=Ft,p=De;return m(),f("main",null,[C(i),C(d),C(s),C(v),C(p)])}}});export{Dt as default};

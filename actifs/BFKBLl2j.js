import{d as A,o as V,l as Y,m as U,s as Se,e as x,p as ze,q as Ce,v as re,x as K,y as je,z as Be,A as W,B as Ie,C as Me,a as Q,D as ke,E as Te,w as J,b as le,c as _,F as ue,r as I,G as Pe,_ as R,u as Z,f as o,k as L,H as ae,h as r,I as F,g as $,t as f,J as $e,K as G,j as Le,n as Fe,L as ce,M as Ve,N as qe,O as De}from"./BaDGVCrS.js";import{o as Ee,c as Ne,_ as Ae}from"./B5sN8DC3.js";const Re=Symbol.for("nuxt:client-only"),X="<div></div>",He=A({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(v,{slots:t,attrs:l}){const u=ze(!1);V(()=>{u.value=!0});const p=Ce();return p&&(p._nuxtClientOnly=!0),Be(Re,!0),()=>{if(u.value){const i=t.default?.();return i&&i.length===1?[Y(i[0],l)]:i}const n=t.fallback||t.placeholder;if(n)return U(n);const m=v.fallback||v.placeholder||"",d=Se(v.fallbackTag||v.placeholderTag,"span");return x(d,l,m)}}}),se=new WeakMap;function Oe(v){if(se.has(v))return se.get(v);const t={...v};return t.render?t.render=(l,u,p,n,m,d)=>{if(n.mounted$??l.mounted$){const i=v.render?.bind(l)(l,u,p,n,m,d);return i.children===null||typeof i.children=="string"?Y(i):U(i)}return re(l._.vnode.el,X)}:t.template&&=`
      <template v-if="mounted$">${v.template}</template>
      <template v-else>${X}</template>
    `,t.setup=(l,u)=>{const p=K(),n=ze(p.isHydrating===!1),m=Ce();if(p.isHydrating){const i={...m.attrs},s=We(m);for(const g in i)delete m.attrs[g];V(()=>{Object.assign(m.attrs,i),m.vnode.dirs=s})}V(()=>{n.value=!0});const d=v.setup?.(l,u)||{};return je(d)?Promise.resolve(d).then(i=>typeof i!="function"?(i||={},i.mounted$=n,i):(...s)=>{if(n.value||!p.isHydrating){const g=i(...s);return g.children===null||typeof g.children=="string"?Y(g):U(g)}return re(m?.vnode.el,X)}):typeof d=="function"?(...i)=>{if(n.value){const s=d(...i),g=t.inheritAttrs!==!1?u.attrs:void 0;return s.children===null||typeof s.children=="string"?Y(s,g):U(s,g)}return re(m?.vnode.el,X)}:Object.assign(d,{mounted$:n})},se.set(v,t),t}function We(v){if(!v||!v.vnode.dirs)return null;const t=v.vnode.dirs;return v.vnode.dirs=null,t}const Xe=`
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
}`,ie={l:1.12,h:.7,e:.045},Ye=`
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
}`,Ue=`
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
}`,Ge=A({__name:"Forme.client",emits:["site","prete"],setup(v,{emit:t}){const l=t,u=W("chargement-fini",()=>!1),p=W("sur-forme",()=>!1),n=W("forme-touchee",()=>!1),m=I(null),d=!window.__sans3d;let i=()=>{};return V(async()=>{if(!d)return;await new Promise(e=>"requestIdleCallback"in window?Ie(()=>e(),{timeout:1500}):setTimeout(e,300));const s=await Me(()=>import("./hJOSy1iD.js"),[],import.meta.url),g=Q(),z=ke().app.baseURL,a=m.value;let w;try{w=new s.WebGLRenderer({canvas:a,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}w.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const M=new s.Scene,C=new s.PerspectiveCamera(35,1,.1,50);C.position.z=5.2;const c=Te.filter(e=>e.image).slice(0,8),b=new s.TextureLoader,q=new Map,H=e=>{if(!q.has(e)){const y=b.load(z+c[e].image);y.minFilter=s.LinearFilter,y.generateMipmaps=!1,q.set(e,y)}return q.get(e)};let h=0,k=0;const P={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new s.Vector2},uBoite:{value:new s.Vector3(ie.l,ie.h,ie.e)},uSite:{value:H(0)},uNuit:{value:new s.Color("#232c56")},uSurface:{value:new s.Color("#192236")},uCuivre:{value:new s.Color("#c27a5b")},uLavande:{value:new s.Color("#8994e4")},uClair:{value:new s.Color("#f3eee5")}},S=new s.Mesh(new s.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new s.ShaderMaterial({vertexShader:Ye,fragmentShader:Ue,uniforms:P,transparent:!0,premultipliedAlpha:!0}));M.add(S);let O=!0;const ee=()=>{const{clientWidth:e,clientHeight:y}=a.parentElement;w.setSize(e,y,!1),C.aspect=e/y,C.updateProjectionMatrix(),O=e>900,S.position.x=O?1.5:0,S.scale.setScalar(O?.92:.62)};ee(),window.addEventListener("resize",ee);const j=new s.Vector2,de=new s.Vector2,te=new s.Vector3;let D=!1;const ne=(e,y)=>{const T=a.getBoundingClientRect();te.copy(S.position).project(C);const B=T.left+(te.x*.5+.5)*T.width,N=T.top+(-te.y*.5+.5)*T.height;return Math.hypot(e-B,y-N)<T.height*(O?.38:.3)},oe=e=>{e!==D&&(D=e,e?(k=h,P.uSite.value=H(h),l("site",{titre:c[h].title,slug:c[h].slug}),h=(h+1)%c.length,H(h)):l("site",null))};let E=[];const ve=e=>{if(e&&!n.value){n.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}e&&(E.forEach(clearTimeout),E=[]),oe(e)},pe=e=>{if(de.set(e.clientX/window.innerWidth-.5,e.clientY/window.innerHeight-.5),e.pointerType!=="mouse")return;const y=ne(e.clientX,e.clientY);p.value=y,(y||!E.length)&&ve(y)},me=e=>{e.pointerType!=="mouse"&&ne(e.clientX,e.clientY)&&ve(!D)},fe=e=>{e.pointerType!=="mouse"||e.button!==0||!D||!ne(e.clientX,e.clientY)||e.target.closest("a, button, input, textarea")||(p.value=!1,Pe("/projets/"+c[k].slug))};window.addEventListener("pointermove",pe),window.addEventListener("pointerdown",me),window.addEventListener("click",fe);let ge=!0;const _e=new IntersectionObserver(([e])=>{ge=e.isIntersecting});_e.observe(a);const xe=performance.now();let he=0,ye=xe;const we=()=>{if(he=requestAnimationFrame(we),!ge||document.hidden)return;const e=performance.now(),y=(e-xe)/1e3,T=Math.min((e-ye)/1e3,.1);ye=e,j.lerp(de,.05);const B=P;B.uTemps.value=y,B.uSouris.value.copy(j),B.uMorph.value+=((D?1:0)-B.uMorph.value)*(1-Math.exp(-T*5.5));const N=B.uMorph.value,be=Math.min(window.scrollY/window.innerHeight,1);B.uForce.value=.26+be*.3+Math.hypot(j.x,j.y)*.16,S.rotation.set((j.y*.6+y*.05)*(1-N)+j.y*.35*N,(j.x*.8+y*.08)*(1-N)+(j.x*.5-.18)*N,0),S.position.y=be*1.1+(O?0:.95),w.render(M,C)};if(g?w.render(M,C):we(),a.classList.add("pret"),!g){l("prete");try{n.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}const e=()=>{n.value||D||(E=[setTimeout(()=>oe(!0),1400),setTimeout(()=>{E=[],oe(!1)},3e3)])};if(u.value)e();else{const y=J(u,T=>{T&&(y(),e())})}}i=()=>{cancelAnimationFrame(he),_e.disconnect(),window.removeEventListener("resize",ee),window.removeEventListener("pointermove",pe),window.removeEventListener("pointerdown",me),window.removeEventListener("click",fe),E.forEach(clearTimeout),p.value=!1,q.forEach(e=>e.dispose()),S.geometry.dispose(),S.material.dispose(),w.dispose()}}),le(()=>i()),(s,g)=>d?(_(),x("canvas",{key:0,ref_key:"toile",ref:m,class:"forme","aria-hidden":"true"},null,512)):ue("",!0)}}),Je=R(Ge,[["__scopeId","data-v-45a0ebad"]]),Ke=Oe(Je),Qe={id:"haut",class:"accroche enveloppe"},Ze={class:"accroche-fond"},et={key:1,class:"invite"},tt={class:"souris"},nt={class:"doigt"},ot={class:"mono accroche-repere"},rt={class:"accroche-bas"},st={href:"#projets",class:"mono defiler"},it=A({__name:"Accroche",setup(v){const{t,langue:l}=Z(),u=W("chargement-fini",()=>!1),p=I(null),n=I(null),m=I(!1),d=W("forme-touchee",()=>!1),i=Le(()=>m.value&&!d.value&&!n.value);let s=null;const g=async()=>{if(Q()||!p.value||window.innerWidth<900)return;const{$gsap:z,$SplitText:a}=K();await Fe(),s?.revert();const w=a.create(p.value,{type:"lines",mask:"lines"});s=w,z.fromTo(w.lines,{yPercent:110},{yPercent:0,duration:1.2,ease:"power4.out",stagger:.09}),z.fromTo(".accroche-bas > *",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,delay:.5})};return J(u,z=>z&&g(),{immediate:!0}),J(l,()=>g()),V(()=>{u.value&&g()}),(z,a)=>{const w=Ke,M=He,C=$e;return _(),x("section",Qe,[o("div",Ze,[L(M,null,{default:ae(()=>[L(w,{onSite:a[0]||(a[0]=c=>n.value=c),onPrete:a[1]||(a[1]=c=>m.value=!0)})]),_:1})]),o("p",{class:G(["mono accroche-site",{visible:r(n)||r(i)}]),"aria-hidden":"true"},[r(n)?(_(),x(F,{key:0},[$(f(r(t)("Idée devenue site","Idea turned website"))+" : ",1),L(C,{to:"/projets/"+r(n).slug,tabindex:"-1"},{default:ae(()=>[o("b",null,f(r(n).titre),1),a[2]||(a[2]=$(" →",-1))]),_:1},8,["to"])],64)):r(i)?(_(),x("b",et,[o("span",tt,f(r(t)("Survole la forme","Hover the shape")),1),o("span",nt,f(r(t)("Touche la forme","Tap the shape")),1)])):ue("",!0)],2),o("p",ot,f(r(t)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),(_(),x("h1",{ref_key:"titre",ref:p,class:"titre accroche-titre",key:r(l)},[r(l)==="fr"?(_(),x(F,{key:0},[a[3]||(a[3]=$("Je transforme des idées en produits ",-1)),a[4]||(a[4]=o("em",null,"vivants.",-1))],64)):(_(),x(F,{key:1},[a[5]||(a[5]=$("I turn ideas into ",-1)),a[6]||(a[6]=o("em",null,"living",-1)),a[7]||(a[7]=$(" products.",-1))],64))])),o("div",rt,[o("p",null,f(r(t)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),o("a",st,[$(f(r(t)("Voir les projets","See the work"))+" ",1),a[8]||(a[8]=o("span",{"aria-hidden":"true"},"↓",-1))])])])}}}),at=R(it,[["__scopeId","data-v-a64a7542"]]),ct={class:"mono repere"},lt={class:"compte"},ut={class:"titre grand"},dt={class:"liste"},vt={class:"vignette","aria-hidden":"true"},pt=["src"],mt={class:"mono num"},ft={class:"nom"},gt={class:"mono role"},_t={class:"mono pile"},xt=["src"],ht=A({__name:"ListeProjets",setup(v){const t=Ee(Te),{t:l,langue:u}=Z(),p=ke().app.baseURL,n=I(null),m=De(new Set);J(n,c=>{c!==null&&m.add(c)});const d=I(null),i=I(null);let s=()=>{},g=()=>{},z=null;const a=c=>c.image||Ne(c.slug)[0]||null,w=c=>String(c+1).padStart(2,"0"),M=c=>u.value==="en"&&c.roleEn?c.roleEn:c.role,C=c=>{s(c.clientX),g(c.clientY)};return V(()=>{const{$gsap:c,$ScrollTrigger:b}=K();d.value&&(s=c.quickTo(d.value,"x",{duration:.6,ease:"power3"}),g=c.quickTo(d.value,"y",{duration:.6,ease:"power3"})),!Q()&&(z=c.context(()=>{c.fromTo(".liste > li",{opacity:0,y:28},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.035,scrollTrigger:{trigger:i.value,start:"top 72%"}})},i.value),b.refresh())}),le(()=>z?.revert()),(c,b)=>{const q=qe,H=$e;return _(),x("section",{id:"projets",ref_key:"section",ref:i,class:"section enveloppe",onPointermove:C},[o("p",ct,[$(f(r(l)("Projets choisis","Selected work"))+" ",1),o("span",lt,"("+f(r(t).length)+")",1)]),o("h2",ut,[$(f(r(l)("Des projets qui vivent en","Projects that live in"))+" ",1),b[2]||(b[2]=o("em",null,"production.",-1))]),o("ol",dt,[(_(!0),x(F,null,ce(r(t),(h,k)=>(_(),x("li",{key:h.id},[L(H,{to:"/projets/"+h.slug,class:G(["ligne",{estompe:r(n)!==null&&r(n)!==k}]),onPointerenter:P=>n.value=k,onPointerleave:b[0]||(b[0]=P=>n.value=null),onFocus:P=>n.value=k,onBlur:b[1]||(b[1]=P=>n.value=null)},{default:ae(()=>[o("span",vt,[a(h)?(_(),x("img",{key:0,src:r(p)+a(h),alt:"",width:"88",height:"55",loading:"lazy",decoding:"async"},null,8,pt)):(_(),Ve(q,{key:1}))]),o("span",mt,f(w(k)),1),o("span",ft,f(h.title),1),o("span",gt,f(M(h)),1),o("span",_t,f(h.technologies.slice(0,2).join(" · ")),1),b[3]||(b[3]=o("span",{class:"fleche","aria-hidden":"true"},"→",-1))]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),o("div",{ref_key:"apercu",ref:d,class:G(["apercu",{visible:r(n)!==null&&r(t)[r(n)]?.image}]),"aria-hidden":"true"},[(_(!0),x(F,null,ce(r(t),(h,k)=>(_(),x(F,{key:h.id},[h.image&&r(m).has(k)?(_(),x("img",{key:0,src:r(p)+h.image,alt:"",class:G({montre:r(n)===k})},null,10,xt)):ue("",!0)],64))),128))],2)],544)}}}),yt=R(ht,[["__scopeId","data-v-18cc151a"]]),wt={class:"mono repere"},bt={class:"titre grand"},zt={class:"grille"},Ct={class:"titre"},kt={class:"mono"},Tt=A({__name:"Services",setup(v){const{t}=Z(),l=I(null);let u=null;const p=Le(()=>[{nom:t("Développement web","Web development"),texte:t("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:t("Design d’interface","Interface design"),texte:t("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:t("Mise en ligne et serveurs","Shipping and servers"),texte:t("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return V(()=>{if(Q())return;const{$gsap:n}=K();u=n.context(()=>{n.fromTo(".service",{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:l.value,start:"top 70%"}})},l.value)}),le(()=>u?.revert()),(n,m)=>(_(),x("section",{id:"services",ref_key:"section",ref:l,class:"section enveloppe"},[o("p",wt,f(r(t)("Ce que je fais","What I do")),1),o("h2",bt,[$(f(r(t)("Du premier pixel au dernier","From first pixel to last"))+" ",1),o("em",null,f(r(t)("serveur.","server.")),1)]),o("div",zt,[(_(!0),x(F,null,ce(r(p),d=>(_(),x("article",{key:d.nom,class:"service"},[o("h3",Ct,f(d.nom),1),o("p",null,f(d.texte),1),o("p",kt,f(d.outils),1)]))),128))])],512))}}),$t=R(Tt,[["__scopeId","data-v-10f3725f"]]),Lt=["aria-label"],St={class:"blog-haut"},jt={class:"blog-texte titre"},Bt={class:"blog-lien titre",href:"https://houedanou.com",target:"_blank",rel:"noopener"},It=A({__name:"Blog",setup(v){const{t}=Z();return(l,u)=>(_(),x("aside",{id:"blog",class:"section enveloppe blog","aria-label":r(t)("Blog","Blog")},[o("div",St,[u[0]||(u[0]=o("p",{class:"mono repere"},"Blog",-1)),o("p",jt,f(r(t)("J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.","I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.")),1)]),o("a",Bt,[o("span",null,f(r(t)("Lire mon blog","Read my blog")),1),u[1]||(u[1]=o("span",{class:"blog-fleche","aria-hidden":"true"},"↗",-1))])],8,Lt))}}),Mt=R(It,[["__scopeId","data-v-73008184"]]),Pt={};function Ft(v,t){const l=at,u=yt,p=$t,n=Mt,m=Ae;return _(),x("main",null,[L(l),L(u),L(p),L(n),L(m)])}const Dt=R(Pt,[["render",Ft]]);export{Dt as default};

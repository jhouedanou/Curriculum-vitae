import{d as O,o as V,c as Y,h as U,s as $e,a as _,b as ze,g as Ce,e as oe,u as K,i as Me,p as je,f as H,r as Ie,_ as Be,j as Q,k as ke,l as Te,w as J,m as ce,n as g,q as le,t as I,v as Pe,x as W,y as ue,z as s,A as j,B as ie,C as r,F,D as L,E as x,G as Le,H as G,I as Se,J as Fe,K as ae,L as Ve,M as De,N as Ee}from"./sIS3wKN1.js";import{o as qe,c as Ne,_ as Ae}from"./B91QH0sb.js";const Re=Symbol.for("nuxt:client-only"),X="<div></div>",He=O({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(d,{slots:n,attrs:l}){const m=ze(!1);V(()=>{m.value=!0});const v=Ce();return v&&(v._nuxtClientOnly=!0),je(Re,!0),()=>{if(m.value){const i=n.default?.();return i&&i.length===1?[Y(i[0],l)]:i}const t=n.fallback||n.placeholder;if(t)return U(t);const p=d.fallback||d.placeholder||"",u=$e(d.fallbackTag||d.placeholderTag,"span");return _(u,l,p)}}}),re=new WeakMap;function Oe(d){if(re.has(d))return re.get(d);const n={...d};return n.render?n.render=(l,m,v,t,p,u)=>{if(t.mounted$??l.mounted$){const i=d.render?.bind(l)(l,m,v,t,p,u);return i.children===null||typeof i.children=="string"?Y(i):U(i)}return oe(l._.vnode.el,X)}:n.template&&=`
      <template v-if="mounted$">${d.template}</template>
      <template v-else>${X}</template>
    `,n.setup=(l,m)=>{const v=K(),t=ze(v.isHydrating===!1),p=Ce();if(v.isHydrating){const i={...p.attrs},o=We(p);for(const f in i)delete p.attrs[f];V(()=>{Object.assign(p.attrs,i),p.vnode.dirs=o})}V(()=>{t.value=!0});const u=d.setup?.(l,m)||{};return Me(u)?Promise.resolve(u).then(i=>typeof i!="function"?(i||={},i.mounted$=t,i):(...o)=>{if(t.value||!v.isHydrating){const f=i(...o);return f.children===null||typeof f.children=="string"?Y(f):U(f)}return oe(p?.vnode.el,X)}):typeof u=="function"?(...i)=>{if(t.value){const o=u(...i),f=n.inheritAttrs!==!1?m.attrs:void 0;return o.children===null||typeof o.children=="string"?Y(o,f):U(o,f)}return oe(p?.vnode.el,X)}:Object.assign(u,{mounted$:t})},re.set(d,n),n}function We(d){if(!d||!d.vnode.dirs)return null;const n=d.vnode.dirs;return d.vnode.dirs=null,n}const Xe=`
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
}`,se={l:1.12,h:.7,e:.045},Ye=`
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
}`,Ge=O({__name:"Forme.client",emits:["site","prete"],setup(d,{emit:n}){const l=n,m=H("chargement-fini",()=>!1),v=H("sur-forme",()=>!1),t=H("forme-touchee",()=>!1),p=I(null),u=!window.__sans3d;let i=()=>{};return V(async()=>{if(!u)return;await new Promise(e=>"requestIdleCallback"in window?Ie(()=>e(),{timeout:1500}):setTimeout(e,300));const o=await Be(()=>import("./hJOSy1iD.js"),[],import.meta.url),f=Q(),z=ke().app.baseURL,a=p.value;let w;try{w=new o.WebGLRenderer({canvas:a,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}w.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const B=new o.Scene,C=new o.PerspectiveCamera(35,1,.1,50);C.position.z=5.2;const c=Te.filter(e=>e.image).slice(0,8),b=new o.TextureLoader,D=new Map,A=e=>{if(!D.has(e)){const y=b.load(z+c[e].image);y.minFilter=o.LinearFilter,y.generateMipmaps=!1,D.set(e,y)}return D.get(e)};let h=0,k=0;const P={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new o.Vector2},uBoite:{value:new o.Vector3(se.l,se.h,se.e)},uSite:{value:A(0)},uNuit:{value:new o.Color("#232c56")},uSurface:{value:new o.Color("#192236")},uCuivre:{value:new o.Color("#c27a5b")},uLavande:{value:new o.Color("#8994e4")},uClair:{value:new o.Color("#f3eee5")}},S=new o.Mesh(new o.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new o.ShaderMaterial({vertexShader:Ye,fragmentShader:Ue,uniforms:P,transparent:!0,premultipliedAlpha:!0}));B.add(S);let R=!0;const Z=()=>{const{clientWidth:e,clientHeight:y}=a.parentElement;w.setSize(e,y,!1),C.aspect=e/y,C.updateProjectionMatrix(),R=e>900,S.position.x=R?1.5:0,S.scale.setScalar(R?.92:.62)};Z(),window.addEventListener("resize",Z);const $=new o.Vector2,ve=new o.Vector2,ee=new o.Vector3;let E=!1;const te=(e,y)=>{const T=a.getBoundingClientRect();ee.copy(S.position).project(C);const M=T.left+(ee.x*.5+.5)*T.width,N=T.top+(-ee.y*.5+.5)*T.height;return Math.hypot(e-M,y-N)<T.height*(R?.38:.3)},ne=e=>{e!==E&&(E=e,e?(k=h,P.uSite.value=A(h),l("site",{titre:c[h].title,slug:c[h].slug}),h=(h+1)%c.length,A(h)):l("site",null))};let q=[];const de=e=>{if(e&&!t.value){t.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}e&&(q.forEach(clearTimeout),q=[]),ne(e)},pe=e=>{if(ve.set(e.clientX/window.innerWidth-.5,e.clientY/window.innerHeight-.5),e.pointerType!=="mouse")return;const y=te(e.clientX,e.clientY);v.value=y,(y||!q.length)&&de(y)},me=e=>{e.pointerType!=="mouse"&&te(e.clientX,e.clientY)&&de(!E)},fe=e=>{e.pointerType!=="mouse"||e.button!==0||!E||!te(e.clientX,e.clientY)||e.target.closest("a, button, input, textarea")||(v.value=!1,Pe("/projets/"+c[k].slug))};window.addEventListener("pointermove",pe),window.addEventListener("pointerdown",me),window.addEventListener("click",fe);let xe=!0;const he=new IntersectionObserver(([e])=>{xe=e.isIntersecting});he.observe(a);const ge=performance.now();let _e=0,ye=ge;const we=()=>{if(_e=requestAnimationFrame(we),!xe||document.hidden)return;const e=performance.now(),y=(e-ge)/1e3,T=Math.min((e-ye)/1e3,.1);ye=e,$.lerp(ve,.05);const M=P;M.uTemps.value=y,M.uSouris.value.copy($),M.uMorph.value+=((E?1:0)-M.uMorph.value)*(1-Math.exp(-T*5.5));const N=M.uMorph.value,be=Math.min(window.scrollY/window.innerHeight,1);M.uForce.value=.26+be*.3+Math.hypot($.x,$.y)*.16,S.rotation.set(($.y*.6+y*.05)*(1-N)+$.y*.35*N,($.x*.8+y*.08)*(1-N)+($.x*.5-.18)*N,0),S.position.y=be*1.1+(R?0:.95),w.render(B,C)};if(f?w.render(B,C):we(),a.classList.add("pret"),!f){l("prete");try{t.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}const e=()=>{t.value||E||(q=[setTimeout(()=>ne(!0),1400),setTimeout(()=>{q=[],ne(!1)},3e3)])};if(m.value)e();else{const y=J(m,T=>{T&&(y(),e())})}}i=()=>{cancelAnimationFrame(_e),he.disconnect(),window.removeEventListener("resize",Z),window.removeEventListener("pointermove",pe),window.removeEventListener("pointerdown",me),window.removeEventListener("click",fe),q.forEach(clearTimeout),v.value=!1,D.forEach(e=>e.dispose()),S.geometry.dispose(),S.material.dispose(),w.dispose()}}),ce(()=>i()),(o,f)=>u?(g(),_("canvas",{key:0,ref_key:"toile",ref:p,class:"forme","aria-hidden":"true"},null,512)):le("",!0)}}),Je=W(Ge,[["__scopeId","data-v-45a0ebad"]]),Ke=Oe(Je),Qe={id:"haut",class:"accroche enveloppe"},Ze={class:"accroche-fond"},et={key:1,class:"invite"},tt={class:"souris"},nt={class:"doigt"},ot={class:"mono accroche-repere"},rt={class:"accroche-bas"},st={href:"#projets",class:"mono defiler"},it=O({__name:"Accroche",setup(d){const{t:n,langue:l}=ue(),m=H("chargement-fini",()=>!1),v=I(null),t=I(null),p=I(!1),u=H("forme-touchee",()=>!1),i=Se(()=>p.value&&!u.value&&!t.value);let o=null;const f=async()=>{if(Q()||!v.value||window.innerWidth<900)return;const{$gsap:z,$SplitText:a}=K();await Fe(),o?.revert();const w=a.create(v.value,{type:"lines",mask:"lines"});o=w,z.fromTo(w.lines,{yPercent:110},{yPercent:0,duration:1.2,ease:"power4.out",stagger:.09}),z.fromTo(".accroche-bas > *",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,delay:.5})};return J(m,z=>z&&f(),{immediate:!0}),J(l,()=>f()),V(()=>{m.value&&f()}),(z,a)=>{const w=Ke,B=He,C=Le;return g(),_("section",Qe,[s("div",Ze,[j(B,null,{default:ie(()=>[j(w,{onSite:a[0]||(a[0]=c=>t.value=c),onPrete:a[1]||(a[1]=c=>p.value=!0)})]),_:1})]),s("p",{class:G(["mono accroche-site",{visible:r(t)||r(i)}]),"aria-hidden":"true"},[r(t)?(g(),_(F,{key:0},[L(x(r(n)("Idée devenue site","Idea turned website"))+" : ",1),j(C,{to:"/projets/"+r(t).slug,tabindex:"-1"},{default:ie(()=>[s("b",null,x(r(t).titre),1),a[2]||(a[2]=L(" →",-1))]),_:1},8,["to"])],64)):r(i)?(g(),_("b",et,[s("span",tt,x(r(n)("Survole la forme","Hover the shape")),1),s("span",nt,x(r(n)("Touche la forme","Tap the shape")),1)])):le("",!0)],2),s("p",ot,x(r(n)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),(g(),_("h1",{ref_key:"titre",ref:v,class:"titre accroche-titre",key:r(l)},[r(l)==="fr"?(g(),_(F,{key:0},[a[3]||(a[3]=L("Je transforme des idées en produits ",-1)),a[4]||(a[4]=s("em",null,"vivants.",-1))],64)):(g(),_(F,{key:1},[a[5]||(a[5]=L("I turn ideas into ",-1)),a[6]||(a[6]=s("em",null,"living",-1)),a[7]||(a[7]=L(" products.",-1))],64))])),s("div",rt,[s("p",null,x(r(n)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),s("a",st,[L(x(r(n)("Voir les projets","See the work"))+" ",1),a[8]||(a[8]=s("span",{"aria-hidden":"true"},"↓",-1))])])])}}}),at=W(it,[["__scopeId","data-v-a64a7542"]]),ct={class:"mono repere"},lt={class:"compte"},ut={class:"titre grand"},vt={class:"liste"},dt={class:"vignette","aria-hidden":"true"},pt=["src"],mt={class:"mono num"},ft={class:"nom"},xt={class:"mono role"},ht={class:"mono pile"},gt=["src"],_t=O({__name:"ListeProjets",setup(d){const n=qe(Te),{t:l,langue:m}=ue(),v=ke().app.baseURL,t=I(null),p=Ee(new Set);J(t,c=>{c!==null&&p.add(c)});const u=I(null),i=I(null);let o=()=>{},f=()=>{},z=null;const a=c=>c.image||Ne(c.slug)[0]||null,w=c=>String(c+1).padStart(2,"0"),B=c=>m.value==="en"&&c.roleEn?c.roleEn:c.role,C=c=>{o(c.clientX),f(c.clientY)};return V(()=>{const{$gsap:c,$ScrollTrigger:b}=K();u.value&&(o=c.quickTo(u.value,"x",{duration:.6,ease:"power3"}),f=c.quickTo(u.value,"y",{duration:.6,ease:"power3"})),!Q()&&(z=c.context(()=>{c.fromTo(".liste > li",{opacity:0,y:28},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.035,scrollTrigger:{trigger:i.value,start:"top 72%"}})},i.value),b.refresh())}),ce(()=>z?.revert()),(c,b)=>{const D=De,A=Le;return g(),_("section",{id:"projets",ref_key:"section",ref:i,class:"section enveloppe",onPointermove:C},[s("p",ct,[L(x(r(l)("Projets choisis","Selected work"))+" ",1),s("span",lt,"("+x(r(n).length)+")",1)]),s("h2",ut,[L(x(r(l)("Des projets qui vivent en","Projects that live in"))+" ",1),b[2]||(b[2]=s("em",null,"production.",-1))]),s("ol",vt,[(g(!0),_(F,null,ae(r(n),(h,k)=>(g(),_("li",{key:h.id},[j(A,{to:"/projets/"+h.slug,class:G(["ligne",{estompe:r(t)!==null&&r(t)!==k}]),onPointerenter:P=>t.value=k,onPointerleave:b[0]||(b[0]=P=>t.value=null),onFocus:P=>t.value=k,onBlur:b[1]||(b[1]=P=>t.value=null)},{default:ie(()=>[s("span",dt,[a(h)?(g(),_("img",{key:0,src:r(v)+a(h),alt:"",width:"88",height:"55",loading:"lazy",decoding:"async"},null,8,pt)):(g(),Ve(D,{key:1}))]),s("span",mt,x(w(k)),1),s("span",ft,x(h.title),1),s("span",xt,x(B(h)),1),s("span",ht,x(h.technologies.slice(0,2).join(" · ")),1),b[3]||(b[3]=s("span",{class:"fleche","aria-hidden":"true"},"→",-1))]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),s("div",{ref_key:"apercu",ref:u,class:G(["apercu",{visible:r(t)!==null&&r(n)[r(t)]?.image}]),"aria-hidden":"true"},[(g(!0),_(F,null,ae(r(n),(h,k)=>(g(),_(F,{key:h.id},[h.image&&r(p).has(k)?(g(),_("img",{key:0,src:r(v)+h.image,alt:"",class:G({montre:r(t)===k})},null,10,gt)):le("",!0)],64))),128))],2)],544)}}}),yt=W(_t,[["__scopeId","data-v-18cc151a"]]),wt={class:"mono repere"},bt={class:"titre grand"},zt={class:"grille"},Ct={class:"titre"},kt={class:"mono"},Tt=O({__name:"Services",setup(d){const{t:n}=ue(),l=I(null);let m=null;const v=Se(()=>[{nom:n("Développement web","Web development"),texte:n("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface","Interface design"),texte:n("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Mise en ligne et serveurs","Shipping and servers"),texte:n("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return V(()=>{if(Q())return;const{$gsap:t}=K();m=t.context(()=>{t.fromTo(".service",{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:l.value,start:"top 70%"}})},l.value)}),ce(()=>m?.revert()),(t,p)=>(g(),_("section",{id:"services",ref_key:"section",ref:l,class:"section enveloppe"},[s("p",wt,x(r(n)("Ce que je fais","What I do")),1),s("h2",bt,[L(x(r(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),s("em",null,x(r(n)("serveur.","server.")),1)]),s("div",zt,[(g(!0),_(F,null,ae(r(v),u=>(g(),_("article",{key:u.nom,class:"service"},[s("h3",Ct,x(u.nom),1),s("p",null,x(u.texte),1),s("p",kt,x(u.outils),1)]))),128))])],512))}}),Lt=W(Tt,[["__scopeId","data-v-10f3725f"]]),St={};function $t(d,n){const l=at,m=yt,v=Lt,t=Ae;return g(),_("main",null,[j(l),j(m),j(v),j(t)])}const It=W(St,[["render",$t]]);export{It as default};

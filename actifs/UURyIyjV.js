import{d as A,o as F,c as O,h as W,s as $e,a as y,b as ze,g as Ce,e as ne,u as U,i as je,p as Me,f as N,r as Ie,_ as Pe,j as G,k as ke,l as Te,w as Y,m as ae,n as _,q as ce,t as I,v as Be,x as R,y as le,z as i,A as M,B as se,C as r,F as B,D as L,E as x,G as Le,H as X,I as Se,J as Fe,K as ie,L as Ve}from"./-yKd3F3i.js";import{o as De,_ as Ee}from"./DS4hs2AW.js";const qe=Symbol.for("nuxt:client-only"),H="<div></div>",Ne=A({name:"ClientOnly",inheritAttrs:!1,props:["fallback","placeholder","placeholderTag","fallbackTag"],setup(v,{slots:n,attrs:c}){const m=ze(!1);F(()=>{m.value=!0});const d=Ce();return d&&(d._nuxtClientOnly=!0),Me(qe,!0),()=>{if(m.value){const s=n.default?.();return s&&s.length===1?[O(s[0],c)]:s}const t=n.fallback||n.placeholder;if(t)return W(t);const p=v.fallback||v.placeholder||"",u=$e(v.fallbackTag||v.placeholderTag,"span");return y(u,c,p)}}}),oe=new WeakMap;function Ae(v){if(oe.has(v))return oe.get(v);const n={...v};return n.render?n.render=(c,m,d,t,p,u)=>{if(t.mounted$??c.mounted$){const s=v.render?.bind(c)(c,m,d,t,p,u);return s.children===null||typeof s.children=="string"?O(s):W(s)}return ne(c._.vnode.el,H)}:n.template&&=`
      <template v-if="mounted$">${v.template}</template>
      <template v-else>${H}</template>
    `,n.setup=(c,m)=>{const d=U(),t=ze(d.isHydrating===!1),p=Ce();if(d.isHydrating){const s={...p.attrs},o=Re(p);for(const f in s)delete p.attrs[f];F(()=>{Object.assign(p.attrs,s),p.vnode.dirs=o})}F(()=>{t.value=!0});const u=v.setup?.(c,m)||{};return je(u)?Promise.resolve(u).then(s=>typeof s!="function"?(s||={},s.mounted$=t,s):(...o)=>{if(t.value||!d.isHydrating){const f=s(...o);return f.children===null||typeof f.children=="string"?O(f):W(f)}return ne(p?.vnode.el,H)}):typeof u=="function"?(...s)=>{if(t.value){const o=u(...s),f=n.inheritAttrs!==!1?m.attrs:void 0;return o.children===null||typeof o.children=="string"?O(o,f):W(o,f)}return ne(p?.vnode.el,H)}:Object.assign(u,{mounted$:t})},oe.set(v,n),n}function Re(v){if(!v||!v.vnode.dirs)return null;const n=v.vnode.dirs;return v.vnode.dirs=null,n}const He=`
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
}`,re={l:1.12,h:.7,e:.045},Oe=`
uniform float uTemps; uniform float uForce; uniform float uMorph; uniform vec2 uSouris; uniform vec3 uBoite;
varying vec3 vNormale; varying vec3 vVue; varying float vRelief; varying vec3 vBoite;
${He}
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
}`,Xe=A({__name:"Forme.client",emits:["site","prete"],setup(v,{emit:n}){const c=n,m=N("chargement-fini",()=>!1),d=N("sur-forme",()=>!1),t=N("forme-touchee",()=>!1),p=I(null),u=!window.__sans3d;let s=()=>{};return F(async()=>{if(!u)return;await new Promise(e=>"requestIdleCallback"in window?Ie(()=>e(),{timeout:1500}):setTimeout(e,300));const o=await Pe(()=>import("./hJOSy1iD.js"),[],import.meta.url),f=G(),k=ke().app.baseURL,a=p.value;let b;try{b=new o.WebGLRenderer({canvas:a,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}b.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<720?1.5:2));const P=new o.Scene,l=new o.PerspectiveCamera(35,1,.1,50);l.position.z=5.2;const h=Te.filter(e=>e.image).slice(0,8),J=new o.TextureLoader,w=new Map,z=e=>{if(!w.has(e)){const g=J.load(k+h[e].image);g.minFilter=o.LinearFilter,g.generateMipmaps=!1,w.set(e,g)}return w.get(e)};let C=0,ue=0;const K={uTemps:{value:0},uForce:{value:.26},uMorph:{value:0},uSouris:{value:new o.Vector2},uBoite:{value:new o.Vector3(re.l,re.h,re.e)},uSite:{value:z(0)},uNuit:{value:new o.Color("#232c56")},uSurface:{value:new o.Color("#192236")},uCuivre:{value:new o.Color("#c27a5b")},uLavande:{value:new o.Color("#8994e4")},uClair:{value:new o.Color("#f3eee5")}},S=new o.Mesh(new o.IcosahedronGeometry(1.25,window.innerWidth<720?40:96),new o.ShaderMaterial({vertexShader:Oe,fragmentShader:We,uniforms:K,transparent:!0,premultipliedAlpha:!0}));P.add(S);let q=!0;const Q=()=>{const{clientWidth:e,clientHeight:g}=a.parentElement;b.setSize(e,g,!1),l.aspect=e/g,l.updateProjectionMatrix(),q=e>900,S.position.x=q?1.5:0,S.scale.setScalar(q?.92:.62)};Q(),window.addEventListener("resize",Q);const $=new o.Vector2,ve=new o.Vector2,Z=new o.Vector3;let V=!1;const ee=(e,g)=>{const T=a.getBoundingClientRect();Z.copy(S.position).project(l);const j=T.left+(Z.x*.5+.5)*T.width,E=T.top+(-Z.y*.5+.5)*T.height;return Math.hypot(e-j,g-E)<T.height*(q?.38:.3)},te=e=>{e!==V&&(V=e,e?(ue=C,K.uSite.value=z(C),c("site",{titre:h[C].title,slug:h[C].slug}),C=(C+1)%h.length,z(C)):c("site",null))};let D=[];const de=e=>{if(e&&!t.value){t.value=!0;try{sessionStorage.setItem("forme-touchee","1")}catch{}}e&&(D.forEach(clearTimeout),D=[]),te(e)},pe=e=>{if(ve.set(e.clientX/window.innerWidth-.5,e.clientY/window.innerHeight-.5),e.pointerType!=="mouse")return;const g=ee(e.clientX,e.clientY);d.value=g,(g||!D.length)&&de(g)},me=e=>{e.pointerType!=="mouse"&&ee(e.clientX,e.clientY)&&de(!V)},fe=e=>{e.pointerType!=="mouse"||e.button!==0||!V||!ee(e.clientX,e.clientY)||e.target.closest("a, button, input, textarea")||(d.value=!1,Be("/projets/"+h[ue].slug))};window.addEventListener("pointermove",pe),window.addEventListener("pointerdown",me),window.addEventListener("click",fe);let xe=!0;const he=new IntersectionObserver(([e])=>{xe=e.isIntersecting});he.observe(a);const ge=performance.now();let ye=0,_e=ge;const we=()=>{if(ye=requestAnimationFrame(we),!xe||document.hidden)return;const e=performance.now(),g=(e-ge)/1e3,T=Math.min((e-_e)/1e3,.1);_e=e,$.lerp(ve,.05);const j=K;j.uTemps.value=g,j.uSouris.value.copy($),j.uMorph.value+=((V?1:0)-j.uMorph.value)*(1-Math.exp(-T*5.5));const E=j.uMorph.value,be=Math.min(window.scrollY/window.innerHeight,1);j.uForce.value=.26+be*.3+Math.hypot($.x,$.y)*.16,S.rotation.set(($.y*.6+g*.05)*(1-E)+$.y*.35*E,($.x*.8+g*.08)*(1-E)+($.x*.5-.18)*E,0),S.position.y=be*1.1+(q?0:.95),b.render(P,l)};if(f?b.render(P,l):we(),a.classList.add("pret"),!f){c("prete");try{t.value=sessionStorage.getItem("forme-touchee")==="1"}catch{}const e=()=>{t.value||V||(D=[setTimeout(()=>te(!0),1400),setTimeout(()=>{D=[],te(!1)},3e3)])};if(m.value)e();else{const g=Y(m,T=>{T&&(g(),e())})}}s=()=>{cancelAnimationFrame(ye),he.disconnect(),window.removeEventListener("resize",Q),window.removeEventListener("pointermove",pe),window.removeEventListener("pointerdown",me),window.removeEventListener("click",fe),D.forEach(clearTimeout),d.value=!1,w.forEach(e=>e.dispose()),S.geometry.dispose(),S.material.dispose(),b.dispose()}}),ae(()=>s()),(o,f)=>u?(_(),y("canvas",{key:0,ref_key:"toile",ref:p,class:"forme","aria-hidden":"true"},null,512)):ce("",!0)}}),Ye=R(Xe,[["__scopeId","data-v-45a0ebad"]]),Ue=Ae(Ye),Ge={id:"haut",class:"accroche enveloppe"},Je={class:"accroche-fond"},Ke={key:1,class:"invite"},Qe={class:"souris"},Ze={class:"doigt"},et={class:"mono accroche-repere"},tt={class:"accroche-bas"},nt={href:"#projets",class:"mono defiler"},ot=A({__name:"Accroche",setup(v){const{t:n,langue:c}=le(),m=N("chargement-fini",()=>!1),d=I(null),t=I(null),p=I(!1),u=N("forme-touchee",()=>!1),s=Se(()=>p.value&&!u.value&&!t.value);let o=null;const f=async()=>{if(G()||!d.value||window.innerWidth<900)return;const{$gsap:k,$SplitText:a}=U();await Fe(),o?.revert();const b=a.create(d.value,{type:"lines",mask:"lines"});o=b,k.fromTo(b.lines,{yPercent:110},{yPercent:0,duration:1.2,ease:"power4.out",stagger:.09}),k.fromTo(".accroche-bas > *",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,delay:.5})};return Y(m,k=>k&&f(),{immediate:!0}),Y(c,()=>f()),F(()=>{m.value&&f()}),(k,a)=>{const b=Ue,P=Ne,l=Le;return _(),y("section",Ge,[i("div",Je,[M(P,null,{default:se(()=>[M(b,{onSite:a[0]||(a[0]=h=>t.value=h),onPrete:a[1]||(a[1]=h=>p.value=!0)})]),_:1})]),i("p",{class:X(["mono accroche-site",{visible:r(t)||r(s)}]),"aria-hidden":"true"},[r(t)?(_(),y(B,{key:0},[L(x(r(n)("Idée devenue site","Idea turned website"))+" : ",1),M(l,{to:"/projets/"+r(t).slug,tabindex:"-1"},{default:se(()=>[i("b",null,x(r(t).titre),1),a[2]||(a[2]=L(" →",-1))]),_:1},8,["to"])],64)):r(s)?(_(),y("b",Ke,[i("span",Qe,x(r(n)("Survole la forme","Hover the shape")),1),i("span",Ze,x(r(n)("Touche la forme","Tap the shape")),1)])):ce("",!0)],2),i("p",et,x(r(n)("Développeur web full stack indépendant","Independent full-stack web developer"))+" · Abidjan",1),(_(),y("h1",{ref_key:"titre",ref:d,class:"titre accroche-titre",key:r(c)},[r(c)==="fr"?(_(),y(B,{key:0},[a[3]||(a[3]=L("Je transforme des idées en produits ",-1)),a[4]||(a[4]=i("em",null,"vivants.",-1))],64)):(_(),y(B,{key:1},[a[5]||(a[5]=L("I turn ideas into ",-1)),a[6]||(a[6]=i("em",null,"living",-1)),a[7]||(a[7]=L(" products.",-1))],64))])),i("div",tt,[i("p",null,x(r(n)("Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.","I design, build and ship websites and web apps, from the first pixel to the last server.")),1),i("a",nt,[L(x(r(n)("Voir les projets","See the work"))+" ",1),a[8]||(a[8]=i("span",{"aria-hidden":"true"},"↓",-1))])])])}}}),rt=R(ot,[["__scopeId","data-v-a64a7542"]]),st={class:"mono repere"},it={class:"compte"},at={class:"titre grand"},ct={class:"liste"},lt={class:"mono num"},ut={class:"nom"},vt={class:"mono role"},dt={class:"mono pile"},pt=["src"],mt=A({__name:"ListeProjets",setup(v){const n=De(Te),{t:c,langue:m}=le(),d=ke().app.baseURL,t=I(null),p=Ve(new Set);Y(t,l=>{l!==null&&p.add(l)});const u=I(null),s=I(null);let o=()=>{},f=()=>{},k=null;const a=l=>String(l+1).padStart(2,"0"),b=l=>m.value==="en"&&l.roleEn?l.roleEn:l.role,P=l=>{o(l.clientX),f(l.clientY)};return F(()=>{const{$gsap:l,$ScrollTrigger:h}=U();u.value&&(o=l.quickTo(u.value,"x",{duration:.6,ease:"power3"}),f=l.quickTo(u.value,"y",{duration:.6,ease:"power3"})),!G()&&(k=l.context(()=>{l.fromTo(".liste > li",{opacity:0,y:28},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.035,scrollTrigger:{trigger:s.value,start:"top 72%"}})},s.value),h.refresh())}),ae(()=>k?.revert()),(l,h)=>{const J=Le;return _(),y("section",{id:"projets",ref_key:"section",ref:s,class:"section enveloppe",onPointermove:P},[i("p",st,[L(x(r(c)("Projets choisis","Selected work"))+" ",1),i("span",it,"("+x(r(n).length)+")",1)]),i("h2",at,[L(x(r(c)("Des projets qui vivent en","Projects that live in"))+" ",1),h[2]||(h[2]=i("em",null,"production.",-1))]),i("ol",ct,[(_(!0),y(B,null,ie(r(n),(w,z)=>(_(),y("li",{key:w.id},[M(J,{to:"/projets/"+w.slug,class:X(["ligne",{estompe:r(t)!==null&&r(t)!==z}]),onPointerenter:C=>t.value=z,onPointerleave:h[0]||(h[0]=C=>t.value=null),onFocus:C=>t.value=z,onBlur:h[1]||(h[1]=C=>t.value=null)},{default:se(()=>[i("span",lt,x(a(z)),1),i("span",ut,x(w.title),1),i("span",vt,x(b(w)),1),i("span",dt,x(w.technologies.slice(0,2).join(" · ")),1),h[3]||(h[3]=i("span",{class:"fleche","aria-hidden":"true"},"→",-1))]),_:2},1032,["to","class","onPointerenter","onFocus"])]))),128))]),i("div",{ref_key:"apercu",ref:u,class:X(["apercu",{visible:r(t)!==null&&r(n)[r(t)]?.image}]),"aria-hidden":"true"},[(_(!0),y(B,null,ie(r(n),(w,z)=>(_(),y(B,{key:w.id},[w.image&&r(p).has(z)?(_(),y("img",{key:0,src:r(d)+w.image,alt:"",class:X({montre:r(t)===z})},null,10,pt)):ce("",!0)],64))),128))],2)],544)}}}),ft=R(mt,[["__scopeId","data-v-4e7cb5d4"]]),xt={class:"mono repere"},ht={class:"titre grand"},gt={class:"grille"},yt={class:"titre"},_t={class:"mono"},wt=A({__name:"Services",setup(v){const{t:n}=le(),c=I(null);let m=null;const d=Se(()=>[{nom:n("Développement web","Web development"),texte:n("Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.","Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production."),outils:"Vue · Nuxt · Laravel · Supabase"},{nom:n("Design d’interface","Interface design"),texte:n("Maquettes Figma, design systems, puis intégration fidèle au pixel près.","Figma mockups, design systems, then pixel-faithful integration."),outils:"Figma · Adobe XD · UI/UX"},{nom:n("Mise en ligne et serveurs","Shipping and servers"),texte:n("Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.","Hosting, continuous deployment, security and Linux server monitoring."),outils:"Docker · GitLab CI/CD · Linux"}]);return F(()=>{if(G())return;const{$gsap:t}=U();m=t.context(()=>{t.fromTo(".service",{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:c.value,start:"top 70%"}})},c.value)}),ae(()=>m?.revert()),(t,p)=>(_(),y("section",{id:"services",ref_key:"section",ref:c,class:"section enveloppe"},[i("p",xt,x(r(n)("Ce que je fais","What I do")),1),i("h2",ht,[L(x(r(n)("Du premier pixel au dernier","From first pixel to last"))+" ",1),i("em",null,x(r(n)("serveur.","server.")),1)]),i("div",gt,[(_(!0),y(B,null,ie(r(d),u=>(_(),y("article",{key:u.nom,class:"service"},[i("h3",yt,x(u.nom),1),i("p",null,x(u.texte),1),i("p",_t,x(u.outils),1)]))),128))])],512))}}),bt=R(wt,[["__scopeId","data-v-10f3725f"]]),zt={};function Ct(v,n){const c=rt,m=ft,d=bt,t=Ee;return _(),y("main",null,[M(c),M(m),M(d),M(t)])}const Lt=R(zt,[["render",Ct]]);export{Lt as default};

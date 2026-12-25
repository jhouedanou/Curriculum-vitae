import{d as y,u as T,w as R,o as M,a as P,b as E,c as b,e as x,f as a,g as f,t as h,h as u,i as k,r as d,j as C,n as L,_ as B,k as q}from"./DVHcrLZ-.js";import{u as F}from"./CIuDfdC8.js";const U=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,I=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTemps;
uniform vec2 uSouris;
uniform vec2 uTraine;
uniform float uSurvol;
uniform float uEntree;
out vec4 couleur;

float hasard(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float bruit(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hasard(i), hasard(i + vec2(1.0, 0.0)), u.x), mix(hasard(i + vec2(0.0, 1.0)), hasard(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec2 versP(vec2 q, float asp) { return (q - 0.5) * vec2(asp, 1.0); }

// Une tache de couleur : son centre tourne autour de c, avec l'amplitude a et les vitesses f.
void tache(vec2 p, float asp, float t, vec2 c, vec2 a, vec2 f, float ph, float r, vec3 col, float poids, inout vec3 somme, inout float total) {
  vec2 centre = versP(c + a * vec2(sin(t * f.x + ph), cos(t * f.y + ph * 1.3)), asp);
  vec2 d = p - centre;
  float w = exp(-dot(d, d) / (r * r)) * poids;
  somme += col * w; total += w;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = versP(uv, asp);
  vec2 m = versP(uSouris, asp);
  float t = uTemps * 0.16;

  // Une déformation lente, et une légère traînée derrière la souris.
  vec2 pli = vec2(bruit(p * 0.9 + vec2(t * 0.3, 0.0)), bruit(p * 0.9 + vec2(4.3, -t * 0.25))) - 0.5;
  vec2 dm = p - m;
  p += pli * 0.5;
  p -= uTraine * vec2(asp, 1.0) * exp(-dot(dm, dm) * 3.0) * 0.6;

  // Fond bleu nuit, puis les taches : cuivre en haut, lavande en bas.
  vec3 somme = vec3(0.043, 0.055, 0.094) * 0.9;
  float total = 0.9;
  tache(p, asp, t, vec2(0.30, 0.80), vec2(0.10, 0.06), vec2(0.50, 0.70), 0.0, 0.40, vec3(0.88, 0.63, 0.51), 1.0, somme, total);  // cuivre clair
  tache(p, asp, t, vec2(0.88, 0.82), vec2(0.06, 0.08), vec2(0.60, 0.40), 2.1, 0.30, vec3(0.76, 0.48, 0.36), 1.0, somme, total);  // cuivre
  tache(p, asp, t, vec2(0.82, 0.22), vec2(0.08, 0.07), vec2(0.45, 0.65), 4.0, 0.32, vec3(0.54, 0.58, 0.89), 1.3, somme, total);  // lavande
  tache(p, asp, t, vec2(0.55, 0.18), vec2(0.12, 0.06), vec2(0.35, 0.50), 1.2, 0.38, vec3(0.38, 0.40, 0.66), 0.6, somme, total);  // lavande sombre
  tache(p, asp, t, vec2(0.08, 0.10), vec2(0.06, 0.06), vec2(0.40, 0.30), 3.3, 0.40, vec3(0.043, 0.055, 0.094), 2.5, somme, total); // nuit
  tache(p, asp, t, vec2(0.04, 0.60), vec2(0.03, 0.08), vec2(0.30, 0.40), 5.0, 0.30, vec3(0.098, 0.133, 0.212), 0.5, somme, total); // surface
  tache(p, asp, t, vec2(0.50, 0.50), vec2(0.08, 0.06), vec2(0.55, 0.45), 2.7, 0.33, vec3(0.45, 0.34, 0.46), 0.45, somme, total);  // rencontre cuivre et lavande
  vec3 col = somme / total;

  // Une lueur claire, étirée, qui dérive un peu.
  vec2 lueur = versP(vec2(0.72, 0.47) + 0.06 * vec2(sin(t * 0.8), cos(t * 0.6)), asp);
  vec2 dl = (p - lueur) * vec2(0.75, 1.5);
  col = mix(col, vec3(0.95, 0.93, 0.90), exp(-dot(dl, dl) / 0.018) * 0.35);
  // La souris apporte sa propre lueur.
  vec2 dp = p - m;
  col = mix(col, vec3(0.95, 0.93, 0.90), exp(-dot(dp, dp) / 0.04) * uSurvol * 0.3);
  // Les bords s'assombrissent.
  col *= mix(0.62, 1.0, 1.0 - smoothstep(0.3, 1.05, length((uv - vec2(0.55, 0.5)) * vec2(1.0, 1.2))));
  // À la première vue, la lumière monte depuis le noir.
  col = mix(vec3(0.02, 0.025, 0.05), col, uEntree);
  // Un grain très léger évite les bandes dans les longs dégradés.
  col += (hasard(gl_FragCoord.xy + floor(uTemps * 24.0) * 7.0) - 0.5) * (3.0 / 255.0);
  couleur = vec4(col, 1.0);
}
`;class D{constructor(e,r){this.toile=e,this.calme=r,this.programme=null,this.u={},this.image=0,this.visible=!1,this.debut=-1,this.avant=0,this.temps=Math.random()*60,this.souris={x:.5,y:.5,cx:.5,cy:.5,survol:0,csurvol:0,suivi:!1},this.traine={x:0,y:0,cx:0,cy:0},this.boucle=()=>{if(this.image=0,!this.visible||!this.programme)return;this.dessiner();const t=this.souris.survol>.001||Math.abs(this.traine.x)+Math.abs(this.traine.y)>1e-4;(!this.calme||t||this.entree()<1)&&(this.image=requestAnimationFrame(this.boucle))},this.gl=e.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),this.gl&&this.preparer(this.gl),this.veilleur=new IntersectionObserver(([t])=>{this.visible=t.isIntersecting,this.visible&&!this.image&&this.boucle()}),this.veilleur.observe(e),this.mesure=new ResizeObserver(()=>this.taille()),this.mesure.observe(e)}get active(){return!!this.programme}pointer(e,r,t){const s=this.toile.getBoundingClientRect(),i=s.width?(e-s.left)/s.width:.5,n=s.height?1-(r-s.top)/s.height:.5,o=this.souris;if(t&&o.suivi){this.traine.cx+=(i-o.cx)*1.6,this.traine.cy+=(n-o.cy)*1.6;const c=Math.hypot(this.traine.cx,this.traine.cy);c>.25&&(this.traine.cx*=.25/c,this.traine.cy*=.25/c)}o.suivi=t,o.cx=i,o.cy=n,o.csurvol=t?1:0,this.visible&&!this.image&&this.boucle()}preparer(e){const r=(n,o)=>{const c=e.createShader(n);return e.shaderSource(c,o),e.compileShader(c),e.getShaderParameter(c,e.COMPILE_STATUS)?c:null},t=r(e.VERTEX_SHADER,U),s=r(e.FRAGMENT_SHADER,I);if(!t||!s)return;const i=e.createProgram();if(e.attachShader(i,t),e.attachShader(i,s),e.bindAttribLocation(i,0,"aPos"),e.linkProgram(i),!!e.getProgramParameter(i,e.LINK_STATUS)){this.programme=i;for(const n of["uRes","uTemps","uSouris","uTraine","uSurvol","uEntree"])this.u[n]=e.getUniformLocation(i,n);e.bindVertexArray(e.createVertexArray()),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}}taille(){const e=Math.min(window.devicePixelRatio||1,2)*.4,r=Math.max(1,Math.round(this.toile.clientWidth*e)),t=Math.max(1,Math.round(this.toile.clientHeight*e));(this.toile.width!==r||this.toile.height!==t)&&(this.toile.width=r,this.toile.height=t),this.visible&&!this.image&&this.boucle()}entree(){return this.debut<0?0:1-(1-Math.min(1,(performance.now()-this.debut)/1800))**3}dessiner(){const e=this.gl;if(!e||!this.programme)return;const r=performance.now();this.debut<0&&(this.debut=r);const t=this.avant?Math.min(.05,(r-this.avant)/1e3):.016;this.avant=r,this.calme||(this.temps+=t);const s=this.souris,i=this.traine,n=1-Math.exp(-t*4);s.x+=(s.cx-s.x)*n,s.y+=(s.cy-s.y)*n,s.survol+=(s.csurvol-s.survol)*(1-Math.exp(-t*2.5));const o=1-Math.exp(-t*6);i.x+=(i.cx-i.x)*o,i.y+=(i.cy-i.y)*o;const c=Math.exp(-t*1.8);i.cx*=c,i.cy*=c,e.viewport(0,0,this.toile.width,this.toile.height),e.useProgram(this.programme),e.uniform2f(this.u.uRes,this.toile.width,this.toile.height),e.uniform1f(this.u.uTemps,this.temps),e.uniform2f(this.u.uSouris,s.x,s.y),e.uniform2f(this.u.uTraine,i.x,i.y),e.uniform1f(this.u.uSurvol,s.survol),e.uniform1f(this.u.uEntree,this.entree()),e.drawArrays(e.TRIANGLES,0,3)}arreter(){cancelAnimationFrame(this.image),this.veilleur.disconnect(),this.mesure.disconnect(),this.gl?.getExtension("WEBGL_lose_context")?.loseContext()}}const N={class:"lumiere"},V={class:"colonne"},j={class:"haut"},O={class:"etiquette disponible"},H={class:"titre"},G={class:"texte"},Y=["href"],$={class:"carte etiquette"},W=["href"],z=["href","aria-label"],X={x:"0",dy:"0"},J={x:"0",dy:".92em"},m="jhouedanou@gmail.com",K=y({__name:"ContactLumiere",setup(_){const{t:e,langue:r}=T(),t=d(null),s=d(null),i=d(null),n=d(!1);let o=null;const c=C(()=>r.value==="en"?["Drop","a line."]:["Écris","moi."]),g=async()=>{await L(),await document.fonts?.ready;const l=i.value,v=l?.querySelector("text");if(!l||!v)return;const p=v.getBBox();p.width&&p.height&&l.setAttribute("viewBox",`${p.x} ${p.y} ${p.width} ${p.height}`)};R(r,g);const w=l=>o?.pointer(l.clientX,l.clientY,!0),S=l=>o?.pointer(l.clientX,l.clientY,!1),A=async()=>{try{await navigator.clipboard.writeText(m),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}};return M(()=>{t.value&&(o=new D(t.value,P())),o?.active&&s.value?.classList.add("brume-active"),g()}),E(()=>o?.arreter()),(l,v)=>(b(),x("section",N,[a("div",V,[a("div",j,[a("p",O,[v[0]||(v[0]=a("span",{class:"point"},null,-1)),f(h(u(e)("Disponible pour des missions","Available for work")),1)]),a("h1",H,[f(h(u(e)("On construit quelque chose","Shall we build something"))+" ",1),a("em",null,h(u(e)("ensemble ?","together?")),1)]),a("p",G,h(u(e)("Dites-moi ce qu’il vous faut : un site, une application, une refonte. Je vous réponds avec des questions précises, puis un devis.","Tell me what you need: a website, an app, a redesign. I reply with specific questions, then a quote.")),1),a("a",{class:"bouton",href:"mailto:"+m},[f(h(u(e)("Parlons de votre projet","Let’s talk about your project"))+" ",1),v[1]||(v[1]=a("span",{"aria-hidden":"true"},"↗",-1))],8,Y)]),v[2]||(v[2]=k('<div class="bas etiquette" data-v-beb3ec50><span class="liens" data-v-beb3ec50><a href="https://github.com/jhouedanou" target="_blank" rel="noopener" data-v-beb3ec50>GitHub</a><a href="https://www.linkedin.com/in/jlhouedanou/" target="_blank" rel="noopener" data-v-beb3ec50>LinkedIn</a><a href="https://houedanou.com" target="_blank" rel="noopener" data-v-beb3ec50>Blog</a></span><span data-v-beb3ec50>© 2026 Jean Luc Houédanou · Abidjan</span></div>',1))]),a("div",{ref_key:"panneau",ref:s,class:"panneau",onPointermove:w,onPointerleave:S},[a("canvas",{ref_key:"toile",ref:t,class:"brume","aria-hidden":"true"},null,512),a("div",$,[a("span",null,"( "+h(u(e)("Écris-moi","Write to me"))+" )",1),a("a",{href:"mailto:"+m},h(m),8,W),a("button",{type:"button",onClick:A},h(u(n)?u(e)("Copié","Copied"):u(e)("Copier","Copy")),1)]),a("a",{class:"mot",href:"mailto:"+m,"aria-label":u(e)("Écris-moi","Drop a line")},[(b(),x("svg",{ref_key:"mot",ref:i,preserveAspectRatio:"xMinYMax meet","aria-hidden":"true"},[a("text",null,[a("tspan",X,h(u(c)[0]),1),a("tspan",J,h(u(c)[1]),1)])],512))],8,z)],544)]))}}),Q=B(K,[["__scopeId","data-v-beb3ec50"]]),te=y({__name:"essai",setup(_){return F({title:"Essai Scrolltide",meta:[{name:"robots",content:"noindex"}]}),(e,r)=>{const t=Q;return b(),x("main",null,[q(t)])}}});export{te as default};

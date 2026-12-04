// Brume de lumière : un dégradé en mouvement, dessiné en WebGL2.
// Porté en Vue depuis le template gratuit « Drop a Line » de Scrolltide (fichier mist.ts), aux couleurs du portfolio.
// Principe : chaque couleur est une tache floue qui dérive lentement ; les taches se mélangent par poids,
// donc aucun bord n'est visible. Le dessin se fait sur une petite toile, adoucie ensuite par un flou CSS.

const SOMMETS = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAGMENTS = `#version 300 es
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
`

export class Brume {
  private gl: WebGL2RenderingContext | null
  private programme: WebGLProgram | null = null
  private u: Record<string, WebGLUniformLocation | null> = {}
  private image = 0
  private visible = false
  private debut = -1
  private avant = 0
  private temps = Math.random() * 60
  private souris = { x: .5, y: .5, cx: .5, cy: .5, survol: 0, csurvol: 0, suivi: false }
  private traine = { x: 0, y: 0, cx: 0, cy: 0 }
  private veilleur: IntersectionObserver
  private mesure: ResizeObserver

  constructor(private toile: HTMLCanvasElement, private calme: boolean) {
    this.gl = toile.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' })
    if (this.gl) this.preparer(this.gl)
    // La brume ne tourne que quand elle est à l'écran.
    this.veilleur = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible && !this.image) this.boucle() })
    this.veilleur.observe(toile)
    this.mesure = new ResizeObserver(() => this.taille())
    this.mesure.observe(toile)
  }

  /** Vrai si la brume se dessine. Sinon, le dégradé CSS du panneau reste visible. */
  get active() { return !!this.programme }

  /** Position de la souris, en pixels de la fenêtre. */
  pointer(x: number, y: number, dedans: boolean) {
    const r = this.toile.getBoundingClientRect()
    const px = r.width ? (x - r.left) / r.width : .5, py = r.height ? 1 - (y - r.top) / r.height : .5
    const m = this.souris
    if (dedans && m.suivi) {
      this.traine.cx += (px - m.cx) * 1.6; this.traine.cy += (py - m.cy) * 1.6
      const l = Math.hypot(this.traine.cx, this.traine.cy)
      if (l > .25) { this.traine.cx *= .25 / l; this.traine.cy *= .25 / l }
    }
    m.suivi = dedans; m.cx = px; m.cy = py; m.csurvol = dedans ? 1 : 0
    if (this.visible && !this.image) this.boucle()
  }

  private preparer(gl: WebGL2RenderingContext) {
    const compiler = (type: number, source: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, source); gl.compileShader(s)
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
    }
    const vs = compiler(gl.VERTEX_SHADER, SOMMETS), fs = compiler(gl.FRAGMENT_SHADER, FRAGMENTS)
    if (!vs || !fs) return
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.bindAttribLocation(prog, 0, 'aPos'); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    this.programme = prog
    for (const n of ['uRes', 'uTemps', 'uSouris', 'uTraine', 'uSurvol', 'uEntree']) this.u[n] = gl.getUniformLocation(prog, n)
    // Un seul grand triangle couvre toute la toile.
    gl.bindVertexArray(gl.createVertexArray())
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  }

  private taille() {
    // Tout est flou : une petite toile suffit.
    const echelle = Math.min(window.devicePixelRatio || 1, 2) * .4
    const l = Math.max(1, Math.round(this.toile.clientWidth * echelle)), h = Math.max(1, Math.round(this.toile.clientHeight * echelle))
    if (this.toile.width !== l || this.toile.height !== h) { this.toile.width = l; this.toile.height = h }
    if (this.visible && !this.image) this.boucle()
  }

  private entree() {
    if (this.debut < 0) return 0
    const k = Math.min(1, (performance.now() - this.debut) / 1800)
    return 1 - (1 - k) ** 3
  }

  private boucle = () => {
    this.image = 0
    if (!this.visible || !this.programme) return
    this.dessiner()
    const bouge = this.souris.survol > .001 || Math.abs(this.traine.x) + Math.abs(this.traine.y) > 1e-4
    // Avec « moins de mouvement », la brume s'arrête une fois posée.
    if (!this.calme || bouge || this.entree() < 1) this.image = requestAnimationFrame(this.boucle)
  }

  private dessiner() {
    const gl = this.gl
    if (!gl || !this.programme) return
    const maintenant = performance.now()
    if (this.debut < 0) this.debut = maintenant
    const dt = this.avant ? Math.min(.05, (maintenant - this.avant) / 1000) : .016
    this.avant = maintenant
    if (!this.calme) this.temps += dt
    const m = this.souris, g = this.traine
    const a = 1 - Math.exp(-dt * 4)
    m.x += (m.cx - m.x) * a; m.y += (m.cy - m.y) * a
    m.survol += (m.csurvol - m.survol) * (1 - Math.exp(-dt * 2.5))
    const s = 1 - Math.exp(-dt * 6)
    g.x += (g.cx - g.x) * s; g.y += (g.cy - g.y) * s
    const baisse = Math.exp(-dt * 1.8)
    g.cx *= baisse; g.cy *= baisse

    gl.viewport(0, 0, this.toile.width, this.toile.height)
    gl.useProgram(this.programme)
    gl.uniform2f(this.u.uRes, this.toile.width, this.toile.height)
    gl.uniform1f(this.u.uTemps, this.temps)
    gl.uniform2f(this.u.uSouris, m.x, m.y)
    gl.uniform2f(this.u.uTraine, g.x, g.y)
    gl.uniform1f(this.u.uSurvol, m.survol)
    gl.uniform1f(this.u.uEntree, this.entree())
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  arreter() {
    cancelAnimationFrame(this.image)
    this.veilleur.disconnect(); this.mesure.disconnect()
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

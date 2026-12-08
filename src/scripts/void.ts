// Fundo "void" da abertura: um shader WebGL2 com névoa escura do preto ao azul-petróleo, linhas de nível
// discretas que acendem perto do cursor (e puxam para o lima) e uma poeira rara que se desloca com o mouse.
// Um contexto só, resolução reduzida, pausa fora da tela e com a aba escondida.
// Sem WebGL2 o canvas não aparece e fica o gradiente em CSS do .void. Com "reduzir movimento": um quadro parado.

const VERTICE = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENTO = `#version 300 es
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform float forca;
out vec4 cor;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a*n(p); p = p*2.03 + vec2(1.7, 9.2); a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec2 p = (gl_FragCoord.xy - .5*r) / r.y;
  vec2 mp = (m - .5) * vec2(r.x/r.y, 1.);
  float tt = t * .025;
  vec2 q = vec2(fbm(p*1.3 + tt), fbm(p*1.3 - tt + 3.1));
  float f = fbm(p*1.1 + q*1.7 + mp*.08);

  vec3 preto = vec3(.031, .043, .051), petroleo = vec3(.024, .239, .235), lima = vec3(.776, .945, .208);
  float luz = smoothstep(.18, .9, f) * clamp(1.35 - length(p - vec2(.46, -.04))*.72, 0., 1.);
  vec3 c = mix(preto, petroleo, clamp(luz*1.25, 0., 1.));
  c = mix(c, vec3(.05, .36, .345), smoothstep(.55, 1., luz) * .55);

  float d = length(p - mp);
  float perto = exp(-d*d*5.) * forca;
  float altura = f * 11.;
  float linha = 1. - smoothstep(0., 1.3, abs(fract(altura) - .5) / fwidth(altura));
  c += mix(vec3(.45, .62, .6), lima, perto*.85) * linha * (.04 + .26*perto);

  vec2 pp = p*16. + mp*.5 + vec2(0., tt*3.);
  vec2 id = floor(pp); vec2 fp = fract(pp) - .5;
  float s = h(id);
  if (s > .972){
    vec2 off = vec2(h(id + .3), h(id + .7)) - .5;
    float brilho = .5 + .5*sin(t*.5 + s*60.);
    c += vec3(.75, .86, .82) * smoothstep(.07, 0., length(fp - off*.6)) * .32 * brilho;
  }

  c *= 1. - .6*pow(length(uv - .5)*1.3, 2.2);
  c += (h(gl_FragCoord.xy + t) - .5) / 255.;
  cor = vec4(c, 1.);
}`;

/** Compila e liga o programa. Com KHR_parallel_shader_compile o driver trabalha em paralelo e a página só
 *  confere o resultado a cada quadro, sem travar esperando (o shader de névoa leva centenas de ms para compilar). */
async function programa(gl: WebGL2RenderingContext): Promise<WebGLProgram | null> {
  const v = gl.createShader(gl.VERTEX_SHADER);
  const f = gl.createShader(gl.FRAGMENT_SHADER);
  const p = gl.createProgram();
  if (!v || !f || !p) return null;
  gl.shaderSource(v, VERTICE);
  gl.shaderSource(f, FRAGMENTO);
  gl.compileShader(v);
  gl.compileShader(f);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  const paralelo = gl.getExtension('KHR_parallel_shader_compile');
  if (paralelo) {
    while (!gl.getProgramParameter(p, paralelo.COMPLETION_STATUS_KHR))
      await new Promise(requestAnimationFrame);
  }
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** WebGL sem placa de vídeo (SwiftShader, llvmpipe): o shader custaria o processador inteiro. */
function porSoftware(gl: WebGL2RenderingContext): boolean {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const nome = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|software|basic render/i.test(nome);
}

export async function iniciarVoid(tela: HTMLCanvasElement): Promise<void> {
  const gl = tela.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
  // Sem placa de vídeo nem compila: fica o gradiente em CSS do .void.
  if (!gl || porSoftware(gl)) return;
  const prog = await programa(gl);
  if (!prog) return;

  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = {
    r: gl.getUniformLocation(prog, 'r'),
    t: gl.getUniformLocation(prog, 't'),
    m: gl.getUniformLocation(prog, 'm'),
    forca: gl.getUniformLocation(prog, 'forca'),
  };

  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(pointer: fine)').matches;
  // No celular, menos pixels: o fundo é névoa, a nitidez não aparece.
  const escala = (mouse ? 0.6 : 0.4) * Math.min(devicePixelRatio || 1, 1.5);

  const alvo = { x: 0.62, y: 0.42 };
  const atual = { ...alvo };
  let forca = 0;
  let forcaAlvo = 0;
  let visivel = true;
  let pedido = 0;
  let ultimo = 0;
  const inicio = performance.now() - 40_000 * Math.random();

  const medir = () => {
    const w = Math.max(1, Math.round(tela.clientWidth * escala));
    const hh = Math.max(1, Math.round(tela.clientHeight * escala));
    if (tela.width !== w || tela.height !== hh) {
      tela.width = w;
      tela.height = hh;
      gl.viewport(0, 0, w, hh);
    }
  };

  const desenhar = (agora: number) => {
    atual.x += (alvo.x - atual.x) * 0.05;
    atual.y += (alvo.y - atual.y) * 0.05;
    forca += (forcaAlvo - forca) * 0.04;
    gl.uniform2f(u.r, tela.width, tela.height);
    gl.uniform1f(u.t, (agora - inicio) / 1000);
    gl.uniform2f(u.m, atual.x, atual.y);
    gl.uniform1f(u.forca, forca);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const laco = (agora: number) => {
    pedido = 0;
    if (!visivel || document.hidden) return;
    // No toque, 30 quadros por segundo bastam para uma névoa lenta e poupam a bateria.
    if (mouse || agora - ultimo > 31) {
      ultimo = agora;
      desenhar(agora);
    }
    pedido = requestAnimationFrame(laco);
  };
  const retomar = () => {
    if (!parado && !pedido && visivel && !document.hidden) pedido = requestAnimationFrame(laco);
  };

  medir();
  desenhar(performance.now());
  tela.classList.add('is-pronto');
  if (parado) {
    new ResizeObserver(() => {
      medir();
      desenhar(performance.now());
    }).observe(tela);
    return;
  }

  new ResizeObserver(medir).observe(tela);
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    retomar();
  }).observe(tela);
  document.addEventListener('visibilitychange', retomar);
  if (mouse) {
    const area = tela.parentElement ?? tela;
    area.addEventListener(
      'pointermove',
      (e) => {
        const caixa = tela.getBoundingClientRect();
        alvo.x = (e.clientX - caixa.left) / caixa.width;
        alvo.y = 1 - (e.clientY - caixa.top) / caixa.height;
        forcaAlvo = 1;
      },
      { passive: true },
    );
    area.addEventListener('pointerleave', () => {
      forcaAlvo = 0;
    });
  } else {
    // Sem mouse, a luz passeia sozinha, devagar.
    forcaAlvo = 0.55;
    setInterval(() => {
      alvo.x = 0.25 + Math.random() * 0.5;
      alvo.y = 0.3 + Math.random() * 0.4;
    }, 4000);
  }
  retomar();
}

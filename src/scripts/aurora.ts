// Aurora boreal do fechamento (07, só na home): cortinas de luz que ondulam devagar sobre o céu noturno,
// com a borda de baixo na cor da marca (lima), o corpo em teal (#0F8C8C) e o topo sumindo no azul-noite
// (#012840). Abaixo das cortinas, o brilho do horizonte (#025959) preenche até o fim da página.
// Psicologia das cores: um ambiente frio e pouco saturado acalma e recua; o lima é a única energia e
// aparece só na crista da luz, ligando a aurora ao botão "Vamos conversar".
//
// Custo: nada roda no carregamento. O shader só é criado quando o rodapé chega perto da tela, compila em
// paralelo (KHR_parallel_shader_compile), desenha em resolução reduzida, a 30 quadros no toque, e para fora da
// tela ou com a aba escondida. Sem placa de vídeo, ou sem WebGL2, fica a aurora parada do CSS (.chao-noite).
// Com "reduzir movimento", um quadro parado.

const VERTICE = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENTO = `#version 300 es
precision highp float;
uniform vec2 r; uniform float t;
out vec4 cor;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a*n(p); p = p*2.07 + 3.1; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  // No celular o rodapé é alto e estreito: a tela mostra um trecho de uma aurora larga, não ela espremida.
  float x = uv.x * max(r.x / r.y, .55);
  float tt = t * .035;
  vec3 lima = vec3(.776, .945, .208), teal = vec3(.059, .549, .549), noite = vec3(.004, .157, .251);
  vec3 c = vec3(0.); float a = 0.;
  for (int k = 0; k < 3; k++){
    float fk = float(k);
    float onda = fbm(vec2(x * (.5 + fk * .17) + tt * (1. + fk * .5), fk * 4.3 + tt * .4));
    // Borda de baixo entre 35% e 60% da altura (a partir do pé): o letreiro fica dentro da luz,
    // o título no céu acima e as colunas no brilho do horizonte.
    float borda = .4 + fk * .08 + (onda - .5) * .42 + .04 * sin(x * 1.7 + t * .09 + fk * 2.);
    float d = uv.y - borda;
    float acima = smoothstep(-.012, .014, d);
    // Cada cortina tem altura própria ao longo do céu e trechos que acendem e apagam devagar.
    float alto = .12 + .3 * fbm(vec2(x * .7 - tt * .6, fk * 7.1));
    float presenca = smoothstep(.28, .62, fbm(vec2(x * .55 + tt * .8 + fk * 3., fk * 1.7)));
    float corpo = acima * exp(-max(d, 0.) / alto);
    // Raios verticais: ruído fino em x, quase parado em y, dobrado pela mesma onda da borda.
    float raios = n(vec2(x * 46. + onda * 20., tt * 2. + fk * 9.));
    raios = .3 + .7 * raios * raios;
    float peso = (.78 - fk * .18) * presenca;
    float crista = exp(-abs(d) * 70.) * .55;
    float i = (corpo * raios + crista * acima) * peso;
    float m = clamp(d / alto, 0., 1.);
    vec3 tom = mix(mix(mix(teal, lima, .6), teal, smoothstep(.0, .35, m)), noite, smoothstep(.35, 1., m));
    // Abaixo da borda, a luz se espalha no ar e desce em véu teal até o horizonte.
    float veu = (1. - acima) * exp(d * 6.) * (.6 + .4 * raios) * peso * .26;
    c += tom * i + teal * veu; a += i + veu;
  }
  // O horizonte: brilho #025959 que sobe do pé da página e preenche o fundo até o fim.
  float horizonte = exp(-uv.y * 2.6) * .42;
  c += mix(vec3(.008, .349, .349), teal, .3) * horizonte; a += horizonte;
  a = clamp(a, 0., .92);
  cor = vec4(min(c, vec3(1.)), a);
}`;

/** Compila sem travar a página: com KHR_parallel_shader_compile, confere o resultado a cada quadro. */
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

function porSoftware(gl: WebGL2RenderingContext): boolean {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const nome = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|software|basic render/i.test(nome);
}

async function acender(tela: HTMLCanvasElement): Promise<void> {
  const gl = tela.getContext('webgl2', {
    antialias: false,
    premultipliedAlpha: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  if (!gl || porSoftware(gl)) return;
  const prog = await programa(gl);
  if (!prog) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(prog, 'r');
  const uT = gl.getUniformLocation(prog, 't');

  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(pointer: fine)').matches;
  // A aurora é luz difusa: 60% da resolução no desktop, um terço no celular, e ninguém percebe.
  const escala = (mouse ? 0.6 : 0.34) * Math.min(devicePixelRatio || 1, 1.5);
  const inicio = performance.now() - 60_000 * Math.random();
  let visivel = true;
  let pedido = 0;
  let ultimo = 0;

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
    gl.uniform2f(uR, tela.width, tela.height);
    gl.uniform1f(uT, (agora - inicio) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const laco = (agora: number) => {
    pedido = 0;
    if (!visivel || document.hidden) return;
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
  tela.classList.add('is-pronta');
  tela.closest('.chao-noite')?.classList.add('aurora-viva');
  new ResizeObserver(() => {
    medir();
    if (parado) desenhar(performance.now());
  }).observe(tela);
  if (parado) return;
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    retomar();
  }).observe(tela);
  document.addEventListener('visibilitychange', retomar);
  retomar();
}

/** Só prepara a aurora quando o rodapé está a menos de uma tela e meia de aparecer. */
export function iniciarAurora(): void {
  const tela = document.querySelector<HTMLCanvasElement>('[data-aurora]');
  if (!tela || !('IntersectionObserver' in window)) return;
  const vigia = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      vigia.disconnect();
      void acender(tela);
    },
    { rootMargin: '150% 0px' },
  );
  vigia.observe(tela);
}

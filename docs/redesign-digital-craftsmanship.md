# Redesign "Digital Craftsmanship": como as ferramentas trabalham juntas

Plano de execução do brief de redesign experiencial (dez/2026). Ferramentas disponíveis: `03_IA/ferramentas.md`.

## 1. O que cada ferramenta faz neste projeto

| Etapa | Ferramenta | Papel | Limite |
|---|---|---|---|
| Posicionamento e voz | `brand-positioning`, `brand-voice` | Fixar o "estúdio independente de tecnologia" e as regras de voz (inteligente, direta, pouco comercial) num `brand.yaml` que as outras skills leem | Não decide layout |
| Identidade e tokens | `brand-identity` + `design-system` | Tokens em 3 camadas: primitivos (petróleo #063D3C, preto #080B0D, lima #C6F135, papel #F6F6F1, cinza #565C6A), semânticos (fundo, superfície, borda, foco, estado ativo) e de componente (botão, cursor, capítulo) | O lima só em interação, indicador e seleção |
| UX, acessibilidade e movimento | `ui-ux-pro-max` | Linguagem de movimento (durações, curvas, o que anima e o que não), contraste, foco, `prefers-reduced-motion`, alvo de toque no celular | Referência, não gera página |
| Sistema de página e verificação | `taste-skill` | Grade de 12 colunas, bordas iguais, uma ideia por tela, verificador e gate visual no build (bordas, alturas, contraste, sobreposição, texto cortado) | **As regras dela proíbem cursor próprio, gradiente e WebGL em site de serviço.** O brief pede os três: nessas regras o brief vence. A skill segue como régua de composição e de erros visuais, não de movimento |
| Texto | `copy-comercial-agiliza` → `humanizer` | A primeira escreve no tom da Agiliza; a segunda revisa e tira os vícios de texto de IA (contraste "não é X, é Y", frase de efeito no fim, trio forçado) | O humanizer não inventa fato: se faltar detalhe real, pergunta |
| Portfólio (Selected Works) | **Playwright MCP** + `hyperframes` | O Playwright abre as prévias reais (Super FM, Vem pra Serra) e grava a navegação; o HyperFrames monta cada gravação num loop curto (5 a 8 s, sem som, com pôster) que roda no estudo de caso sem carregar o site inteiro dentro do nosso | Só telas e funções que existem |
| Retrato do Carlos | editor de imagem com IA (Gemini ou ChatGPT) a partir de uma **foto real** | Gerar o retrato no padrão da referência, preservando o rosto | O ComfyUI local não preserva identidade: não serve. Ver seção 4 |
| Revisão visual | navegador do app + Playwright MCP | Desktop, tablet, celular; testar cursor, botões, chat com IA e links na prévia do Worker | |
| Qualidade do código | `revisao-codigo`, `simplify` | Revisão antes de cada deploy | |
| Lançamento | `seo-performance-audit` | Core Web Vitals, JSON-LD, NAP, robots, sitemap, llms.txt (já feitos, revalidar) | |
| Extra opcional | `marca/som/sistema-final` | Sons de interface já aprovados: um clique discreto, **desligado por padrão** com botão para ligar | Som nunca toca sozinho |

## 2. Arquitetura técnica (mantém Astro + Tailwind + Worker)

- **Void (fundo de profundidade):** um shader WebGL leve, só na abertura (um contexto), com gradiente petróleo
  para preto, uma névoa que respira devagar e um deslocamento leve com o cursor. No celular e com movimento
  reduzido: imagem estática do mesmo fundo. Sem estrelas, sem partículas em excesso.
- **Rolagem e capítulos:** GSAP + ScrollTrigger (gratuitos), só onde CSS não basta (revelar camadas no
  "Beyond the Surface", troca de atmosfera entre capítulos). Lenis só se a rolagem nativa ficar áspera no teste;
  começa sem ele.
- **Cursor:** um módulo próprio de ~2 kB, sem biblioteca: círculo pequeno com atraso suave, que cresce em links,
  mostra "Explorar", "Abrir" ou "Arrastar" pelo atributo `data-cursor`, e some no toque. Só com
  `(pointer: fine)` e sem `prefers-reduced-motion`. O cursor nativo continua lá embaixo: nunca escondido.
- **Microinterações:** CSS (linhas que se desenham, bordas que se revelam, botão que desloca o ícone, pressionar
  com escala), com a camada de movimento do kit da taste-skill onde já existe.
- **Componentes:** um componente por capítulo (`src/components/capitulos/`), cada um evolui sozinho.
- **Assistente com IA:** o `ChatAgiliza` atual continua igual por dentro (histórico, contato, avaliação); só
  muda a moldura do capítulo 06.
- **Orçamento:** LCP abaixo de 2,5 s no celular, zero layout shift, no máximo 1 contexto WebGL ativo, JS de
  animação carregado só quando o capítulo chega na tela.

## 3. Capítulos e o que muda no site atual

| Capítulo | Base atual | Mudança |
|---|---|---|
| 01 Introduction | Hero claro com janela da Nova FM | Fundo void escuro, tipografia grande, logo, indicador de rolagem |
| 02 Human Side | "Sobre" com foto | Retrato novo com revelação por máscara; texto em primeira pessoa |
| 03 Beyond the Surface | — (novo) | Camadas de um projeto (interface, arquitetura, dados, automação, IA, integrações, performance) se separando com a rolagem |
| 04 Selected Works | Lista "Projetos" | Estudos de caso de tamanhos variados: contexto, desafio, solução, tecnologias, link |
| 05 The Experience | 4 frentes fixadas | Composição interativa: passar o cursor ou tocar revela a explicação; links para as páginas das frentes (que ficam, pelo SEO) |
| 06 Intelligence | Seção escura com o chat | Mesmo chat, nova moldura e o convite do brief |
| 07 Next Step | Rodapé com chamada | Encerramento com "Vamos conversar" para o WhatsApp |

Sai da home: o contador "6 vagas no Programa Fundadores" (o brief proíbe contador de vagas).

## 4. Retrato do Carlos

A referência é direção de luz e enquadramento, não o rosto. A foto atual (`src/assets/carlos.jpg`) parece gerada
por IA; a base precisa ser uma foto real do Carlos, nítida, de frente, com luz de dia (celular serve).

Prompt para o editor de imagem (enviar junto a foto real):

```
ROLE: world-class editorial portrait photographer, cinematic studio lighting.
IDENTITY ANCHOR (strict): use the person in the attached photo. Keep exact facial features, skin tone,
hairstyle and natural likeness. No facial modification, no beautification, keep realism.
SCENE: deep petroleum-blue backdrop (#063D3C fading to #0A2A2E), smooth, no texture. Straight-on,
eye-level camera, very slight head tilt. Tight medium close-up: face, neck, upper chest.
WARDROBE: black crew-neck or black turtleneck, clean silhouette, no logos.
EXPRESSION: calm, confident, approachable; eyes slightly past the lens; at most a faint smile.
LIGHT: soft key from one side with modern chiaroscuro, subtle fill to keep shadow detail,
thin cool rim light separating the subject, a barely visible lime-green (#C6F135) accent in the rim
on the shadow side only. Luxury editorial, contemporary.
QUALITY: ultra-photorealistic, visible skin pores, real hair texture, no plastic smoothing,
85mm, f/2, high dynamic range, cinematic grading. No text. No logos.
```

Gerar 4 a 6 variações, escolher uma em que o rosto continua sendo o do Carlos. Entrega: JPG de pelo menos
2000 px no lado maior; o site gera AVIF e WebP.

## 5. Ordem de execução

1. **Fase A, auditoria** (curta: o site já foi auditado nesta semana) e `brand.yaml` com as skills de marca.
2. **Fase B, direção:** tokens, tipografia, linguagem de movimento, um quadro por capítulo.
3. **Gravações do portfólio** com Playwright e loops com HyperFrames (pode rodar em paralelo à B).
4. **Fase C, implementação** capítulo por capítulo, com prévia no Worker a cada etapa.
5. **Fase D, refinamento:** gate da taste-skill (só regras de composição), revisão no celular e tablet,
   acessibilidade, performance, humanizer no texto final, `revisao-codigo`, deploy.

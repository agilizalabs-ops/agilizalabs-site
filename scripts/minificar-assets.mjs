// Depois do `astro build`: minifica o JS e o CSS do kit da taste-skill copiados de public/assets para
// dist/client/assets. O Astro copia public/ como está, e o PageSpeed apontava ~19 KiB de JS sem minificar
// (system.js, motion.js, layout.js, ui.js e os fragmentos que o ui.js carrega sob demanda).
// Os arquivos em public/ continuam legíveis; só a cópia publicada é minificada.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const PASTA = fileURLToPath(new URL('../dist/client/assets/', import.meta.url));

async function* arquivos(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const caminho = join(dir, item.name);
    if (item.isDirectory()) yield* arquivos(caminho);
    else if (['.js', '.css'].includes(extname(item.name))) yield caminho;
  }
}

let antes = 0;
let depois = 0;
for await (const caminho of arquivos(PASTA)) {
  const codigo = await readFile(caminho, 'utf8');
  const loader = extname(caminho) === '.css' ? 'css' : 'js';
  // format esm só para JS: mantém import/export e import.meta.url como estão.
  const { code } = await transform(codigo, {
    loader,
    minify: true,
    target: 'es2022',
    ...(loader === 'js' ? { format: 'esm' } : {}),
  });
  await writeFile(caminho, code);
  antes += codigo.length;
  depois += code.length;
}
console.log(`[minificar-assets] ${(antes / 1024).toFixed(0)} KiB -> ${(depois / 1024).toFixed(0)} KiB`);

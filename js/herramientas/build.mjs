/* Empaqueta Unir PDF e Imagen ⇄ PDF (traen pdf-lib y pdf.js) en js/herramientas/dist.
   Solo hace falta correrlo si cambias algo en fuente/. Requiere vite, pdf-lib@1.17.1 y pdfjs-dist:
     npm i --no-save vite pdf-lib@1.17.1 pdfjs-dist && node js/herramientas/build.mjs */
import { build } from 'vite';
import { fileURLToPath } from 'node:url';

const aqui = fileURLToPath(new URL('.', import.meta.url));

await build({
  configFile: false,
  root: aqui,
  base: './',
  logLevel: 'warn',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    lib: {
      entry: { 'unir-pdf': 'fuente/unir-pdf.js', 'imagen-pdf': 'fuente/imagen-pdf.js' },
      formats: ['es'],
      fileName: (_, nombre) => nombre + '.js',
    },
    rollupOptions: { output: { chunkFileNames: 'c-[name]-[hash].js', assetFileNames: 'c-[name]-[hash][extname]' } },
  },
});

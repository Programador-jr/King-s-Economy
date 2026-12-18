// @ts-check
import { defineConfig } from 'astro/config';

// O site é publicado em kingsnewsletter.com/finance.
// O Express (server/index.js) serve a pasta dist/ nesse caminho.
export default defineConfig({
  base: '/finance',
  output: 'static',
  trailingSlash: 'ignore',
});

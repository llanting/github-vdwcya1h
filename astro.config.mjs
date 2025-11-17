// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'server',

  image: {
    domains: ['https://cdn.ingmarkets.pl'],
  },
});

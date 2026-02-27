import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://sonawale.com',
  integrations: [tailwind()],
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
});

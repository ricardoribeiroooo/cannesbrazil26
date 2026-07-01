import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cannes2026-brasil.local',
  server: {
    port: 4321,
    host: true,
  },
  vite: {
    resolve: {
      preserveSymlinks: true,
    },
    server: {
      fs: {
        strict: false,
        allow: [
          'C:/dev/cannes2026',
          'H:/Meu Drive/Clientes/__ricardoribeiro/MKT LAB/cannes2026',
        ],
      },
    },
  },
});

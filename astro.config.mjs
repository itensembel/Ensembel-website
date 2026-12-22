import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercelAdapter from '@astrojs/vercel';

// On Vercel the share image and og:url point at the deployment itself; otherwise the live domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: vercel ? `https://${vercel}` : 'https://www.ensembelevents.com',
  // Pages are static unless they set `prerender = false`, as the blog does to show new posts without a redeploy.
  output: 'static',
  adapter: vercelAdapter(),
  env: { schema: { CLOUDINARY_CLOUD_NAME: envField.string({ context: 'server', access: 'secret', optional: true }) } },
  vite: { plugins: [tailwindcss()] },
});

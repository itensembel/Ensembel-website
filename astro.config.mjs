import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercelAdapter from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.ensembelevents.in',
  // Pages are static unless they set `prerender = false`, as the blog does to show new posts without a redeploy.
  output: 'static',
  adapter: vercelAdapter(),
  // Addresses used by the old WordPress site, so its links still land somewhere useful once it redirects here.
  redirects: {
    '/portfolio': '/#work',
    '/corporate-events': '/services/corporate-events',
    '/about-event-management-company': '/about',
    '/event-management-company': '/',
  },
  env: {
    schema: {
      CLOUDINARY_CLOUD_NAME: envField.string({ context: 'server', access: 'secret', optional: true }),
      SMTP_USER: envField.string({ context: 'server', access: 'secret', optional: true }),
      SMTP_PASS: envField.string({ context: 'server', access: 'secret', optional: true }),
      SMTP_HOST: envField.string({ context: 'server', access: 'secret', default: 'smtp.gmail.com' }),
      SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 465 }),
      ENQUIRY_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: { plugins: [tailwindcss()] },
});

# Ensembel-website
## Search (SEO) and analytics

- Service pages: text, titles and descriptions are in `src/data/services.ts`. Homepage questions and contact details are in `src/data/site.ts`.
- `/sitemap.xml` lists every page and blog post by itself. `/llms.txt` is a plain summary for AI assistants. Structured data is in `src/lib/seo.ts`.
- Google Tag Manager loads Google Analytics; its ID is in `google` in `src/data/site.ts`. Do not add the Analytics ID to the site too, or visits count twice. It runs only on the live domain and records `generate_lead` (enquiry form), `whatsapp_click`, `phone_click` and `email_click`.

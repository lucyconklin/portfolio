import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lucyconklin.com',
  // The Etsy shop is closed; send old /shop/ links and bookmarks to Contact.
  redirects: {
    '/shop': '/contact/'
  },
  build: {
    format: 'directory'
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  }
});

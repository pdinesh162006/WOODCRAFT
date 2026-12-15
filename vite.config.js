import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import enquiryHandler from './api/enquiry.js';

function localEnquiryApiPlugin(mode) {
  return {
    name: 'local-enquiry-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '');
      if (env.MAKE_WEBHOOK_URL && !process.env.MAKE_WEBHOOK_URL) {
        process.env.MAKE_WEBHOOK_URL = env.MAKE_WEBHOOK_URL;
      }

      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] === '/api/enquiry') {
          return enquiryHandler(req, res);
        }
        return next();
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localEnquiryApiPlugin(mode)],
}));

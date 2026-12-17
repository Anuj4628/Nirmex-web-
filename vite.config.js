import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { handleEnquiryHttpRequest } from './server/enquiryHandler.js';

function enquiryApiPlugin() {
  return {
    name: 'nirmex-enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/send-enquiry', async (req, res) => {
        await handleEnquiryHttpRequest(req, res);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/send-enquiry', async (req, res) => {
        await handleEnquiryHttpRequest(req, res);
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), enquiryApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});


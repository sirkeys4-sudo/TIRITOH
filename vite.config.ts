import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';
import { 
  handleChatMessage, 
  handleEvaluateReadiness,
  handleGeneratePartnerPacket
} from './src/server/geminiService';

dotenv.config();

function geminiApiPlugin(): Plugin {
  return {
    name: 'gemini-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.startsWith('/api/')) {
          res.setHeader('Content-Type', 'application/json');

          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk;
            });

            req.on('end', async () => {
              try {
                const data = body ? JSON.parse(body) : {};

                if (req.url === '/api/chat') {
                  const contextStr = data.context || (data.systemContext ? JSON.stringify(data.systemContext) : undefined);
                  const reply = await handleChatMessage(data.message || '', data.history || [], contextStr);
                  res.end(JSON.stringify({ reply, response: reply }));
                  return;
                }

                if (req.url === '/api/evaluate-readiness') {
                  const result = await handleEvaluateReadiness(data.studentData || {});
                  res.end(JSON.stringify(result));
                  return;
                }

                if (req.url === '/api/generate-packet') {
                  const result = await handleGeneratePartnerPacket(data.student || {}, data.opportunity || {});
                  res.end(JSON.stringify(result));
                  return;
                }

                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Endpoint not found' }));
              } catch (err: any) {
                console.error('API Middleware Error:', err);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: err?.message || 'Server error' }));
              }
            });
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

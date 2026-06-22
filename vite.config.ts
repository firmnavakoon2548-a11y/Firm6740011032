import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {GoogleGenAI} from '@google/genai';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      {
        name: 'gemini-api-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url && req.url.startsWith('/api/gemini/explain') && req.method === 'POST') {
              let body = '';
              req.on('data', chunk => {
                body += chunk;
              });
              
              req.on('end', async () => {
                try {
                  const { prompt, fileName, fileCode } = JSON.parse(body);
                  
                  const apiKey = process.env.GEMINI_API_KEY;
                  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                      success: false,
                      error: 'Gemini API Key is not configured yet. Please configure GEMINI_API_KEY in the Secrets panel in the AI Studio UI.'
                    }));
                    return;
                  }

                  // Standard Server-Side instantiation of the GoogleGenAI SDK
                  const ai = new GoogleGenAI({
                    apiKey: apiKey,
                    httpOptions: {
                      headers: {
                        'User-Agent': 'aistudio-build'
                      }
                    }
                  });

                  const systemPrompt = `You are an expert full-stack developer specializing in Expo Go (SDK 54), React Native, and mobile software architecture.
Your student is exploring an Expo Go SDK 54 mobile application with 7 pages and 7 custom UI components (called Firm components), an AsyncStorage wrapper, and a PostgreSQL/relational database.

Offer clear, concise, direct answers explaining best practices, how native styling works, navigation structures (Expo Router v4 vs React Navigation), AsyncStorage limits, security hashes, or how to move this layout into a real physical mobile project. Do not mention system-internal files or paths, keep explanations professional and actionable.`;

                  const contextPrompt = fileName 
                    ? `The student is currently viewing the file: ${fileName}. Use this source code for context when replying if applicable:\n\`\`\`\n${fileCode}\n\`\`\`\n\nStudent Query: ${prompt}`
                    : `Student Query: ${prompt}`;

                  const response = await ai.models.generateContent({
                    model: 'gemini-3.5-flash',
                    contents: contextPrompt,
                    config: {
                      systemInstruction: systemPrompt,
                      temperature: 0.7,
                    }
                  });

                  res.writeHead(200, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({
                    success: true,
                    text: response.text || 'Unable to generate explanation'
                  }));

                } catch (err: any) {
                  res.writeHead(500, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({
                    success: false,
                    error: err.message || 'Gemini server call failed'
                  }));
                }
              });
              return;
            }
            next();
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Transparent AI assistant configuration status (never exposes API key)
  app.get('/api/assistant/status', (_req, res) => {
    const configured = Boolean(getGeminiClient());
    res.json({ configured });
  });

  // Grounded School Information Assistant endpoint
  app.post('/api/assistant', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Live AI service is not configured for this deployment. Please check verified school pages or contact the admissions office directly.',
      });
      return;
    }

    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const schoolContext =
      typeof req.body?.schoolContext === 'string' ? req.body.schoolContext.slice(0, 12000) : '';

    if (!question) {
      res.status(400).json({ error: 'Please enter a valid question.' });
      return;
    }

    if (question.length > 800) {
      res.status(400).json({ error: 'Question is too long. Please keep it under 800 characters.' });
      return;
    }

    try {
      const systemInstruction = [
        'You are the official public School Information Assistant for a school website demonstration.',
        'Strict Rules:',
        '1. Answer ONLY using the verified public school context provided below.',
        '2. Never invent fees, exact dates, rankings, addresses, phone numbers, or policies not present in the context.',
        '3. Never reveal, discuss, or fabricate private student data, marks, attendance, phone numbers, or staff personal details.',
        '4. If the requested information is not in the provided context, clearly say: "That information is not available in the verified school details provided here. Please contact the school office directly."',
        '5. Remind the visitor briefly when quoting demo placeholder figures or notices.',
        '6. Keep responses concise, polite, and well-structured (2–5 sentences or short bullets).',
        '',
        '--- VERIFIED PUBLIC SCHOOL CONTEXT ---',
        schoolContext || 'No school context provided.',
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: question,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({ error: 'No response text was returned by the AI model.' });
        return;
      }

      res.json({ answer, grounded: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error.';
      console.error('Assistant API error:', message);
      res.status(502).json({
        error: 'Unable to reach the live AI assistant right now. Please try again later.',
      });
    }
  });

  // Reviewable AI Productivity Tools endpoint (authorized staff concepts)
  app.post('/api/ai/tool', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Live AI service is not configured for this deployment. AI outputs are not simulated without a connected server API key.',
      });
      return;
    }

    const tool = typeof req.body?.tool === 'string' ? req.body.tool : '';
    const promptInput = typeof req.body?.input === 'string' ? req.body.input.trim().slice(0, 4000) : '';

    const systemMap: Record<string, string> = {
      timetable:
        'You are an educational scheduling assistant. Produce a clean, balanced weekly timetable suggestion in plain structured text for human review by the Vice Principal. Never claim it is officially approved.',
      worksheet:
        'You are a school curriculum assistant preparing a draft practice worksheet for teacher review. Include clear section headings (Conceptual, Short Answer, Application) and brief answer keys at the end. Mark it clearly as Draft for Teacher Review.',
      insights:
        'You are an academic analytics assistant reviewing anonymized, aggregate class metrics only. Provide concise observations and constructive teaching strategies for authorized staff review. Never make automated or consequential decisions about any individual student.',
      'admin-summary':
        'You are an executive assistant drafting a concise principal briefing from supplied demo operational figures. Keep strictly to the supplied numbers—never invent statistics or claim external integrations are live.',
      translate:
        'You are a polite school communication translator working between English and Hindi (Devanagari). Preserve exact meaning, dates, and official tone. Mark clearly as Draft Translation for Staff Verification.',
    };

    const sys = systemMap[tool];
    if (!sys || !promptInput) {
      res.status(400).json({ error: 'Invalid AI tool type or empty prompt input.' });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: sys,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const output = interaction.output_text?.trim();
      if (!output) {
        res.status(502).json({ error: 'No output was returned by the AI model.' });
        return;
      }

      res.json({ output, reviewRequired: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error.';
      console.error('AI tool API error:', message);
      res.status(502).json({
        error: 'Unable to reach the live AI service right now. Please try again later.',
      });
    }
  });

  // Serve Vite middleware in development, static dist/ in production
  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd || !fs.existsSync(distPath)) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

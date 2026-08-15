import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number.parseInt(process.env.PORT || '3101', 10);

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Mnemonic Generator for Blindfolded Cube Letter Pairs
  app.post('/api/gemini/mnemonic', async (req, res) => {
    try {
      const { letterPairs, theme } = req.body;
      if (!letterPairs || !Array.isArray(letterPairs) || letterPairs.length === 0) {
        res.status(400).json({ error: 'letterPairs array is required' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        // Return helpful fallback response if no API key is set
        res.json({
          mnemonics: letterPairs.map((pair: string) => ({
            pair,
            word: `${pair.charAt(0)}...${pair.charAt(1) || ''}`,
            image: `Visual association for ${pair}`,
            story: `Connect ${pair} with a vivid memorable image.`,
          })),
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = `You are a world-class Rubik's Cube Blindfolded (3BLD) memorization expert.
The user needs vivid, highly memorable images, words, and a connected story for these letter pairs:
Letter Pairs: ${letterPairs.join(', ')}
${theme ? `Preferred Theme: ${theme}` : ''}

For each letter pair:
1. Provide a concrete, easy-to-visualize noun or character (e.g. "AB" -> "Abraham Lincoln" or "Abacus", "CK" -> "Cookie", "RO" -> "Rocket").
2. Describe a vivid sensory detail or action.
3. Then create a cohesive, bizarre/funny short story chaining the pairs in exact order so it sticks in memory.

Respond ONLY with valid JSON in this exact structure:
{
  "pairs": [
    {
      "pair": "AB",
      "word": "Abacus",
      "description": "A golden glowing abacus making clicking sounds"
    }
  ],
  "chainedStory": "A short, vivid 2-3 sentence story connecting all pairs in sequence."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const responseText = response.text || '{}';
      try {
        const parsed = JSON.parse(responseText);
        res.json(parsed);
      } catch (parseErr) {
        res.json({
          pairs: letterPairs.map((p: string) => ({
            pair: p,
            word: p,
            description: `Mnemonic for ${p}`,
          })),
          chainedStory: responseText,
        });
      }
    } catch (err: any) {
      console.error('Gemini Mnemonic error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate mnemonics' });
    }
  });

  // AI 3BLD Coach for cycle tracing queries & explanations
  app.post('/api/gemini/coach', async (req, res) => {
    try {
      const { query, cubeContext } = req.body;
      if (!query) {
        res.status(400).json({ error: 'query is required' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.json({
          answer:
            'In 3BLD, you swap pieces two at a time using a buffer piece and target pieces. For Old Pochmann corners, we use Y-perm with buffer UBL. For M2 edges, we use M2 with buffer DF. If you have an odd number of targets, apply parity!',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `You are the master coach of 3BLD (Rubik's Cube Blindfolded Solving).
You specialize in:
- Old Pochmann (OP) corners (Y-Perm, buffer UBL/E/R)
- Old Pochmann edges (T-Perm / Ja / Jb) and M2 method (buffer DF)
- Speffz letter scheme (A to X on U, L, F, R, B, D)
- Cycle tracing: buffer piece target, following the cycle, cycle breaks, starting new cycles, flipped edges, twisted corners, and parity (odd number of swaps).
- Setup moves and undoing setups.

Give direct, concise, clear, and encouraging explanations. Use bullet points or step-by-step notation where appropriate.`;

      const prompt = `User Question: ${query}\n${cubeContext ? `Current Cube Context: ${JSON.stringify(cubeContext)}` : ''}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.6,
        },
      });

      res.json({ answer: response.text || '' });
    } catch (err: any) {
      console.error('Gemini Coach error:', err);
      res.status(500).json({ error: err.message || 'Failed to query 3BLD coach' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Blindfold Cube Master server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

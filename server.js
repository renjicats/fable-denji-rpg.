import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = process.env.PORT || 3000;
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: '32kb' }));
app.use(express.static(path.join(here, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, configured: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: 'The server owner has not configured the Gemini API key yet.' });
    }
    const { character, messages } = req.body ?? {};
    if (!character || typeof character.name !== 'string' || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid chat request.' });
    }
    const safeMessages = messages.slice(-20).filter(m =>
      m && ['user', 'model'].includes(m.role) && typeof m.text === 'string'
    );
    if (!safeMessages.length) return res.status(400).json({ error: 'Send a message first.' });

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const systemInstruction = [
      `You are roleplaying as ${String(character.name).slice(0, 60)}.`,
      `Character description: ${String(character.description || '').slice(0, 300)}.`,
      `Personality and role: ${String(character.personality || '').slice(0, 4000)}.`,
      'Stay in character and respond naturally to the conversation. Do not claim to be a real person.',
      'Keep replies conversational and reasonably concise. Follow safety rules and do not produce sexual content involving minors.'
    ].join('\n');
    const contents = safeMessages.map(m => ({ role: m.role, parts: [{ text: m.text.slice(0, 4000) }] }));
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents,
      config: { systemInstruction, maxOutputTokens: 500, temperature: 0.9 }
    });
    const reply = result.text?.trim();
    if (!reply) return res.status(502).json({ error: 'Gemini returned an empty response. Try again.' });
    res.json({ reply });
  } catch (error) {
    console.error('Gemini request failed:', error?.message || error);
    res.status(500).json({ error: 'Gemini could not respond. Check your model access and free-tier quota.' });
  }
});

app.listen(port, () => console.log(`Fable is running on port ${port}`));

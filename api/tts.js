// 컴활 강의 음성: 브라우저 → /api/tts → Gemini TTS → WAV
// Vercel 환경 변수: GEMINI_API_KEY (필수), GEMINI_TTS_MODEL, GEMINI_TTS_FALLBACK, GEMINI_TTS_STYLE (선택)
const MODEL = process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts';
const FALLBACK = process.env.GEMINI_TTS_FALLBACK || 'gemini-2.5-flash-preview-tts';
const STYLE = process.env.GEMINI_TTS_STYLE || '에너지 넘치고 또박또박한 한국어 인강 강사 말투, 핵심 단어는 힘주어서, 너무 빠르지 않게';
const VOICES = new Set(['Kore', 'Puck', 'Aoede', 'Charon', 'Leda', 'Fenrir', 'Zephyr', 'Orus']);
const API = 'https://generativelanguage.googleapis.com/v1beta';

function wav(pcm, rate = 24000) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

async function viaInteractions(key, text, voice) {
  const r = await fetch(`${API}/interactions`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      input: [{ type: 'user_input', content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style: STYLE }] }] }],
      response_format: { type: 'audio' },
      generation_config: { speech_config: [{ voice }] }
    })
  });
  if (!r.ok) throw new Error(`interactions ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  let data = null;
  for (const s of j.steps || []) {
    if (s.type !== 'model_output') continue;
    for (const c of s.content || []) if (c.type === 'audio' && c.data) data = c.data;
  }
  if (!data && j.output_audio && j.output_audio.data) data = j.output_audio.data;
  if (!data) throw new Error('interactions: no audio');
  const buf = Buffer.from(data, 'base64');
  return buf.slice(0, 4).toString() === 'RIFF' ? buf : wav(buf);
}

async function viaGenerate(key, text, voice) {
  const r = await fetch(`${API}/models/${FALLBACK}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `다음 문장을 ${STYLE}로 읽어줘: ${text}` }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } }
    })
  });
  if (!r.ok) throw new Error(`generateContent ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const part = (((j.candidates || [])[0] || {}).content || {}).parts || [];
  const inline = part.find(p => p.inlineData && p.inlineData.data);
  if (!inline) throw new Error('generateContent: no audio');
  const buf = Buffer.from(inline.inlineData.data, 'base64');
  return buf.slice(0, 4).toString() === 'RIFF' ? buf : wav(buf);
}

function sameOrigin(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  const from = req.headers.origin || req.headers.referer || '';
  if (!from) return true;
  try { return new URL(from).host === host; } catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') {
    res.setHeader('cache-control', 'no-store');
    return res.status(200).json({ ok: !!key, model: MODEL });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'origin' });
  if (!key) return res.status(503).json({ error: 'GEMINI_API_KEY 없음' });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const text = String((body && body.text) || '').trim();
  const voice = VOICES.has(body && body.voice) ? body.voice : 'Kore';
  if (!text || text.length > 2500) return res.status(400).json({ error: 'text 길이' });
  let audio, errs = [];
  try { audio = await viaInteractions(key, text, voice); } catch (e) { errs.push(e.message); }
  if (!audio) { try { audio = await viaGenerate(key, text, voice); } catch (e) { errs.push(e.message); } }
  if (!audio) return res.status(502).json({ error: errs.join(' | ').slice(0, 400) });
  res.setHeader('content-type', 'audio/wav');
  res.setHeader('cache-control', 'private, max-age=31536000');
  return res.status(200).send(audio);
};

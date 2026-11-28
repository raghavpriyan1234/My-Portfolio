import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const NAME_REGEX = /^[A-Za-z ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_TO_EMAIL = 'raghavpriyan1234@gmail.com';
const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

// In-memory IP rate limiter (max 5 contact submissions per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

interface ValidatedContact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function validateContactPayload(body: unknown): {
  data?: ValidatedContact;
  error?: string;
} {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }
  const raw = body as Record<string, unknown>;
  if (
    typeof raw.name !== 'string' ||
    typeof raw.email !== 'string' ||
    typeof raw.subject !== 'string' ||
    typeof raw.message !== 'string'
  ) {
    return { error: 'All fields must be text values.' };
  }

  const name = raw.name.trim();
  const email = raw.email.trim();
  const subject = stripHeaderBreaks(raw.subject);
  const message = raw.message.trim();

  if (!name || !NAME_REGEX.test(name)) {
    return {
      error: 'Name must contain only English letters (A–Z, a–z) and spaces.',
    };
  }
  if (name.length < 2 || name.length > 100) {
    return { error: 'Name must be between 2 and 100 characters.' };
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (subject.length < 2 || subject.length > 160) {
    return { error: 'Subject is required (2–160 characters).' };
  }
  if (message.length < 5 || message.length > 3000) {
    return { error: 'Message is required (5–3000 characters).' };
  }

  return { data: { name, email, subject, message } };
}

async function sendViaEmailJS(contact: ValidatedContact): Promise<{
  delivered: boolean;
  error?: string;
  statusCode?: number;
}> {
  const serviceId = process.env.EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.EMAILJS_PUBLIC_KEY?.trim();
  const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  if (!serviceId || !templateId || !publicKey) {
    return {
      delivered: false,
      statusCode: 503,
      error:
        'EmailJS is not configured yet. Please set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY in your environment variables.',
    };
  }

  const payload: Record<string, unknown> = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      from_name: contact.name,
      from_email: contact.email,
      reply_to: contact.email,
      subject: contact.subject,
      message: contact.message,
      to_email: toEmail,
    },
  };

  if (privateKey) {
    payload.accessToken = privateKey;
  }

  const response = await fetch(EMAILJS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    return { delivered: true };
  }

  const detail = (await response.text().catch(() => '')).trim();
  return {
    delivered: false,
    statusCode: 502,
    error: detail
      ? `EmailJS rejected the request (${response.status}): ${detail}`
      : `EmailJS returned status ${response.status}. Please verify your EmailJS configuration.`,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please try again in 15 minutes.',
      });
      return;
    }

    const { data, error } = validateContactPayload(req.body);
    if (!data || error) {
      res.status(400).json({ ok: false, error: error || 'Invalid input.' });
      return;
    }

    try {
      const result = await sendViaEmailJS(data);
      if (result.delivered) {
        res.status(200).json({
          ok: true,
          message: 'Your message has been delivered successfully.',
        });
        return;
      }
      res.status(result.statusCode || 502).json({
        ok: false,
        error: result.error || 'Failed to send your message via EmailJS.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Unable to reach EmailJS right now. Please try again shortly.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

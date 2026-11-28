const NAME_REGEX = /^[A-Za-z ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_TO_EMAIL = 'raghavpriyan1234@gmail.com';
const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

interface ServerlessReq {
  method?: string;
  body?: unknown;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => void;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const raw =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body);
          } catch {
            return null;
          }
        })()
      : req.body;

  if (!raw || typeof raw !== 'object') {
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
    return;
  }

  const record = raw as Record<string, unknown>;
  if (
    typeof record.name !== 'string' ||
    typeof record.email !== 'string' ||
    typeof record.subject !== 'string' ||
    typeof record.message !== 'string'
  ) {
    res.status(400).json({ ok: false, error: 'All fields must be text values.' });
    return;
  }

  const name = record.name.trim();
  const email = record.email.trim();
  const subject = stripHeaderBreaks(record.subject);
  const message = record.message.trim();

  if (!name || !NAME_REGEX.test(name) || name.length < 2 || name.length > 100) {
    res.status(400).json({
      ok: false,
      error: 'Name must contain only English letters (A–Z, a–z) and spaces.',
    });
    return;
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    return;
  }
  if (subject.length < 2 || subject.length > 160) {
    res.status(400).json({ ok: false, error: 'Subject is required (2–160 characters).' });
    return;
  }
  if (message.length < 5 || message.length > 3000) {
    res.status(400).json({ ok: false, error: 'Message is required (5–3000 characters).' });
    return;
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.EMAILJS_PUBLIC_KEY?.trim();
  const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  if (!serviceId || !templateId || !publicKey) {
    res.status(503).json({
      ok: false,
      error:
        'EmailJS is not configured yet. Please set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY in your environment variables.',
    });
    return;
  }

  const payload: Record<string, unknown> = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      from_name: name,
      from_email: email,
      reply_to: email,
      subject,
      message,
      to_email: toEmail,
    },
  };

  if (privateKey) {
    payload.accessToken = privateKey;
  }

  try {
    const response = await fetch(EMAILJS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      res.status(200).json({
        ok: true,
        message: 'Your message has been delivered successfully.',
      });
      return;
    }

    const detail = (await response.text().catch(() => '')).trim();
    res.status(502).json({
      ok: false,
      error: detail
        ? `EmailJS rejected the request (${response.status}): ${detail}`
        : `EmailJS returned status ${response.status}. Please verify your EmailJS configuration.`,
    });
  } catch {
    res.status(502).json({
      ok: false,
      error: 'Unable to reach EmailJS right now. Please try again shortly.',
    });
  }
}

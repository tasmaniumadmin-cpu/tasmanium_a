import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  businessType: string;
  topic: string;
  notes: string;
  createdAt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid storage path configuration.');
}

// Serialize file writes to prevent concurrent write corruption
let writeQueue: Promise<void> = Promise.resolve();

// Basic in-memory rate limiting per IP for enquiry submissions
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 15;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);

  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_LIMIT_MAX;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

async function readEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function appendEnquiry(record: EnquiryRecord): Promise<void> {
  const run = async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readEnquiries();
    existing.unshift(record);
    const tmpFile = `${ENQUIRIES_FILE}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
    await fs.rename(tmpFile, ENQUIRIES_FILE);
  };

  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => {});
  return next;
}

function verifyBearerToken(authHeader: string | undefined, expected: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ') || !expected) {
    return false;
  }
  const provided = authHeader.slice(7);
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, storage: 'local-json' });
  });

  // Register viewer-submitted details only
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many submissions. Please wait a few minutes or message us on WhatsApp.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 30);
    const businessName = sanitizeText(body.businessName, 160);
    const businessType = sanitizeText(body.businessType, 80) || 'Other Business';
    const topic = sanitizeText(body.topic, 160) || 'General Enquiry';
    const notes = sanitizeText(body.notes, 1000);

    if (!name || phone.length < 6 || !businessName) {
      res.status(400).json({
        error: 'Please provide your name, a valid WhatsApp or phone number, and your business name.',
      });
      return;
    }

    const record: EnquiryRecord = {
      id: crypto.randomUUID(),
      name,
      phone,
      businessName,
      businessType,
      topic,
      notes,
      createdAt: new Date().toISOString(),
    };

    try {
      await appendEnquiry(record);
      res.status(201).json({
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
      });
    } catch (err) {
      console.error('[enquiries] Failed to save record:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({
        error: 'Unable to save your enquiry right now. Please reach out on WhatsApp or phone.',
      });
    }
  });

  // Optional token-protected read endpoint for the site owner (disabled unless ADMIN_ACCESS_TOKEN is set)
  app.get('/api/enquiries', async (req: Request, res: Response) => {
    const adminToken = process.env.ADMIN_ACCESS_TOKEN || '';
    if (!adminToken) {
      res.status(403).json({ error: 'Protected endpoint is not enabled.' });
      return;
    }
    if (!verifyBearerToken(req.headers.authorization, adminToken)) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    try {
      const records = await readEnquiries();
      res.json({ count: records.length, enquiries: records });
    } catch {
      res.status(500).json({ error: 'Failed to read enquiries.' });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distDir, 'index.html'));
      });
    }
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tasmanium server running on port ${PORT}`);
  });
}

startServer();

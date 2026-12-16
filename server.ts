import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const QUOTES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const CONTACTS_FILE = path.resolve(DATA_DIR, 'contacts.json');

const ALLOWED_SHEETS_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

let writeQueue: Promise<void> = Promise.resolve();

function enqueueWrite(task: () => Promise<void>): Promise<void> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

async function ensureDataFile(filePath: string): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, '[]', 'utf8');
  }
}

async function appendRecord<T>(filePath: string, record: T): Promise<void> {
  await enqueueWrite(async () => {
    await ensureDataFile(filePath);
    const raw = await fs.readFile(filePath, 'utf8');
    let parsed: unknown[] = [];
    try {
      const candidate = JSON.parse(raw);
      if (Array.isArray(candidate)) {
        parsed = candidate;
      }
    } catch {
      parsed = [];
    }
    parsed.push(record);
    const tmpFile = `${filePath}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(parsed, null, 2), 'utf8');
    await fs.rename(tmpFile, filePath);
  });
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200;
}

function parseGoogleSheetsWebhook(rawUrl: string | undefined): URL | null {
  if (!rawUrl || !rawUrl.trim()) {
    return null;
  }
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (!ALLOWED_SHEETS_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function forwardToGoogleSheets(
  webhookUrl: URL,
  payload: Record<string, unknown>,
): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(webhookUrl.toString(), {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Google Sheets webhook returned status ${response.status}`);
    }
  } finally {
    clearTimeout(timer);
  }
}

function generateReferenceId(prefix: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '256kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      brand: 'ORNEXA',
      googleSheetsConfigured: Boolean(parseGoogleSheetsWebhook(process.env.GOOGLE_SHEETS_WEBHOOK_URL)),
    });
  });

  app.get('/api/config/public', (_req: Request, res: Response) => {
    res.json({
      businessEmailDisplay:
        process.env.PUBLIC_BUSINESS_EMAIL_PLACEHOLDER?.trim() || 'ornexarugs@gmail.com',
      officeAddressDisplay:
        process.env.PUBLIC_OFFICE_ADDRESS?.trim() ||
        'Acharaya Commercial Complex, 2nd Floor, Office No. 225, Near ICICI Bank, Chembur, Mumbai 400074, India',
      phoneNumbersDisplay:
        process.env.PUBLIC_PHONE_NUMBERS?.trim() || '9619001111 / 9115156666',
      whatsappDisplay:
        process.env.PUBLIC_WHATSAPP_PLACEHOLDER?.trim() || '9619001111 / 9115156666',
      googleSheetsEnabled: Boolean(parseGoogleSheetsWebhook(process.env.GOOGLE_SHEETS_WEBHOOK_URL)),
    });
  });

  app.post('/api/quotes', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;

      const buyerName = cleanText(body.buyerName, 120);
      const companyName = cleanText(body.companyName, 160);
      const businessEmail = cleanText(body.businessEmail, 200);
      const phoneWhatsapp = cleanText(body.phoneWhatsapp, 60);
      const country = cleanText(body.country, 100);
      const productName = cleanText(body.productName, 160);
      const requiredQuantity = cleanText(body.requiredQuantity, 100);
      const requiredDimensions = cleanText(body.requiredDimensions, 160);
      const materialPreference = cleanText(body.materialPreference, 160);
      const customDesignRequirements = cleanText(body.customDesignRequirements, 1000);
      const destinationCountry = cleanText(body.destinationCountry, 100);
      const additionalMessage = cleanText(body.additionalMessage, 2000);

      const errors: Record<string, string> = {};
      if (buyerName.length < 2) errors.buyerName = 'Please enter buyer name.';
      if (companyName.length < 2) errors.companyName = 'Please enter company name.';
      if (!isValidEmail(businessEmail)) errors.businessEmail = 'Please enter a valid business email.';
      if (phoneWhatsapp.length < 5) errors.phoneWhatsapp = 'Please enter a phone or WhatsApp number.';
      if (country.length < 2) errors.country = 'Please enter your country.';
      if (!productName) errors.productName = 'Please select or enter a product name.';
      if (!requiredQuantity) errors.requiredQuantity = 'Please specify the required quantity.';
      if (destinationCountry.length < 2) {
        errors.destinationCountry = 'Please enter the destination country.';
      }

      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          ok: false,
          message: 'Please review the highlighted fields and correct any invalid entries.',
          errors,
        });
        return;
      }

      const referenceId = generateReferenceId('ORN-RFQ');
      const submittedAt = new Date().toISOString();

      const record = {
        referenceId,
        submittedAt,
        buyerName,
        companyName,
        businessEmail,
        phoneWhatsapp,
        country,
        productName,
        requiredQuantity,
        requiredDimensions,
        materialPreference,
        customDesignRequirements,
        destinationCountry,
        additionalMessage,
      };

      const webhookUrl = parseGoogleSheetsWebhook(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
      let googleSheetsSynced = false;

      if (webhookUrl) {
        try {
          await forwardToGoogleSheets(webhookUrl, {type: 'quotation_enquiry', ...record});
          googleSheetsSynced = true;
        } catch (err) {
          console.error('Google Sheets webhook delivery failed:', err);
          res.status(502).json({
            ok: false,
            message:
              'Your enquiry could not be synced to the Google Sheets ledger right now. Please try again shortly.',
          });
          return;
        }
      }

      await appendRecord(QUOTES_FILE, {...record, googleSheetsSynced});

      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        storedInDatabase: true,
        googleSheetsSynced,
        message:
          'Thank you for your enquiry. Our ORNEXA trade team will review your requirements and respond shortly.',
      });
    } catch (error) {
      console.error('Failed to process quotation request:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to record your quotation request right now. Please try again.',
      });
    }
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const fullName = cleanText(body.fullName, 120);
      const companyName = cleanText(body.companyName, 160);
      const businessEmail = cleanText(body.businessEmail, 200);
      const country = cleanText(body.country, 100);
      const subject = cleanText(body.subject, 160);
      const message = cleanText(body.message, 2000);

      const errors: Record<string, string> = {};
      if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
      if (!isValidEmail(businessEmail)) errors.businessEmail = 'Please enter a valid business email.';
      if (country.length < 2) errors.country = 'Please enter your country.';
      if (subject.length < 3) errors.subject = 'Please enter an enquiry subject.';
      if (message.length < 10) errors.message = 'Please enter a message (at least 10 characters).';

      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          ok: false,
          message: 'Please complete all required contact fields accurately.',
          errors,
        });
        return;
      }

      const referenceId = generateReferenceId('ORN-MSG');
      const submittedAt = new Date().toISOString();
      const record = {
        referenceId,
        submittedAt,
        fullName,
        companyName,
        businessEmail,
        country,
        subject,
        message,
      };

      const webhookUrl = parseGoogleSheetsWebhook(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
      let googleSheetsSynced = false;

      if (webhookUrl) {
        try {
          await forwardToGoogleSheets(webhookUrl, {type: 'contact_message', ...record});
          googleSheetsSynced = true;
        } catch (err) {
          console.error('Google Sheets contact forwarding failed:', err);
          res.status(502).json({
            ok: false,
            message:
              'Your message could not be delivered to the sheet integration. Please try again shortly.',
          });
          return;
        }
      }

      await appendRecord(CONTACTS_FILE, {...record, googleSheetsSynced});

      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        storedInDatabase: true,
        googleSheetsSynced,
        message: 'Thank you for contacting ORNEXA. Your message has been received.',
      });
    } catch (error) {
      console.error('Failed to store contact message:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to save your message right now. Please try again.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ORNEXA server listening at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});

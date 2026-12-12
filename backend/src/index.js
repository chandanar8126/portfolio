require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

const app = express();

const corsOrigin = process.env.CORS_ORIGIN;
app.use(
  cors(
    corsOrigin
      ? { origin: corsOrigin.split(',').map((o) => o.trim()), optionsSuccessStatus: 200 }
      : undefined
  )
);
app.use(express.json());

// Health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Simple in-memory rate limiter per IP (limits to 5 messages per hour)
const rateWindowMs = 60 * 60 * 1000; // 1 hour
const maxPerWindow = 5;
const rateMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, first: now };
  if (now - entry.first > rateWindowMs) {
    // reset window
    entry.count = 0;
    entry.first = now;
  }
  if (entry.count >= maxPerWindow) {
    rateMap.set(ip, entry);
    return true;
  }
  entry.count++;
  rateMap.set(ip, entry);
  return false;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

// Contact endpoint: sends email using SMTP config from env
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  const ip = req.ip || 'unknown';

  if (isRateLimited(ip))
    return res
      .status(429)
      .json({ error: 'rate_limited', message: 'Too many messages from this IP, try later.' });

  if (!name || typeof name !== 'string' || name.trim().length < 2)
    return res.status(400).json({ error: 'invalid_name' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'invalid_email' });
  if (!message || typeof message !== 'string' || message.trim().length < 10)
    return res.status(400).json({ error: 'invalid_message', detail: 'Message too short' });

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.example.com',
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
      secure: false,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'portfolio@example.com',
      to: process.env.CONTACT_TO || 'chandanar8126@gmail.com',
      subject: `Portfolio contact from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>\nIP: ${ip}`,
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'failed_to_send' });
  }
});

// Projects (simple in-memory list). Expand to load from DB or JSON later.
const projects = [
  {
    id: 1,
    title: 'CareerPilot',
    desc: 'AI-powered career guidance platform',
    link: 'https://github.com/chandanar8126',
  },
  {
    id: 2,
    title: 'Wanderlust Adventures',
    desc: 'Travel blog and destination guide',
    link: 'https://chandanar8126.github.io/travel-website/',
  },
  {
    id: 3,
    title: 'AI Reading Helper',
    desc: 'Assistive Flask app for students with dyslexia',
    link: 'https://github.com/chandanar8126',
  },
];

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

// Serve static frontend build when present (production only)
const frontendDist = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(path.join(frontendDist, 'index.html'))) {
  app.use(express.static(frontendDist));
  app.get(/^(?!\/api\/).*/, (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
} else {
  // API-only mode (dev): unknown non-API routes get a JSON 404
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'not_found' });
    return next();
  });
}

const port = process.env.PORT || 4000;
if (require.main === module) {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend running on ${port}`);
  });
}

module.exports = app;

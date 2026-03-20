// ============================================================
// CEYLON TOURS — Email Configuration
// backend/config/email.js
// Uses Nodemailer + Gmail App Password
// ============================================================

const nodemailer = require('nodemailer');

// ── Create transporter ────────────────────────────────────────
const createTransporter = () => {
  // Development: log emails to console instead of sending
  if (process.env.NODE_ENV === 'development' && !process.env.EMAIL_USER) {
    return nodemailer.createTransport({
      jsonTransport: true, // logs email JSON to console
    });
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Gmail App Password (not your real password)
    },
  });
};

// ── sendEmail helper ──────────────────────────────────────────
/**
 * @param {Object} options
 * @param {string} options.to      - recipient email
 * @param {string} options.subject - email subject
 * @param {string} options.html    - HTML body
 * @param {string} [options.text]  - plain text fallback
 */
exports.sendEmail = async ({ to, subject, html, text }) => {
  const transporter = createTransporter();

  const mailOptions = {
    from:    process.env.EMAIL_FROM || 'CeylonTours <noreply@ceylontours.lk>',
    to,
    subject,
    html,
    text: text || html.replace(/<[^>]*>/g, ''), // strip HTML as text fallback
  };

  const info = await transporter.sendMail(mailOptions);

  // In development with no email config — just log it
  if (process.env.NODE_ENV === 'development' && !process.env.EMAIL_USER) {
    console.log('📧 [DEV] Email would be sent:', { to, subject });
  }

  return info;
};
import express from 'express';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import Contact from '../models/Contact.js';

const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  const body = req.body ?? {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 5000
  ) {
    return res.status(400).json({ success: false, error: 'Please provide valid contact details and a message.' });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailAppPassword) {
    return res.status(503).json({ success: false, error: 'Email service is not configured.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: gmailUser, pass: gmailAppPassword },
  });

  try {
    await transporter.sendMail({
      from: gmailUser,
      to: process.env.CONTACT_TO_EMAIL || 'porwalp900@gmail.com',
      replyTo: { name, address: email },
      subject: 'New portfolio contact message',
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
  } catch (err) {
    console.error('Failed to send portfolio contact email:', err);
    return res.status(502).json({ success: false, error: 'Could not send your message. Please try again.' });
  }

  if (mongoose.connection.readyState === 1) {
    try {
      await Contact.create({ name, email, message });
    } catch (err) {
      console.error('Email was sent, but the contact record could not be saved:', err);
    }
  }

  return res.status(201).json({ success: true });
});

export default router;

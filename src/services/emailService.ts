import nodemailer from 'nodemailer';
import { logError } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.example.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, text });
    } catch (error) {
      logError('Error sending email', error);
      throw new Error('Email sending failed');
    }
  }
}
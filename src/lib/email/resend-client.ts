import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export async function sendEmail({ to, subject, html, text, replyTo }: SendEmailParams) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Mensana <hello@mensana.pt>',
      to,
      subject,
      html,
      text,
      replyTo,
    });

    if (error) {
      console.error('contact.email_failed_provider', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error('contact.email_failed_catch', error);
    throw error;
  }
}

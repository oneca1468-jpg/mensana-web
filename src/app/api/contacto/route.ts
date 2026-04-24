import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/schemas';
import { createAdminClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/email/resend-client';
import { renderContactNotification, renderContactAutoReply } from '@/lib/email/templates';

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    
    // 1. Rate Limit
    const { success } = await checkRateLimit(ip);
    if (!success) {
      console.warn('contact.rate_limited', { ip });
      return NextResponse.json(
        { ok: false, error: 'Limite de submissões excedido. Tenta novamente mais tarde.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    
    // 2. Validação Zod & Honeypot
    const parseResult = contactSchema.safeParse(body);
    if (!parseResult.success) {
      console.warn('contact.validation_failed', parseResult.error.flatten());
      return NextResponse.json(
        { ok: false, error: 'Dados inválidos.', details: parseResult.error.flatten() },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    if (data.website) {
      console.log('contact.honeypot_triggered', { ip });
      return NextResponse.json({ ok: true, success: true }); // Silent reject
    }

    console.log('contact.received', { email: data.email });

    const timestamp = new Date().toLocaleString('pt-PT', { timeZone: 'Europe/Lisbon' });

    // 3. Email Notification (Main block)
    try {
      const notification = renderContactNotification({
        nome: data.nome,
        email: data.email,
        contexto: data.contexto,
        razao: data.razao,
        mensagem: data.mensagem,
        timestamp,
      });

      await sendEmail({
        to: process.env.CONTACT_EMAIL || 'contacto@mensana.pt',
        subject: notification.subject,
        html: notification.html,
        text: notification.text,
        replyTo: data.email,
      });
      console.log('contact.email_sent', { email: data.email });
    } catch (emailError) {
      // Falhar se não conseguirmos notificar a equipa internamente
      console.error('contact.failed_to_notify_team', emailError);
      throw emailError;
    }

    // 4. Auto-Reply (Não-bloqueante - errors catched safely)
    try {
      const autoReply = renderContactAutoReply({ nome: data.nome });
      await sendEmail({
        to: data.email,
        subject: autoReply.subject,
        html: autoReply.html,
        text: autoReply.text,
      });
      console.log('contact.autoreply_sent', { email: data.email });
    } catch (autoReplyError) {
      console.error('contact.failed_to_send_autoreply', autoReplyError);
    }

    // 5. Supabase Insert (Não-bloqueante - errors catched safely)
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
        const supabase = createAdminClient();
        const { error: dbError } = await supabase.from('contact_submissions').insert({
          nome: data.nome,
          email: data.email,
          contexto: data.contexto,
          razao: data.razao,
          mensagem: data.mensagem || null,
          consentimento_contacto: data.consentimentoContacto,
          consentimento_newsletter: data.consentimentoNewsletter ?? false,
          ip_address: ip,
          user_agent: req.headers.get('user-agent') || null,
          delivered_via_email: true
        });

        if (dbError) {
          throw new Error(dbError.message);
        }
        console.log('contact.supabase_inserted', { email: data.email });
      }
    } catch (dbError) {
      console.error('contact.failed_to_insert_db', dbError);
    }

    return NextResponse.json({ ok: true, success: true });

  } catch (err: unknown) {
    console.error('contact.failed', err);
    return NextResponse.json(
      { ok: false, success: false, error: 'Não conseguimos enviar a mensagem. Por favor tenta de novo ou escreve direto para contacto@mensana.pt.', details: (err as Error).message },
      { status: 500 }
    );
  }
}

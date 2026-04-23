import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/schemas';
import { createAdminClient } from '@/lib/supabase/server';
import { resend } from '@/lib/resend';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = process.env.UPSTASH_REDIS_REST_URL
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, '1 h'),
    })
  : { limit: async () => ({ success: true }) };

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? 'ip';
    const { success } = await ratelimit.limit(`contacto_${ip}`);
    
    if (!success) {
      return NextResponse.json(
        { ok: false, error: 'Limite de submissões excedido. Tenta novamente mais tarde.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    
    // Honeypot check
    if (body.website) {
      return NextResponse.json({ ok: true }); // Silent reject
    }

    const data = contactSchema.parse(body);

    const hasSupabase = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (hasSupabase) {
      const supabase = createAdminClient();

      const { error: dbError } = await supabase.from('contactos').insert({
        nome: data.nome,
        email: data.email,
        contexto: data.contexto,
        razao: data.razao,
        mensagem: data.mensagem,
        consentimento_newsletter: data.consentimentoNewsletter ?? false,
        origem: 'homepage',
      });

      if (dbError) {
        console.error('Supabase Error:', dbError);
        throw new Error('Falha ao guardar os dados do contacto.');
      }
    } else {
      console.warn('⚠️ Supabase credentials not found. Skipping DB insertion for local dev.');
      console.log('Mocked Contact Submission:', data);
    }

    // Enviar email para o admin
    await resend.emails.send({
      from: 'Mensana <hello@mensana.pt>',
      to: 'oneca1468@gmail.com',
      subject: `[Mensana] Novo contacto: ${data.nome} (${data.razao})`,
      text: JSON.stringify(data, null, 2),
    });

    // Enviar email de confirmação ao psicólogo
    await resend.emails.send({
      from: 'Mensana <hello@mensana.pt>',
      to: data.email,
      subject: 'Recebi o teu contacto — Mensana',
      text: `Olá ${data.nome},\n\nRecebi o teu contacto e as tuas respostas.\nVou escrever-te diretamente de volta nas próximas 48 horas para continuarmos a conversa.\n\nAté breve,\nEduardo Pereira\nMensana`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Contacto API error:', error);
    return NextResponse.json({ ok: false, error: error.message || 'Erro interno' }, { status: 400 });
  }
}

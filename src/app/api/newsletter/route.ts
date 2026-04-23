import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/schemas';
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
    const { success } = await ratelimit.limit(`newsletter_${ip}`);
    
    if (!success) {
      return NextResponse.json(
        { ok: false, error: 'Limite de subscrições excedido. Tenta novamente mais tarde.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    
    // Honeypot check
    if (body.website) {
      return NextResponse.json({ ok: true }); // Silent reject
    }

    const data = newsletterSchema.parse(body);

    const hasSupabase = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

    let dbError = null;
    if (hasSupabase) {
      const supabase = createAdminClient();

      const { error } = await supabase.from('newsletter_subscriptions').insert({
        email: data.email,
        origem: 'homepage',
      });
      dbError = error;

      // Pode falhar se o email já estiver na BD por unique constraint, neste caso fingimos sucesso silencioso
      if (dbError && dbError.code !== '23505') {
        console.error('Supabase Error:', dbError);
        throw new Error('Falha ao subscrever a newsletter.');
      }
    } else {
      console.warn('⚠️ Supabase credentials not found. Skipping DB insertion for local dev.');
      console.log('Mocked Newsletter Subscription:', data);
    }

    // Apenas enviar email se não for um erro 23505 (duplicate)
    if (!dbError) {
      // Notificação para o admin
      await resend.emails.send({
        from: 'Mensana <hello@mensana.pt>',
        to: 'oneca1468@gmail.com',
        subject: `[Mensana] Nova subscrição de Newsletter`,
        text: `Novo email subscrito: ${data.email}\nOrigem: homepage`,
      });

      // Email de confirmação ao utilizador
      await resend.emails.send({
        from: 'Mensana <hello@mensana.pt>',
        to: data.email,
        subject: 'Subscrição confirmada — Mensana',
        text: `Olá,\n\nObrigado por te juntares à nossa newsletter.\n\nVais começar a receber atualizações mensais sobre a construção do Mensana.\n\nAté breve,\nEquipa Mensana`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Newsletter API error:', error);
    return NextResponse.json({ ok: false, error: error.message || 'Erro interno' }, { status: 400 });
  }
}

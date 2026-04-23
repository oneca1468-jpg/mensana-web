import { NextResponse } from 'next/server';
import { designPartnerSchema } from '@/lib/schemas';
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
    const { success } = await ratelimit.limit(`design_partner_${ip}`);
    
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

    const data = designPartnerSchema.parse(body);

    const hasSupabase = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (hasSupabase) {
      const supabase = createAdminClient();

      const { error: dbError } = await supabase.from('design_partner_applications').insert({
        nome: data.nome,
        email: data.email,
        telefone: data.telefone || null,
        cedula_opp: data.cedula,
        anos_pratica: data.anosPratica,
        pacientes_ativos: data.pacientesAtivos,
        contexto: data.contexto,
        cidade: data.cidade,
        motivacao: data.motivacao,
        dealbreaker: data.dealbreaker,
        disponibilidade: data.disponibilidade,
      });

      if (dbError) {
        console.error('Supabase Error:', dbError);
        throw new Error('Falha ao guardar os dados da candidatura.');
      }
    } else {
      console.warn('⚠️ Supabase credentials not found. Skipping DB insertion for local dev.');
      console.log('Mocked Design Partner Application:', data);
    }

    // Enviar email para o admin
    await resend.emails.send({
      from: 'Mensana <hello@mensana.pt>',
      to: 'eduardopereira4720@gmail.com',
      subject: `[Mensana] Nova Candidatura Design Partner: ${data.nome}`,
      text: JSON.stringify(data, null, 2),
    });

    // Enviar email de confirmação ao psicólogo
    await resend.emails.send({
      from: 'Mensana <hello@mensana.pt>',
      to: data.email,
      subject: 'A tua candidatura a Design Partner — Mensana',
      text: `Olá ${data.nome},\n\nObrigado por te candidatares a Design Partner do Mensana.\n\nRecebi a tua candidatura e vou analisá-la com todo o cuidado.\nDevido ao limite de vagas (30), o processo de seleção será rigoroso para garantir o melhor fit mútuo.\n\nPrometo dar-te uma resposta em breve.\n\nUm abraço,\nEduardo Pereira\nMensana`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Design Partner API error:', error);
    return NextResponse.json({ ok: false, error: error.message || 'Erro interno' }, { status: 400 });
  }
}

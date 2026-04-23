-- contactos: submissões do form homepage
create table public.contactos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,
  nome text not null,
  email text not null,
  contexto text not null,
  razao text not null,
  mensagem text,
  consentimento_newsletter boolean default false not null,
  origem text not null default 'homepage',
  estado text not null default 'novo',  -- novo | contactado | agendado | descartado
  notas_internas text
);

-- design_partner_applications
create table public.design_partner_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,
  nome text not null,
  email text not null,
  telefone text,
  cedula_opp text not null,
  anos_pratica int not null,
  pacientes_ativos int not null,
  contexto text not null,
  cidade text not null,
  motivacao text not null,
  dealbreaker text not null,
  disponibilidade text not null,
  estado text not null default 'novo',
  score int,
  notas_internas text
);

-- newsletter_subscriptions
create table public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now() not null,
  origem text not null,
  confirmado boolean default false not null,
  token_confirmacao uuid default gen_random_uuid() not null
);

create index contactos_created_idx on public.contactos(created_at desc);
create index contactos_estado_idx on public.contactos(estado);

-- RLS: tudo fechado, só service_role escreve/lê
alter table public.contactos enable row level security;
alter table public.design_partner_applications enable row level security;
alter table public.newsletter_subscriptions enable row level security;
-- Nenhuma policy pública. Só server-side com service_role key.

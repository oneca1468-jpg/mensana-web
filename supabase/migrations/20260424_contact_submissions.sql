create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,
  nome text not null,
  email text not null,
  contexto text not null,
  razao text not null,
  mensagem text,
  consentimento_contacto boolean default false,
  consentimento_newsletter boolean default false,
  ip_address text,
  user_agent text,
  delivered_via_email boolean default false
);

alter table public.contact_submissions enable row level security;

-- Apenas service_role pode inserir (via API route). Nenhuma política para anon.

create index idx_contact_submissions_razao on public.contact_submissions(razao);
create index idx_contact_submissions_created_at on public.contact_submissions(created_at desc);

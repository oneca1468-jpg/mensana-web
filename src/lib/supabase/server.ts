import { createClient } from "@supabase/supabase-js";

// Instância root do Supabase para uso em Server Actions e Route Handlers (API)
// Utiliza a service_role key para bypassing RLS local de inserção. Não expor ao client!
export const createAdminClient = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
};

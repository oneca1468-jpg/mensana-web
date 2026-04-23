import { z } from 'zod';

export const contactSchema = z.object({
  nome: z.string().min(2, 'O nome deve ter no mínimo 2 caracteres.').max(120),
  email: z.string().email('Introduz um email válido.'),
  contexto: z.enum([
    'clinico-privado', 'clinico-institucional', 'organizacional',
    'academico', 'comunitario', 'outro'
  ], { message: 'Seleciona o teu contexto clínico.' }),
  razao: z.enum([
    'curiosidade', 'cetico', 'interessado-usar',
    'design-partner', 'co-fundador', 'investigacao', 'outro'
  ], { message: 'Seleciona o motivo do contacto.' }),
  mensagem: z.string().max(2000).optional(),
  consentimentoContacto: z.literal(true, {
    message: 'O consentimento de contacto é obrigatório.'
  }),
  consentimentoNewsletter: z.boolean().optional(),
  website: z.string().max(0).optional(), // Honeypot (must be empty)
});

export const newsletterSchema = z.object({
  email: z.string().email('Introduz um email válido.'),
  consentimentoContacto: z.literal(true, {
    message: 'O consentimento é obrigatório.'
  }),
  website: z.string().max(0).optional(), // Honeypot (must be empty)
});

export const designPartnerSchema = z.object({
  nome: z.string().min(2, 'O nome deve ter no mínimo 2 caracteres.').max(120),
  email: z.string().email('Introduz um email válido.'),
  telefone: z.string().optional(),
  cedula: z.string().min(4, 'O número de cédula OP é obrigatório e deve ser válido.').max(15),
  anosPratica: z.number({ message: 'Deve ser um número.' }).min(0, 'Deve ser 0 ou mais.'),
  pacientesAtivos: z.number({ message: 'Deve ser um número.' }).min(0, 'Deve ser 0 ou mais.'),
  contexto: z.enum([
    'clinico-privado', 'clinico-institucional', 'organizacional', 'outro'
  ], { message: 'Seleciona o teu contexto clínico primário.' }),
  cidade: z.string().min(2, 'A cidade é obrigatória.'),
  motivacao: z.string().min(20, 'A motivação deve ter pelo menos 20 caracteres.').max(1500, 'A motivação não pode exceder 1500 caracteres.'),
  dealbreaker: z.string().min(5, 'Esta questão é obrigatória.').max(1000),
  disponibilidade: z.enum([
    '1h/semana', '2h/semana', '3h+/semana'
  ], { message: 'Seleciona a tua disponibilidade.' }),
  compromissoFeedback: z.literal(true, {
    message: 'É obrigatório aceitar o compromisso de feedback.'
  }),
  consentimentoContacto: z.literal(true, {
    message: 'O consentimento de contacto é obrigatório.'
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type NewsletterFormData = z.infer<typeof newsletterSchema>;
export type DesignPartnerFormData = z.infer<typeof designPartnerSchema>;
export type DesignPartnerFormInput = z.input<typeof designPartnerSchema>;

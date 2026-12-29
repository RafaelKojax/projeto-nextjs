import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  subject: z.string().min(3, 'Assunto muito curto'),
  message: z.string().min(10, 'A mensagem deve ter pelo menos 10 caracteres'),
});

export type ContactInput = z.infer<typeof contactSchema>;

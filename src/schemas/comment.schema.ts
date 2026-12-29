import { z } from 'zod';

export const commentSchema = z.object({
  content: z.string().min(1, 'O comentário não pode estar vazio').max(500, 'Máximo de 500 caracteres'),
  postSlug: z.string(),
});

export type CommentInput = z.infer<typeof commentSchema>;

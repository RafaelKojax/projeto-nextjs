import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { commentSchema, CommentInput } from '@/schemas/comment.schema';

interface CommentFormProps {
  postSlug: string;
  onCommentAdded: () => void;
}

export default function CommentForm({ postSlug, onCommentAdded }: CommentFormProps) {
  const [error, setError] = useState('');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CommentInput>({
    resolver: zodResolver(commentSchema),
    defaultValues: { postSlug },
  });

  const onSubmit = async (data: CommentInput) => {
    setError('');
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Erro ao enviar comentário');

      reset({ content: '', postSlug });
      onCommentAdded();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow-sm mt-6">
      <h3 className="text-lg font-semibold mb-4">Deixe seu comentário</h3>
      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">{error}</div>}
      
      <div className="mb-4">
        <textarea 
          {...register('content')} 
          rows={3}
          placeholder="Escreva seu comentário..."
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 text-sm"
      >
        {isSubmitting ? 'Enviando...' : 'Comentar'}
      </button>
    </form>
  );
}

import { useState, FormEvent } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';

const GET_COMMENTS = gql`
  query GetComments($postSlug: String!) {
    comments(postSlug: $postSlug) {
      id
      postSlug
      userName
      content
      createdAt
    }
  }
`;

const ADD_COMMENT = gql`
  mutation AddComment($postSlug: String!, $userName: String!, $content: String!) {
    addComment(postSlug: $postSlug, userName: $userName, content: $content) {
      id
      postSlug
      userName
      content
      createdAt
    }
  }
`;

interface CommentItem {
  id: string;
  postSlug: string;
  userName: string;
  content: string;
  createdAt: string;
}

interface CommentsGraphQLProps {
  postSlug: string;
  defaultUserName?: string;
}

export default function CommentsGraphQL({
  postSlug,
  defaultUserName = 'Rafael Pinheiro Santana',
}: CommentsGraphQLProps) {
  const [userName, setUserName] = useState(defaultUserName);
  const [content, setContent] = useState('');

  const { data, loading, error } = useQuery<{ comments: CommentItem[] }>(GET_COMMENTS, {
    variables: { postSlug },
    skip: !postSlug,
  });

  const [addComment, { loading: submitting }] = useMutation(ADD_COMMENT, {
    refetchQueries: [{ query: GET_COMMENTS, variables: { postSlug } }],
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    await addComment({
      variables: {
        postSlug,
        userName,
        content,
      },
    });

    setContent('');
  };

  return (
    <section className="mt-8 border-t pt-6">
      <h3 className="text-xl font-bold mb-4">Comentários (Apollo GraphQL)</h3>

      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Nome</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Comentário</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            placeholder="Escreva seu comentário..."
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Enviando...' : 'Publicar comentário'}
        </button>
      </form>

      {loading && <p>Carregando comentários via GraphQL...</p>}
      {error && <p className="text-red-600">Erro ao carregar comentários: {error.message}</p>}

      <ul className="space-y-4">
        {data?.comments.map((comment) => (
          <li key={comment.id} className="border rounded p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-1">
              <strong>{comment.userName}</strong>
              <span className="text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleString('pt-BR')}
              </span>
            </div>
            <p>{comment.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
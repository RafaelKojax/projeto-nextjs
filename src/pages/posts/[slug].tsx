import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import CommentForm from '@/components/forms/CommentForm';
import { legacyPosts, LegacyPost } from '@/lib/legacyData';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface PostProps {
  post: LegacyPost;
}

interface Comment {
  id: string;
  userName: string;
  content: string;
  createdAt: string;
}

export default function PostPage({ post }: PostProps) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/comments?postSlug=${post.slug}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch (err) {
      console.error('Failed to load comments', err);
    }
  };

  useEffect(() => {
    if (post) {
      fetchComments();
    }
  }, [post]);

  if (!post) {
    return (
      <Layout title="Post não encontrado">
        <p>O artigo solicitado não existe.</p>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">&larr; Voltar para a Home</Link>
      </Layout>
    );
  }

  return (
    <Layout title={post.title}>
      <article className="bg-white p-8 rounded-lg shadow-sm">
        <span className="text-sm text-gray-500 block mb-4">{post.date}</span>
        <div className="prose max-w-none text-gray-800 leading-relaxed text-lg mb-8">
          {post.content}
        </div>

        <hr className="my-8" />

        <section>
          <h3 className="text-2xl font-bold mb-4">Comentários</h3>
          {comments.length === 0 ? (
            <p className="text-gray-500 italic">Nenhum comentário ainda. Seja o primeiro!</p>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="bg-gray-50 p-4 rounded border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-blue-600">{comment.userName}</span>
                    <span className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))}
            </div>
          )}

          {user ? (
            <CommentForm postSlug={post.slug} onCommentAdded={fetchComments} />
          ) : (
            <div className="mt-6 p-4 bg-blue-50 text-blue-800 rounded text-center">
              <Link href="/login" className="underline font-semibold">Faça login</Link> para deixar um comentário.
            </div>
          )}
        </section>
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = legacyPosts.map((post) => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const post = legacyPosts.find((p) => p.slug === params.slug) || null;

  if (!post) {
    return { notFound: true };
  }

  return {
    props: { post },
    revalidate: 60,
  };
}

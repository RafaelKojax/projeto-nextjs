import Layout from '@/components/layout/Layout';
import CommentsGraphQL from '@/components/commentsGraphQL';
import { legacyPosts, LegacyPost } from '@/lib/legacyData';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface PostProps {
  post: LegacyPost;
}

export default function PostPage({ post }: PostProps) {
  const { user } = useAuth();

  if (!post) {
    return (
      <Layout title="Post não encontrado">
        <p>O artigo solicitado não existe.</p>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Voltar para a Home
        </Link>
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

        <CommentsGraphQL
          postSlug={post.slug}
          defaultUserName={user?.name || 'Visitante'}
        />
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
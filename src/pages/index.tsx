import Layout from '@/components/layout/Layout';
import { legacyPosts, LegacyPost } from '@/lib/legacyData';
import Link from 'next/link';

interface HomeProps {
  posts: LegacyPost[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <Layout title="Página Inicial - Blog & Portfólio">
      <p className="text-lg text-gray-600 mb-8">Bem-vindo ao nosso projeto Jamstack migrado para Next.js!</p>
      
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.slug} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition">
            <span className="text-sm text-blue-600 font-semibold">{post.date}</span>
            <h2 className="text-xl font-bold mt-2 mb-3">
              <Link href={`/posts/${post.slug}`} className="hover:underline text-gray-800">
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-4">{post.content.substring(0, 100)}...</p>
            <Link href={`/posts/${post.slug}`} className="text-blue-600 font-medium hover:underline">
              Ler mais &rarr;
            </Link>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  // Fallback seguro usando legacyData (ou Strapi se disponível)
  return {
    props: {
      posts: legacyPosts,
    },
    revalidate: 60,
  };
}

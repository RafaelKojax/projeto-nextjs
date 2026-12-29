import Layout from '@/components/layout/Layout';
import { verifyAuth } from '@/lib/auth';
import { db } from '@/lib/firebaseAdmin';
import { GetServerSidePropsContext } from 'next';

interface ProfileProps {
  user: {
    id: string;
    name: string;
    email: string;
  };
  userComments: Array<{
    id: string;
    postSlug: string;
    content: string;
    createdAt: string;
  }>;
}

export default function PerfilPage({ user, userComments }: ProfileProps) {
  return (
    <Layout title={`Bem-vindo, ${user.name}`}>
      <div className="bg-white p-8 rounded-lg shadow-sm mb-8">
        <h2 className="text-xl font-bold mb-4">Informações da Conta</h2>
        <p className="text-gray-700"><strong>Nome:</strong> {user.name}</p>
        <p className="text-gray-700"><strong>E-mail:</strong> {user.email}</p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-4">Seus Comentários</h3>
        {userComments.length === 0 ? (
          <p className="text-gray-500 italic">Você ainda não fez nenhum comentário.</p>
        ) : (
          <div className="space-y-4">
            {userComments.map((comment) => (
              <div key={comment.id} className="p-4 border rounded bg-gray-50">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>Post: <strong className="text-blue-600">{comment.postSlug}</strong></span>
                  <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-800">{comment.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await verifyAuth(context.req);

  if (!session) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  // Buscar comentários do usuário no Firestore
  const commentsSnapshot = await db.collection('comments')
    .where('userId', '==', session.id)
    .get();

  const userComments = commentsSnapshot.docs.map(doc => ({
    id: doc.id,
    postSlug: doc.data().postSlug,
    content: doc.data().content,
    createdAt: doc.data().createdAt,
  }));

  return {
    props: {
      user: {
        id: session.id,
        name: session.name,
        email: session.email,
      },
      userComments,
    },
  };
}

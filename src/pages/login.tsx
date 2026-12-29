import Layout from '@/components/layout/Layout';
import LoginForm from '@/components/forms/LoginForm';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <Layout title="">
      <LoginForm />
      <p className="text-center mt-4 text-gray-600">
        Não tem uma conta? <Link href="/cadastro" className="text-blue-600 hover:underline">Cadastre-se</Link>
      </p>
    </Layout>
  );
}

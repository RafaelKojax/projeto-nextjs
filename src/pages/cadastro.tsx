import Layout from '@/components/layout/Layout';
import RegisterForm from '@/components/forms/RegisterForm';
import Link from 'next/link';

export default function CadastroPage() {
  return (
    <Layout title="">
      <RegisterForm />
      <p className="text-center mt-4 text-gray-600">
        Já possui uma conta? <Link href="/login" className="text-blue-600 hover:underline">Faça login</Link>
      </p>
    </Layout>
  );
}

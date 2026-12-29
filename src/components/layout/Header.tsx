import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          NextBlog
        </Link>
        <ul className="flex space-x-6 items-center">
          <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link href="/about" className="hover:text-blue-600">Sobre</Link></li>
          <li><Link href="/contato" className="hover:text-blue-600">Contato</Link></li>
          {user ? (
            <>
              <li><Link href="/perfil" className="hover:text-blue-600">Perfil</Link></li>
              <li>
                <button 
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                >
                  Sair
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link href="/login" className="hover:text-blue-600">Login</Link></li>
              <li>
                <Link 
                  href="/cadastro" 
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Cadastrar
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

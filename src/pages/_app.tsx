import type { AppProps } from 'next/app';
import { ApolloProvider } from '@apollo/client';
import apolloClient from '@/lib/apolloClient';
import { AuthProvider } from '@/contexts/AuthContext'; // confirme o caminho exato no seu projeto (ex: @/contexts/AuthContext ou @/hooks/useAuth)
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={apolloClient}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </ApolloProvider>
  );
}
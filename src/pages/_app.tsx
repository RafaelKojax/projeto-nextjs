import { AppProps } from 'next/app';
import { AuthProvider } from '@/contexts/AuthContext';
import { ApolloProvider } from '@apollo/client';
import client from '@/lib/apolloClient';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </ApolloProvider>
  );
}

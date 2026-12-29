export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-12 py-8 border-t">
      <div className="container mx-auto px-4 text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Next.js Jamstack Blog. Todos os direitos reservados.</p>
        <p className="mt-2 text-sm text-gray-500">Desenvolvido com Next.js, Firebase e Strapi.</p>
      </div>
    </footer>
  );
}

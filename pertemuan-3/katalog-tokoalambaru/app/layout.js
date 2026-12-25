import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'TokoAlamBaru, Katalog Produk',
  description: 'Tugas Modul 3 Praktikum Web: Pengenalan Next.js 16 & App Router',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-7">{children}</main>
        <footer className="border-t border-stone-200 bg-white py-4 text-center text-sm text-stone-500">
          TokoAlamBaru &copy; 2026, Tugas Modul 3 Praktikum Web
        </footer>
      </body>
    </html>
  );
}

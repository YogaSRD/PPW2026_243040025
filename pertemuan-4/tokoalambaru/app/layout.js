import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'TokoAlamBaru, Pengelola Stok Toko',
  description: 'Tugas Modul 4 Praktikum Web: Data Fetching & Route Handlers (API) di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}

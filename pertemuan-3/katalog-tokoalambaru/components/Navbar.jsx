'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/produk', label: 'Produk' },
  { href: '/cara-belanja', label: 'Cara Belanja' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <Link href="/" className="font-bold text-stone-900">
          TokoAlamBaru
        </Link>
        <div className="flex flex-wrap gap-2 text-sm font-semibold">
          {daftarLink.map((item) => {
            const aktif = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 ${
                  aktif ? 'bg-green-100 text-green-800' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Stok' },
  { href: '/referensi', label: 'Ide Produk' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <span className="font-bold text-stone-900">TokoAlamBaru</span>
        <div className="flex gap-2 text-sm font-semibold">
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
          <Link
            href="/api/barang"
            target="_blank"
            className="rounded-lg px-3 py-1.5 text-stone-600 hover:bg-stone-100"
          >
            JSON API
          </Link>
        </div>
      </div>
    </nav>
  );
}

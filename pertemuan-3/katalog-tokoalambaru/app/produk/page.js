import Link from 'next/link';
import LabelStatus from '@/components/LabelStatus';
import { daftarProduk } from '@/data/produk';
import { formatRupiah } from '@/lib/aturanProduk';

export default function ProdukPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Daftar Produk</h1>
      <p className="mt-1 text-sm text-stone-600">Klik produk untuk melihat detail dan menghitung belanja.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {daftarProduk.map((produk) => (
          <Link
            key={produk.id}
            href={`/produk/${produk.id}`}
            className="rounded-xl border border-stone-200 bg-white p-5 hover:border-green-700"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{produk.ikon}</span>
              <LabelStatus produk={produk} />
            </div>
            <h2 className="mt-3 font-semibold">{produk.nama}</h2>
            <p className="text-xs text-stone-500">{produk.kategori}</p>
            <p className="mt-2 font-bold text-green-800">
              {formatRupiah(produk.harga)}{' '}
              <span className="text-sm font-normal text-stone-500">/ {produk.satuan}</span>
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

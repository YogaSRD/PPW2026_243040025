import Link from 'next/link';
import LabelStatus from '@/components/LabelStatus';
import { daftarProduk } from '@/data/produk';
import { formatRupiah } from '@/lib/aturanProduk';

export default function HomePage() {
  const produkPilihan = daftarProduk.slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-green-800 p-8 text-white">
        <h1 className="text-3xl font-bold">Belanja kebutuhan dapur di TokoAlamBaru</h1>
        <p className="mt-3 max-w-xl text-green-50">
          Lihat harga dan stok bahan pokok, mi instan, dan lauk sebelum datang ke toko.
        </p>
        <Link
          href="/produk"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-50"
        >
          Lihat Semua Produk
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-bold">Produk Pilihan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {produkPilihan.map((produk) => (
            <Link
              key={produk.id}
              href={`/produk/${produk.id}`}
              className="rounded-xl border border-stone-200 bg-white p-5 hover:border-green-700"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{produk.ikon}</span>
                <LabelStatus produk={produk} />
              </div>
              <h3 className="mt-3 font-semibold">{produk.nama}</h3>
              <p className="mt-1 text-sm text-stone-600">
                {formatRupiah(produk.harga)} / {produk.satuan}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

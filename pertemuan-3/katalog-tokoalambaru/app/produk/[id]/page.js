import Link from 'next/link';
import { notFound } from 'next/navigation';
import HitungBelanja from '@/components/HitungBelanja';
import LabelStatus from '@/components/LabelStatus';
import { daftarProduk } from '@/data/produk';
import { formatRupiah } from '@/lib/aturanProduk';

// halaman detail menunggu id produk dulu, jadi tidak perlu tampilan sementara
export const instant = false;

export function generateStaticParams() {
  return daftarProduk.map((produk) => ({ id: produk.id }));
}

export default async function DetailProdukPage({ params }) {
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    notFound();
  }

  return (
    <div>
      <Link href="/produk" className="text-sm font-semibold text-green-800 hover:underline">
        &larr; Kembali ke Daftar Produk
      </Link>

      <article className="mt-4 rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-5xl">{produk.ikon}</span>
          <div>
            <h1 className="text-2xl font-bold">{produk.nama}</h1>
            <p className="text-sm text-stone-500">{produk.kategori}</p>
          </div>
          <div className="ml-auto">
            <LabelStatus produk={produk} />
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-stone-700">{produk.deskripsi}</p>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-stone-50 p-4">
            <dt className="text-xs text-stone-500">Harga</dt>
            <dd className="font-bold">
              {formatRupiah(produk.harga)} / {produk.satuan}
            </dd>
          </div>
          <div className="rounded-lg bg-stone-50 p-4">
            <dt className="text-xs text-stone-500">Stok</dt>
            <dd className="font-bold">
              {produk.stok} {produk.satuan}
            </dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-stone-100 pt-6">
          <h2 className="mb-3 font-semibold">Hitung Belanja</h2>
          <HitungBelanja harga={produk.harga} stok={produk.stok} satuan={produk.satuan} />
        </div>
      </article>
    </div>
  );
}

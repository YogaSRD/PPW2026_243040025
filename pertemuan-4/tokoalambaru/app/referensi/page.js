// ambil data produk dari API DummyJSON
import Link from 'next/link';

export default async function HalamanIdeProduk() {
  const res = await fetch('https://dummyjson.com/products/category/groceries', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil ide produk dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Ide Produk Baru</h1>
          <p className="text-sm text-stone-600">
            Contoh produk dari dummyjson.com untuk ide barang baru.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold text-stone-800 underline">
          Kembali ke Stok
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((produk) => (
          <article key={produk.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <h2 className="text-base font-bold text-stone-900">{produk.title}</h2>
            <p className="mt-1 text-sm text-stone-600">{produk.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

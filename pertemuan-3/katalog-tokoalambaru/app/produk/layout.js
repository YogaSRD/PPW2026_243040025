import { daftarProduk } from '@/data/produk';

export default function ProdukLayout({ children }) {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-xl border border-stone-200 bg-white p-5 text-sm">
        <h2 className="font-bold">Info Produk</h2>
        <p className="mt-1 text-stone-600">Ada {daftarProduk.length} produk di katalog.</p>

        <h3 className="mt-4 font-semibold">Keterangan status</h3>
        <ul className="mt-2 space-y-1 text-stone-600">
          <li><strong className="text-green-800">Tersedia</strong>: stok aman</li>
          <li><strong className="text-amber-800">Stok Terbatas</strong>: hampir habis</li>
          <li><strong className="text-red-700">Habis</strong>: belum bisa dibeli</li>
        </ul>
      </aside>

      <section>{children}</section>
    </div>
  );
}

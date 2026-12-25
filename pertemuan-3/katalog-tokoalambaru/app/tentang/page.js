export default function TentangPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Tentang TokoAlamBaru</h1>
      <p className="max-w-2xl leading-relaxed text-stone-700">
        TokoAlamBaru adalah toko kelontong yang menjual kebutuhan dapur sehari-hari. Website ini
        dibuat supaya pembeli bisa mengecek harga dan stok produk tanpa harus datang dulu ke toko.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold">Bahan Pokok</h2>
          <p className="mt-1 text-sm text-stone-600">Terigu, minyak goreng, dan gula pasir.</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold">Mi Instan</h2>
          <p className="mt-1 text-sm text-stone-600">Mi kuah dan mi goreng yang bisa dibeli satuan.</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold">Lauk</h2>
          <p className="mt-1 text-sm text-stone-600">Telur ayam yang dijual per kilogram.</p>
        </div>
      </div>
    </div>
  );
}

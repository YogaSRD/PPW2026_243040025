import Link from 'next/link';

const langkah = [
  { judul: 'Cek produk', isi: 'Buka halaman Produk untuk melihat harga dan status stok.' },
  { judul: 'Hitung belanja', isi: 'Buka detail produk, lalu atur jumlahnya untuk melihat total harga.' },
  { judul: 'Datang ke toko', isi: 'Ambil barang di toko dan bayar langsung di kasir.' },
];

export default function CaraBelanjaPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Cara Belanja</h1>

      <ol className="space-y-3">
        {langkah.map((item, index) => (
          <li
            key={item.judul}
            className="flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
              {index + 1}
            </span>
            <div>
              <h2 className="font-semibold">{item.judul}</h2>
              <p className="mt-1 text-sm text-stone-600">{item.isi}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link
        href="/produk"
        className="inline-block rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
      >
        Mulai Lihat Produk
      </Link>
    </div>
  );
}

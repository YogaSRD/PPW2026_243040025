import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
      <p className="text-5xl font-bold text-green-800">404</p>
      <h1 className="mt-3 text-xl font-bold">Halaman atau Produk Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-stone-600">
        Alamat yang dibuka salah atau produknya tidak ada di katalog.
      </p>
      <Link
        href="/produk"
        className="mt-6 inline-block rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
      >
        Lihat Daftar Produk
      </Link>
    </div>
  );
}

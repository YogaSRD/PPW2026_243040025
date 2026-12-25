import Link from 'next/link';
import { notFound } from 'next/navigation';

// Latihan 2: detail 1 resep dari API publik DummyJSON
export default async function HalamanDetailResep({ params }) {
  const { id } = await params; // Wajib await params di Next.js 16

  // ID harus berupa angka
  if (!/^\d+$/.test(id)) notFound();

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) notFound();
  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep dari API publik DummyJSON.');
  }

  const resep = await res.json();

  return (
    <section className="space-y-6">
      <Link href="/inspirasi" className="text-sm font-semibold underline text-stone-800">
        Kembali ke Inspirasi Resep
      </Link>

      <article className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
          <span>{resep.cuisine}</span>
          <span>Rating: {resep.rating}</span>
        </div>
        <h1 className="mt-1 text-2xl font-bold text-stone-900">{resep.name}</h1>
        <p className="mt-2 text-sm text-stone-600">
          Persiapan: {resep.prepTimeMinutes} menit | Level: {resep.difficulty}
        </p>

        <h2 className="mt-6 text-base font-bold text-stone-900">Daftar Bahan</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
          {resep.ingredients.map((bahan, i) => (
            <li key={i}>{bahan}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

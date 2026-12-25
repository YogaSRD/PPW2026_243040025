'use client';

import { useState } from 'react';
import { formatRupiah } from '@/lib/aturanProduk';

export default function HitungBelanja({ harga, stok, satuan }) {
  const [jumlah, setJumlah] = useState(1);

  if (stok === 0) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
        Stok sedang habis, jadi belum bisa menghitung belanja.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setJumlah((prev) => prev - 1)}
          disabled={jumlah === 1}
          className="cursor-pointer rounded-lg border border-stone-300 px-4 py-2 font-semibold hover:bg-stone-50 disabled:cursor-not-allowed disabled:text-stone-300"
        >
          −
        </button>
        <span className="min-w-24 text-center font-bold">
          {jumlah} {satuan}
        </span>
        <button
          type="button"
          onClick={() => setJumlah((prev) => prev + 1)}
          disabled={jumlah === stok}
          className="cursor-pointer rounded-lg border border-stone-300 px-4 py-2 font-semibold hover:bg-stone-50 disabled:cursor-not-allowed disabled:text-stone-300"
        >
          +
        </button>
      </div>
      <p className="text-stone-600">
        Total: <strong className="text-xl text-green-800">{formatRupiah(harga * jumlah)}</strong>
      </p>
    </div>
  );
}

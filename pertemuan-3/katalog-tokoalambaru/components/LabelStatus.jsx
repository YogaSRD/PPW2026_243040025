import { hitungStatus } from '@/lib/aturanProduk';

const warnaStatus = {
  Tersedia: 'bg-green-100 text-green-800',
  'Stok Terbatas': 'bg-amber-100 text-amber-800',
  Habis: 'bg-red-100 text-red-700',
};

export default function LabelStatus({ produk }) {
  const status = hitungStatus(produk);

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaStatus[status]}`}>
      {status}
    </span>
  );
}

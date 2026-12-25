// mengubah angka menjadi format rupiah, contoh: 28000 menjadi Rp 28.000
export function formatRupiah(angka) {
  return `Rp ${angka.toLocaleString('id-ID')}`;
}

// menentukan status produk dari stok
export function hitungStatus(produk) {
  if (produk.stok === 0) return 'Habis';
  if (produk.stok <= produk.stokMinimum) return 'Stok Terbatas';
  return 'Tersedia';
}

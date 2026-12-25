// daftar kategori barang
export const KATEGORI = ['Bahan Pokok', 'Mi Instan', 'Lauk'];

// menentukan status barang dari stok
export function hitungStatus(barang) {
  if (barang.stok === 0) return 'Habis';
  if (barang.stok <= barang.stokMinimum) return 'Menipis';
  return 'Aman';
}

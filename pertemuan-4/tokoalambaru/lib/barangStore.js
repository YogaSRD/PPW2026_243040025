// data barang disimpan di memori server
// pakai globalThis supaya data tidak reset saat hot reload

const dataAwal = [
  { id: 1, nama: 'Telur Ayam', kategori: 'Lauk', satuan: 'kg', harga: 28000, stok: 15, stokMinimum: 5 },
  { id: 2, nama: 'Indomie Ayam Bawang', kategori: 'Mi Instan', satuan: 'bungkus', harga: 3500, stok: 40, stokMinimum: 10 },
  { id: 3, nama: 'Terigu Curah', kategori: 'Bahan Pokok', satuan: 'kg', harga: 10000, stok: 3, stokMinimum: 5 },
  { id: 4, nama: 'Minyakita', kategori: 'Bahan Pokok', satuan: 'liter', harga: 15700, stok: 0, stokMinimum: 4 },
  { id: 5, nama: 'Gula Pasir Curah', kategori: 'Bahan Pokok', satuan: 'kg', harga: 19000, stok: 12, stokMinimum: 4 },
];

if (!globalThis.daftarBarangStore) {
  globalThis.daftarBarangStore = [...dataAwal];
}

export function getSemuaBarang() {
  return globalThis.daftarBarangStore;
}

export function setSemuaBarang(daftarBaru) {
  globalThis.daftarBarangStore = daftarBaru;
}

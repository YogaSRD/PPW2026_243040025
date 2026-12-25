import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang } from '@/lib/barangStore';

function cariBarang(id) {
  return getSemuaBarang().find((b) => b.id === Number(id));
}
function tidakDitemukan(id) {
  return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}
function gagal(pesan) {
  return NextResponse.json({ pesan }, { status: 400 });
}

// ambil detail barang
export async function GET(_request, { params }) {
  const { id } = await params;
  const barang = cariBarang(id);
  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang }, { status: 200 });
}

// ubah stok atau harga
export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = cariBarang(id);
  if (!barang) return tidakDitemukan(id);

  let body;
  try {
    body = await request.json();
  } catch {
    return gagal('Format JSON tidak valid.');
  }

  const adaJumlah = body.jumlah !== undefined;
  const adaHarga = body.harga !== undefined;
  if (!adaJumlah && !adaHarga) return gagal('Kirim minimal salah satu: jumlah atau harga.');

  // validasi input
  if (adaJumlah) {
    const jumlah = Number(body.jumlah);
    if (!Number.isInteger(jumlah) || jumlah === 0) {
      return gagal('Jumlah harus angka bulat dan tidak boleh 0.');
    }
    if (barang.stok + jumlah < 0) {
      return gagal(`Stok tidak cukup. Sisa ${barang.nama}: ${barang.stok} ${barang.satuan}.`);
    }
  }
  if (adaHarga) {
    const harga = Number(body.harga);
    if (!Number.isInteger(harga) || harga <= 0) {
      return gagal('Harga harus angka bulat lebih dari 0.');
    }
  }

  // update data
  if (adaJumlah) barang.stok += Number(body.jumlah);
  if (adaHarga) barang.harga = Number(body.harga);

  return NextResponse.json(
    { pesan: 'Data barang berhasil diperbarui.', data: barang },
    { status: 200 }
  );
}

// hapus barang
export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!cariBarang(id)) return tidakDitemukan(id);
  setSemuaBarang(getSemuaBarang().filter((b) => b.id !== Number(id)));
  return NextResponse.json({ pesan: `Barang dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}

import { NextResponse } from 'next/server';
import { getSemuaBarang } from '@/lib/barangStore';
import { KATEGORI } from '@/lib/aturanBarang';

function gagal(pesan) {
  return NextResponse.json({ pesan }, { status: 400 });
}

// ambil daftar barang
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaBarang();
  if (kataKunci) {
    hasil = hasil.filter((b) => b.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter((b) => b.kategori === kategori);
  }
  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// tambah barang
export async function POST(request) {
  // cek format JSON
  let body;
  try {
    body = await request.json();
  } catch {
    return gagal('Format JSON tidak valid.');
  }

  const nama = String(body.nama ?? '').trim();
  const kategori = String(body.kategori ?? '').trim();
  const satuan = String(body.satuan ?? '').trim();
  const harga = Number(body.harga);
  const stok = Number(body.stok ?? 0);
  const stokMinimum = Number(body.stokMinimum ?? 0);

  // validasi input
  if (!nama || !satuan) return gagal('Nama dan satuan wajib diisi.');
  if (!KATEGORI.includes(kategori)) {
    return gagal(`Kategori harus salah satu dari: ${KATEGORI.join(', ')}.`);
  }
  if (!Number.isInteger(harga) || harga <= 0) {
    return gagal('Harga harus angka bulat lebih dari 0.');
  }
  if (!Number.isInteger(stok) || stok < 0 || !Number.isInteger(stokMinimum) || stokMinimum < 0) {
    return gagal('Stok dan stok minimum harus angka bulat, tidak boleh minus.');
  }

  const daftar = getSemuaBarang();
  const idBaru = daftar.length > 0 ? Math.max(...daftar.map((b) => b.id)) + 1 : 1;
  const barangBaru = { id: idBaru, nama, kategori, satuan, harga, stok, stokMinimum };
  daftar.push(barangBaru);

  return NextResponse.json(
    { pesan: 'Barang berhasil ditambahkan.', data: barangBaru },
    { status: 201 }
  );
}

'use client';

import { useEffect, useState } from 'react';
import { KATEGORI, hitungStatus } from '@/lib/aturanBarang';

const FILTER_LIST = ['Semua', ...KATEGORI];

const GAYA_STATUS = {
  Aman: { badge: 'bg-green-100 text-green-800', kartu: 'border-stone-200' },
  Menipis: { badge: 'bg-amber-100 text-amber-800', kartu: 'border-amber-300' },
  Habis: { badge: 'bg-red-100 text-red-800', kartu: 'border-red-300' },
};

const FORM_KOSONG = {
  nama: '',
  kategori: KATEGORI[0],
  satuan: '',
  harga: '',
  stok: '',
  stokMinimum: '',
};

function rupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

export default function StokClient() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [form, setForm] = useState(FORM_KOSONG);
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  // ambil data barang dari API
  async function muatBarang(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const res = await fetch(`/api/barang?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar barang.');
      const json = await res.json();
      setDaftarBarang(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ambil data saat halaman pertama dibuka
  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/barang');
        if (!res.ok) throw new Error('Gagal memuat daftar barang.');
        const json = await res.json();
        setDaftarBarang(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  // ubah isi form
  function ubahForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // tambah barang
  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/barang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        harga: Number(form.harga),
        stok: Number(form.stok || 0),
        stokMinimum: Number(form.stokMinimum || 0),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan barang.');
      return;
    }
    setForm(FORM_KOSONG);
    muatBarang();
  }

  // ubah stok
  async function ubahStok(barang, jumlah) {
    setPesanError('');
    const res = await fetch(`/api/barang/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jumlah }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah stok.');
      return;
    }
    muatBarang();
  }

  // ubah harga
  async function ubahHarga(barang) {
    const masukan = window.prompt(`Harga baru untuk ${barang.nama} (per ${barang.satuan}):`, barang.harga);
    if (masukan === null) return;
    setPesanError('');
    const res = await fetch(`/api/barang/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ harga: Number(masukan) }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah harga.');
      return;
    }
    muatBarang();
  }

  // hapus barang
  async function handleHapus(barang) {
    if (!window.confirm(`Hapus ${barang.nama} dari daftar stok?`)) return;
    const res = await fetch(`/api/barang/${barang.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus barang.');
      return;
    }
    muatBarang();
  }

  // hitung ringkasan
  const jumlahMenipis = daftarBarang.filter((b) => hitungStatus(b) === 'Menipis').length;
  const jumlahHabis = daftarBarang.filter((b) => hitungStatus(b) === 'Habis').length;
  const nilaiStok = daftarBarang.reduce((total, b) => total + b.harga * b.stok, 0);

  const kelasInput = 'rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm';

  return (
    <div className="space-y-6">
      {/* Judul */}
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Stok TokoAlamBaru</h1>
        <p className="text-sm text-stone-600">
          Kelola stok barang toko melalui Route Handler /api/barang.
        </p>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-stone-200 bg-white px-4 py-3">
          <div className="text-xs font-semibold text-stone-500">TOTAL BARANG</div>
          <div className="text-xl font-bold text-stone-900">{daftarBarang.length}</div>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white px-4 py-3">
          <div className="text-xs font-semibold text-stone-500">NILAI STOK</div>
          <div className="text-xl font-bold text-stone-900">{rupiah(nilaiStok)}</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <div className="text-xs font-semibold text-amber-700">MENIPIS</div>
          <div className="text-xl font-bold text-amber-800">{jumlahMenipis}</div>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <div className="text-xs font-semibold text-red-700">HABIS</div>
          <div className="text-xl font-bold text-red-800">{jumlahHabis}</div>
        </div>
      </div>

      {/* Form tambah barang */}
      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-stone-900">Tambah Barang Baru (POST /api/barang)</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <input name="nama" placeholder="Nama barang (mis. Beras Medium)" value={form.nama} onChange={ubahForm} className={kelasInput} />
          <select name="kategori" value={form.kategori} onChange={ubahForm} className={kelasInput}>
            {KATEGORI.map((kat) => (
              <option key={kat} value={kat}>{kat}</option>
            ))}
          </select>
          <input name="satuan" placeholder="Satuan (kg, liter, bungkus)" value={form.satuan} onChange={ubahForm} className={kelasInput} />
          <input name="harga" type="number" placeholder="Harga (Rp)" value={form.harga} onChange={ubahForm} className={kelasInput} />
          <input name="stok" type="number" placeholder="Stok awal" value={form.stok} onChange={ubahForm} className={kelasInput} />
          <input name="stokMinimum" type="number" placeholder="Stok minimum" value={form.stokMinimum} onChange={ubahForm} className={kelasInput} />
        </div>
        <button type="submit" className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800">
          + Simpan Barang
        </button>
      </form>

      {/* Cari & filter kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            placeholder="Cari nama barang, misalnya telur atau gula..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />
          <button onClick={() => muatBarang(cari, filterKategori)} className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white">
            Cari
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTER_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muatBarang(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-300 bg-white text-stone-700'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>
      )}

      {/* Daftar barang */}
      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/barang...</p>
      ) : daftarBarang.length === 0 ? (
        <p className="text-sm text-stone-500">Tidak ada barang yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarBarang.map((barang) => {
            const status = hitungStatus(barang);
            const gaya = GAYA_STATUS[status];
            return (
              <div key={barang.id} className={`flex flex-col justify-between gap-3 rounded-xl border bg-white p-5 shadow-sm ${gaya.kartu}`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-stone-500">{barang.kategori}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${gaya.badge}`}>{status}</span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-stone-900">{barang.nama}</h3>
                  <p className="text-sm text-stone-600">
                    {rupiah(barang.harga)} / {barang.satuan} · minimum {barang.stokMinimum}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => ubahStok(barang, -1)}
                      className={`rounded-lg border border-stone-300 px-3 py-1 text-sm font-semibold hover:bg-stone-50 ${
                        barang.stok === 0 ? 'text-stone-300' : 'text-stone-800'
                      }`}
                    >
                      −1
                    </button>
                    <span className="min-w-20 text-center text-sm font-bold text-stone-900">
                      {barang.stok} {barang.satuan}
                    </span>
                    <button
                      onClick={() => ubahStok(barang, 1)}
                      className="rounded-lg border border-stone-300 px-3 py-1 text-sm font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      +1
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => ubahHarga(barang)}
                      className="rounded-lg border border-stone-300 px-3 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      Ubah Harga
                    </button>
                    <button
                      onClick={() => handleHapus(barang)}
                      className="rounded-lg bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

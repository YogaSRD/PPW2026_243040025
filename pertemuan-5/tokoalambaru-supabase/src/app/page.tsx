import Link from "next/link";
import { createBarang, deleteBarang, getBarang, updateBarang } from "./actions";

// Data diambil dari database setiap kali halaman dibuka
export const instant = false;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const daftar = await getBarang(q.trim());

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">TokoAlamBaru – Stok Barang</h1>

      {/* SEARCH */}
      <form className="flex gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Cari nama barang..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button className="bg-gray-800 text-white px-4 rounded text-sm">Cari</button>
        {q && (
          <Link href="/" className="px-3 py-2 text-sm underline">
            Reset
          </Link>
        )}
      </form>

      {/* CREATE */}
      <form action={createBarang} className="space-y-2 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Barang</h2>
        <input
          name="nama"
          placeholder="Nama barang"
          required
          className="w-full border p-2 rounded text-sm"
        />
        <div className="flex gap-2">
          <input
            name="stok"
            type="number"
            min="0"
            placeholder="Stok"
            required
            className="w-1/2 border p-2 rounded text-sm"
          />
          <input
            name="harga"
            type="number"
            min="0"
            placeholder="Harga (Rp)"
            required
            className="w-1/2 border p-2 rounded text-sm"
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="tersedia" defaultChecked /> Tersedia
        </label>
        <button className="bg-black text-white px-4 py-2 rounded text-sm">Simpan</button>
      </form>

      {/* READ + UPDATE + DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Barang ({daftar.length}){q && ` – hasil cari "${q}"`}
        </h2>

        {daftar.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada data.</p>
        ) : (
          daftar.map((b) => (
            <div key={b.id} className="border p-4 rounded space-y-2">
              <p className="text-xs text-gray-500">
                ID {b.id} · ditambahkan {b.createdAt.toLocaleString("id-ID")} ·{" "}
                {b.tersedia ? "✅ Tersedia" : "❌ Habis"} · Rp{" "}
                {b.harga.toLocaleString("id-ID")}
              </p>

              {/* UPDATE */}
              <form action={updateBarang} className="space-y-2">
                <input type="hidden" name="id" value={b.id} />
                <input
                  name="nama"
                  defaultValue={b.nama}
                  className="w-full border p-2 rounded text-sm font-semibold"
                />
                <div className="flex gap-2">
                  <input
                    name="stok"
                    type="number"
                    min="0"
                    defaultValue={b.stok}
                    className="w-1/2 border p-2 rounded text-sm"
                  />
                  <input
                    name="harga"
                    type="number"
                    min="0"
                    defaultValue={b.harga}
                    className="w-1/2 border p-2 rounded text-sm"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="tersedia" defaultChecked={b.tersedia} />{" "}
                  Tersedia
                </label>
                <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
                  Simpan Perubahan
                </button>
              </form>

              {/* DELETE */}
              <form action={deleteBarang}>
                <input type="hidden" name="id" value={b.id} />
                <button className="text-red-600 text-xs underline">Hapus</button>
              </form>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

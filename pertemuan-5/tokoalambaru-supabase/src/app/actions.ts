"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Ambil & rapikan data dari form
function ambilData(formData: FormData) {
  return {
    nama: String(formData.get("nama") || "").trim(),
    stok: Number(formData.get("stok")),
    harga: Number(formData.get("harga")),
    tersedia: formData.get("tersedia") === "on", // checkbox dicentang = "on"
  };
}

// Validasi: nama wajib diisi, stok & harga bilangan bulat >= 0
function valid(d: ReturnType<typeof ambilData>) {
  return (
    d.nama !== "" &&
    Number.isInteger(d.stok) &&
    d.stok >= 0 &&
    Number.isInteger(d.harga) &&
    d.harga >= 0
  );
}

// 1. READ + SEARCH (contains)
export async function getBarang(keyword?: string) {
  return prisma.barang.findMany({
    where: keyword
      ? { nama: { contains: keyword, mode: "insensitive" } }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE
export async function createBarang(formData: FormData) {
  const data = ambilData(formData);
  if (!valid(data)) return;
  await prisma.barang.create({ data });
  revalidatePath("/");
}

// 3. UPDATE
export async function updateBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  const data = ambilData(formData);
  if (!id || !valid(data)) return;
  await prisma.barang.update({ where: { id }, data });
  revalidatePath("/");
}

// 4. DELETE
export async function deleteBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;
  await prisma.barang.delete({ where: { id } });
  revalidatePath("/");
}

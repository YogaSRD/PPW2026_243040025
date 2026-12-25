// tampilan saat data masih dimuat
export default function LoadingIdeProduk() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-stone-700">
        Sedang mengambil ide produk dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-24 animate-pulse rounded-xl bg-stone-200" />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Selamat Datang di V-Math</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          "Kalkulator Dasar",
          "Grafik Fungsi",
          "Limit",
          "Integral",
          "Turunan",
        ].map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl p-6 shadow hover:shadow-md transition"
          >
            <h2 className="font-semibold text-lg">{item}</h2>
            <p className="text-sm text-gray-500 mt-2">
              Buka fitur {item.toLowerCase()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

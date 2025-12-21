import ScientificCalculator from "@/components/ScientificCalculator";

export const metadata = {
  title: "Kalkulator Scientific - V-Math",
};

export default function CalculatorPage() {
  return (
    <section className="space-y-6">
      {/* JUDUL HALAMAN */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Kalkulator Scientific
        </h1>
        <p className="text-gray-500">
          Kalkulator lengkap untuk perhitungan matematika lanjutan.
        </p>
      </div>

      {/* KALKULATOR */}
      <ScientificCalculator />
    </section>
  );
}

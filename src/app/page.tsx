"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Calculator, LineChart, Sigma, FunctionSquare } from "lucide-react";

// ✅ Tipe data feature (FIX TypeScript error)
interface Feature {
  title: string;
  desc: string;
  icon: LucideIcon;
  path: string;
}

export default function Home() {
  const router = useRouter();

  const [search, setSearch] = useState<string>("");
  const [recent, setRecent] = useState<Feature | null>(null);
  const [showSplash, setShowSplash] = useState<boolean>(false);

  const features: Feature[] = [
    {
      title: "Kalkulator Scientific",
      desc: "Hitung operasi matematika dasar dengan cepat.",
      icon: Calculator,
      path: "/calculator",
    },
    {
      title: "Grafik Fungsi",
      desc: "Visualisasikan fungsi matematika secara interaktif.",
      icon: LineChart,
      path: "/graph",
    },
    {
      title: "Limit",
      desc: "Hitung limit fungsi dengan mudah.",
      icon: FunctionSquare,
      path: "/limit",
    },
    {
      title: "Integral",
      desc: "Integral tentu dan tak tentu secara simbolik.",
      icon: Sigma,
      path: "/integral",
    },
    {
      title: "Turunan",
      desc: "Turunan fungsi dengan langkah jelas.",
      icon: FunctionSquare,
      path: "/derivative",
    },
  ];

  // Splash screen hanya saat pertama kali buka tab
  useEffect(() => {
    const visited = sessionStorage.getItem("vmath-visited");
    if (!visited) {
      setShowSplash(true);
      sessionStorage.setItem("vmath-visited", "true");
      setTimeout(() => setShowSplash(false), 2000);
    }
  }, []);

  // Load recent activity
  useEffect(() => {
    const last = localStorage.getItem("vmath-last");
    if (last) setRecent(JSON.parse(last) as Feature);
  }, []);

  const filteredFeatures = features.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (showSplash) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <div className="text-center animate-pulse">
          <div className="text-4xl font-bold text-blue-600">V-Math</div>
          <p className="text-gray-500 mt-2">Matematika Lebih Mudah</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          Selamat Datang di <span className="text-blue-600">V-Math</span>
        </h1>
        <p className="text-gray-500 max-w-xl">
          Platform matematika interaktif untuk kalkulator, grafik fungsi, dan
          perhitungan kalkulus.
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari fitur (turunan, integral, grafik...)"
          className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Recent Activity */}
      {recent && (
        <div
          onClick={() => router.push(recent.path)}
          className="bg-blue-50 border border-blue-100 rounded-xl p-4 cursor-pointer hover:bg-blue-100 transition"
        >
          <p className="text-sm text-gray-600">Terakhir dibuka</p>
          <h3 className="font-semibold text-blue-700 mt-1">{recent.title}</h3>
        </div>
      )}

      {/* Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              onClick={() => {
                localStorage.setItem("vmath-last", JSON.stringify(item));
                setRecent(item);
                router.push(item.path);
              }}
              className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

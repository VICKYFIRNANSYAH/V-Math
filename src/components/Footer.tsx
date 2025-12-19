"use client";

import { motion } from "framer-motion";
import { useSidebar } from "@/context/SidebarContext";
import { useEffect, useState } from "react";

export default function Footer() {
  const { collapsed } = useSidebar();
  const [isDesktop, setIsDesktop] = useState(false);

  // Detect desktop only
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const sidebarWidth = collapsed ? 64 : 256;

  return (
    <motion.footer
      layout
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="border-t bg-white text-sm text-gray-500"
      style={{
        paddingLeft: isDesktop ? sidebarWidth : 0,
      }}
    >
      <div className="px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        {/* Left */}
        <span>
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-gray-700">VICKYFIRNANSYAH</span>
        </span>

        {/* Center */}
        <span>Aplikasi Perhitungan Matematika</span>

        {/* Right placeholder */}
        <span className="hidden md:block" />
      </div>
    </motion.footer>
  );
}

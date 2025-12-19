"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Calculator,
  FunctionSquare,
  TrendingUp,
  Sigma,
  Divide,
  Menu,
  X,
} from "lucide-react";

import { useSidebar } from "@/context/SidebarContext";

const menus = [
  { name: "Beranda", href: "/", icon: Home },
  { name: "Kalkulator", href: "/calculator", icon: Calculator },
  { name: "Grafik", href: "/graph", icon: FunctionSquare },
  { name: "Limit", href: "/limit", icon: TrendingUp },
  { name: "Integral", href: "/integral", icon: Sigma },
  { name: "Turunan", href: "/derivative", icon: Divide },
];

export default function Sidebar() {
  const pathname = usePathname();

  // 🔹 Global (Desktop collapse)
  const { collapsed, toggle } = useSidebar();

  // 🔹 Local (Mobile open/close)
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ===== MOBILE OVERLAY ===== */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ===== SIDEBAR ===== */}
      <motion.aside
        layout
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className={`
          fixed top-0 left-0 h-screen bg-white border-r z-50
          ${collapsed ? "w-16" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between p-4 border-b h-14">
          {!collapsed && (
            <span className="text-lg font-bold text-blue-600">V-Math</span>
          )}

          {/* Desktop Toggle */}
          <button
            onClick={toggle}
            className="hidden md:flex p-2 rounded hover:bg-gray-100"
            aria-label="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>

          {/* Mobile Close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-2 rounded hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* ===== MENU ===== */}
        <nav className="p-2 space-y-1">
          {menus.map((menu) => {
            const Icon = menu.icon;
            const active = pathname === menu.href;

            return (
              <Link
                key={menu.name}
                href={menu.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-md
                  transition-colors
                  ${
                    active
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                `}
              >
                <Icon size={20} className="shrink-0" />

                {!collapsed && (
                  <span className="text-sm font-medium">{menu.name}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </motion.aside>

      {/* ===== MOBILE TOP BAR ===== */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b z-30 flex items-center px-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded hover:bg-gray-100"
        >
          <Menu size={20} />
        </button>
        <span className="ml-3 font-semibold text-blue-600">V-Math</span>
      </div>
    </>
  );
}

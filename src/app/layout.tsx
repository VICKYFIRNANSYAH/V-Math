"use client";

import "@/styles/globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { SidebarProvider } from "@/context/SidebarContext";
import { KeyboardProvider } from "@/context/KeyboardContext";
import FloatingKeyboard from "@/components/keyboard/FloatingKeyboard";
import FloatingKeyboardPanel from "@/components/keyboard/FloatingKeyboardPanel";
import { motion } from "framer-motion";
import { useSidebar } from "@/context/SidebarContext";
import { useIsDesktop } from "@/hooks/useIsDesktop";

function MainLayout({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();
  const isDesktop = useIsDesktop();

  const sidebarWidth = collapsed ? 64 : 256;
  const paddingLeft = isDesktop ? sidebarWidth + 20 : 0;

  return (
    <>
      <motion.main
        layout
        className="relative z-10 min-h-screen bg-gray-100 p-4 pt-20"
        style={{ paddingLeft }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <KeyboardProvider>
          <SidebarProvider>
            <Sidebar />
            <MainLayout>{children}</MainLayout>
          </SidebarProvider>

          {/* ⬇️ WAJIB KEDUANYA */}
          <FloatingKeyboard />
          <FloatingKeyboardPanel />
        </KeyboardProvider>
      </body>
    </html>
  );
}

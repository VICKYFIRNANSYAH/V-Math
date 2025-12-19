"use client";

import "@/styles/globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { SidebarProvider, useSidebar } from "@/context/SidebarContext";
import { motion } from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

// ⬇️ tambahan dari layout pertama
import { MathKeyboardProvider } from "@/context/MathKeyboardContext";
import FloatingKeyboardButton from "@/components/FloatingKeyboardButton";
import GlobalMathKeyboard from "@/components/GlobalMathKeyboard";

function MainLayout({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();
  const isDesktop = useIsDesktop();

  // width sidebar
  const sidebarWidth = collapsed ? 64 : 256;

  // jarak aman dari sidebar
  const contentGap = 20;

  const paddingLeft = isDesktop ? sidebarWidth + contentGap : 0;

  return (
    <>
      {/* Main Content */}
      <motion.main
        layout
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="min-h-screen bg-gray-100 p-4 pt-20 md:p-6"
        style={{ paddingLeft }}
      >
        {children}
      </motion.main>

      {/* Footer */}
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
        {/* ⬇️ provider keyboard di level global */}
        <MathKeyboardProvider>
          <SidebarProvider>
            <Sidebar />
            <MainLayout>{children}</MainLayout>
          </SidebarProvider>

          {/* ⬇️ komponen global keyboard */}
          <FloatingKeyboardButton />
          <GlobalMathKeyboard />
        </MathKeyboardProvider>
      </body>
    </html>
  );
}

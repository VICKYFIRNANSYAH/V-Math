"use client";

import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { SidebarProvider, useSidebar } from "@/context/SidebarContext";
import { motion } from "framer-motion";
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

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar />
      <MainLayout>{children}</MainLayout>
    </SidebarProvider>
  );
}

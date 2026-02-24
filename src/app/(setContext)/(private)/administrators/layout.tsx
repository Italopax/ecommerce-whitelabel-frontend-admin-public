'use client';

import Sidebar from "@/components/layout/Sidebar";

export default function AdministratorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 ml-64 overflow-hidden">
        {children}
      </main>
    </div>
  );
}

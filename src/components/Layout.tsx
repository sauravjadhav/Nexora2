import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopAppBar } from "./TopAppBar";

export function Layout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <div className="flex-1 flex flex-col h-screen w-full lg:w-[calc(100%-var(--spacing-sidebar-width))] lg:ml-[var(--spacing-sidebar-width)] min-w-0 transition-all">
        <TopAppBar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 flex flex-col pt-16 bg-background overflow-hidden relative min-h-0">
          {children}
        </main>
      </div>
    </div>
  );
}

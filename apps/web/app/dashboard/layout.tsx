import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { PageTransition } from "@/components/layout/page-transition";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">

      {/* Sidebar */}
      <div className="border-r border-border">
        <Sidebar />
      </div>

      {/* Main Section */}
      <div className="flex flex-col flex-1 bg-muted/30">
        <Navbar />

        <main className="flex-1 overflow-y-auto">
          <div className="px-10 py-10 max-w-7xl mx-auto">
            <PageTransition>
              {children}
            </PageTransition>
          </div>
        </main>
      </div>

    </div>
  );
}
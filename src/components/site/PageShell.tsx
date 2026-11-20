import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

/** Layout for content pages (About, Privacy): shared nav, main landmark and footer. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

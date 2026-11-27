import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteAnimations } from "@/components/SiteAnimations";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-black text-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <SiteAnimations />
    </div>
  );
}

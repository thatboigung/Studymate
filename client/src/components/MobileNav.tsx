import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  FileText, 
  BrainCircuit, 
  LibraryBig,
  GraduationCap,
  Mic2
} from "lucide-react";

export function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { label: "Home", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Docs", icon: FileText, href: "/dashboard/documents" },
    { label: "Quiz", icon: BrainCircuit, href: "/dashboard/quiz" },
    { label: "Podcast", icon: Mic2, href: "/dashboard/podcast" },
    { label: "Cards", icon: LibraryBig, href: "/dashboard/flashcards" },
  ];

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 bg-[#0f172a]/95 backdrop-blur-lg border border-white/10 z-50 px-6 py-3 rounded-[2rem] shadow-2xl">
      <div className="flex justify-between items-center max-w-sm mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className="flex flex-col items-center gap-1 cursor-pointer">
                <div 
                  className={cn(
                    "p-2.5 rounded-2xl transition-all duration-300",
                    isActive 
                      ? "bg-primary text-white shadow-lg shadow-primary/40 scale-110" 
                      : "text-white/40 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

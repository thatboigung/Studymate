import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  FileText, 
  BrainCircuit, 
  LibraryBig, 
  Settings, 
  GraduationCap,
  Mic2
} from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Documents", icon: FileText, href: "/dashboard/documents" },
    { label: "Quiz Generator", icon: BrainCircuit, href: "/dashboard/quiz" },
    { label: "Flashcards", icon: LibraryBig, href: "/dashboard/flashcards" },
    { label: "Podcast Mode", icon: Mic2, href: "/dashboard/podcast" },
  ];

  return (
    <div className="h-screen w-64 bg-[#0f172a] text-white flex flex-col border-r border-white/5 hidden md:flex sticky top-0 shadow-2xl">
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 transform hover:scale-105 transition-transform">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight text-white leading-none">StudyMate</h1>
          <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-semibold">AI Assistant</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        <p className="px-4 text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-4">
          Navigation
        </p>
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer group relative overflow-hidden",
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "text-white/50 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-6 bg-white rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon
                  className={cn(
                    "w-5 h-5 transition-all duration-300 group-hover:scale-110",
                    isActive ? "text-white" : "text-white/30 group-hover:text-white"
                  )}
                />
                <span className="font-semibold text-sm tracking-tight">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5 space-y-4">
        <div className="bg-gradient-to-br from-white/5 to-transparent rounded-2xl p-4 border border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">System Online</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-3">
            <div className="h-full bg-primary w-2/3 rounded-full" />
          </div>
          <p className="text-[10px] text-white/40 mt-2 font-medium">
            250 AI credits remaining
          </p>
        </div>
        
        <button className="flex items-center gap-3 px-4 py-2 w-full text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 text-xs font-bold uppercase tracking-wider">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}

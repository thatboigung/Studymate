import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  BookOpen, 
  BrainCircuit, 
  LibraryBig, 
  Mic2,
  ChevronRight,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#0f172a] flex items-center justify-center shadow-lg shadow-slate-200">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-[#0f172a]">StudyMate</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">How it Works</a>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm" className="rounded-full px-6 bg-[#0f172a] hover:bg-[#1e293b]">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#0f172a]/5 border border-[#0f172a]/10 text-[#0f172a] text-sm font-bold tracking-tight">
              <span className="flex h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse" />
              NEW: NEURAL VOICE PODCASTS NOW LIVE
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-display font-bold text-[#0f172a] leading-[1.1] tracking-tight max-w-4xl mx-auto">
              The smartest way to <span className="text-primary italic">study</span> at University.
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Tilda AI transforms your lectures into a personalized learning experience.
              Summarize, quiz, and listen—all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="rounded-full px-10 h-16 text-xl bg-[#0f172a] hover:bg-[#1e293b] shadow-2xl shadow-slate-900/20 group">
                  Get Started for Free
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-full px-10 h-16 text-xl border-slate-200 hover:bg-slate-50">
                Watch Demo
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="relative rounded-[2.5rem] bg-slate-900 p-2 shadow-[0_0_50px_-12px_rgba(0,0,0,0.3)] border border-slate-800">
              <div className="bg-[#0f172a] rounded-[2rem] aspect-video flex items-center justify-center overflow-hidden">
                 <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 relative">
                   {/* Mock UI Preview */}
                   <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                   <div className="relative z-10 w-full max-w-2xl space-y-8 px-12">
                     <div className="flex items-center gap-6">
                       <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/40">
                         <Mic2 className="text-white w-8 h-8" />
                       </div>
                       <div className="flex-1 space-y-3">
                         <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                           <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "80%" }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="h-full bg-primary" 
                           />
                         </div>
                         <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                           <span>Podcast Analysis</span>
                           <span>80% Complete</span>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
            <h2 className="text-4xl font-display font-bold text-[#0f172a]">Built for University Success</h2>
            <p className="text-lg text-slate-600">Everything you need to go from overwhelmed to organized in one professional dashboard.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Smart Summaries", desc: "Instantly condense hundreds of pages into key takeaways.", icon: FileText, color: "bg-blue-500" },
              { title: "AI Quiz Generator", desc: "Test your knowledge with custom MCQs from your material.", icon: BrainCircuit, color: "bg-purple-500" },
              { title: "Podcast Mode", desc: "Listen to your study materials on the way to the library.", icon: Mic2, color: "bg-emerald-500" },
              { title: "Active Recall", desc: "Master your exams with interactive flashcard decks.", icon: LibraryBig, color: "bg-amber-500" },
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-${f.color.split('-')[1]}-200`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0f172a] mb-3">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-[#0f172a] rounded-[3rem] p-12 lg:p-24 overflow-hidden relative text-center space-y-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-white relative z-10 leading-tight">
            Ready to transform the way <br /> you study?
          </h2>
          <p className="text-slate-400 text-lg lg:text-xl max-w-2xl mx-auto relative z-10">
            Join thousands of university students using StudyMate to excel in their academic journey.
          </p>
          <div className="relative z-10 pt-8">
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-12 h-16 text-xl bg-white text-[#0f172a] hover:bg-slate-100 group">
                Get Started for Free
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-400 text-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-[#0f172a] w-5 h-5" />
            <span className="font-display font-bold text-lg tracking-tight text-[#0f172a]">StudyMate</span>
          </div>
          <p>© 2026 StudyMate AI Assistant. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FileText(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
  );
}

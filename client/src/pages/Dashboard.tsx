import { useMockData } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { Clock, FileText, BrainCircuit, CalendarDays, ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { studyProgressData, documents } = useMockData();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, Student</h1>
        <p className="text-muted-foreground mt-2">Here's an overview of your study progress today.</p>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0f172a] text-white shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-transparent" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        
        <div className="relative flex flex-col items-center justify-between gap-8 px-8 py-12 text-center md:flex-row md:px-12 md:text-left">
          <div className="max-w-xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Tilda AI Assistant Online
            </div>
            
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Ready to ace your <span className="text-primary">exams</span>?
              </h1>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-2">
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-white">12.5h</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Study Time</div>
                </div>
                <div className="space-y-1 border-x border-white/10 px-4">
                  <div className="text-2xl font-bold text-white">94%</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Quiz Score</div>
                </div>
                <div className="hidden sm:block space-y-1">
                  <div className="text-2xl font-bold text-white">Top 5%</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Class Rank</div>
                </div>
              </div>
              <p className="text-lg text-slate-400 max-w-md">
                You've completed 85% of your Calculus II goals. Tilda AI suggests focusing on <span className="text-white font-medium">Integration by Parts</span> today.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/dashboard/documents">
                <Button size="lg" className="rounded-full bg-white px-8 text-[#0f172a] hover:bg-slate-100 h-12">
                  Resume Studying
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-full border-white/20 bg-white/5 px-8 text-white backdrop-blur-md hover:bg-white/10 h-12">
                View Insights
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl bg-white/5 p-6 backdrop-blur-xl border border-white/10 shadow-2xl">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold">Next Exam: Computer Science</div>
                  <div className="text-xs text-slate-400">In 12 days • 09:00 AM</div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-2 w-48 rounded-full bg-white/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary" 
                  />
                </div>
                <div className="flex justify-between text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  <span>Progress</span>
                  <span>65%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Countdown Card */}
        <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <CalendarDays className="w-24 h-24 transform rotate-12" />
          </div>
          <div className="relative z-10">
            <p className="text-primary-foreground/80 font-medium mb-1">Upcoming Exam</p>
            <h3 className="text-2xl font-bold">Calculus II Midterm</h3>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-5xl font-bold font-display">4</span>
              <span className="text-lg opacity-80">days left</span>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-2 text-sm opacity-90">
              <Clock className="w-4 h-4" />
              <span>Oct 15, 2024 at 9:00 AM</span>
            </div>
          </div>
        </div>

        {/* Study Chart */}
        <Card className="col-span-1 md:col-span-2 shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Study Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyProgressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6b7280', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  hide 
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="hours" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Recent Documents</h2>
            <Link href="/documents" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="space-y-3">
            {documents.slice(0, 3).map((doc) => (
              <div 
                key={doc.id}
                className="group flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(doc.uploadDate), "MMM d, yyyy")} • {doc.type}
                  </p>
                </div>
                <div className="hidden sm:block">
                   <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {doc.size}
                   </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-sidebar rounded-2xl p-6 text-sidebar-foreground relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Ready to test your knowledge?</h3>
            <p className="text-sidebar-foreground/70 mb-6 text-sm">
              Generate a personalized quiz based on your uploaded documents to reinforce your learning.
            </p>
            <Link href="/quiz">
              <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-black/20 hover:bg-primary/90 hover:translate-y-[-2px] active:translate-y-0 transition-all duration-200">
                Start Quiz Generator
              </button>
            </Link>
          </div>
          {/* Decorative background element */}
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

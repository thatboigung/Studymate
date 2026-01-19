import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Mic2, 
  Volume2,
  Headphones,
  Music2,
  ListMusic,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { mockDocuments } from "@/lib/mockData";

export default function Podcast() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedDoc, setSelectedDoc] = useState(mockDocuments[0]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 0.5, 100));
      }, 1000);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const resetProgress = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Podcast Mode</h1>
          <p className="text-muted-foreground">Turn your study materials into an immersive audio experience.</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Mic2 className="text-primary w-6 h-6" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Player */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden border-none shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardContent className="p-8">
              <div className="flex flex-col items-center text-center space-y-8">
                <motion.div 
                  animate={{ 
                    scale: isPlaying ? [1, 1.05, 1] : 1,
                    rotate: isPlaying ? [0, 2, -2, 0] : 0
                  }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="w-48 h-48 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <Headphones className="w-24 h-24 text-white relative z-10" />
                  {isPlaying && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [4, 12, 4] }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                          className="w-1 bg-white rounded-full"
                        />
                      ))}
                    </div>
                  )}
                </motion.div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">{selectedDoc.title}</h2>
                  <p className="text-slate-400">AI-Generated Study Podcast</p>
                </div>

                <div className="w-full space-y-4">
                  <div className="space-y-2">
                    <Progress value={progress} className="h-2 bg-white/10" />
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>{Math.floor((progress * 180) / 100 / 60)}:{(Math.floor((progress * 180) / 100) % 60).toString().padStart(2, '0')}</span>
                      <span>3:00</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-8">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setProgress(Math.max(0, progress - 5))}>
                      <SkipBack className="w-6 h-6" />
                    </Button>
                    <Button 
                      size="lg" 
                      className="w-16 h-16 rounded-full bg-white text-slate-900 hover:bg-slate-200"
                      onClick={togglePlay}
                    >
                      {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setProgress(Math.min(100, progress + 5))}>
                      <SkipForward className="w-6 h-6" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Music2 className="w-5 h-5 text-primary" />
                Live Transcription
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 h-48 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-200">
                <p className={cn("transition-colors duration-500", progress > 10 ? "text-foreground font-medium" : "text-muted-foreground/40")}>
                  "Welcome back to StudyMate. Today we're diving deep into the core concepts of {selectedDoc.title}."
                </p>
                <p className={cn("transition-colors duration-500", progress > 30 ? "text-foreground font-medium" : "text-muted-foreground/40")}>
                  "The primary focus here is understanding how different systems interact within this framework."
                </p>
                <p className={cn("transition-colors duration-500", progress > 60 ? "text-foreground font-medium" : "text-muted-foreground/40")}>
                  "Notice how the underlying data structures reflect the hierarchical nature of the problem space."
                </p>
                <p className={cn("transition-colors duration-500", progress > 90 ? "text-foreground font-medium" : "text-muted-foreground/40")}>
                  "In the next section, we'll cover the specific implementation details and performance considerations."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Library Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ListMusic className="w-5 h-5 text-primary" />
                Study Library
              </CardTitle>
              <CardDescription>Select a document to listen</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {mockDocuments.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setSelectedDoc(doc);
                      resetProgress();
                    }}
                    className={cn(
                      "w-full p-4 text-left flex items-center gap-3 transition-colors hover:bg-muted/50",
                      selectedDoc.id === doc.id && "bg-primary/5"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      selectedDoc.id === doc.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    )}>
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className={cn("text-sm font-medium truncate", selectedDoc.id === doc.id && "text-primary")}>
                        {doc.title}
                      </p>
                      <p className="text-xs text-muted-foreground">3:00 • {doc.type}</p>
                    </div>
                    {selectedDoc.id === doc.id && isPlaying && (
                      <Volume2 className="w-4 h-4 text-primary animate-bounce" />
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Mic2 className="w-24 h-24 rotate-12" />
            </div>
            <CardHeader>
              <CardTitle className="text-base">Pro Feature</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90 mb-4">
                Unlock higher-quality neural voices and offline listening.
              </p>
              <Button variant="secondary" size="sm" className="w-full">Upgrade Now</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

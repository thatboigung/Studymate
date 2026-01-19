import { useState } from "react";
import { useMockData } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BrainCircuit, CheckCircle2, Circle, AlertCircle, ArrowRight, RotateCw, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/types";

type QuizState = "input" | "loading" | "active" | "results";

export default function QuizGenerator() {
  const { createQuiz } = useMockData();
  const [state, setState] = useState<QuizState>("input");
  const [topic, setTopic] = useState("");
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // questionId -> optionIndex
  const [score, setScore] = useState(0);

  const handleStart = async () => {
    if (!topic.trim()) return;
    setState("loading");
    const quiz = await createQuiz(topic);
    setCurrentQuiz(quiz);
    setState("active");
  };

  const handleAnswer = (optionIndex: number) => {
    if (!currentQuiz) return;
    
    // Save answer
    setAnswers(prev => ({
      ...prev,
      [currentQuiz.questions[currentQuestionIndex].id]: optionIndex
    }));

    // Auto advance after short delay
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
      }, 400);
    } else {
      setTimeout(() => {
        calculateScore(optionIndex);
      }, 400);
    }
  };

  const calculateScore = (lastAnswerIndex: number) => {
    if (!currentQuiz) return;
    
    // Include the last answer which might not be in state yet if we use the state directly
    const finalAnswers = {
      ...answers,
      [currentQuiz.questions[currentQuestionIndex].id]: lastAnswerIndex
    };

    let correctCount = 0;
    currentQuiz.questions.forEach(q => {
      if (finalAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    setScore(Math.round((correctCount / currentQuiz.questions.length) * 100));
    setState("results");
  };

  const resetQuiz = () => {
    setState("input");
    setTopic("");
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setScore(0);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">AI Quiz Generator</h1>
        <p className="text-muted-foreground mt-2">Test your knowledge with instantly generated questions.</p>
      </div>

      <AnimatePresence mode="wait">
        {state === "input" && (
          <motion.div
            key="input"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-card rounded-2xl shadow-xl shadow-black/5 border border-border p-8"
          >
            <div className="flex flex-col gap-4">
              <label className="text-sm font-semibold text-foreground">
                What topic do you want to study?
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Photosynthesis, European History, Calculus..."
                className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                onKeyDown={(e) => e.key === "Enter" && handleStart()}
              />
              <Button
                onClick={handleStart}
                disabled={!topic.trim()}
                className="w-full py-6 text-lg font-semibold rounded-xl mt-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 disabled:opacity-50 disabled:shadow-none transition-all duration-200"
              >
                Generate Quiz
              </Button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-center text-muted-foreground uppercase tracking-widest font-semibold mb-4">
                Recent Topics
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {["Cell Biology", "Modern Art", "Linear Algebra"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTopic(t)}
                    className="px-3 py-1.5 rounded-full bg-secondary/50 text-secondary-foreground text-sm font-medium hover:bg-secondary hover:scale-105 transition-all"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {state === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              <div className="w-20 h-20 rounded-2xl bg-card border border-border shadow-xl flex items-center justify-center relative z-10 animate-bounce">
                <BrainCircuit className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="mt-8 text-xl font-bold text-foreground">Tilda AI is analyzing...</h3>
            <p className="text-muted-foreground mt-2">Generating challenging questions about "{topic}"</p>
          </motion.div>
        )}

        {state === "active" && currentQuiz && (
          <motion.div
            key="active"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center text-sm font-medium text-muted-foreground">
              <span>Question {currentQuestionIndex + 1} of {currentQuiz.questions.length}</span>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                {currentQuiz.topic}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <Card className="p-8 shadow-lg border-primary/20">
              <h3 className="text-xl font-bold mb-8 text-foreground leading-relaxed">
                {currentQuiz.questions[currentQuestionIndex].text}
              </h3>

              <div className="grid gap-3">
                {currentQuiz.questions[currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = answers[currentQuiz.questions[currentQuestionIndex].id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      className={cn(
                        "w-full p-4 rounded-xl text-left font-medium border-2 transition-all duration-200 flex items-center gap-3 group",
                        isSelected 
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-border hover:border-primary/50 hover:bg-muted/50 text-foreground"
                      )}
                    >
                      <div className={cn(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                        isSelected ? "border-primary bg-primary text-white" : "border-muted-foreground/30 group-hover:border-primary/50"
                      )}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      {option}
                    </button>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        )}

        {state === "results" && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-purple-500 text-white shadow-2xl shadow-primary/30 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold">{score}%</div>
                <div className="text-xs opacity-90 font-medium uppercase tracking-wide">Score</div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-2">
              {score >= 80 ? "Excellent Work!" : score >= 60 ? "Good Job!" : "Keep Practicing!"}
            </h2>
            <p className="text-muted-foreground mb-8">
              You've completed the quiz on {topic}.
            </p>

            <div className="flex gap-4 justify-center">
              <Button 
                onClick={resetQuiz}
                variant="outline" 
                className="px-6 py-2 border-2 hover:bg-muted"
              >
                Choose New Topic
              </Button>
              <Button 
                onClick={handleStart}
                className="px-6 py-2 bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary/90"
              >
                <RotateCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

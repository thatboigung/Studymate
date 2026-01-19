import { useState } from "react";
import { useMockData } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCw, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Flashcards() {
  const { flashcards } = useMockData();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setDirection(1);
      setIsFlipped(false);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setIsFlipped(false);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleFlip = () => setIsFlipped(!isFlipped);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      rotateY: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.3
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      rotateY: 0,
      transition: {
        duration: 0.3
      }
    })
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col items-center justify-center animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground">Flashcards</h1>
        <p className="text-muted-foreground mt-2">
          {flashcards[0]?.deckTitle} • Card {currentIndex + 1} of {flashcards.length}
        </p>
      </div>

      <div className="relative w-full max-w-xl aspect-[3/2] perspective-1000">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full absolute cursor-pointer preserve-3d"
            onClick={handleFlip}
            style={{ 
              rotateY: isFlipped ? 180 : 0,
              transition: "rotateY 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)" 
            }}
          >
            {/* Front of card */}
            <div className="absolute inset-0 backface-hidden">
              <div className="w-full h-full bg-card rounded-3xl shadow-xl shadow-black/10 border border-border/60 p-10 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Question</span>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-snug">
                  {currentCard.front}
                </h3>
                <div className="absolute bottom-6 text-xs text-muted-foreground font-medium flex items-center gap-2">
                  <RotateCw className="w-3 h-3" />
                  Click to flip
                </div>
              </div>
            </div>

            {/* Back of card */}
            <div 
              className="absolute inset-0 backface-hidden rotate-y-180"
            >
              <div className="w-full h-full bg-gradient-to-br from-primary to-blue-600 rounded-3xl shadow-xl shadow-primary/20 p-10 flex flex-col items-center justify-center text-center text-white">
                <span className="text-xs font-bold text-white/70 uppercase tracking-widest mb-4">Answer</span>
                <h3 className="text-2xl md:text-3xl font-bold leading-snug">
                  {currentCard.back}
                </h3>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-12 flex items-center gap-6">
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-2"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="flex gap-4">
          <Button 
            className="h-12 w-12 rounded-full bg-red-100 text-red-600 hover:bg-red-200 border-none shadow-none"
            variant="outline"
            size="icon"
          >
            <X className="w-5 h-5" />
          </Button>
           <Button 
            className="h-12 w-12 rounded-full bg-green-100 text-green-600 hover:bg-green-200 border-none shadow-none"
            variant="outline"
            size="icon"
          >
            <Check className="w-5 h-5" />
          </Button>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-2"
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Confetti from 'react-confetti';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Meal } from "@/lib/types";
import { Utensils } from "lucide-react";

type RandomMealDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  meals: Meal[];
  selectedMeal: Meal;
};

export function RandomMealDialog({
  isOpen,
  onOpenChange,
  meals,
  selectedMeal,
}: RandomMealDialogProps) {
  const [spinningMeal, setSpinningMeal] = useState<Meal | null>(null);
  const [isSpinning, setIsSpinning] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // This effect runs only on the client
    const updateDimensions = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsSpinning(true);
      setShowConfetti(false);
      let spinCount = 0;
      const spinInterval = setInterval(() => {
        setSpinningMeal(meals[Math.floor(Math.random() * meals.length)]);
        spinCount++;
        if (spinCount > 20) { // Spin for ~2 seconds
          clearInterval(spinInterval);
          setIsSpinning(false);
          setSpinningMeal(selectedMeal);
          setShowConfetti(true);
        }
      }, 100);

      return () => clearInterval(spinInterval);
    }
  }, [isOpen, meals, selectedMeal]);

  const mealToDisplay = isSpinning ? spinningMeal : selectedMeal;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {showConfetti && <Confetti width={dimensions.width} height={dimensions.height} recycle={false} numberOfPieces={400} />}
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-headline">
            {isSpinning ? "Spinning..." : "Your meal is..."}
          </DialogTitle>
        </DialogHeader>
        <div className="py-8">
            {mealToDisplay && (
                <Card className={`text-center border-2 ${!isSpinning ? 'border-primary shadow-2xl animate-in fade-in-0 zoom-in-95' : ''}`}>
                    <CardContent className="p-6 flex flex-col items-center">
                        <div className={`p-4 bg-muted rounded-lg transition-transform duration-500 ${!isSpinning ? 'scale-110' : ''}`}>
                            <Utensils className="h-16 w-16 text-muted-foreground" />
                        </div>
                        <h2 className="mt-4 text-3xl font-bold font-headline">{mealToDisplay.name}</h2>
                        <Badge className="mt-2 text-md" variant="secondary">{mealToDisplay.category}</Badge>
                    </CardContent>
                </Card>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

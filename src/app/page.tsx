"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PlusCircle, Shuffle, Utensils } from "lucide-react";
import { AddMealForm } from "@/components/add-meal-form";
import { MealCard } from "@/components/meal-card";
import { RandomMealDialog } from "@/components/random-meal-dialog";
import { useMeals } from "@/hooks/use-meals";
import type { Meal } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function HomePage() {
  const { meals, addMeal, deleteMeal, getRandomMeal, isInitialized } = useMeals();
  const [isAddMealOpen, setIsAddMealOpen] = useState(false);
  const [isRandomMealOpen, setIsRandomMealOpen] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const { toast } = useToast();

  const handleRandomSelect = () => {
    if (meals.length === 0) {
      toast({
        title: "No meals to choose from!",
        description: "Add some meals to your list before spinning.",
        variant: "destructive",
      });
      return;
    }
    const meal = getRandomMeal();
    if (meal) {
      setSelectedMeal(meal);
      setIsRandomMealOpen(true);
    }
  };
  
  const handleAddMeal = (data: Omit<Meal, "id">) => {
    addMeal(data);
    setIsAddMealOpen(false);
     toast({
        title: "Meal Added!",
        description: `${data.emoji} ${data.name} is now on your list.`,
      });
  };

  return (
    <>
      <div className="flex min-h-screen w-full flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-center border-b bg-background/80 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Utensils className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              MealSpin
            </h1>
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 md:flex-row md:justify-center">
            <Button
              size="lg"
              className="w-full md:w-auto shadow-lg transition-transform hover:scale-105"
              onClick={() => setIsAddMealOpen(true)}
            >
              <PlusCircle className="mr-2 h-5 w-5" />
              Add a Meal
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 md:w-auto shadow-lg transition-transform hover:scale-105 animate-pulse-slow"
              onClick={handleRandomSelect}
            >
              <Shuffle className="mr-2 h-5 w-5 animate-spin-slow" />
              Spin for a Meal!
            </Button>
          </div>

          {!isInitialized ? (
             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-[125px] w-full rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
          ) : meals.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {meals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  onDelete={() => deleteMeal(meal.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed border-border text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Utensils className="h-12 w-12" />
                <h3 className="text-xl font-semibold">Your plate is empty!</h3>
                <p>Click "Add a Meal" to get started.</p>
              </div>
            </div>
          )}
        </main>
      </div>

      <Dialog open={isAddMealOpen} onOpenChange={setIsAddMealOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add a New Meal</DialogTitle>
            <DialogDescription>
              What's on the menu? Add a meal to your list.
            </DialogDescription>
          </DialogHeader>
          <AddMealForm onSubmit={handleAddMeal} onCancel={() => setIsAddMealOpen(false)} />
        </DialogContent>
      </Dialog>
      
      {selectedMeal && (
        <RandomMealDialog
            isOpen={isRandomMealOpen}
            onOpenChange={setIsRandomMealOpen}
            meals={meals}
            selectedMeal={selectedMeal}
        />
      )}
    </>
  );
}

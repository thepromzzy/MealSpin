"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Utensils } from "lucide-react";
import type { Meal } from "@/lib/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type MealCardProps = {
  meal: Meal;
  onDelete: () => void;
};

export function MealCard({ meal, onDelete }: MealCardProps) {
  return (
    <Card className="flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-in fade-in-50 zoom-in-95">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="text-6xl p-3 bg-muted rounded-lg">
             <Utensils className="h-10 w-10 text-muted-foreground" />
          </div>
           <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete meal</span>
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the
                    <span className="font-semibold text-foreground"> {meal.name}</span> meal from your list.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete
                </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
            </AlertDialog>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <h3 className="font-semibold text-lg truncate font-headline">{meal.name}</h3>
      </CardContent>
      <CardFooter>
        <Badge variant="outline">{meal.category}</Badge>
      </CardFooter>
    </Card>
  );
}

"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Meal } from '@/lib/types';

const STORAGE_KEY = 'mealspin-meals-list';

export function useMeals() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs only on the client after hydration.
    let storedItems: Meal[] = [];
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      storedItems = item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Failed to read from localStorage:', error);
      storedItems = [];
    }
    setMeals(storedItems);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    // This effect saves to localStorage whenever meals change, but only after initialization.
    if (isInitialized) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(meals));
      } catch (error) {
        console.error('Failed to write to localStorage:', error);
      }
    }
  }, [meals, isInitialized]);

  const addMeal = useCallback((mealData: Omit<Meal, 'id'>) => {
    const newMeal: Meal = { ...mealData, id: crypto.randomUUID() };
    setMeals((prevMeals) => [...prevMeals, newMeal]);
  }, []);

  const deleteMeal = useCallback((id: string) => {
    setMeals((prevMeals) => prevMeals.filter((meal) => meal.id !== id));
  }, []);

  const getRandomMeal = useCallback(() => {
    if (meals.length === 0) {
      return null;
    }
    const randomIndex = Math.floor(Math.random() * meals.length);
    return meals[randomIndex];
  }, [meals]);

  return { meals, addMeal, deleteMeal, getRandomMeal, isInitialized };
}

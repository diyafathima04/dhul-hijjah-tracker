"use client";

import { useState, useEffect } from "react";
import { TrackerState, defaultState } from "./dayData";

const STORAGE_KEY = "dhul_hajj_tracker_v1";

export function useTracker() {
  const [state, setState] = useState<TrackerState>(defaultState);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      checks: {
        ...prev.checks,
        [id]: !prev.checks[id],
      },
    }));
  };

  const incrementCounter = (id: string, amount = 1) => {
    setState((prev) => ({
      ...prev,
      counters: {
        ...prev.counters,
        [id]: (prev.counters[id] || 0) + amount,
      },
    }));
  };

  const decrementCounter = (id: string) => {
    setState((prev) => ({
      ...prev,
      counters: {
        ...prev.counters,
        [id]: Math.max(0, (prev.counters[id] || 0) - 1),
      },
    }));
  };

  const resetCounter = (id: string) => {
    setState((prev) => ({
      ...prev,
      counters: {
        ...prev.counters,
        [id]: 0,
      },
    }));
  };

  const updateText = (id: string, value: string) => {
    setState((prev) => ({
      ...prev,
      texts: {
        ...prev.texts,
        [id]: value,
      },
    }));
  };

  const updateStreak = (dayNum: number) => {
    setState((prev) => {
      if (prev.completedDays.includes(dayNum)) {
        return prev;
      }

      return {
        ...prev,
        completedDays: [...prev.completedDays, dayNum],
        streak: prev.streak + 1,
        lastCompletedDay: dayNum,
      };
    });
  };

  const resetAll = () => {
    setState(defaultState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    state,
    toggleCheck,
    incrementCounter,
    decrementCounter,
    resetCounter,
    updateText,
    updateStreak,
    resetAll,
  };
}
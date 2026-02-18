import { Workout } from "@/lib/types";

const WORKOUTS_KEY = "workout-tracker:v1:workouts";
const AUTH_KEY = "workout-tracker:v1:authed";

export const getStoredWorkouts = (): Workout[] => {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(WORKOUTS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as Workout[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const setStoredWorkouts = (workouts: Workout[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
};

export const isAuthed = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(AUTH_KEY) === "true";
};

export const setAuthed = (value: boolean) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_KEY, String(value));
};

import { Workout } from "@/lib/types";

export type WorkoutSummary = {
  workoutId: string;
  date: string;
  activities: number;
  totalVolume: number;
  totalDurationMin: number;
  totalDistanceKm: number;
};

const getWeekStart = (dateInput: string): Date => {
  const date = new Date(`${dateInput}T00:00:00`);
  const day = date.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + offset);
  return date;
};

const keyFromDate = (date: Date) => date.toISOString().slice(0, 10);

export const summarizeWorkout = (workout: Workout): WorkoutSummary => {
  let totalVolume = 0;
  let totalDurationMin = 0;
  let totalDistanceKm = 0;

  for (const activity of workout.activities) {
    if (activity.kind === "strength") {
      for (const set of activity.sets) {
        totalVolume += set.reps * set.weight;
      }
    } else {
      totalDurationMin += activity.durationMin;
      totalDistanceKm += activity.distanceKm;
    }
  }

  return {
    workoutId: workout.id,
    date: workout.date,
    activities: workout.activities.length,
    totalVolume,
    totalDurationMin,
    totalDistanceKm
  };
};

export const getWeeklyConsistency = (workouts: Workout[]) => {
  const byWeek = new Map<string, Set<string>>();

  workouts.forEach((workout) => {
    const weekStart = keyFromDate(getWeekStart(workout.date));
    if (!byWeek.has(weekStart)) byWeek.set(weekStart, new Set());
    byWeek.get(weekStart)?.add(workout.date);
  });

  return Array.from(byWeek.entries())
    .map(([weekStart, days]) => ({ weekStart, workoutDays: days.size }))
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart));
};

export const getMonthlyConsistency = (workouts: Workout[]) => {
  const byMonth = new Map<string, Set<string>>();

  workouts.forEach((workout) => {
    const monthKey = workout.date.slice(0, 7);
    if (!byMonth.has(monthKey)) byMonth.set(monthKey, new Set());
    byMonth.get(monthKey)?.add(workout.date);
  });

  return Array.from(byMonth.entries())
    .map(([month, days]) => ({ month, workoutDays: days.size }))
    .sort((a, b) => a.month.localeCompare(b.month));
};

export const getVolumeTrend = (workouts: Workout[]) =>
  workouts
    .map((workout) => {
      const summary = summarizeWorkout(workout);
      return {
        date: workout.date,
        totalVolume: summary.totalVolume
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

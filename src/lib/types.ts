export type StrengthSet = {
  reps: number;
  weight: number;
};

export type StrengthActivity = {
  id: string;
  kind: "strength";
  exercise: string;
  notes: string;
  sets: StrengthSet[];
};

export type CardioActivity = {
  id: string;
  kind: "cardio";
  exercise: string;
  notes: string;
  durationMin: number;
  distanceKm: number;
};

export type Activity = StrengthActivity | CardioActivity;

export type Workout = {
  id: string;
  date: string;
  notes: string;
  activities: Activity[];
};

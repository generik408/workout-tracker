"use client";

import { useMemo, useState } from "react";
import { Activity, CardioActivity, StrengthActivity, Workout } from "@/lib/types";

type WorkoutEntryProps = {
  onAddWorkout: (workout: Workout) => void;
};

const makeToday = () => new Date().toISOString().slice(0, 10);

export function WorkoutEntry({ onAddWorkout }: WorkoutEntryProps) {
  const [date, setDate] = useState(makeToday());
  const [workoutNotes, setWorkoutNotes] = useState("");
  const [activityKind, setActivityKind] = useState<"strength" | "cardio">("strength");
  const [exercise, setExercise] = useState("");
  const [activityNotes, setActivityNotes] = useState("");
  const [sets, setSets] = useState([{ reps: 8, weight: 135 }]);
  const [durationMin, setDurationMin] = useState(20);
  const [distanceKm, setDistanceKm] = useState(3);
  const [pendingActivities, setPendingActivities] = useState<Activity[]>([]);

  const canAddActivity = useMemo(() => exercise.trim().length > 0, [exercise]);

  const addSet = () => setSets((prev) => [...prev, { reps: 8, weight: 135 }]);

  const updateSet = (index: number, field: "reps" | "weight", value: number) => {
    setSets((prev) => prev.map((set, i) => (i === index ? { ...set, [field]: value } : set)));
  };

  const removeSet = (index: number) => {
    setSets((prev) => prev.filter((_, i) => i !== index));
  };

  const addActivity = () => {
    if (!canAddActivity) return;

    if (activityKind === "strength") {
      const cleanSets = sets.filter((set) => set.reps > 0 && set.weight >= 0);
      if (cleanSets.length === 0) return;

      const next: StrengthActivity = {
        id: crypto.randomUUID(),
        kind: "strength",
        exercise: exercise.trim(),
        notes: activityNotes.trim(),
        sets: cleanSets
      };
      setPendingActivities((prev) => [...prev, next]);
    } else {
      if (durationMin <= 0 && distanceKm <= 0) return;

      const next: CardioActivity = {
        id: crypto.randomUUID(),
        kind: "cardio",
        exercise: exercise.trim(),
        notes: activityNotes.trim(),
        durationMin,
        distanceKm
      };
      setPendingActivities((prev) => [...prev, next]);
    }

    setExercise("");
    setActivityNotes("");
    setSets([{ reps: 8, weight: 135 }]);
    setDurationMin(20);
    setDistanceKm(3);
  };

  const saveWorkout = () => {
    if (pendingActivities.length === 0) return;

    onAddWorkout({
      id: crypto.randomUUID(),
      date,
      notes: workoutNotes.trim(),
      activities: pendingActivities
    });

    setPendingActivities([]);
    setWorkoutNotes("");
    setDate(makeToday());
  };

  return (
    <section className="card stack">
      <h2>Log Workout</h2>
      <label>
        Workout date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </label>
      <label>
        Workout notes
        <textarea
          value={workoutNotes}
          onChange={(e) => setWorkoutNotes(e.target.value)}
          placeholder="Energy level, pain, PR attempt, etc."
        />
      </label>

      <div className="divider" />

      <h3>Add Activity</h3>
      <div className="segmented">
        <button
          className={activityKind === "strength" ? "active" : ""}
          type="button"
          onClick={() => setActivityKind("strength")}
        >
          Strength
        </button>
        <button className={activityKind === "cardio" ? "active" : ""} type="button" onClick={() => setActivityKind("cardio")}>
          Cardio
        </button>
      </div>

      <label>
        Exercise
        <input
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          placeholder={activityKind === "strength" ? "Bench press" : "Treadmill run"}
        />
      </label>

      {activityKind === "strength" ? (
        <div className="stack">
          <p className="muted">Enter reps and weight for each set.</p>
          {sets.map((set, index) => (
            <div key={index} className="set-row">
              <input
                type="number"
                min={1}
                value={set.reps}
                onChange={(e) => updateSet(index, "reps", Number(e.target.value))}
                placeholder="Reps"
              />
              <input
                type="number"
                min={0}
                step={2.5}
                value={set.weight}
                onChange={(e) => updateSet(index, "weight", Number(e.target.value))}
                placeholder="Weight"
              />
              <button type="button" onClick={() => removeSet(index)} disabled={sets.length === 1}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addSet} className="secondary">
            Add set
          </button>
        </div>
      ) : (
        <div className="inline-grid">
          <label>
            Duration (min)
            <input
              type="number"
              min={0}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
            />
          </label>
          <label>
            Distance (km)
            <input
              type="number"
              min={0}
              step={0.1}
              value={distanceKm}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
            />
          </label>
        </div>
      )}

      <label>
        Activity notes
        <textarea value={activityNotes} onChange={(e) => setActivityNotes(e.target.value)} placeholder="How it felt, incline, tempo, etc." />
      </label>

      <button type="button" onClick={addActivity} disabled={!canAddActivity}>
        Add activity to workout
      </button>

      {pendingActivities.length > 0 ? (
        <div className="stack">
          <h3>Pending Activities ({pendingActivities.length})</h3>
          {pendingActivities.map((activity) => (
            <article key={activity.id} className="mini-card">
              <strong>{activity.exercise}</strong>
              {activity.kind === "strength" ? (
                <p>{activity.sets.length} sets logged</p>
              ) : (
                <p>
                  {activity.durationMin} min, {activity.distanceKm} km
                </p>
              )}
              {activity.notes ? <p className="muted">{activity.notes}</p> : null}
            </article>
          ))}
          <button type="button" onClick={saveWorkout}>
            Save workout
          </button>
        </div>
      ) : null}
    </section>
  );
}

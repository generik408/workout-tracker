"use client";

import { useEffect, useMemo, useState } from "react";
import { LoginGate } from "@/components/LoginGate";
import { SummaryView } from "@/components/SummaryView";
import { WorkoutEntry } from "@/components/WorkoutEntry";
import { getStoredWorkouts, setAuthed, setStoredWorkouts } from "@/lib/storage";
import { Workout } from "@/lib/types";

type Tab = "log" | "summary";

export default function HomePage() {
  const [authed, setAuthenticated] = useState(false);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [tab, setTab] = useState<Tab>("log");

  useEffect(() => {
    setWorkouts(getStoredWorkouts());
  }, []);

  const totalWorkouts = useMemo(() => workouts.length, [workouts]);

  const onAddWorkout = (workout: Workout) => {
    const next = [...workouts, workout].sort((a, b) => a.date.localeCompare(b.date));
    setWorkouts(next);
    setStoredWorkouts(next);
    setTab("summary");
  };

  const logout = () => {
    setAuthed(false);
    setAuthenticated(false);
  };

  if (!authed) {
    return <LoginGate onAuthenticated={() => setAuthenticated(true)} />;
  }

  return (
    <main className="screen">
      <header className="topbar">
        <div>
          <h1>Workout Tracker</h1>
          <p className="muted">{totalWorkouts} workouts logged</p>
        </div>
        <button type="button" className="secondary" onClick={logout}>
          Log out
        </button>
      </header>

      <nav className="tabs">
        <button className={tab === "log" ? "active" : ""} type="button" onClick={() => setTab("log")}>
          Log
        </button>
        <button className={tab === "summary" ? "active" : ""} type="button" onClick={() => setTab("summary")}>
          Summaries
        </button>
      </nav>

      {tab === "log" ? <WorkoutEntry onAddWorkout={onAddWorkout} /> : <SummaryView workouts={workouts} />}
    </main>
  );
}

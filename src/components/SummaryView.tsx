"use client";

import { getMonthlyConsistency, getVolumeTrend, getWeeklyConsistency, summarizeWorkout } from "@/lib/metrics";
import { Workout } from "@/lib/types";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type SummaryViewProps = {
  workouts: Workout[];
};

export function SummaryView({ workouts }: SummaryViewProps) {
  const sorted = [...workouts].sort((a, b) => b.date.localeCompare(a.date));
  const perWorkout = sorted.map(summarizeWorkout);
  const weekly = getWeeklyConsistency(workouts);
  const monthly = getMonthlyConsistency(workouts);
  const volumeTrend = getVolumeTrend(workouts);

  return (
    <section className="card stack">
      <h2>Summaries</h2>

      <h3>Per Workout</h3>
      {perWorkout.length === 0 ? (
        <p className="muted">No workouts logged yet.</p>
      ) : (
        <div className="stack">
          {perWorkout.map((item) => (
            <article key={item.workoutId} className="mini-card">
              <p>
                <strong>{item.date}</strong>
              </p>
              <p>{item.activities} activities</p>
              <p>Volume: {Math.round(item.totalVolume)} lbs</p>
              <p>Cardio: {item.totalDurationMin} min / {item.totalDistanceKm.toFixed(1)} km</p>
            </article>
          ))}
        </div>
      )}

      <h3>Weekly Consistency</h3>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weekly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="weekStart" />
            <YAxis domain={[0, 7]} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="workoutDays" fill="#0b5fff" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Monthly Consistency</h3>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="workoutDays" fill="#00a76f" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Weight Lifted Trend</h3>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={volumeTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="totalVolume" stroke="#ff7a00" strokeWidth={3} dot />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

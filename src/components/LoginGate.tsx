"use client";

import { FormEvent, useEffect, useState } from "react";
import { isAuthed, setAuthed } from "@/lib/storage";

type LoginGateProps = {
  onAuthenticated: () => void;
};

const APP_ID = process.env.NEXT_PUBLIC_APP_ID ?? "gym";
const APP_PASSWORD = process.env.NEXT_PUBLIC_APP_PASSWORD ?? "tracker123";

export function LoginGate({ onAuthenticated }: LoginGateProps) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthed()) onAuthenticated();
  }, [onAuthenticated]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id === APP_ID && password === APP_PASSWORD) {
      setAuthed(true);
      onAuthenticated();
      return;
    }
    setError("Invalid ID or password.");
  };

  return (
    <main className="screen center">
      <section className="card auth-card">
        <h1>Workout Tracker</h1>
        <p className="muted">Simple login to prevent accidental edits.</p>
        <form onSubmit={onSubmit} className="stack">
          <label>
            ID
            <input value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <button type="submit">Log in</button>
        </form>
      </section>
    </main>
  );
}

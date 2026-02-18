# Workout Tracker (Next.js)

Mobile-first workout logger for strength and cardio, with weekly/monthly consistency and lifted-volume trends.

## Features

- Mobile-optimized logging flow
- Strength activity logging: set-by-set reps + weight
- Cardio activity logging: duration + distance
- Notes at workout and activity levels
- Per-workout summaries
- Weekly and monthly consistency charts
- Weight-lifted trend chart
- Basic client-side ID/password gate

## Default Login

- ID: `gym`
- Password: `tracker123`

Set your own values in Vercel project env vars:

- `NEXT_PUBLIC_APP_ID`
- `NEXT_PUBLIC_APP_PASSWORD`

## Local Run

1. Install Node.js 18+.
2. Install deps: `npm install`
3. Start dev server: `npm run dev`
4. Open `http://localhost:3000`

## Notes

- Data is stored in browser `localStorage` on each device/browser.
- This is intentionally lightweight and not meant for sensitive data.

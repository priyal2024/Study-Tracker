# Study Tracker - Next.js App

## Getting Started

1. Install dependencies:

```
npm install
```

2. Run the development server:

```
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Tech Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- ESLint (Next.js config)

## Project Structure

- `src/app/page.tsx`: Home page
- `src/app/sessions/page.tsx`: Placeholder sessions page
- `src/app/subjects/page.tsx`: Placeholder subjects page
- `src/app/layout.tsx`: Root layout and global styles

## Next Steps

- Implement session logging (date, duration, subject, notes)
- Create subjects CRUD and link sessions to subjects
- Add persistence (e.g., localStorage first, then a DB/API)

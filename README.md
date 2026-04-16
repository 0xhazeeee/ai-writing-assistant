# CopyForge

AI-powered content generation SaaS. Pick a template, fill in a few fields, and get AI-generated copy streamed in real time.

## Features

- JWT authentication with bcrypt password hashing and httpOnly cookies
- Real-time AI streaming via Groq LLM API (llama-3.3-70b)
- 5 content templates: LinkedIn post, cold email, tweet thread, product description, blog intro
- Save, copy, and delete generated content
- Persistent storage with PostgreSQL + Prisma ORM

## Tech Stack

Next.js 16 · TypeScript · Tailwind CSS · PostgreSQL (Neon) · Prisma · Groq API · JWT

## Setup

1. Clone the repo
2. Install dependencies: `npm install`
3. Create a `.env` file with:
   DATABASE_URL=your_postgres_url
   JWT_SECRET=your_secret
   GROQ_API_KEY=your_groq_key
4. Run migrations: `npx prisma migrate dev`
5. Start the app: `npm run dev`

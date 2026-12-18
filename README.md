# SBG Aquila LMS

Aquila includes a desktop participant dashboard and specialized track pages for AWS SBG. Open /dashboard to explore the three example tracks, search modules, review submissions or inspect the learning roadmap. The home route redirects there.

## Local development

Use Node.js 24 and pnpm 11.25.0. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit http://localhost:3000/dashboard. No environment variables or external accounts are required.

## Verification

```sh
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm e2e
```

Playwright starts the production build on port 3110. Set CHROMIUM_PATH to use an existing Chromium executable instead of installing a browser.

## Scope

- Next.js App Router, TypeScript, Tailwind CSS, a shadcn-style Radix button, Lucide icons, Recharts and self-hosted Inter.
- Participant UI in src/features/dashboard and src/features/tracks. Mock records live in src/data/mock. Changes reset on reload. Sample dates for upcoming work are relative to the current UTC date.
- Progress counts required modules. The average uses only published numerical grades. Each example project is represented once by either a submission or an upcoming deadline.
- The top navigation opens My Tracks and Upcoming Deadlines for the current participant. Assignments and My Progress jump to dashboard sections. The searchable catalog at /tracks links to /tracks/cloud, /tracks/web and /tracks/ai. Open the Roadmap tab inside a track to inspect milestones, completion rules and submission states. Each course includes downloadable sample outlines and activities, a sample roster and the current participant’s grades. Sign-out is disabled until authentication is available.
- Intended for desktop widths of 1280–1920 px. Mobile layouts, staff tools, real uploads, authentication and Neon persistence are future work.

Keep database credentials server-side when adding Prisma and Neon. Use private S3 storage for workshop resources and submissions. Enforce permissions for each track before serving real participant data.

## Activity preview

Open a workshop activity inside a module, or follow a deadline or submission. For example, /tracks/cloud/activities/8 shows a pending activity and /tracks/cloud/activities/7 shows a sample submission. Times use Philippine time. Schedules and submission files are illustrative.

The demo keeps selected files and comments in memory while navigating the participant pages. Refreshing clears changes. Files never leave the browser. Graded submissions are read-only. Submission edits do not award grades or change module completion.

## Module resources

Open **My Tracks → Cloud Computing → Cloud fundamentals** for AWS Cloud Practitioner Essentials. Select a resource to study in a new tab or choose **Module details** for the workshop and completion requirements.

AWS Skill Builder may require sign-in. Other links include AWS documentation, MDN and React. Opening a resource does not verify completion or award certification. Aquila tracks manual completion, submissions and mentor approval independently. Demo changes reset on refresh.

![Module details](docs/module-viewer.webp)

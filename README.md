<div align="center">

# 🎯 OfferTrail

**Fifty applications. One clear trail to your first offer.**

A free, private job application tracker built for freshers.
Track every application from Applied to Offer, and never miss a follow-up.

[![Live app](https://img.shields.io/badge/Live%20app-offertrail--00wxih.amplify.app-2549e6?style=for-the-badge)](https://offertrail-00wxih.amplify.app)

[![Built with AWS Amplify](https://img.shields.io/badge/Built%20with-AWS%20Amplify%20Gen%203-FF9900)](https://aws.amazon.com/amplify/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000)](https://nextjs.org/)
[![Hackathon](https://img.shields.io/badge/Hackathon-Amplify%20Your%20Ideas-232F3E)](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue)](LICENSE)

**[Open the app](https://offertrail-00wxih.amplify.app)** · **[Source code](https://github.com/brahmanandmathpati/offertrail)**

![OfferTrail sign-in page](docs/sign-in.png)

</div>

---

## 📌 Contents

- [The problem](#-the-problem)
- [The solution](#-the-solution)
- [Take a tour](#-take-a-tour)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Architecture](#-architecture)
- [Data model and security](#-data-model-and-security)
- [Run it locally](#-run-it-locally)
- [Deploy](#-deploy)
- [Project structure](#-project-structure)
- [How I used the AWS Agent Toolkit](#-how-i-used-the-aws-agent-toolkit)
- [Hackathon submission](#-hackathon-submission)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 😩 The problem

A fresher's job hunt means dozens of applications, each with its own link,
date and status. They end up scattered across notes, spreadsheets and email.
Postings disappear before the interview, follow-ups get forgotten, and it is
hard to see what is actually working.

## 💡 The solution

**OfferTrail** keeps every application in one place. Add a job in seconds,
move it across a board as it progresses, and get a nudge when an application
has had no reply for a week. Your data is private: only you can see your jobs.

**Category:** `#workplace-efficiency`

## 🎬 Take a tour

<!--
  Demo video: on GitHub, edit this file and drag the .mp4 into the editor.
  GitHub uploads it and inserts a link here that plays inline.
-->

### 1. Sign up in under a minute

The landing page shows what OfferTrail does, with a sample board. Switch to
**Sign up**, enter your name, email and a password (at least 8 characters),
and you're in. Returning users stay on **Log in**.

### 2. See your whole job hunt on one dashboard

![Dashboard](docs/dashboard.png)

After signing in you get:

- **A greeting by name** and a one-line summary of what to do next.
- **Five stat cards:** Applications (plus this week's count), Interviews,
  Offers, Response rate, and Follow-ups due.
- **Stage filters** with live counts: All, Applied, Interview, Offer, Rejected.
- **Sort** (newest first, oldest first, company A–Z) and a **Board / List** toggle.
- **Search** across company, role and notes. Press <kbd>/</kbd> to jump to it.
- A friendly empty state with an **Add your first job** button.

### 3. Add a job

![Add a job](docs/add-job.png)

**Add job** opens a side panel:

- **Company** and **Role** (required)
- **Job link**: save the posting's URL, because postings often disappear before the interview
- **Status**: Applied, Interview, Offer or Rejected, in one click
- **Date applied**: defaults to today
- **Notes** (up to 5,000 characters): referrals, test dates, interview questions

### 4. Move it forward

Drag a card to the next column on the **Board**, or change its status from
the card's menu. Switch to **List** for a job-portal style view: results on
the left, full details on the right, with an Applied → Interview → Offer
progress tracker, the job link, and your notes. A job still at Applied after
7 days gets a **Follow up** badge.

### 5. Log out

Click your initials in the top-right corner to see your account and log out.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🔐 | **Private accounts** | Sign up with email and password. The database itself makes sure each user sees only their own jobs. |
| ➕ | **Add a job in seconds** | Company, role, job link, status, date applied and notes, in a slide-in panel. |
| 🗂️ | **Board view** | One column per stage. Drag a card to move it, or use its status menu (works on phones too). |
| 📋 | **List view** | Results on the left and full details on the right, like a job portal. |
| ⏰ | **Follow-up nudges** | Any job still at "Applied" after 7 days gets a **Follow up** badge and a tip to email the recruiter. |
| 📊 | **Dashboard** | Applications, this week's count, interviews, offers, response rate, and follow-ups due. |
| 🔎 | **Search, filter, sort** | Search by company, role or notes, filter by stage, sort by date or company. |
| 🌗 | **Dark mode and mobile** | Follows your system theme. Works on phones, tablets and desktops, and with the keyboard. |

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Hosting | AWS Amplify Gen 3 (`aws amplifygen3` in the AWS CLI), free Basic plan |
| Sign-in | Amplify Gen 3 auth: email and password |
| Database | Amplify Gen 3 managed PostgreSQL, with row level security |
| Data access | Amplify Gen 3 Data API through `@aws-amplifygen3/backend-client-js` |
| Local development | Amplify Gen 3 local stack in Docker |
| Tooling | AWS Agent Toolkit with the Amplify skill |

No extra UI libraries: the icons are inline SVG and the panels use the
browser's built-in `<dialog>` element.

## 🧱 Architecture

```text
            Browser
               │
               ▼
   ┌───────────────────────────┐
   │  Next.js app              │   hosted on AWS Amplify Gen 3
   │  (offertrail-00wxih...)   │
   └─────────────┬─────────────┘
                 │  publishable key + the user's sign-in token
                 ▼
   ┌───────────────────────────┐
   │  Amplify Gen 3 backend    │
   │   ├─ /auth   sign up, log in, sessions
   │   └─ Data API  → PostgreSQL  (jobs table)
   └───────────────────────────┘
        Row level security: every query only sees
        the rows whose owner_id is the signed-in user
```

## 🔒 Data model and security

One table, `public.jobs`, defined in [`migrations/`](migrations):

| Column | Type | Notes |
|---|---|---|
| `id` | bigint | Primary key |
| `owner_id` | text | Set automatically to the signed-in user |
| `company` | text | Required, 1–200 characters |
| `role` | text | Required, 1–200 characters |
| `link` | text | Optional job posting URL |
| `status` | text | `applied`, `interview`, `offer` or `rejected` |
| `date_applied` | date | Defaults to today |
| `notes` | text | Optional |
| `created_at` | timestamptz | Set automatically |

**How the data stays private**

- **Row level security** is on, with one policy each for select, insert,
  update and delete. Each one allows a row only when
  `owner_id = auth.uid()`. Signed-out visitors get no access at all.
- **Only the publishable key reaches the browser.** It identifies the app, not
  a user, and grants nothing on its own. Row level security decides what each
  user can read and write.
- **No secrets in the repo.** `.env*`, `.secrets/` (the local database
  password) and `amplify.local.json` are git-ignored, and so is the build
  output `.amplify/`.

## 🚀 Run it locally

### Prerequisites

- [Node.js](https://nodejs.org/) 22.12 or later
- [Docker Desktop](https://docs.docker.com/get-docker/), running (the local
  backend runs in Docker)
- [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html),
  latest version (it includes `aws amplifygen3`)
- Git

### Steps

```bash
# 1. Get the code
git clone https://github.com/brahmanandmathpati/offertrail.git
cd offertrail

# 2. Install packages
npm ci

# 3. Start the local backend (database + sign-in) and the app together
aws amplifygen3 local run
```

`local run` starts the backend in Docker, creates the `jobs` table from
`migrations/`, and starts the Next.js dev server. Open the URL it prints
(for example `http://localhost:3002`) and create an account. Local accounts
and data stay on your machine.

> **Tip:** use the URL that `local run` prints. The local backend only accepts
> sign-ins from the dev server it started, so another port shows
> "Failed to fetch".

Useful commands:

```bash
aws amplifygen3 local stop        # stop the local backend (keeps your data)
aws amplifygen3 local migration create --description "add a column"   # a new schema change
aws amplifygen3 local migration apply                                 # apply it
```

## 🚢 Deploy

```bash
# Check that the app builds
npm run build

# Deploy to the preview environment (the default)
aws amplifygen3 deploy

# When preview looks right, deploy to production
aws amplifygen3 deploy -e production
```

Each deploy builds the app on AWS, applies any new files in `migrations/`
to that environment's database, and prints the URL to open.

## 📁 Project structure

```text
offertrail/
├── app/
│   ├── layout.tsx          # Page shell, fonts, title
│   ├── page.tsx            # Home page
│   └── globals.css         # Design tokens (colours, light/dark), shared styles
├── components/
│   ├── offertrail-app.tsx  # Checks sign-in, shows sign-in page or dashboard
│   ├── auth-form.tsx       # Sign-in / sign-up page
│   ├── dashboard.tsx       # Loads jobs; filters, search, sort, views
│   ├── navbar.tsx          # Top bar: search, Add job, account menu
│   ├── stats-row.tsx       # Stat cards and pipeline bar
│   ├── job-board.tsx       # Board view with drag and drop
│   ├── job-list.tsx        # List view with details panel
│   ├── job-card.tsx        # Board card, list card, details panel
│   ├── job-form.tsx        # Add / edit panel
│   ├── dialogs.tsx         # Confirm dialog and toast messages
│   ├── company-logo.tsx    # Company initials tile
│   ├── status.ts           # Stage labels, colours, date helpers
│   └── icons.tsx           # Inline SVG icons and the logo
├── lib/
│   └── backend.ts          # Amplify client, Job types, friendly error messages
├── migrations/             # SQL: jobs table, row level security, policies
├── docs/                   # Screenshots used in this README
├── amplify.jsonc           # Amplify app settings (deploy and sign-in)
├── next.config.ts          # Passes the backend URL and publishable key to the browser
└── package.json
```

## 🧪 How I used the AWS Agent Toolkit

I built OfferTrail with the **Amplify skill** from the AWS Agent Toolkit. It
helped me:

- choose **Amplify Gen 3** for a new full-stack Next.js app,
- add email-and-password sign-in and a PostgreSQL database with
  `aws amplifygen3 local init --type fullstack`,
- write the `jobs` table as a migration with row level security and an
  owner-only policy for each operation,
- run the whole stack locally in Docker with `aws amplifygen3 local run`, and
- deploy it to Amplify Gen 3 hosting with `aws amplifygen3 deploy`.

<!-- Add a screenshot as docs/agent-toolkit-proof.png, then uncomment:
![Agent Toolkit proof](docs/agent-toolkit-proof.png)
-->

## 🏆 Hackathon submission

| | |
|---|---|
| **Hackathon** | [Amplify Your Ideas](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas) (AWS Builder Center) |
| **Category** | `#workplace-efficiency` |
| **Live app** | https://offertrail-00wxih.amplify.app |
| **Source code** | https://github.com/brahmanandmathpati/offertrail |
| **Demo video** (under 3 minutes) | Coming soon <!-- TODO: add the video link --> |
| **Article** | Coming soon <!-- TODO: add the Builder Center article link --> |
| **Original work** | Built from scratch for this hackathon and not published before. |

## 🧭 Roadmap

- [x] Sign-in with private, per-user data
- [x] Board and list views with drag and drop
- [x] In-app follow-up nudges
- [ ] Email reminders for follow-ups
- [ ] AI resume match: paste a job description and see how well your resume fits
- [ ] Import a job from its posting link
- [ ] Export applications to CSV
- [ ] Share progress with a mentor

## 👤 Author

**Brahmanand Mathpati**
Final-year B.Tech CSE student

[LinkedIn](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334) · [Portfolio](https://brahmanand.mathpati.dev) · [GitHub](https://github.com/brahmanandmathpati)

## 📄 License

[Apache License 2.0](LICENSE)

---

<div align="center">Built for the AWS Builder Center "Amplify Your Ideas" hackathon.</div>

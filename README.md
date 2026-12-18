<div align="center">

# 🎯 OfferTrail

**Track every job application in one place. Know how well your resume fits before you apply.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open-brightgreen)]([YOUR_AMPLIFY_URL])
[![Demo Video](https://img.shields.io/badge/Demo%20Video-Watch-red)]([YOUR_VIDEO_URL])
[![Built with AWS Amplify](https://img.shields.io/badge/Built%20with-AWS%20Amplify-FF9900)](https://aws.amazon.com/amplify/)
[![Hackathon](https://img.shields.io/badge/Hackathon-Amplify%20Your%20Ideas-232F3E)](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)

</div>

---

## 📌 Table of Contents
- [The Problem](#-the-problem)
- [The Solution](#-the-solution)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [How I Used the AWS Agent Toolkit](#-how-i-used-the-aws-agent-toolkit)
- [Hackathon Submission Details](#-hackathon-submission-details)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 😩 The Problem

Freshers often apply to 50+ jobs. Each one has a different link, deadline, and
status. Most people use scattered notes, Excel sheets, or their email inbox.
Applications get lost, follow-ups are missed, and it is hard to know which jobs
actually match your resume.

## 💡 The Solution

**OfferTrail** is a simple web app that keeps every application in one place.
You add a job, track its status from Applied to Offer, and see how many
applications are at each stage.

**Category:** `#workplace-efficiency`

## ✨ Features

| Feature | What it does |
|---|---|
| 🔐 Secure login | Sign up and log in. Your data is private to you. |
| ➕ Add jobs | Save the company, role, link, date applied, and notes. |
| 🔄 Status board | Move each job through Applied → Interview → Offer → Rejected. |
| 📊 Stage counts | See how many jobs you applied to, and how many are at each stage. Click a count to filter. |
| ✏️ Edit and delete | Fix details or remove an application at any time. |

## 🖼️ Screenshots

| Dashboard | Add Job |
|---|---|
| ![Dashboard](docs/dashboard.png) | ![Add Job](docs/add-job.png) |

> [Add your screenshots to a `docs/` folder and keep the file names above.]

## 🧰 Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Hosting and backend:** AWS Amplify (new Amplify, `amplifygen3` CLI)
- **Authentication:** Amplify Auth (email and password)
- **Database:** Amplify database (PostgreSQL) with row-level security
- **Tooling:** AWS Agent Toolkit with the Amplify skill

## 🏗️ Architecture

```text
   User (browser)
        |
        v
 Next.js app (hosted on AWS Amplify)
        |
        +--> Amplify Auth          : sign up / log in
        |
        +--> Amplify database      : jobs table, each user sees only their own rows
```

## 🚀 Getting Started

### Prerequisites
- Node.js 22.12 or later
- An AWS account and AWS CLI v2.35 or later, signed in (`aws configure`)
- Git

### Run it locally

```bash
# 1. Clone the repo
git clone https://github.com/brahmanandmathpati/offertrail.git
cd offertrail

# 2. Install packages
npm ci

# 3. Start the backend and the app locally
aws amplifygen3 local run
```

Open the local URL shown in the terminal.

### Environment and secrets
This project does **not** store any keys in the repo. Amplify provides the
backend URL and public key when you run it locally and when you deploy.
Never commit `.env` files, the `.secrets` folder, or AWS keys.

### Deploy

```bash
# Deploy to the preview environment
aws amplifygen3 deploy

# Deploy to production
aws amplifygen3 deploy --env production
```

## 📁 Project Structure

```text
offertrail/
├── app/                # Next.js pages and global styles
├── components/         # Login form, job form, and the tracker screen
├── lib/                # Backend client and shared types
├── migrations/         # SQL for the jobs table and its security rules
├── amplify.jsonc       # Amplify app settings (auth and deploy)
├── docs/               # Screenshots and proof images
├── package.json
└── README.md
```

## 🧪 How I Used the AWS Agent Toolkit

I installed the **Amplify skill** in the AWS Agent Toolkit and used it to build
this app. It helped me with [setting up auth, creating the data model, and
deploying].

![Agent Toolkit proof](docs/agent-toolkit-proof.png)

## 🏆 Hackathon Submission Details

- **Hackathon:** Amplify Your Ideas (AWS Builder Center)
- **Category tag:** `#workplace-efficiency`
- **Live app:** [YOUR_AMPLIFY_URL]
- **Demo video (under 3 minutes):** [YOUR_VIDEO_URL]
- **Article:** [YOUR_BUILDER_CENTER_ARTICLE_URL]
- **Original work:** Built from scratch for this hackathon and not published before.

## 🗺️ Roadmap

- [ ] Follow-up reminders
- [ ] AI resume match: paste a job description and see how well a resume fits
- [ ] Import jobs from a link
- [ ] Interview notes for each application
- [ ] Share progress with a mentor

## 👤 Author

**Brahmanand Mathpati**
Final-year B.Tech CSE student
[LinkedIn](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334) · [Portfolio](https://brahmanand.mathpati.dev) · [GitHub](https://github.com/brahmanandmathpati)

---

<div align="center">Built for the AWS Builder Center "Amplify Your Ideas" hackathon.</div>

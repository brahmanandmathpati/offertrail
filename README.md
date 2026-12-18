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
You add a job, track its status, get follow-up reminders, and paste a job
description to see how well your resume matches it.

**Category:** `#workplace-efficiency`

## ✨ Features

| Feature | What it does |
|---|---|
| 🔐 Secure login | Sign up and log in. Your data is private to you. |
| ➕ Add jobs | Save the company, role, link, date applied, and notes. |
| 🔄 Status board | Move each job through Applied → Interview → Offer → Rejected. |
| ⏰ Follow-up reminders | See which applications need a follow-up today. |
| 🤖 AI resume match | Paste a job description and get a match score, missing skills, and tips. |
| 📊 Dashboard | See how many jobs you applied to, and how many reached each stage. |

## 🖼️ Screenshots

| Dashboard | Add Job | AI Resume Match |
|---|---|---|
| ![Dashboard](docs/dashboard.png) | ![Add Job](docs/add-job.png) | ![Match](docs/match.png) |

> [Add your screenshots to a `docs/` folder and keep the file names above.]

## 🧰 Tech Stack

- **Frontend:** [React + Vite + TypeScript]
- **Hosting:** AWS Amplify Hosting
- **Authentication:** Amplify Auth (Amazon Cognito)
- **Database and API:** Amplify Data (AWS AppSync + Amazon DynamoDB)
- **AI resume match:** [Amazon Bedrock model name]
- **Tooling:** AWS Agent Toolkit with the Amplify skill

## 🏗️ Architecture

```text
   User (browser)
        |
        v
 AWS Amplify Hosting  <--  React app
        |
        +--> Amplify Auth (Cognito)      : sign up / log in
        |
        +--> Amplify Data (AppSync + DynamoDB) : jobs and statuses
        |
        +--> [Bedrock / AI function]     : resume match score
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or later
- An AWS account
- Git

### Run it locally

```bash
# 1. Clone the repo
git clone https://github.com/[YOUR_GITHUB_USERNAME]/offertrail.git
cd offertrail

# 2. Install packages
npm install

# 3. Start your personal cloud sandbox (backend)
npx ampx sandbox

# 4. In a new terminal, start the app
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Environment and secrets
This project does **not** store any keys in the repo. Amplify creates the
backend config when you run the sandbox. Never commit `.env` files or AWS keys.

### Deploy
1. Push the code to GitHub.
2. In the AWS Amplify console, choose **Host web app** and connect this repo.
3. Amplify builds and gives you a public URL.

## 📁 Project Structure

```text
offertrail/
├── amplify/            # Backend: auth, data, and AI function
│   ├── auth/
│   ├── data/
│   └── backend.ts
├── src/                # Frontend code
│   ├── components/
│   ├── pages/
│   └── main.tsx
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

- [ ] Email reminders for follow-ups
- [ ] Import jobs from a link
- [ ] Interview notes for each application
- [ ] Share progress with a mentor

## 👤 Author

**Brahmanand Mathpati**
Final-year B.Tech CSE student
[LinkedIn](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334) · [Portfolio](https://brahmanand.mathpati.dev) · [GitHub](https://github.com/brahmanandmathpati)

---

<div align="center">Built for the AWS Builder Center "Amplify Your Ideas" hackathon.</div>

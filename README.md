<a href="https://piyush-singh.dev/">
  <img src="./assets/header.svg" width="100%" alt="Piyush Kumar Singh — Backends that hold up under load, and AI that ships." />
</a>

<p align="center">
  <a href="https://piyush-singh.dev/"><img src="https://img.shields.io/badge/Portfolio-piyush--singh.dev-ff3d7f?style=for-the-badge&labelColor=0e0e14" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/piyush-kumar-singh-702360287/"><img src="https://img.shields.io/badge/LinkedIn-Connect-ff5a1f?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0e0e14" alt="LinkedIn" /></a>
  <a href="mailto:121piyush466mits@gmail.com"><img src="https://img.shields.io/badge/Email-Say_hello-b44bff?style=for-the-badge&logo=gmail&logoColor=white&labelColor=0e0e14" alt="Email" /></a>
  <a href="https://leetcode.com/u/piyushsingh_07/"><img src="https://img.shields.io/badge/LeetCode-piyushsingh__07-ffa116?style=for-the-badge&logo=leetcode&logoColor=white&labelColor=0e0e14" alt="LeetCode" /></a>
</p>

<p align="center">
  <b>Résumé →</b>
  <a href="https://piyush-singh.dev/resumes/Piyush_Fullstack_Resume.pdf">Full-stack</a> ·
  <a href="https://piyush-singh.dev/resumes/Piyush_Backend_Resume.pdf">Backend</a> ·
  <a href="https://piyush-singh.dev/resumes/Piyush_AI_Developer_Resume.pdf">AI / LLM</a>
</p>

<br />

### Hey, I'm Piyush 👋

I'm a backend, full-stack and AI engineer. Right now I build production LLM tools at **Kommonify Ventures** while finishing my B.Tech at **MITS Gwalior**. I like race conditions, honest benchmarks, and software people quietly depend on: I profile before I optimise, and I write the regression test before I call it fixed.

|  |  |
|---|---|
| 🛠️ **Building** | The AI résumé builder on Kommon School's dashboard, live across partner colleges |
| 🔬 **Exploring** | Voice-first communication assessments · a CEFR English lab · Versant-style tests |
| 🎓 **Studying** | B.Tech IT (AI & Robotics), MITS Gwalior · 2023 – 2027 · CGPA 7.79 |
| 🎯 **Looking for** | SDE, backend and AI engineering roles for 2027 |

<img src="./assets/highlights.svg" width="100%" alt="AIR 254 in AINCAT 2026 · Amazon ML Summer School 2026 top 3,000 · GSSoC 2025 rank 32 of 3,414 · 630+ DSA problems" />

<br />

## Selected work

<a href="https://github.com/piyushkumar0707/MediQueue">
  <img src="./assets/mediqueue.svg" width="100%" alt="MediQueue: average query latency cut 93%, from 79.7 ms to 5.3 ms on 150K records" />
</a>

A healthcare platform for patients, doctors and admins: atomic appointment queueing, an AES-256-GCM encrypted medical-record vault, real-time Socket.io alerts, and PII-redacted LLaMA symptom triage.
**[Live demo](https://medi-queue-ten.vercel.app/)** · **[Code](https://github.com/piyushkumar0707/MediQueue)**

<details>
<summary><b>Engineering notes</b></summary>
<br />

- **Envelope encryption.** Every uploaded record gets its own data key, wrapped by a master key with AES-256-GCM. Record and file IDs are bound as authenticated data, so ciphertexts can't be swapped. Verified by round-trip and tamper-rejection tests.
- **Atomic queues and cron leases.** Per-doctor queue numbers come from atomic MongoDB updates: 1,000 out of 1,000 unique under concurrent load. Background jobs take Redis `SET NX EX` leases so they never run twice.
- **Query and auth performance.** Compound indexes cut average query latency by 93% (79.7 → 5.3 ms) across 150K synthetic records, with a 60 s Redis auth cache that falls back to MongoDB.
- **Safe LLM pipeline.** Symptoms and medical PDFs pass through regex PII redaction before reaching Groq LLaMA (3.1-8b / 4-scout multimodal), behind Redis quotas, audit logs and an 8 s timeout fallback.
- 12-module Node/Express backend · queued silent JWT refresh · opt-in TOTP MFA · 32+ CI tests (lint, Jest, integration, Playwright).

</details>

<br />

<a href="https://github.com/piyushkumar0707/sih-dashboard-test-1">
  <img src="./assets/travira.svg" width="100%" alt="Travira: throughput 2.2x (22 to 49 req/s), p95 latency down 47% (549 to 289 ms)" />
</a>

A tourist-safety platform that streams live location and panic alerts to officer dashboards, backed by a Random Forest risk-scoring service.
**[Live demo](https://travira-iota.vercel.app/)** · **[Code](https://github.com/piyushkumar0707/sih-dashboard-test-1)**

<details>
<summary><b>Engineering notes</b></summary>
<br />

- **A slow model that wasn't the model.** Profiling the 200-tree Random Forest FastAPI service in Docker showed thread-pool overhead from `n_jobs=-1` on single-row predictions. Switching to `n_jobs=1` raised throughput 2.2× (22 → 49 req/s) and cut p95 latency 47%, with identical outputs across 500 test inputs.
- **Race conditions, removed.** Concurrent location updates caused Mongoose `VersionError` 500s (69–79% of requests at 5 clients) and overwrote panic status. Replaced read-modify-write with atomic `findOneAndUpdate` pipelines using `$cond`, plus regression tests.
- **One security boundary across three services.** Node/Express and two FastAPI services share HS256 JWT verification, server-side RBAC (tourist, officer, admin) and ownership checks, covered by 41 CI tests.

</details>

<br />

<table>
<tr>
<td width="50%" valign="top">

**Tutor-AI** · streaming RAG tutor

Groq-powered tutoring with Server-Sent Events token streaming, RAG document retrieval, an adaptive-difficulty quiz engine and PDF assignment generation.

<sub>React · Express · MongoDB · Groq · SSE · RAG</sub>

**[Live](https://tutor-ai-nu.vercel.app/)** · **[Code](https://github.com/piyushkumar0707/TUTOR-AI)**

</td>
<td width="50%" valign="top">

**TaskFlow** · RBAC project and Kanban platform

Project and task management with Admin / Manager / Member roles, JWT sessions, clean route-controller-service layers and Kanban workflows.

<sub>React · Node.js · Express · MongoDB · JWT · Tailwind</sub>

**[Live](https://task-flow-two-liard.vercel.app/login)** · **[Code](https://github.com/piyushkumar0707/TaskFlow)**

</td>
</tr>
</table>

## Experience

**AI Development Trainee · Kommonify Ventures** <sub>Sept 2026 – present</sub><br />
Built the production AI résumé builder on Kommon School's dashboard (server and client): upload a résumé, get a polished full version plus a one-page A4 version. I designed the one-page pipeline: a lossless parser, a deterministic space planner, a single-call LLM writer that adds no new facts, and a client-side render-and-measure loop that fits the page in 3–4 passes.

**LLM Post-Training Intern · Ethara AI** <sub>Dec 2025 – Feb 2026</sub><br />
Evaluated 2,000+ STEM LLM responses against expert golden answers, diagnosed failure patterns (multi-step reasoning errors, factual drift, prompt misreads) and wrote structured correction justifications.

**Open Source Contributor · GirlScript Summer of Code** <sub>Aug – Nov 2025</sub><br />
Ranked **#32 of 3,414** (top 1%) with 48+ merged PRs across 10+ repos. Built the auth backend for a classroom platform: JWT, RBAC middleware and user profiles, replacing an insecure session-cookie approach.

## Toolkit

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express,fastapi,python,mongodb,redis,mysql,docker,githubactions&theme=dark" alt="Backend tools" /><br />
  <img src="https://skillicons.dev/icons?i=react,js,ts,tailwind,vite,sklearn,cpp,git,postman&theme=dark" alt="Frontend, ML and tools" />
</p>

**Also:** Socket.io · JWT & refresh rotation · RBAC · rate limiting · AES-256-GCM · TOTP MFA · LLM evaluation & post-training · prompt engineering · RAG & SSE streaming · Playwright · DSA · OOP · DBMS · OS · CN

## Activity

<img src="https://raw.githubusercontent.com/piyushkumar0707/piyushkumar0707/output/activity.svg" width="100%" alt="GitHub contributions over the last 12 months" />

<img src="https://raw.githubusercontent.com/piyushkumar0707/piyushkumar0707/output/snake.svg" width="100%" alt="Snake eating my contribution graph" />

## Recognition

| | |
|---|---|
| **Amazon ML Summer School 2026** | Shortlisted in the top 3,000 across India; completed the program |
| **AINCAT 2026** | All India Rank **254** |
| **Naukri Campus Young Turks 2025** | **98.55 percentile** among 500,000+ participants |
| **GSSoC 2025** | Rank **#32 / 3,414** (top 1%) · [certificate](./gssoc-certificate.png) |
| **CodeClash** | **81st** in DSA MasterMind (top 1.5%) · **190th** in CodeSprint Final, out of 6,999+ |
| **Problem solving** | 630+ problems: 280+ [LeetCode](https://leetcode.com/u/piyushsingh_07/) (100-day badge) · 200+ [GfG](https://www.geeksforgeeks.org/user/121piyushhcdy/) (176th in institute) · 150+ [Code360](https://www.naukri.com/code360/profile/piyushmits) · [Codolio](https://codolio.com/profile/piyush_07) |

<details>
<summary><b>Certifications</b></summary>
<br />

| Certification | Issuer | Date |
|---|---|---|
| [OCI 2025 Generative AI Professional](https://catalog-education.oracle.com/ords/certview/sharebadge?id=89A6B4FFD84462B69642F0742A7C82A3EE953B34AAF1A909240F9483426A2AF3) | Oracle | Oct 2025 |
| [OCI 2025 AI Foundations Associate](https://catalog-education.oracle.com/ords/certview/sharebadge?id=DDF1498F3C03E2F5E7390AC91CE0C39E26BA42BBC06B50A23C351B7DF88CACE1) | Oracle | Sep 2025 |
| Oracle Fusion AI Agent Studio Foundations | Oracle | Dec 2025 |
| OpenCV Bootcamp (100% grade) | OpenCV University | Jan 2026 |
| [Postman API Fundamentals Student Expert](https://badgr.com/public/assertions/NW1Y1z-lSkqoaSV0CYAXYg) | Postman | Sep 2025 |
| [GfG 160 Days of Problem Solving](https://media.geeksforgeeks.org/courses/certificates/13ab697fc9d09addbe68a46d0177a6b8.pdf) | GeeksforGeeks | May 2025 |

All certificates, with full-size images, are on [piyush-singh.dev](https://piyush-singh.dev/#certificates).

</details>

<br />

<p align="center">
  <b>Have a hard problem? Let's talk.</b><br />
  <a href="mailto:121piyush466mits@gmail.com">121piyush466mits@gmail.com</a> · <a href="https://piyush-singh.dev/">piyush-singh.dev</a>
</p>

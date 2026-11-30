# Akhil kr. Yadav — Portfolio

Personal portfolio for **Akhil kr. Yadav**, bringing together applied AI, data science, analytics, and full-stack work in a responsive editorial-style site.

> This repository contains the portfolio source. It has **not been deployed** and no domain or hosting settings have been changed.

## What the site includes

- A dark, minimal visual system with glass panels, editorial typography, bento-style project cards, subtle depth, and restrained motion.
- A responsive landing page with an animated portrait, introduction, work, experience, skills, learning, writing, and contact sections.
- Seven case studies with the problem, approach, role, technologies, outcomes, and known limitations for each project.
- Dedicated project and article pages, with project repository links and available VoxShield screenshots.
- GitHub, LinkedIn, Unstop, AWS Builder Center, Upwork, and Instagram links.
- Résumé download, accessible reduced-motion behavior, metadata, sitemap, robots file, and Person structured data.
- A meeting-request form for Google Meet, Microsoft Teams, Zoom, Slack, or another platform. It collects the requester's role, organization, purpose, details, preferred date/time/time zone, and optional reference link.
- A server-side email notification route using Resend. It only sends mail after valid Resend credentials and a verified sender address are configured.

## Project case studies

| Project | Problem explored | Current state |
| --- | --- | --- |
| [VoxShield AI](https://github.com/akhilkryadav55/AI-Voice-Detection-VoxShield) | Voice-clone impersonation in sensitive financial conversations | Hackathon prototype; no validated detection metrics or live financial integration are claimed |
| [LegacyLens](https://github.com/akhilkryadav55/LegacyLens_IBM_Dev_Day_Hackathon) | Understanding undocumented COBOL/RPG systems before changing them | IBM TechXchange 2026 hackathon prototype using three specialist analyses |
| [MarginLens](https://github.com/akhilkryadav55/MarginLens) | Connecting AI usage costs to customer revenue and gross margin | Local-first MVP with deterministic recommendations and seeded data |
| [TrustTap AI](https://github.com/akhilkryadav55/Trust-Tap-AI) | Helping people inspect suspicious messages, screenshots, and URLs | Offline-friendly PWA prototype; a low-risk result is not a safety guarantee |
| [RUDRA Adaptive Traffic](https://github.com/akhilkryadav55/Smart-Traffic-Managment) | Exploring adaptive signal timing under mixed traffic and emergencies | Simulation only; it does not control roadside signals |
| HPC Backdoor Detection | Exploring hardware-counter traces as a signal for anomalous inference | In development; summarized from the résumé because there is no public repository on the linked GitHub account |
| [ShadowFox Data Science Work](https://github.com/akhilkryadav55/ShadowFox_Internship) | Summarizing air-quality and cricket fielding datasets with analysis and charts | Internship task repository; source data files are not included, so original outputs are not reproducible from the repository alone |

Project leadership is presented based on Akhil's instruction. Case study content is written from the linked public repositories, résumé, internship certificate, and public LinkedIn details; limitations are stated where the available source does not substantiate a claim.

## Run locally

### Requirements

- Node.js 22 or later
- npm

Install the packages and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build and serve it locally with:

```bash
npm run build
npm run start
```

## Meeting request email setup

The form is available without credentials, but its API returns a clear setup message until email delivery is configured. To enable notifications:

1. Create a Resend account and verify a sender domain you control.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (using the verified domain), and `APPOINTMENT_TO_EMAIL`.
4. Keep `.env.local` private. Never commit real API keys.

For a hosted version, add these values as private environment variables in the hosting provider. Do not put keys in `NEXT_PUBLIC_*` variables. The form sends a meeting **request**; it does not create a calendar event or confirm availability.

## Repository layout

```text
app/                  Routes, metadata, styles, API route, sitemap and robots
components/           Header, project cards, social links, form, and motion helpers
data/                 Portfolio project and article content
public/images/        Portrait and project screenshots
public/               Downloadable résumé and static assets
```

## Public profiles

- [GitHub](https://github.com/akhilkryadav55)
- [LinkedIn](https://www.linkedin.com/in/akhil-kr-yadav-532062386)
- [Unstop](https://unstop.com/u/akhilyad34963)
- [AWS Builder Center](https://builder.aws.com/profile?tab=badges)
- [Upwork](https://www.upwork.com/nx/find-work/best-matches)
- [Instagram](https://www.instagram.com/akhilkryadav_55/)

The Upwork URL above is the link supplied for this portfolio; if Akhil has a public freelancer profile URL, replace it with that address.

## Ownership and deployment

The source is prepared for the `akhilkryadav55/Portfolio` GitHub repository. Deployment is intentionally deferred. Connecting a hosting provider, purchasing or configuring `akhilkumaryadav.com`, and requesting Google indexing are separate future steps. A custom domain must be owned and its DNS configured before it can point to a site; appearing in Google search results depends on crawling and indexing after the site is public.

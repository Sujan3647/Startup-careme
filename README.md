# Careme — Mental Health Platform

A modern mental health appointment booking platform built with **Next.js 14**, **Tailwind CSS**, and **Hygraph CMS**. Careme connects users with licensed therapists, enabling seamless session booking and personalized care plans.

---

## Features

- Browse and search therapists by category
- Book one-on-one or group therapy sessions
- View session plans and pricing
- Manage upcoming and past bookings
- Responsive design for mobile and desktop

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **CMS:** Hygraph (GraphQL)
- **Fonts:** Outfit, Caveat, Space Grotesk (Google Fonts)
- **UI Components:** Shadcn UI, Radix UI
- **Icons:** Lucide React

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file and add your Hygraph API endpoint:

```env
NEXT_PUBLIC_BACKEND_API_URL=your_hygraph_api_url
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
app/
  _components/     # Reusable UI components
  _services/       # API service layer (GlobalApi)
  _data/           # Static/mock data
  (route)/         # App routes (details, search, my-booking)
components/ui/     # Shadcn UI primitives
public/            # Static assets (banners, doctor images, logos)
```

## Deployment

Deploy instantly on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

© 2026 Careme. All rights reserved.

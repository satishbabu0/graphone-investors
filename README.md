# GraphOne Investor Discovery Platform

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38BDF8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/FramerMotion-Animations-000000?logo=framer)
![TanStack Start](https://img.shields.io/badge/TanStack-Start-FF4154)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel)
![License](https://img.shields.io/badge/License-MIT-green)

</p>

---

# Production-grade Investor Discovery Platform

A modern AI Investor Discovery platform inspired by the GraphOne ecosystem.

This project recreates a premium investor discovery experience where founders can discover venture capital firms, angel investors, startup ecosystems, investment themes, emerging investors, AI funding trends, and research reports through an elegant and responsive interface.

The application focuses on production-level frontend engineering practices including reusable architecture, component-driven development, smooth animations, responsive layouts, and scalable TypeScript code.

---

# Live Demo

### Production

https://graphone-investors-omega.vercel.app/

---

# GitHub Repository

https://github.com/satishbabu0/graphone-investors

---

# Author

## Kodi Satish Babu

B.Tech Computer Science Engineering

Lovely Professional University

Frontend Engineer | Full Stack Developer | AI Enthusiast

### GitHub

https://github.com/satishbabu0

### LinkedIn

https://www.linkedin.com/in/satish-kodi/

---

# Project Objective

The goal of this project is to build a production-quality frontend application that allows users to discover investors participating in the AI startup ecosystem.

The platform demonstrates modern frontend engineering practices through a clean architecture, reusable UI components, responsive layouts, smooth interactions, and realistic GraphOne-inspired investment data.

Rather than functioning as a simple landing page, the application is structured as a scalable frontend foundation capable of supporting future backend integrations, authentication, analytics, and graph-based investor discovery.

---

# Live Preview

Production Deployment

https://graphone-investors-omega.vercel.app/

---

# Tech Stack

## Frontend

- React 19
- TypeScript
- TanStack Start
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Recharts

---

## Development Tools

- Vite
- ESLint
- Prettier
- Git
- GitHub
- Vercel

---

# Features

## Fully Responsive Layout

Designed for

- Desktop
- Laptop
- Tablet
- Mobile

---

## Sticky Navigation

Includes

- GraphOne branding
- Navigation menu
- Login
- Sign Up
- Responsive mobile navigation
- Smooth scrolling
- Sticky behavior

---

## Hero Section

Includes

- Large headline
- Search interface
- Search chips
- Animated floating investor cards
- Gradient background
- Smooth Framer Motion animations

---

## Search Experience

The homepage includes

- Investor search bar
- Popular searches
- Search chips
- Interactive search field
- Hover animations

---

## Trending Investors

Premium investor cards displaying

- Investor name
- Investment stage
- Investment focus
- Categories
- CTA
- Hover glow
- Hover lift animation

---

## Investor Collections

Curated investor collections including

- AI Agents
- Indian AI
- Enterprise AI
- Healthcare AI
- Developer Tools
- OpenAI Alumni
- Operator Angels
- Top Seed Investors

---

## Browse by Investor Type

Interactive categories

- Seed Investors
- Series A
- Angel Investors
- Corporate Venture Funds
- Late Stage Investors
- Family Offices

---

## Most Active Investors

Displays

- Portfolio companies
- Investment statistics
- Categories
- Company highlights

---

## Investors Backing Winners

Highlights investment ecosystems behind

- OpenAI
- Anthropic
- Perplexity

---

## Capital Themes

Interactive theme cards

- AI Agents
- AI Coding
- AI Infrastructure
- Robotics
- Healthcare AI
- Vision AI
- Defense AI
- Developer Tools

---

## Emerging Investors

Modern investor cards showcasing

- Theory Ventures
- Conviction
- Radical Ventures
- NFDG
- South Park Commons

---

## Investor Research

Research cards displaying

- Cover image
- Reading time
- Category
- Publication
- Hover animations

---

## Capital Graph Banner

Interactive banner visualizing

Investor

↓

Founder

↓

Company

↓

Funding Round

↓

Product

---

## Footer

Includes

- Company
- Platform
- Resources
- Newsletter
- Social links
- Copyright
- ---

# Project Architecture

The application follows a component-driven architecture focused on scalability, maintainability, and code reusability.

```
                               User
                                 │
                                 ▼
                    TanStack Start Application
                                 │
      ┌──────────────────────────┼──────────────────────────┐
      │                          │                          │
      ▼                          ▼                          ▼
 Navigation                 Route Layer               Shared Layout
      │                          │                          │
      └──────────────┬───────────┴──────────────┬───────────┘
                     ▼                          ▼
              Page Components          Reusable UI Components
                     │                          │
                     ▼                          ▼
            Business Components       Shared Utilities & Hooks
                     │                          │
                     └──────────────┬───────────┘
                                    ▼
                              Mock Data Layer
                                    │
                                    ▼
                            Presentation Layer
```

The architecture separates UI, data, reusable components, and utilities, making the project easy to extend with backend APIs in the future.

---

# Folder Structure

```
graphone-investors/

├── src/
│
├── components/
│   │
│   ├── graphone/
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   ├── SearchBar.tsx
│   │   ├── InvestorCard.tsx
│   │   ├── CollectionCard.tsx
│   │   ├── SectionHeader.tsx
│   │   │
│   │   └── sections/
│   │       ├── TrendingInvestors.tsx
│   │       ├── InvestorCollections.tsx
│   │       ├── BrowseByType.tsx
│   │       ├── MostActiveInvestors.tsx
│   │       ├── BackedWinners.tsx
│   │       ├── CapitalThemes.tsx
│   │       ├── EmergingInvestors.tsx
│   │       ├── InvestorResearch.tsx
│   │       └── CapitalGraphBanner.tsx
│   │
│   └── ui/
│       ├── Button
│       ├── Card
│       ├── Badge
│       ├── Dialog
│       ├── Table
│       ├── Carousel
│       ├── Tooltip
│       ├── Skeleton
│       └── Other reusable UI components
│
├── data/
│   └── investors.ts
│
├── hooks/
│
├── lib/
│
├── routes/
│
├── types/
│
├── styles.css
│
├── package.json
│
└── vite.config.ts
```

---

# Design Philosophy

The interface was designed around five core principles.

## 1. Simplicity

Clean layout

Clear hierarchy

Minimal distractions

Easy navigation

---

## 2. Reusability

Every UI element was built as a reusable React component.

Examples include

- Investor Card
- Collection Card
- Search Bar
- Navbar
- Footer
- Section Header

This minimizes duplicate code while improving maintainability.

---

## 3. Scalability

The project structure allows future integration with

- REST APIs

- GraphQL

- Authentication

- Database

- Search Engine

- Analytics

without requiring major structural changes.

---

## 4. Performance

The interface emphasizes

- Fast rendering

- Lightweight animations

- Efficient component updates

- Responsive layouts

- Optimized UI composition

---

## 5. User Experience

The application prioritizes

- Smooth interactions

- Hover feedback

- Consistent spacing

- Accessible navigation

- Modern visual hierarchy

---

# Component Architecture

Each page is assembled using reusable components.

```
App

│

├── Navbar

├── Hero

│      ├── SearchBar

│      └── Floating Investor Cards

│

├── Trending Investors

│      └── Investor Card

│

├── Investor Collections

│      └── Collection Card

│

├── Browse By Type

│

├── Most Active Investors

│

├── Investors Backing Winners

│

├── Capital Themes

│

├── Emerging Investors

│

├── Investor Research

│

├── Capital Graph Banner

│

└── Footer
```

---

# Reusable Components

The project uses reusable UI components to reduce duplication and improve consistency.

Major reusable components include

- Navbar

- Hero

- Search Bar

- Investor Card

- Collection Card

- Section Header

- Footer

- Button

- Badge

- Card

- Tooltip

- Carousel

- Skeleton

These components can be reused across additional GraphOne pages in future development.

---

# TypeScript

The project follows strict TypeScript practices.

Features include

- Strong typing

- Shared interfaces

- Reusable models

- Clean props

- Improved IntelliSense

- Better maintainability

---

# Styling

Styling is implemented using Tailwind CSS v4.

Advantages include

- Utility-first styling

- Consistent spacing

- Responsive design

- Easy maintenance

- Small CSS footprint

---

# Icons

Icons are provided by Lucide React.

Used for

- Navigation

- Search

- Buttons

- Cards

- Categories

- Interactive elements

---

# Charts

Recharts is included for future analytics and dashboard visualization support.

The architecture allows adding

- Funding charts

- Investor distribution

- Portfolio analysis

- Startup growth charts

with minimal changes.

---

# Mock Data

The application currently uses structured mock data.

This approach enables frontend development independent of backend services.

The mock data models include

- Investors

- Categories

- Collections

- Investment themes

- Portfolio companies

- Research content

Future backend integration can replace these static datasets with live API responses without changing the UI layer.
---

# Responsive Design Strategy

The application follows a **mobile-first responsive design** philosophy to provide a consistent user experience across different screen sizes.

Supported breakpoints include:

- Desktop (1920px+)
- Large Desktop (1600px)
- Laptop (1440px)
- Notebook (1366px)
- Tablet
- iPad
- Mobile Devices

Responsive improvements include:

- Flexible Grid Layouts
- Adaptive Typography
- Responsive Navigation
- Responsive Cards
- Mobile Drawer Menu
- Flexible Search Layout
- Optimized White Space
- Touch-Friendly Buttons

---

# Animation Strategy

Animations were implemented using **Framer Motion** to create a modern and engaging user experience while maintaining excellent performance.

Implemented animations include:

### Page Animations

- Smooth Fade In
- Section Reveal
- Scroll-based Animation

### Hover Animations

- Card Lift
- Glow Effect
- Shadow Transition
- Button Hover
- Icon Rotation

### Hero Section

- Floating Investor Cards
- Animated Background Gradients
- Smooth Search Bar Transition

### Interactive Components

- Collection Card Hover
- Investor Card Hover
- Theme Card Animation
- CTA Button Animation

The animation system focuses on subtle interactions rather than excessive motion, improving usability while maintaining a premium feel.

---

# Performance Optimizations

Performance was considered throughout development.

Implemented optimizations include:

- Component Reusability
- Lightweight Rendering
- Efficient React Components
- Optimized Tailwind CSS
- Minimal DOM Updates
- Lazy Component Organization
- Strict TypeScript
- Small Bundle Structure
- Responsive Images
- Efficient UI Composition

Future improvements can include:

- Route Splitting
- Lazy Loading
- Suspense Boundaries
- Image Optimization
- Virtualized Lists

---

# Accessibility

The application is designed with accessibility in mind.

Current accessibility considerations include:

- Semantic HTML
- Keyboard Accessible Navigation
- Readable Typography
- Consistent Color Contrast
- Responsive Touch Targets
- Focus States
- Logical Layout Structure

Future improvements:

- Screen Reader Optimization
- ARIA Labels
- Skip Navigation Links
- Keyboard Shortcuts
- Accessibility Testing

---

# User Experience

The overall user experience focuses on:

- Fast Navigation
- Clean Information Hierarchy
- Modern Visual Design
- Interactive Feedback
- Consistent Spacing
- Easy Discoverability
- Responsive Interface
- Professional UI Components

Every section was designed to guide users naturally through the investor discovery process.

---

# Development Workflow

The project was developed using a structured frontend workflow.

### Phase 1

Project Foundation

- Project setup
- Routing
- Folder structure
- TypeScript configuration

---

### Phase 2

Reusable Components

Created reusable components including:

- Navbar
- Footer
- SearchBar
- InvestorCard
- CollectionCard
- SectionHeader

---

### Phase 3

Homepage Sections

Implemented:

- Hero
- Trending Investors
- Investor Collections
- Browse by Investor Type
- Most Active Investors
- Investors Backing Winners
- Capital Themes
- Emerging Investors
- Investor Research
- Capital Graph Banner

---

### Phase 4

Responsive Improvements

Improved:

- Desktop Layout
- Tablet Layout
- Mobile Layout
- Navigation
- Cards
- Typography

---

### Phase 5

Animation Polish

Added:

- Hover Animations
- Scroll Animations
- Card Interactions
- Floating Cards
- Motion Effects

---

### Phase 6

Final QA

Reviewed:

- Layout
- Responsive Design
- Component Structure
- Code Organization
- TypeScript
- Overall User Experience

---

# Installation

Clone the repository

```bash
git clone https://github.com/satishbabu0/graphone-investors.git
```

Navigate to the project

```bash
cd graphone-investors
```

Install dependencies

Using npm

```bash
npm install
```

or using Bun

```bash
bun install
```

Start Development Server

```bash
npm run dev
```

or

```bash
bun dev
```

The application will start at:

```
http://localhost:8081/
```

---

# Project Structure Summary

```
Application

│

├── Navigation

├── Hero

├── Search

├── Trending Investors

├── Investor Collections

├── Browse By Type

├── Most Active Investors

├── Investors Backing Winners

├── Capital Themes

├── Emerging Investors

├── Investor Research

├── Capital Graph Banner

└── Footer
```

---

# Deployment

Production Deployment

### Vercel

https://graphone-investors-omega.vercel.app/

Deployment Workflow

```
Local Development

↓

GitHub

↓

Vercel

↓

Production
```

Every push to the GitHub repository can be deployed through Vercel for production hosting.

---

# Code Quality

The project follows modern frontend engineering practices.

Highlights include:

- Strict TypeScript
- Component Reusability
- Modular Architecture
- Clean Folder Structure
- Consistent Naming
- Responsive Design
- Maintainable Codebase
- Scalable UI Components
- Separation of Concerns
- Modern Development Practices

---

# Challenges Faced

Some challenges encountered during development included:

- Building a responsive layout that closely matches the GraphOne reference design.
- Organizing the project into reusable components while maintaining clean code.
- Designing premium hover animations without impacting performance.
- Maintaining consistent spacing and visual hierarchy across all sections.
- Balancing responsiveness and pixel-perfect design across desktop and mobile layouts.

These challenges were addressed through iterative refinement, reusable component design, and careful attention to layout consistency.
---

# What I'd Build with 2 More Days

If I had two additional days to continue development, I would focus on transforming the current frontend into a fully interactive AI startup intelligence platform.

## Day 1 – Backend Integration

### Live API Integration

Replace static mock data with real backend APIs.

Integrate:

- Investors API
- Companies API
- Products API
- Search API
- Trending API

---

### Authentication

Implement

- User Authentication
- Google Login
- GitHub Login
- Saved Investors
- Saved Collections

---

### Advanced Search

Build intelligent search with

- Live Suggestions
- Category Filters
- Company Search
- Investor Search
- Founder Search
- AI Product Search

---

### Investor Profiles

Create dedicated investor profile pages including

- Biography
- Portfolio Companies
- Recent Investments
- Investment Thesis
- Co-Investors
- Investment Timeline

---

### Company Profiles

Detailed startup pages featuring

- Funding History
- Founders
- Investors
- Products
- News Timeline
- Similar Companies

---

# Day 2 – AI & Product Intelligence

### Graph Visualization

Develop an interactive ecosystem graph connecting

Investor

↓

Founder

↓

Startup

↓

Funding Round

↓

Product

using a graph visualization library.

---

### Personalized Dashboard

Allow users to

- Save Investors
- Follow Companies
- Track Funding Activity
- Monitor Trending Startups
- Build Watchlists

---

### AI Recommendations

Provide intelligent recommendations such as

- Similar Investors
- Related Companies
- Suggested Investment Themes
- Trending Technologies
- Personalized Discovery

---

### Analytics Dashboard

Interactive charts including

- Funding Distribution
- Industry Breakdown
- Investment Velocity
- Portfolio Allocation
- Investor Activity
- AI Sector Trends

---

### Dark Mode

Add a fully responsive dark mode using a theme provider.

---

### Notifications

Implement

- Funding Alerts
- Investor Updates
- New Company Notifications
- Research Updates

---

# Lessons Learned

This project significantly improved my understanding of modern frontend engineering.

Key learnings include

- Designing reusable React components
- Organizing scalable frontend architecture
- Building responsive layouts
- Managing TypeScript interfaces
- Structuring larger React applications
- Creating consistent design systems
- Implementing smooth UI animations
- Maintaining clean project organization
- Deploying production-ready frontend applications

---

# Future Roadmap

Future versions of the platform may include

## Authentication

- JWT Authentication
- OAuth
- User Profiles

---

## Backend

- REST API Integration
- GraphQL
- PostgreSQL
- Supabase

---

## AI Features

- AI Startup Recommendations
- AI Investor Matching
- Semantic Search
- RAG-based Company Discovery

---

## Data Intelligence

- Live Funding Data
- Startup News
- Market Insights
- AI Product Tracking

---

## User Features

- Saved Collections
- Favorites
- Personalized Dashboard
- Notes
- Activity Feed

---

## Performance

- Lazy Loading
- Route Splitting
- Image Optimization
- CDN Assets
- Server-side Rendering
- Progressive Enhancement

---

# Development Principles

Throughout this project I focused on the following engineering principles.

- Clean Code
- Reusable Components
- Type Safety
- Responsive Design
- Accessibility
- Maintainability
- Performance
- Component Composition
- Separation of Concerns
- Consistent UI Patterns

---

# Repository Information

## Repository

https://github.com/satishbabu0/graphone-investors

---

## Live Demo

https://graphone-investors-omega.vercel.app/

---

## Author

### Kodi Satish Babu

Frontend Developer

B.Tech Computer Science Engineering

Lovely Professional University

---

## Connect With Me

### GitHub

https://github.com/satishbabu0

### LinkedIn

https://www.linkedin.com/in/satish-kodi/

---

# Acknowledgements

This project was developed as part of the GraphOne Engineering Trial.

It demonstrates frontend engineering skills including component architecture, responsive design, animation, reusable UI development, and production-oriented project organization.

The project focuses on delivering a clean, scalable, and user-friendly interface inspired by modern AI startup intelligence platforms.

---

# License

MIT License

Copyright (c) 2026 Kodi Satish Babu

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.

---

# Thank You

Thank you for taking the time to review this project.

I hope this implementation demonstrates my passion for frontend engineering, attention to detail, and commitment to building scalable, production-quality web applications.

If you have any questions or feedback, please feel free to connect with me through LinkedIn or GitHub.

---

<p align="center">

⭐ If you found this project interesting, please consider giving it a star on GitHub.

Made with ❤️ by **Kodi Satish Babu**

</p>

# ✦ Luminary — Premium Dark Mode Blogging Platform

A beautifully crafted, full-stack-ready React blogging platform with dark mode, 3D UI aesthetics, and a premium design system.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start

# 3. Open in browser
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
luminary/
├── public/
│   └── index.html              # HTML entry point (fonts loaded here)
├── src/
│   ├── App.js                  # Root app + client-side router
│   ├── index.js                # React DOM entry
│   ├── styles/
│   │   └── global.css          # CSS variables, resets, shared utilities
│   ├── components/
│   │   ├── NavBar.jsx           # Fixed top navigation
│   │   ├── NavBar.css
│   │   ├── BlogCard.jsx         # Reusable blog post card
│   │   └── BlogCard.css
│   ├── pages/
│   │   ├── LandingPage.jsx      # Hero, trending, CTA
│   │   ├── LandingPage.css
│   │   ├── FeedPage.jsx         # Infinite feed, search, sidebar
│   │   ├── FeedPage.css
│   │   ├── PostPage.jsx         # Full article reader + comments
│   │   ├── PostPage.css
│   │   ├── WritePage.jsx        # Rich text editor + AI panel
│   │   ├── WritePage.css
│   │   ├── DashboardPage.jsx    # Profile card + tabs
│   │   ├── DashboardPage.css
│   │   ├── NotificationsPage.jsx
│   │   ├── NotificationsPage.css
│   │   ├── AnalyticsPage.jsx    # Charts + stats
│   │   ├── AnalyticsPage.css
│   │   ├── AuthPage.jsx         # Login / Signup
│   │   └── AuthPage.css
│   └── data/
│       └── posts.js             # Mock data (posts, authors, notifications)
└── package.json
```

---

## 🎨 Design System

### Color Palette

| Token               | Value           | Usage                    |
|---------------------|-----------------|--------------------------|
| `--bg-void`         | `#080810`       | Page background          |
| `--bg-card`         | `#171726`       | Cards, panels            |
| `--bg-elevated`     | `#1E1E30`       | Hover states, inputs     |
| `--accent-purple`   | `#8B5CF6`       | Primary accent           |
| `--accent-blue`     | `#3B82F6`       | Secondary accent         |
| `--accent-pink`     | `#EC4899`       | Likes, highlights        |
| `--accent-cyan`     | `#06B6D4`       | Tags, badges             |

### Typography

| Role      | Font          | Weights       |
|-----------|---------------|---------------|
| Headings  | Poppins       | 700, 800      |
| Body      | Inter         | 400, 500      |
| UI Labels | Space Grotesk | 500, 600      |

---

## 🗺️ Pages & Navigation

| Route Key         | Page              | Description                          |
|-------------------|-------------------|--------------------------------------|
| `landing`         | Landing Page      | Hero, trending posts, CTA            |
| `feed`            | Home Feed         | Search, filters, sidebar             |
| `post`            | Blog Post         | Reader view, comments, actions       |
| `write`           | Write / Edit      | Editor, AI assist, preview           |
| `dashboard`       | User Dashboard    | Profile, tabs, activity              |
| `notifications`   | Notifications     | Activity feed                        |
| `analytics`       | Analytics         | Charts, stats, top posts             |
| `auth`            | Auth              | Login / Signup glassmorphism card    |

Navigation is handled client-side via `useState` in `App.js`.

---

## ✨ Key Features

- **3D Floating Hero Cards** — CSS 3D transforms + keyframe animations
- **Glassmorphism Auth** — Backdrop blur, layered shadows
- **Live Like / Bookmark** — Stateful interactions per card
- **Comment System** — Add comments, nested display
- **AI Assist Panel** — Title suggestions, word count, publish settings
- **Preview Mode** — Toggle between edit and preview in the editor
- **Bar Chart** — Pure CSS analytics chart with hover tooltips
- **Follow / Unfollow** — Stateful author follow buttons
- **Search & Filter** — Live search + tag filtering in the feed
- **Editable Profile Bio** — Inline edit with save

---

## 🔌 Connecting a Backend

The app uses mock data from `src/data/posts.js`. To connect a real backend:

1. Replace `posts.js` exports with API calls using `fetch` or `axios`
2. Add `useEffect` hooks in each page to load data on mount
3. Suggested stack: **Node.js + Express + PostgreSQL** or **Supabase**

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-scripts": "5.0.1"
}
```

Zero third-party UI libraries — everything is custom-built.

---

## 📱 Responsive Breakpoints

- **Desktop**: Full two-column layout, sidebar visible
- **Mobile (< 900px)**: Single column, sidebar hidden, simplified nav

---

Built with ❤️ using React + pure CSS.

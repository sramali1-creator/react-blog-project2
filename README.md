# React Blog App – Project 2 (Login Feature & Landing Page)

A React blog built with Vite and React Router that pulls posts, authors and comments from the JSONPlaceholder API, now with a login system managed by `useContext`.

**Live app:** https://rkreact-blog-project2.vercel.app/
## Demo accounts
| Username | Password |
|---|---|
| `rk` | `password123` |
| `demo` | `demo123` |

## What's new in Project 2
- **Auth context** (`src/context/AuthContext.jsx`): `AuthProvider` + `useAuth()` hook expose `user`, `isAuthenticated`, `login()` and `logout()` to the whole app. The logged-in user is saved to `localStorage`, so the session survives refreshes.
- **Login page** (`/login`): username + password form with validation (required fields, username format, 6+ character password, show/hide password, invalid-credentials error). On success the user is redirected to the blog posts page (or back to the page they came from).
- **Protected route** (`/profile`): wrapped in `ProtectedRoute`; logged-out visitors are sent to `/login`.
- **Navbar**: shows **Login** when logged out, and the username + **Logout** when logged in. Collapses into a menu on mobile.
- **Comments**: the comment box only appears for logged-in users; logged-out users see a "log in to comment" message. The comment's name comes from the logged-in user's username automatically.
- **Landing page** (`/`): hero with welcome message, "Explore Blog" and "Login" call-to-action buttons, features, how-it-works steps, and a CTA band. Fully responsive.
- **Styling**: plain CSS (`src/index.css`, `src/app.css`).

## Run it
```bash
npm install
npm run dev
```

## Deploy
Vercel: import the GitHub repo (framework preset **Vite**). `vercel.json` rewrites all routes to `index.html` so refreshing on `/posts/1` works. Netlify uses `public/_redirects`.

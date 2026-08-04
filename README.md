# 🏡 Wanderlust

Wanderlust is a full-stack travel-listings web application inspired by Airbnb. Users can browse, search, and filter stays by category, sign up/log in, create their own listings with image uploads, and leave ratings and reviews on other listings.

Built with **Node.js, Express, MongoDB (Mongoose), and EJS**, with authentication via Passport, image hosting via Cloudinary, and server-side validation via Joi.

## ✨ Features

- 🔐 **Authentication & authorization** — signup/login/logout with Passport (`passport-local`), hashed credentials via `passport-local-mongoose`, session persistence in MongoDB (`connect-mongo`)
- 🏠 **Listings CRUD** — create, view, edit, and delete travel listings (owner-only edit/delete, enforced server-side)
- 🖼️ **Image uploads** — listing photos uploaded directly to Cloudinary via Multer
- ⭐ **Reviews & ratings** — logged-in users can leave a rating (1–5) and comment on a listing; only the review's author can delete it
- 🔎 **Search & category filters** — search listings by title, or filter by category (trending, rooms, mountains, camping, etc.)
- ✅ **Server-side validation** — all listing/review input validated with Joi before hitting the database
- 🛡️ **Flash messages** — success/error feedback across redirects
- 🌐 **Production-ready hardening**:
  - `helmet` for secure HTTP headers
  - `express-mongo-sanitize` to prevent NoSQL injection via query/body
  - `express-rate-limit` on `/login` and `/signup` to slow down brute-force attempts
  - `compression` for gzip responses
  - Secure, `httpOnly`, `sameSite` session cookies (with `secure: true` automatically in production)
  - `trust proxy` enabled in production for correct cookie behavior behind Render/Railway/Heroku-style reverse proxies
  - `/health` endpoint for uptime checks
  - Fail-fast startup if required environment variables are missing
  - Graceful shutdown on `SIGINT`/`SIGTERM` (closes the HTTP server and DB connection cleanly)

## 🧰 Tech Stack

| Layer          | Tech |
|----------------|------|
| Runtime        | Node.js |
| Framework      | Express 5 |
| Database       | MongoDB Atlas + Mongoose |
| Views          | EJS + `ejs-mate` layouts |
| Auth           | Passport, passport-local, passport-local-mongoose |
| Sessions       | express-session + connect-mongo |
| File storage   | Cloudinary + Multer |
| Validation     | Joi |
| Security       | Helmet, express-mongo-sanitize, express-rate-limit |

## 📁 Project Structure

```
majorproject/
├── app.js                 # App entry point — middleware, sessions, routes, error handling
├── cloudConfig.js         # Cloudinary + Multer storage configuration
├── schema.js              # Joi validation schemas
├── middleware.js          # Auth guards, ownership checks, validation middleware
├── controllers/           # Route handler logic
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── models/                # Mongoose schemas
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── routes/                # Express routers
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/
│   ├── ExpressError.js    # Custom error class
│   └── wrapAsync.js       # Async route error wrapper
├── views/                 # EJS templates
├── public/                # Static CSS/JS
├── init/                  # Sample data + one-off DB seeding script
└── .env.example           # Template for required environment variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js (see `engines.node` in `package.json`)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or any MongoDB connection string)
- A [Cloudinary](https://cloudinary.com/) account (free tier is enough)

### Installation

```bash
git clone https://github.com/Shruti2709/<your-repo-name>.git
cd majorproject
npm install
```

### Environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable            | Description                                              |
|---------------------|-----------------------------------------------------------|
| `ATLASDB_URL`       | MongoDB connection string                                  |
| `SECRET`            | Long random string used to sign sessions/cookies           |
| `CLOUD_NAME`        | Cloudinary cloud name                                       |
| `CLOUD_API_KEY`     | Cloudinary API key                                          |
| `CLOUD_API_SECRET`  | Cloudinary API secret                                        |
| `NODE_ENV`          | `development` locally, `production` when deployed          |
| `PORT`              | Port to run the server on (defaults to `8080`)              |

The app will refuse to start with a clear error message if any required variable is missing — this is intentional, to avoid silent failures in production.

### (Optional) Seed sample data

```bash
npm run data:init
```

### Run locally

```bash
npm run dev     # nodemon, auto-restarts on file changes
# or
npm start        # plain node
```

Visit `http://localhost:8080`.

## ☁️ Deployment

This app is stateless (sessions live in MongoDB, images live in Cloudinary), so it deploys cleanly to any Node host — Render, Railway, Fly.io, etc.

1. Push your code to GitHub (make sure `.env` is **not** committed — it's already in `.gitignore`).
2. Create a new Web Service on your host of choice, pointing at the repo.
3. Set the build command to `npm install` and the start command to `npm start`.
4. Add the environment variables listed above in the host's dashboard (do **not** set `PORT` if the host assigns it automatically — the app already respects `process.env.PORT`).
5. Set `NODE_ENV=production` so secure cookies and `trust proxy` are enabled correctly.
6. Once deployed, check `<your-url>/health` — it should return `{"status":"ok","dbState":1}`.

## 🗺️ Route Overview

| Method | Route                          | Description                       | Auth required |
|--------|---------------------------------|------------------------------------|----------------|
| GET    | `/listings`                     | Browse/search/filter listings      | No |
| GET    | `/listings/new`                 | Form to create a listing           | Yes |
| POST   | `/listings`                     | Create a listing                   | Yes |
| GET    | `/listings/:id`                 | View a single listing              | No |
| GET    | `/listings/:id/edit`            | Form to edit a listing             | Yes (owner) |
| PUT    | `/listings/:id`                 | Update a listing                   | Yes (owner) |
| DELETE | `/listings/:id`                 | Delete a listing                   | Yes (owner) |
| POST   | `/listings/:id/reviews`         | Add a review                       | Yes |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review                  | Yes (author) |
| GET/POST | `/signup`                      | Register a new account             | No |
| GET/POST | `/login`                       | Log in                             | No |
| GET    | `/logout`                       | Log out                            | Yes |
| GET    | `/health`                       | Health check                       | No |

## 🔮 Possible Future Improvements

- Pagination on the listings index for large datasets
- Wishlist/favorites for logged-in users
- Map view for listing locations
- Automated tests (Jest/Supertest) and CI pipeline
- Tighten the Content-Security-Policy instead of disabling it (currently disabled because views load Bootstrap/Font Awesome from public CDNs)

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

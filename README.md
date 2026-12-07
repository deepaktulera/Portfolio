# Deepak Singh — Full Stack MERN Developer Portfolio (MongoDB-Backed)

A full-stack personal developer portfolio built with **React.js (Vite + Tailwind CSS)** on the frontend and **Node.js, Express.js, MongoDB, Mongoose, JWT, and Google Gemini API** on the backend.

All portfolio data—including **Personal Info, Hero & About, Technical Skills, Work Experience, Education, Certifications, and all 6 Projects**—is stored directly in **MongoDB** and managed via REST APIs and the JWT-protected Admin CMS (`/admin`).

## MongoDB Collections & Seeding

- **`portfolios` collection (`Portfolio.model.js`)**: Stores `personalInfo`, `skillCategories`, `experiences`, `educationList`, and `certifications`.
- **`projects` collection (`Project.model.js`)**: Stores all portfolio projects (`title`, `category`, `statusBadge`, `description`, `tags`, `features`, `plannedFeatures`, `githubLink`, `liveLink`, `featured`, `order`).
- **`messages` collection (`Message.model.js`)**: Stores contact form submissions.
- **`users` collection (`User.model.js`)**: Stores hashed admin credentials.

### Automatic & CLI Seeding
- **Automatic startup seeding**: When the backend starts (`npm run dev` or `npm start`), `ensurePortfolioSeeded()` automatically inserts your profile data and all 6 projects into MongoDB if those collections are empty.
- **Manual CLI seeding**:
  ```bash
  cd backend
  npm run seed        # Seeds MongoDB if collections are empty
  npm run seed:reset  # Syncs/restores default profile sections and core projects in MongoDB
  ```

## Local Setup & Running Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI, SECRET_KEY, and GEMINI_API_KEY
npm run dev
```
The backend runs on `http://localhost:5000` by default and automatically populates MongoDB on first launch.

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Ensure VITE_API_URL=http://localhost:5000
npm run dev
```
The frontend runs on `http://localhost:5173`.

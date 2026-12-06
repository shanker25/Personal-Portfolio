# Shanker — Personal Portfolio Website

A modern, responsive, frontend-only developer portfolio built with React, Vite, Tailwind CSS, and Lucide React icons.

<img width="1917" height="1151" alt="Screenshot 2026-12-06 184937" src="https://github.com/user-attachments/assets/e9884b19-e72e-4ecf-8368-b0d54d16c79e" />


## Tech Stack

- **Framework:** React.js
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** JavaScript (ES Modules)

## Project Structure

```text
PPW/
├── public/
│   └── assets/               # Optional static assets (e.g., profile photo)
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Home.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js  # Centralized portfolio content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Create a production build**

   ```bash
   npm run build
   ```

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## Updating Portfolio Content

All personal details, skills, projects, education, achievements, certifications, and social links are stored in `src/data/portfolioData.js`:

- **Profile Photo:** Place an image inside `public/assets/` and set `personal.profileImage` (e.g., `"/assets/profile.jpg"`). Leave it empty to display the monogram badge.
- **Project Links:** Add `githubUrl` and `liveUrl` values in `projects` when ready.
- **Professional Profiles:** Add your LinkedIn, GitHub, and LeetCode URLs in `socialLinks`.

# Satyam Maurya | Portfolio

A personal portfolio website showcasing my projects, skills, experience, and coding profiles, built with Next.js and Supabase.

🌐 **Live site:** [satyam-portfolio-olive.vercel.app](https://satyam-portfolio-olive.vercel.app)

![Home](./public/home.png)
![Skills](./public/skills.png)
![Projects](./public/project.png)

## Features

- Responsive, dark-themed design that works on desktop and mobile
- Sections for Home, About, Skills, Experience, Projects, Coding Profiles, and Contact
- Downloadable resume
- Supabase backend for dynamic data [and admin login, if applicable]
- SEO metadata and Open Graph preview for clean link sharing
- Deployed on Vercel

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | [TypeScript] |
| Styling | [Tailwind CSS] |
| Backend / Database | Supabase |
| Hosting | Vercel |

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A Supabase project

### Installation

```bash
git clone https://github.com/SatyamMaurya7/satyam-portfolio.git
cd satyam-portfolio
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
NEXT_PUBLIC_ADMIN_EMAIL=your_admin_email
ADMIN_EMAIL=your_admin_email
```

Never commit `.env.local`. It is already ignored by Git.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
├── app/          # Routes, layouts, and pages
├── components/   # Reusable UI components
├── public/       # Static assets (images, resume)
└── ...
```

[Adjust to match your real folders.]

## Deployment

The site is deployed on [Vercel](https://vercel.com). Pushes to `main` trigger a production deployment.

To deploy manually with the Vercel CLI:

```bash
vercel --prod
```

Add the same four environment variables under **Project Settings → Environment Variables** in Vercel.

## Contact

- Portfolio: [satyam-portfolio-olive.vercel.app](https://satyam-portfolio-olive.vercel.app)
- GitHub: [@SatyamMaurya7](https://github.com/SatyamMaurya7)
- LinkedIn: [satyam-maurya](https://www.linkedin.com/in/satyam-maurya-643b48258/)
- Email: [mauryasatyam451@gmail.com](mailto:mauryasatyam451@gmail.com)

## License

[MIT / All rights reserved. Choose one or remove this section.]
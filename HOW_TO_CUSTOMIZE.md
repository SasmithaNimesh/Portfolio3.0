# 🛠️ How to Customize Your Portfolio

This website is engineered with a **Single Source of Truth** architecture. You do not need to touch complex React animation code or CSS styles to change names, titles, projects, or text.

All your content is located in two simple configuration files:

---

## 📍 1. Main Profile, Names & Copy
👉 **File:** [`src/data/siteConfig.ts`](file:///./src/data/siteConfig.ts)

Open this file to customize:

| Field | Description | Example |
| :--- | :--- | :--- |
| `name` | Your primary display name | `'SASMITHA NIMESH'` |
| `formalName` | Full official / academic name | `'R.M. SASMITHA NIMESH'` |
| `initials` | 2-letter monogram for index badges | `'SN'` |
| `role` | Your professional role & headline | `'AI ENGINEER & FULL-STACK DEVELOPER'` |
| `distinction` | Academic degree / honors | `'BSc (Hons) Computer Science (AI) • Undergraduate'` |
| `brandName` | Logo text shown in Navbar and Footer | `'sasmitha'` |
| `heroImage` | Photo in the top hero frame | `'/assets/hero_adam_enhanced.jpg'` |
| `resumeUrl` | Direct link to your CV / Resume PDF | `'https://sasmithanimesh.github.io/New-Portfolio/assets/resume.pdf'` |
| `email` | Contact email address | `'rmsasmithanimesh@gmail.com'` |
| `socials` | LinkedIn, GitHub, Live Portfolio links | Array of `{ label, url, handle }` |
| `heroTypography` | 3 giant floating syllables in the hero | `{ part1: 'SAS', part2: 'MI', part3: 'THA' }` |
| `heroPhases` | 4 columns across top of hero | `RESEARCH`, `ARCHITECT`, `PROTOTYPE`, `DEPLOY` |
| `marqueeTickerText`| Large kinetic banner scrolling text | `'SASMITHA'` |
| `manifesto` | Top headline, quote, and philosophy | Big headline & manifesto statement |
| `sections` | Copy for Neural Systems, Conceptual, & Unknown | Quotes, 3D badge text, technical studies |
| `locations` | Synchronized world clocks (timezone & city) | Colombo [IST], London [GMT], Tokyo [JST] |

---

## 🚀 2. Projects & Selected Works
👉 **File:** [`src/data/portfolioData.ts`](file:///./src/data/portfolioData.ts) (Look for `HERO_WORKS`)

To add, remove, or edit your projects, edit the `HERO_WORKS` array:

```typescript
{
  id: 'my-project-id',
  title: 'Project Title',
  category: 'Generative AI / MERN',
  city: 'GLOBAL // WEB',
  year: '2026',
  image: '/assets/new_york.jpg', // Path to preview image
  description: 'What your project does...',
  client: 'Client or Organization',
  services: 'React.js, Node.js, Python, etc.',
  challenge: 'The technical obstacle you solved...',
  solution: 'How you engineered the solution...',
  github: 'https://github.com/YourUsername/Project-Repo', // GitHub button
  linkedin: 'https://linkedin.com/posts/...',             // LinkedIn button
  liveUrl: 'https://yourdemo.com',                       // Live demo button
}
```

---

## 🧪 3. Research Direction
👉 **File:** [`src/data/research.ts`](file:///./src/data/research.ts) (Look for `RESEARCH_DIRECTION`)

To update your active research direction, edit the `RESEARCH_DIRECTION` object:
* `title`: Research topic
* `description`: Short accurate summary
* `status`: Current stage (e.g. `'Research in Progress'`)
* `stageNote`: Clarification distinguishing ongoing work from completed publications
* `focusAreas`: Specific areas of investigation

---

## ⚡ How to Preview Your Changes

Run the local development server:
```powershell
npm run dev
```
Open **`http://localhost:5173`** in your browser. Any change you make in `siteConfig.ts` or `portfolioData.ts` will instantly refresh the page (Hot Module Reload)!

To build for production:
```powershell
npm run build
```
The output will be compiled into the `dist/` directory, ready to deploy to GitHub Pages, Vercel, or Netlify.


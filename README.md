# Manikant Kumar – Developer Portfolio

Portfolio site built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and three.js.
Live at [manikantportfolio-drab.vercel.app](https://manikantportfolio-drab.vercel.app/).

## Updating content

| What | Where |
| :--- | :--- |
| Name, contact, experience, skills, projects | `src/data/portfolioData.ts` |
| Resume | `public/Manikant_Kumar_CV.pdf` (same name is used in `src/app/api/resume/route.ts` and `next.config.ts`) |
| Logo | MK mark in `src/components/BrandLogo.tsx` (navbar, footer); same drawing in `src/app/icon.svg`, `favicon.ico`, `apple-icon.tsx` |
| Photos | `public/photos/` (listed in `PHOTOS` in `portfolioData.ts`); hero: `hero-person.webp` (`profile1.png` without its backdrop), with `hero-person-lines.webp` (a line drawing of it) inside the mouse lens; link previews: `public/profile1.png` |
| Colours | `src/app/globals.css` (paper, ink and orange; `.storm` is the dark opening, `.sand` the deeper paper, `.plate` the forged frame, `.rise` the scroll-in effect) |

A project without `liveUrl` hides its demo button. One without `image` shows a lightning bolt cover.
Links to the old file names (`/resume.pdf`, `/Manikant_Kumar.pdf`, `/profile.png`) are redirected in `next.config.ts`.

## Structure

- `src/components/hero`: full-screen portrait that closes into the rune shield on scroll (`useHeroScene.ts` holds the motion), then the key numbers
- `src/components/about`: profile, skills, experience
- `src/components/results`: pinned section where photos fly past the text (`RESULTS` in `portfolioData.ts`; real client quotes fit the same shape)
- `src/components/projects`: the moving card row and the detail popup
- `src/components/contact`: contact details and the WhatsApp form
- `src/components/PhotoWall.tsx`: personal photos with captions
- `src/components/ServicesSection.tsx`: the "What I can build for you" cards (`SERVICES` in `portfolioData.ts`)
- `src/components/WhatsAppButton.tsx`: corner chat button between the hero and the contact section
- `src/components/StackPanel.tsx`: makes each section slide up over the one before it; holds the `#about`, `#projects`, `#contact` link targets
- `src/components/about/SkillIcon.tsx` and `src/data/brandIcons.ts`: icon for each skill (a new skill without one gets a code icon)
- `src/components/footer`: the cycling card (`RideCard`, `Cyclist`); the boards are the `BUILDINGS` list
- `src/lib/runes.ts`: rune and bolt shapes used by the shield and the cards

Animations stop when the visitor's system asks for reduced motion.

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/VEDANTraj9/Portfolio-website.git
cd Portfolio-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

---

## 📦 How to Deploy (Step-by-Step)

### Option 1: Deploy to Vercel (Recommended for Next.js)

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "feat: upgrade portfolio with high-voltage thor theme"
   git branch -M main
   git remote add origin https://github.com/VEDANTraj9/Portfolio-website.git
   git push -u origin main
   ```
2. Go to **[vercel.com](https://vercel.com/)** and log in with GitHub.
3. Click **"Add New Project"** and import your `Portfolio-website` repository.
4. Keep the default settings (Framework: Next.js) and click **"Deploy"**.
5. Your portfolio is live with instant SSL and automatic deployments on every `git push`!

---

### Option 2: Deploy to Netlify

1. Go to **[netlify.com](https://netlify.com/)** and log in.
2. Click **"Add new site"** -> **"Import an existing project"** -> **"GitHub"**.
3. Select your repository `Portfolio-website`.
4. Build settings:
   - **Build Command:** `npm run build`
   - **Publish directory:** `.next`
5. Click **"Deploy site"**.

---

## 👤 Author

**Manikant Kumar**
- Role: Full Stack Developer & Real-Time System Architect
- Location: Noida, Uttar Pradesh, India
- Email: [rajmanikant100@gmail.com](mailto:rajmanikant100@gmail.com)
- Phone / WhatsApp: [+91 9905959438](https://wa.me/919905959438)

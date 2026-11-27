# Tanmay Choudhary — Personal Developer Portfolio

> **Computer Science Student · Developer · Problem Solver**  
> *A monochromatic, editorial personal portfolio designed with studio-grade typography, responsive layered frames, and zero generic fluff.*

---

## 📸 Design Direction & Philosophy

Inspired by contemporary Swiss editorial print design and high-fashion creative agency aesthetics:

- **Monochromatic Palette:** Strict black, white, and balanced neutral gray palette (`#E7E7E5` outer canvas, `#F4F4F2` framed card surface, `#111111` deep typography).
- **Framed Studio Hero:** Heavy-bordered rounded card (`border-[3.5px] border-black`, `rounded-[32px]`, `shadow-2xl`) housing a layered visual composition.
- **Layered Typography & Portrait Interplay:** Oversized typography (*TANMAY CHOUDHARY*) spanning the hero with CSS `mix-blend-difference` knockout layering across Tanmay's editorial black-and-white portrait.
- **Authentic Engineering Focus:** Honest, verified case studies, specific personal contribution breakdowns, and zero arbitrary percentage bars (e.g. no "Python 90%").

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide Icons & Custom High-Precision SVG Brand Icons
- **Animation & Transitions:** Framer Motion & CSS hardware-accelerated transitions
- **Typography:** Plus Jakarta Sans & JetBrains Mono (via Google Fonts)
- **Deployment:** Vercel-ready with zero server-side lock-in

---

## 📂 Project Structure

```
my_portfolio/
├── public/
│   ├── favicon.svg                   # Custom monogram TC vector icon
│   └── images/
│       ├── tanmay-choudhary.jpg       # Raw portrait asset
│       ├── tanmay-portrait-editorial.jpg # Studio contrast-tuned portrait
│       └── design-reference.jpg      # Alex Graham aesthetic reference
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                # Sticky floating navigation & mobile drawer
│   │   ├── Hero.jsx                  # Framed master hero with layered typography
│   │   ├── About.jsx                 # Deep narrative, education & engineering principles
│   │   ├── Skills.jsx                # Typographic verified skills breakdown
│   │   ├── Projects.jsx              # Asymmetric case study cards
│   │   ├── ProjectModal.jsx          # Interactive case study deep dive dialog
│   │   ├── Experience.jsx            # Chronological journey (Hackathons, Open Source)
│   │   ├── Contact.jsx               # Large editorial CTA, copyable email & links
│   │   ├── Footer.jsx                # Minimalist copyright & top-jump
│   │   └── Icons.jsx                 # Clean SVG icons
│   ├── data/
│   │   ├── projectsData.js           # Case studies data & role contributions
│   │   ├── skillsData.js             # Verified technologies with context
│   │   └── experienceData.js         # Experience timeline items
│   ├── App.jsx                       # Root page assembly
│   ├── main.jsx                      # React 19 entry point
│   └── index.css                     # Tailwind CSS & editorial utility classes
├── index.html                        # SEO meta tags, OpenGraph & favicon link
├── package.json
└── vite.config.js                    # Vite + Tailwind v4 config
```

---

## 🚀 Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tanmaychoudharyrbt-rgb/my_portfolio.git
   cd my_portfolio
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   # or npm install
   ```

3. **Start the development server:**
   ```bash
   pnpm run dev
   # or npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Build for production:**
   ```bash
   pnpm run build
   ```

5. **Preview production build locally:**
   ```bash
   pnpm run preview
   ```

---

## 🌐 Deploying to Vercel (Step-by-Step)

This project is built and optimized for 1-click deployment on [Vercel](https://vercel.com):

1. **Sign in to Vercel:** Go to [vercel.com](https://vercel.com) and log in with your GitHub account (`tanmaychoudharyrbt-rgb`).
2. **Add New Project:** Click **"Add New..."** > **"Project"**.
3. **Import Repository:** Find and select `tanmaychoudharyrbt-rgb/my_portfolio` from your GitHub repository list.
4. **Configure Project:**
   - **Framework Preset:** Vite (automatically detected)
   - **Root Directory:** `./`
   - **Build Command:** `vite build` (or `pnpm run build`)
   - **Output Directory:** `dist`
5. **Deploy:** Click **"Deploy"**. Within ~30 seconds, your portfolio will be live at `https://my-portfolio-...vercel.app` with global CDN caching and automatic deployments on every `git push` to `main`!

---

## 👤 Author

**Tanmay Choudhary**  
- First-Year Computer Science Student @ Newton School of Technology (NST), ADYPU, Pune  
- GitHub: [@tanmaychoudharyrbt-rgb](https://github.com/tanmaychoudharyrbt-rgb)  
- LinkedIn: [Tanmay Choudhary](https://www.linkedin.com/in/tanmay-choudhary-0a72963ba/)  
- Email: [tanmaychoudhary.rbt@gmail.com](mailto:tanmaychoudhary.rbt@gmail.com)

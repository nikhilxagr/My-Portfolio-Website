<div align="center">

![Nikhil Agrahari Portfolio Banner](./Public/Images/readme-banner.svg)

<br />

[![New Portfolio](https://img.shields.io/badge/Visit_New_Portfolio-nikhilxagr.vercel.app-F59E0B?style=for-the-badge&logo=vercel&logoColor=white)](https://nikhilxagr.vercel.app/)
[![Email](https://img.shields.io/badge/Contact-nikhilxagr.ai%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nikhilxagr.ai@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-nikhilxagr-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nikhilxagr)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nikhilxagr-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nikhilxagr)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](./License)

<br />

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](./script.js)
[![Lucide Icons](https://img.shields.io/badge/Icons-Lucide_SVG-8B5CF6?style=flat-square)](./index.html)
[![Formspree](https://img.shields.io/badge/Forms-Formspree-06B6D4?style=flat-square)](https://formspree.io/)
[![Vercel](https://img.shields.io/badge/Hosting-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](./vercel.json)

**Original developer portfolio archive featuring a dark/light ink-slate interface, project filters, LinkedIn Pulse technical articles, Privacy & Terms pages, and a direct bridge to [nikhilxagr.vercel.app](https://nikhilxagr.vercel.app/).**

[Live New Portfolio](https://nikhilxagr.vercel.app/) · [Portfolio Pages](#-pages--sections) · [Portfolio DFD Diagrams](#-portfolio-data-flow-diagrams-dfd) · [Project Structure](#-project-structure) · [Contact](#-contact--legal)

</div>

---

## 🎨 Visual Highlights & Tech Stack

![Section](https://img.shields.io/badge/01-Architecture_%26_Stack-6366F1?style=for-the-badge)

| Layer | Technology | Color Role / Purpose | File |
| :--- | :--- | :--- | :--- |
| 🧱 **Markup** | Semantic HTML5 + JSON-LD | Multi-page structure (`Home`, `Articles`, `Privacy`, `Terms`) | [`index.html`](./index.html) |
| 🎨 **Design System** | Custom CSS3 Ink Ramp + 4px Grid | Dual Dark (`#0b0d14`) & Light (`#f5f7fa`) themes + Amber accent (`#e5a93b`) | [`style.css`](./style.css) |
| 📰 **Editorial Styles** | Scoped Articles CSS | Search bar, topic filters, article cards & newsletter layout | [`articles.css`](./articles.css) |
| ⚡ **Interactivity** | Vanilla ES6 JavaScript | Scroll-spy, mobile drawer, theme persistence, copy email, Formspree | [`script.js`](./script.js) |
| 🔍 **Article Engine** | Vanilla JS Filter + Fetch | Live keyword search + category filter + newsletter handler | [`articles.js`](./articles.js) |
| 🔒 **Security & SEO** | Vercel Headers + Sitemap | `X-Frame-Options`, `X-Content-Type-Options`, `sitemap.xml`, `robots.txt` | [`vercel.json`](./vercel.json) |

---

## 📂 Project Structure

![Structure](https://img.shields.io/badge/02-Repository_Tree-06B6D4?style=for-the-badge)

```text
My-Portfolio-/
│
├── index.html                  # Primary portfolio page (Navbar, Hero Dossier, About, Skills, Projects, Contact, Footer)
├── style.css                   # Shared ink-slate design tokens, dark/light themes, layout, and legal page styles
├── script.js                   # Navigation scroll-spy, mobile menu, theme toggle, project filters, copy email, Formspree
│
├── articles.html               # Technical articles & notes hub with live search, category pills, and newsletter signup
├── articles.css                # Scoped styles for articles hero, search/filter bar, grid cards, and newsletter card
├── articles.js                 # Combined search + category filter engine and Formspree newsletter submission
│
├── privacy.html                # Privacy Policy covering Formspree data handling, localStorage theme key, and user rights
├── terms.html                  # Terms of Service covering MIT code licensing, demo disclaimers, and acceptable use
│
├── vercel.json                 # Vercel security response headers (nosniff, DENY framing, XSS protection)
├── sitemap.xml                 # XML sitemap indexing index, articles, privacy, and terms pages
├── robots.txt                  # Search engine crawl directives pointing to sitemap.xml
├── google9bbde200def3b1f2.html # Google Search Console site ownership verification file
├── License                     # MIT License (Copyright 2025 Nikhil Agrahari)
├── README.md                   # Full-color portfolio documentation and Data Flow Diagrams
│
└── Public/
    └── Images/
        ├── favicon.ico         # Site favicon
        ├── My-Pro_Img,,,,.png  # Hero portrait cutout rendered inside the Developer Dossier card
        ├── Nikhil Resume.pdf   # Downloadable and viewable resume PDF
        ├── Clone.png           # Amazon UI Clone preview screenshot
        ├── FoodImage.png       # Fast Feast food delivery app screenshot
        ├── YTimg.png           # YouTube Video Downloader CLI visual
        ├── artmet01.png        # Metro Systems article cover image
        ├── artmet02.png        # Chatbots & Student Mindset article cover image
        ├── artmat-js.jpg       # Modern JavaScript draft article cover
        ├── artmat-cs.jpg       # Web Security Basics draft article cover
        ├── Commign_soon.png    # Legacy placeholder asset
        ├── readme-banner.svg   # Full-color top SVG banner for README
        └── readme-footer.svg   # Full-color bottom SVG banner for README
```

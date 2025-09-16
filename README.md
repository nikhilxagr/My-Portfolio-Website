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

---

## 🧭 Pages & Sections

![Pages](https://img.shields.io/badge/03-Pages_%26_Sections-EC4899?style=for-the-badge)

| Page / Section | Route / Anchor | Key Capabilities |
| :--- | :--- | :--- |
| 🧭 **Navbar & Mobile Drawer** | `#navbar` | Single-row fixed header, active scroll-spy, theme toggle, mobile drawer, and **New Portfolio** CTA button |
| 🧑‍💻 **Hero & Developer Dossier** | `index.html#home` | Asymmetric split hero with portrait frame, stack/status dossier, social links, and **Visit New Portfolio** action |
| 📋 **About & Resume** | `index.html#about` | BBD University BCA background, `nikhilxagr.ai@gmail.com` mailto, and Download/View Resume actions |
| 🛠 **Technical Skills** | `index.html#skills` | Four structured domains: Web Development, Backend & Data, Tools & Platforms, and Security Tooling |
| 🚀 **Selected Projects** | `index.html#projects` | Interactive category filtering (`All`, `Web apps`, `UI/UX`, `Tools`), live demos, and GitHub source repositories |
| 📬 **Contact & Copy Email** | `index.html#contact` | Formspree contact pipeline, one-click clipboard copy for `nikhilxagr.ai@gmail.com`, and Privacy/Terms consent |
| 📰 **Technical Articles** | `articles.html` | Live search + topic filter (`AI/ML`, `Technology`, `Web dev`, `Security`), LinkedIn Pulse links, and newsletter signup |
| 🔐 **Privacy Policy** | `privacy.html` | Formspree data processing disclosure, `localStorage` theme preference scope, and deletion requests |
| 📜 **Terms of Service** | `terms.html` | MIT source code terms, educational demo disclaimers, acceptable use, and external link policy |

---

## 🔀 Portfolio Data Flow Diagrams (DFD)

![DFD](https://img.shields.io/badge/04-Portfolio_DFD_Diagrams-10B981?style=for-the-badge)

### Level 0 — Context Diagram (External Entities & System Boundary)

```mermaid
flowchart LR
    V["Visitor / Recruiter"]
    P(("0.0 Portfolio Web System"))
    LS[("Browser localStorage")]
    FS["Formspree API"]
    NP["New Portfolio (nikhilxagr.vercel.app)"]
    EXT["External Targets (GitHub / LinkedIn / Netlify)"]
    MAIL["Email Inbox (nikhilxagr.ai@gmail.com)"]

    V -->|"Page requests, filters, theme toggle"| P
    P -->|"Themed HTML, CSS, projects, articles, legal pages"| V
    V -->|"Contact or newsletter form payload"| P
    P <-->|"Read/write theme key (dark or light)"| LS
    P -->|"HTTPS POST FormData"| FS
    FS -->|"Forwarded email message"| MAIL
    V -->|"Visit New Portfolio button"| NP
    P -->|"Source code, Pulse articles, live demos"| EXT

    classDef entity fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fde68a
    classDef system fill:#312e81,stroke:#8b5cf6,stroke-width:2.5px,color:#ede9fe
    classDef store fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#a7f3d0
    classDef ext fill:#083344,stroke:#06b6d4,stroke-width:2px,color:#a5f3fc
    classDef mail fill:#4c0519,stroke:#f43f5e,stroke-width:2px,color:#fecdd3

    class V entity
    class P system
    class LS store
    class FS,NP,EXT ext
    class MAIL mail
```

### Level 1 — System Architecture & Internal Data Flows

```mermaid
flowchart TD
    Visitor["Visitor Browser"]

    subgraph UI["Client Presentation & Navigation"]
        Nav["1.0 Navigation & Scroll-Spy Router"]
        Theme["2.0 Theme Controller (Ink Dark / Light)"]
        Legal["6.0 Legal & Resume Delivery (Privacy / Terms / PDF)"]
    end

    subgraph Interactive["Interactive Client Engines"]
        ProjFilter["3.0 Project Category Filter Engine"]
        ArtEngine["4.0 Articles Search & Topic Filter"]
        FormPipe["5.0 Contact & Newsletter Validator"]
    end

    subgraph Stores["Client & Static Assets"]
        ThemeStore[("D1: localStorage.theme")]
        MediaStore[("D2: Public/Images & Resume PDF")]
        LegalDocs[("D3: privacy.html & terms.html")]
    end

    subgraph External["External Destinations"]
        Formspree["Formspree Endpoint (mdkwlbav)"]
        Gmail["nikhilxagr.ai@gmail.com"]
        NewSite["New Portfolio (nikhilxagr.vercel.app)"]
        SocialRepo["GitHub Repos & LinkedIn Pulse"]
    end

    Visitor -->|"Click nav, drawer, CTA"| Nav
    Visitor -->|"Toggle theme button"| Theme
    Theme <-->|"Persist preference"| ThemeStore
    Nav -->|"Route to #sections or articles.html"| ArtEngine
    Nav -->|"Route to legal pages"| Legal
    Nav -->|"External CTA redirect"| NewSite

    Legal <-->|"Load policy & terms"| LegalDocs
    Legal <-->|"Serve portrait & Resume PDF"| MediaStore

    Visitor -->|"Select All / Web / UI / Tools"| ProjFilter
    ProjFilter -->|"Filter project DOM cards"| Visitor
    ProjFilter -->|"Open live demo or repo"| SocialRepo

    Visitor -->|"Type search query / topic pill"| ArtEngine
    ArtEngine -->|"Render matching cards or empty state"| Visitor
    ArtEngine -->|"Open Pulse article"| SocialRepo

    Visitor -->|"Submit contact / subscribe / copy email"| FormPipe
    FormPipe -->|"Client validation & toast status"| Visitor
    FormPipe -->|"HTTPS JSON POST"| Formspree
    Formspree -->|"Deliver inquiry"| Gmail

    classDef actor fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fde68a
    classDef nav fill:#312e81,stroke:#6366f1,stroke-width:2px,color:#e0e7ff
    classDef proc fill:#1e1b4b,stroke:#ec4899,stroke-width:2px,color:#fbcfe8
    classDef db fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#a7f3d0
    classDef ext fill:#083344,stroke:#06b6d4,stroke-width:2px,color:#cffafe
    classDef inbox fill:#4c0519,stroke:#f43f5e,stroke-width:2px,color:#ffe4e6

    class Visitor actor
    class Nav,Theme,Legal nav
    class ProjFilter,ArtEngine,FormPipe proc
    class ThemeStore,MediaStore,LegalDocs db
    class Formspree,NewSite,SocialRepo ext
    class Gmail inbox
```

---

## 🎨 Design Tokens & Theme Matrix

![Theme](https://img.shields.io/badge/05-Color_Tokens_%26_Theme_Matrix-F59E0B?style=for-the-badge)

| Token Role | Dark Mode (`ink`) | Light Mode (`ink`) | Usage |
| :--- | :--- | :--- | :--- |
| 🌌 **Page Background** | `#0b0d14` | `#f5f7fa` | Primary viewport canvas |
| 🪪 **Surface Card** | `#11141c` | `#ffffff` | Dossier, About, Project, Article, Legal cards |
| 🧱 **Raised Control** | `#1a1e28` | `#eceff4` | Inputs, skill rows, secondary buttons |
| ✏️ **Primary Text** | `#eef0f5` | `#111827` | Headings and high-contrast body text |
| ✨ **Signal Accent** | `#e5a93b` | `#9e6208` | New Portfolio CTA, active indicators, section tags |
| 🟢 **Positive State** | `#4cc38a` | `#16a34a` | Status dot and form success toast |
| 🔴 **Negative State** | `#e5484d` | `#dc2626` | Validation errors and failed request toast |

---

## 💻 Running Locally & Deployment

![Setup](https://img.shields.io/badge/06-Local_Setup_%26_Vercel_Deploy-8B5CF6?style=for-the-badge)

This repository is a zero-build static site (`HTML5` + `CSS3` + `ES6 JS`) with no bundler required.

```bash
# 1. Clone the repository
git clone https://github.com/the-nikhilcodes/My-Portfolio-.git
cd My-Portfolio-

# 2. Serve locally using Python or Node
python -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080` in your browser.

### Vercel Production Security Headers (`vercel.json`)

| Header | Value | Protection |
| :--- | :--- | :--- |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Blocks clickjacking embeds |
| `X-XSS-Protection` | `1; mode=block` | Legacy XSS filter safeguard |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits cross-origin referrer leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Restricts unused browser hardware APIs |

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/the-nikhilcodes/My-Portfolio-)

---

## 🗺 Roadmap

![Roadmap](https://img.shields.io/badge/07-Project_Roadmap-0EA5E9?style=for-the-badge)

- [x] Redesigned fixed navbar with **New Portfolio** CTA (`https://nikhilxagr.vercel.app/`)
- [x] Asymmetric Hero split with Developer Dossier and portrait frame
- [x] Updated contact channels with `nikhilxagr.ai@gmail.com` and one-click copy
- [x] Standardized Lucide SVG icon set, pre-paint theme init, and Dark/Light Ink ramp
- [x] Keyboard accessibility: skip-to-content link, `prefers-reduced-motion`, ARIA states, and Back to top control
- [x] Fixed GitHub repository, social profile, and LinkedIn Pulse article links
- [x] Dedicated **Privacy Policy** (`privacy.html`), **Terms of Service** (`terms.html`), and updated `sitemap.xml`
- [x] Hardened Vercel security headers (`Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`)
- [ ] Publish remaining in-draft JavaScript and Web Security articles on LinkedIn Pulse
- [ ] Archive migration redirects once all legacy demos move to `nikhilxagr.vercel.app`

---

## ⚖️ License, Privacy & Terms

![Legal](https://img.shields.io/badge/08-Legal_%26_MIT_License-14B8A6?style=for-the-badge)

- **Source License:** Distributed under the [MIT License](./License). Copyright &copy; 2025 Nikhil Agrahari.
- **Privacy Policy:** Read [`privacy.html`](./privacy.html) for Formspree message processing and `localStorage` usage.
- **Terms of Service:** Read [`terms.html`](./terms.html) for demo disclaimers and usage terms.

---

## 📬 Contact & Legal

![Contact](https://img.shields.io/badge/09-Connect_With_Nikhil-EF4444?style=for-the-badge)

<div align="center">

[![Email](https://img.shields.io/badge/Email-nikhilxagr.ai%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nikhilxagr.ai@gmail.com)
[![New Portfolio](https://img.shields.io/badge/New_Portfolio-nikhilxagr.vercel.app-F59E0B?style=for-the-badge&logo=vercel&logoColor=white)](https://nikhilxagr.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-nikhilxagr-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nikhilxagr)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nikhilxagr-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nikhilxagr)
[![X](https://img.shields.io/badge/X-@nikhilxagr-0F172A?style=for-the-badge&logo=x&logoColor=white)](https://twitter.com/nikhilxagr)

<br />

![Nikhil Agrahari Portfolio Footer](./Public/Images/readme-footer.svg)

</div>

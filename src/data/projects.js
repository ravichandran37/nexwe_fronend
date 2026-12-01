export const projects = [
  {
    id: 1,
    number: "01",
    editorialLabel: "01 // RESTAURANT SYSTEM",
    title: "CRAVO KITCHEN & BAR",
    image: "/projects/cravo.jpg",
    webpImage: "/projects/cravo.webp",
    width: 960,
    height: 536,
    liveUrl: "https://cravo-two.vercel.app",
    features: [
      "Online Food Ordering",
      "Kitchen Dashboard",
      "Live Stock Control"
    ],
    badges: ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "JWT Auth", "REST API"],
    caseStudy: {
      overview: "A modern, high-performance food ordering website and comprehensive administrative management platform engineered for Cravo Kitchen & Bar. The platform bridges customer storefront ordering with real-time kitchen operations, providing instantaneous dish search, dynamic cart calculations with free delivery thresholds, automated tax computations, and a secured JWT admin portal for live ticket tracking and menu management.",
      problem: "Independent culinary venues frequently encounter heavy third-party marketplace commissions (up to 30%), clunky ordering experiences that cause customer abandonment, and an absence of direct, real-time ticket orchestration in the kitchen.",
      solution: "Engineered a bespoke, commission-free fullstack restaurant solution with a client storefront boasting instant dish filtering, dynamic subtotal calculations, and streamlined checkout, alongside an authenticated administrative suite for live order status updates (Pending → Preparing → Ready → Delivered) and instant dish inventory toggling.",
      features: "Features multi-category filtering (Burgers, Pizza, Chicken, Snacks, Drinks, Desserts), dynamic search, quantity adjustments, transparent delivery milestones (free delivery over $40), tax calculation (8.25%), kitchen dashboard with live metrics (Total Orders, Pending, Preparing, Ready, Delivered), and one-click stock toggle.",
      architecture: "Decoupled architecture: Vite + React 19 + TypeScript frontend with Tailwind CSS and Lucide React, styled using Google Stitch AI's Warm Epicurean design tokens. Communicates via typed REST endpoints with a Node.js/Express backend, JWT token protection, bcrypt password hashing, and MySQL database persistence with auto-detecting embedded dev mode.",
      technologies: "React 19, TypeScript, Vite, Tailwind CSS, React Router DOM v7, Node.js, Express.js, MySQL, JWT, bcryptjs, Lucide React, Google Stitch AI.",
      challenges: "Synchronizing real-time order lifecycle changes across customer checkout and admin dashboard while upholding warm epicurean typography, responsive layout fluidity, and enterprise-grade input validation.",
      result: "Deployed live to production at cravo-two.vercel.app with zero-configuration embedded resiliency, providing a premium dining experience and seamless kitchen operational efficiency."
    }
  },
  {
    id: 2,
    number: "02",
    editorialLabel: "02 // B2B SUPPLY CHAIN",
    title: "CATCHY EXPORTS",
    image: "/projects/catchyexports.jpg",
    webpImage: "/projects/catchyexports.webp",
    width: 960,
    height: 600,
    liveUrl: "https://catchyexports.vercel.app/",
    features: [
      "B2B Wholesale RFQ Portal",
      "Cold-Chain Logistics Specs",
      "Interactive GSAP Showcase"
    ],
    badges: ["HTML5", "Tailwind CSS", "GSAP 3", "ScrollTrigger", "Vanilla JS", "Phosphor Icons", "B2B Export"],
    caseStudy: {
      overview: "A modern, cinematic, high-converting B2B fruit export landing page engineered for Catchy Exports to serve wholesale fruit importers, supermarket chains, and distribution desks worldwide. Built with pure semantic HTML5, tailored Tailwind CSS styling, GSAP 3 scroll animations, and interactive quote inquiry workflows.",
      problem: "Traditional agricultural export websites suffer from dated designs, lack of clear technical trade specifications, friction-filled inquiry processes, and poor mobile responsiveness, leading to missed opportunities with international B2B buyers.",
      solution: "Developed a high-converting, performance-driven digital presence featuring a cinematic emerald aesthetic, interactive character-split headline animations, an interactive 3-panel horizontal pin-scroll product showcase, an automated testimonial carousel, and an interactive glassmorphic RFQ (Request for Quote) system with instant client validation and reference codes.",
      features: "Features character-by-character headline splitting, interactive preloader (0-100% progress), subtle magnetic CTA buttons, 3-panel horizontal showcase for export fruits (Alphonso Mangoes, Bananas, Cold-Chain Fleet), automatic client testimonial slider, and a modal-grade B2B inquiry/RFQ form with validation and reference generation.",
      architecture: "Self-contained frontend architecture powered by semantic HTML5, modern utility-first Tailwind CSS, and hardware-accelerated GSAP 3 with ScrollTrigger plugins. Centralized business configuration model provides instant zero-build customization, while respecting user accessibility preferences (prefers-reduced-motion).",
      technologies: "HTML5, Tailwind CSS, GSAP 3, GSAP ScrollTrigger, Vanilla JavaScript (ES6+), Phosphor Icons, Google Fonts (Space Grotesk & Outfit), Vercel.",
      challenges: "Engineering smooth horizontal pin-scroll mechanics on desktop that gracefully fold down into a natural vertical stack on touch devices, all while maintaining zero-dependency build architecture and sub-second load times.",
      result: "Deployed live to production at catchyexports.vercel.app with flawless responsiveness across all viewports from 320px to 4K displays, establishing an authoritative international brand identity for wholesale fruit exports."
    }
  },
  {
    id: 3,
    number: "03",
    editorialLabel: "03 // LUXURY COMMERCE",
    title: "AURA // STREET × HERITAGE",
    image: "/projects/aura.jpg",
    webpImage: "/projects/aura.webp",
    width: 960,
    height: 600,
    liveUrl: "https://aura-virid-eta.vercel.app/",
    features: [
      "Interactive Cart & Checkout",
      "Parallax Lookbook & Stories",
      "Interactive India Craft Map"
    ],
    badges: ["HTML5", "Tailwind CSS", "GSAP 3", "ScrollTrigger", "Vanilla JS", "Phosphor Icons", "E-Commerce"],
    caseStudy: {
      overview: "Aura is a high-concept, editorial e-commerce platform and digital brand world designed for a contemporary Indian luxury streetwear label. It marries traditional Indian artisanal textiles (Khadi, Jamdani, Ikat) with modern oversize streetwear silhouettes, featuring a slide-out cart drawer, interactive India craft map, parallax lookbook, story reader modal, and interactive checkout flow.",
      problem: "High-end fashion consumers demand immersive, narrative-driven shopping experiences that transcend static product grids. Traditional Shopify or generic e-commerce templates fail to communicate cultural authenticity, fabric provenance, and the rebellious spirit of modern urban fashion.",
      solution: "Engineered a cinematic, editorial digital storefront utilizing custom GSAP scroll timelines, an interactive craft map exploring regional textile hubs (Varanasi, Kutch, Pochampally), a full-featured slide-out cart drawer with dynamic subtotal & discount calculation, product quick-view modals, and simulated frictionless checkout.",
      features: "Interactive 0–100% preloader, sticky editorial navbar with search and slide-out cart drawer, multi-category collection filtering (Overshirts, Hoodies, Cargos, Accessories), size selectors with real-time stock indicators, interactive SVG India craft map with clickable cultural hubs, parallax lookbook, and interactive story reader modal.",
      architecture: "High-performance modular architecture built with semantic HTML5, utility-first Tailwind CSS, and hardware-accelerated GSAP 3 & ScrollTrigger. State management for cart items, promo codes, search indexing, and modal lifecycle is driven by reactive Vanilla JavaScript with persistent localStorage caching.",
      technologies: "HTML5, Tailwind CSS, GSAP 3, GSAP ScrollTrigger, Vanilla JavaScript (ES6+), Phosphor Icons, Google Fonts (Syne & Manrope), Vercel.",
      challenges: "Harmonizing rich editorial animations and interactive SVG mapping with instantaneous page responsiveness, touch-friendly gestures, and accessible keyboard navigation without relying on heavy third-party UI frameworks.",
      result: "Deployed live to production at aura-virid-eta.vercel.app, delivering a seamless 60fps luxury shopping experience that establishes an unforgettable digital benchmark for contemporary Indian streetwear."
    }
  },
  {
    id: 4,
    number: "04",
    editorialLabel: "04 // LUXURY ARCHITECTURE",
    title: "STUDIO KANSO",
    image: "/projects/studiokanso.jpg",
    webpImage: "/projects/studiokanso.webp",
    width: 960,
    height: 720,
    liveUrl: "https://studio-kanso.vercel.app/",
    features: [
      "Tactile Material Explorer",
      "Interactive Project Lightbox",
      "Headless Sanity CMS & Resend"
    ],
    badges: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP 3", "Sanity CMS", "Resend API", "Zod"],
    caseStudy: {
      overview: "Studio Kanso is a bespoke, production-ready digital atelier engineered for a luxury interior architecture and spatial design studio. Founded on wabi-sabi modernism and tactile materiality, the platform features dynamic architectural reveals, a tactile material explorer, interactive commission case studies with accessible lightboxes, headless Sanity Studio content synchronization, and server-validated consultation dispatch.",
      problem: "High-end architectural ateliers require digital experiences that mirror the tactile, restrained luxury of physical spaces. Standard website templates rely on generic grids, lack visceral typography, fail to highlight material provenance (travertine, slaked lime, smoked oak), and lack robust headless CMS workflows for architectural portfolios.",
      solution: "Engineered an editorial, high-performance web experience leveraging Next.js App Router, React 19, and Tailwind CSS v4 paired with Cormorant Garamond and Manrope typography. Integrated GSAP 3 scroll animations, an interactive Materiality Explorer, before/after renovation sliders, dual-mode embedded demo datasets with headless Sanity Studio, and server-validated consultation inquiries via Resend.",
      features: "Architectural hero with clip-path reveal, interactive portfolio filtering (Residential, Commercial, Hospitality, Villas, Apartments), full commission case studies with finish schedules & before/after sliders, Tactile Material Explorer, pinned 4-phase process sequence, Sanity Studio mounted at /cms, sliding-window rate limiting, and WhatsApp direct studio chat generation.",
      architecture: "Modern full-stack SSR/SSG architecture built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4. Content orchestration is backed by Sanity CMS schemas with automatic high-fidelity fallback to embedded demo content. API routes enforce strict Zod validation, honeypot spam protection, and transactional notification dispatch via Resend.",
      technologies: "Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP 3, Sanity CMS, Resend, React Hook Form, Zod, Cormorant Garamond, Vercel.",
      challenges: "Balancing rich full-bleed imagery and buttery 60fps GSAP kinetic scroll interactions with strict Core Web Vitals, sub-second initial load times, and ensuring zero mock stub artifacts during offline or Sanity API transitions.",
      result: "Deployed live to production at studio-kanso.vercel.app with immaculate responsive performance, establishing a benchmark digital presence for luxury interior architecture and bespoke spatial design."
    }
  },
  {
    id: 5,
    number: "05",
    editorialLabel: "05 // E-COMMERCE",
    title: "E-COMMERCE PLATFORM",
    image: "/projects/ecommerce.jpg",
    webpImage: "/projects/ecommerce.webp",
    width: 960,
    height: 536,
    liveUrl: "https://cravo-two.vercel.app",
    features: [
      "Dynamic Product Catalog",
      "Secure Cart & Checkout",
      "Order Management Engine"
    ],
    badges: ["Python", "Django", "HTML", "CSS", "JavaScript", "MySQL", "REST API"],
    caseStudy: {
      overview: "A comprehensive e-commerce platform designed to provide a seamless shopping experience. It handles everything from user registration to product browsing and order management.",
      problem: "Traditional physical stores are limited by geography and business hours. Customers need a 24/7 accessible platform to browse and purchase products conveniently.",
      solution: "Developed a full-stack web application with a responsive frontend for users and a robust Django backend to manage inventory, users, and orders securely.",
      features: "Includes secure user authentication, dynamic product catalog, shopping cart functionality, order processing, and REST APIs for potential mobile app integration.",
      architecture: "The application follows a client-server architecture. The frontend uses HTML/CSS/JS communicating with a Django REST API, which in turn reads and writes to a MySQL database.",
      technologies: "Python, Django, HTML, CSS, JavaScript, MySQL, REST API.",
      challenges: "Ensuring secure user authentication and designing a normalized database schema to handle products, users, and orders efficiently without redundancy.",
      result: "A fully functional, responsive e-commerce platform capable of handling user registration, product browsing, and seamless order management."
    }
  },
  {
    id: 6,
    number: "06",
    editorialLabel: "06 // AI & AUTOMATION",
    title: "AI CUSTOMER SUPPORT CHATBOT",
    image: "/projects/chatbot.jpg",
    webpImage: "/projects/chatbot.webp",
    width: 960,
    height: 536,
    liveUrl: "https://cravo-two.vercel.app",
    features: [
      "Natural Language Processing",
      "Intent Classification Engine",
      "Automated Support Triage"
    ],
    badges: ["Python", "Django", "Django REST Framework", "Scikit-learn", "NLP", "MySQL"],
    caseStudy: {
      overview: "An intelligent chatbot integrated into a web platform to assist users with common queries, significantly reducing the workload on human support agents.",
      problem: "Customer support teams often spend a significant amount of time answering repetitive questions, leading to delayed response times for more complex issues.",
      solution: "Implemented an AI-driven chatbot using Natural Language Processing (NLP) to understand user intents and provide immediate, context-aware responses.",
      features: "Features text preprocessing, tokenization, intent classification using machine learning models, and a RESTful API for seamless integration with frontend interfaces.",
      architecture: "User messages are sent to the Django backend via REST API. The backend preprocesses the text, tokenizes it, and feeds it into an ML classifier. The classified intent triggers the appropriate response generation.",
      technologies: "Python, Django, Django REST Framework, Scikit-learn, NLP, MySQL.",
      challenges: "Training the intent classification model with sufficient and diverse data to ensure high accuracy and handling edge cases where the bot doesn't understand the query.",
      result: "A responsive chatbot capable of handling a wide variety of customer queries instantly, demonstrating the practical application of NLP in web services."
    }
  }
];

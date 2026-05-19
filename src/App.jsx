import React, { useState } from 'react';
import './index.css';

const clientLogos = [
  "Vision Safe", "Infomerics Ratings", "GENERAL MEASURE", "Disposafe", "Vijaya Enterprises", "Infomerics Analytics & Research",
  "KOTIA ENTERPRISES LIMITED", "Hygiene Plus", "ACOT500", "SERENA CHOPRA", "GROW MONEY CAPITAL PVT. LTD.", "BLACK LIMO NYC",
  "KANODIA GROUP", "PENAM", "HBM GOLD", "DLF GOLF AND COUNTRY CLUB", "LIVING CONCEPT", "MS MILESTONE 101"
];

const clientImages = [
  "1.png", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp", 
  "7.webp", "8.webp", "-9.webp", "10.webp", "11.webp", "12.webp", 
  "13.webp", "14.webp", "15.webp", "16.png", "17.webp", "18.webp"
];

const row1 = [
  { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg", color: "#0769AD", glow: "rgba(7, 105, 173, 0.3)" },
  { name: "CSS 3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572B6", glow: "rgba(21, 114, 182, 0.3)" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", color: "#06B6D4", glow: "rgba(6, 182, 212, 0.3)" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", color: "#7952B3", glow: "rgba(121, 82, 179, 0.3)" },
  { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.3)" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178C6", glow: "rgba(49, 120, 198, 0.3)" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", color: "#F24E1E", glow: "rgba(242, 78, 30, 0.3)" },
  { name: "HTML 5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#E34F26", glow: "rgba(227, 79, 38, 0.3)" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.3)" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#ffffff", glow: "rgba(255, 255, 255, 0.3)" },
  { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", color: "#0089D6", glow: "rgba(0, 137, 214, 0.3)" },
  { name: "iOS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg", color: "#ffffff", glow: "rgba(255, 255, 255, 0.3)" },
  { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg", color: "#3DDC84", glow: "rgba(61, 220, 132, 0.3)" },
  { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.3)" },
  { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", color: "#FF2D20", glow: "rgba(255, 45, 32, 0.3)" }
];

const row2 = [
  { name: "CodeIgniter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg", color: "#EE4326", glow: "rgba(238, 67, 38, 0.3)" },
  { name: "CakePHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cakephp/cakephp-original.svg", color: "#D33C43", glow: "rgba(211, 60, 67, 0.3)" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", color: "#777BB4", glow: "rgba(119, 123, 180, 0.3)" },
  { name: "Node Js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933", glow: "rgba(51, 153, 51, 0.3)" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", color: "#FF9900", glow: "rgba(255, 153, 0, 0.3)" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", color: "#4479A1", glow: "rgba(68, 121, 161, 0.3)" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", color: "#47A248", glow: "rgba(71, 162, 72, 0.3)" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", color: "#4169E1", glow: "rgba(65, 105, 225, 0.3)" },
  { name: "MS SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg", color: "#CC292B", glow: "rgba(204, 41, 43, 0.3)" },
  { name: "Shopify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg", color: "#95BF47", glow: "rgba(149, 191, 71, 0.3)" },
  { name: "WooCommerce", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/woocommerce/woocommerce-original.svg", color: "#96588A", glow: "rgba(150, 88, 138, 0.3)" },
  { name: "Zend", icon: "https://cdn.simpleicons.org/zendframework/30A30B", color: "#30A30B", glow: "rgba(48, 163, 11, 0.3)" },
  { name: "Yii", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/yii/yii-original.svg", color: "#378C3C", glow: "rgba(55, 140, 60, 0.3)" },
  { name: "Parse", icon: "https://cdn.simpleicons.org/parseplatform/611D59", color: "#611D59", glow: "rgba(97, 29, 89, 0.3)" },
  { name: "Shopify Plus", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg", color: "#95BF47", glow: "rgba(149, 191, 71, 0.3)" }
];



const projectQuotes = [
  {
    title: "Small Business",
    desc: "Xpecto® aids small businesses with custom software solutions to optimize workflows, cut costs, and enhance customer experiences, ensuring efficiency, growth, and a competitive edge."
  },
  {
    title: "Medium Business",
    desc: "Xpecto® supports medium-sized businesses with bespoke software solutions that seamlessly integrate existing systems, streamline operations, automate processes, and enhance data management for cost-effective scaling."
  },
  {
    title: "Enterprise/ Corporate",
    desc: "Xpecto® empowers enterprises with comprehensive software solutions, enabling large-scale data management, workflow optimization, and enhanced security for seamless integration, scalability, and a competitive edge."
  },
  {
    title: "Startup Solutions",
    desc: "Xpecto® empowers startups with tailored software solutions, streamlining processes, boosting customer engagement, and enhancing scalability to optimize resources and achieve sustainable growth."
  }
];

const testimonials = [
  {
    name: "Vaibhav Dhawan",
    company: "(Vijaya Enterprises)",
    rating: 3,
    text: "Xpecto® IT Are Very Professional, Passionate And Dynamic Website And Development Company. It's Been Real Pleasure Working With Xpecto® IT Solutions. Our Website Made By Them Is Very Creative And Expressive. The Best Part Is They Have Done Full R&D Of Competitors And Also Given Their Own Ideas As Well Which Were Very Helpful. We Can Recommend To Anybody To Choose Xpecto® IT For Their Work."
  },
  {
    name: "Mr. John Doe",
    company: "(Managing Director)",
    rating: 3,
    text: "Xpecto® IT solutions delivered outstanding quality within our timeline. Their attention to detail, communication, and skills in executing complex features are extremely impressive. We look forward to our next collaboration!"
  },
  {
    name: "Serena Chopra",
    company: "(Founder, SC Designs)",
    rating: 5,
    text: "Working with Xpecto® was a breeze. They understood our startup requirements perfectly, optimized our web performance, and gave us a future-ready, scalable application. Highly recommended!"
  }
];

const serviceTabs = [
  {
    id: "Website",
    label: "Website",
    items: [
      { title: "Static Website", desc: "Static websites are simple, fast, secure, non-interactive, and require minimal updates." },
      { title: "HTML5 Development", desc: "HTML5 development creates interactive, multimedia-rich, and responsive websites for all devices." },
      { title: "Bootstrap Development", desc: "Emphasizes responsive design, mobile accessibility, and rapid prototyping." },
      { title: "WordPress Website", desc: "Focus on creating customizable, user-friendly websites with plugins." },
      { title: "Dynamic Website", desc: "A dynamic website generates real-time content, personalized for users, by interacting with databases." },
      { title: "PHP Development", desc: "dynamic, server-side scripting for interactive web applications efficiently." }
    ]
  },
  {
    id: "Web Application",
    label: "Web Application",
    items: [
      { title: "Single Page App (SPA)", desc: "Highly interactive and fast SPAs built using React, Vue, or Angular." },
      { title: "Progressive Web App (PWA)", desc: "Installable, offline-capable mobile-like experiences directly from browsers." },
      { title: "Enterprise Web Apps", desc: "Scalable, high-security systems for corporate data and workflows." },
      { title: "SaaS Portal Development", desc: "Software-as-a-Service platforms with subscriptions and tenant management." },
      { title: "Full-Stack MERN Apps", desc: "Modern, high-performance applications built on Mongo, Express, React, and Node." },
      { title: "Next.js Applications", desc: "Server-side rendered (SSR) and statically generated apps for top-tier SEO and speed." }
    ]
  },
  {
    id: "Custom Application",
    label: "Custom Application",
    items: [
      { title: "Custom ERP Solutions", desc: "Tailored resource planning systems to streamline business departments." },
      { title: "Bespoke CRM Systems", desc: "Custom client relationships management tools designed around your workflows." },
      { title: "Workflow Automation", desc: "Automating repetitive data entries and software tasks to boost productivity." },
      { title: "Database Architecture", desc: "Highly optimized database models, indexing, and high-performance querying." },
      { title: "Inventory Portals", desc: "Track warehouses, stock levels, sales, and shipments in real-time." },
      { title: "E-commerce Engines", desc: "Custom storefronts and shopping carts tailored for unique business models." }
    ]
  },
  {
    id: "Mobile Application",
    label: "Mobile Application",
    items: [
      { title: "iOS App Development", desc: "Premium native Swift apps designed for iPhone and iPad ecosystems." },
      { title: "Android App Development", desc: "Robust native Kotlin/Java apps for standard and enterprise Android devices." },
      { title: "React Native Development", desc: "High-performance cross-platform apps sharing a single codebase." },
      { title: "Flutter App Development", desc: "Beautiful, custom UI cross-platform apps with lightning-fast engines." },
      { title: "Hybrid Applications", desc: "Cost-effective web-wrapper mobile applications for rapid MVP launches." },
      { title: "App Store Optimization", desc: "Helping you optimize store keywords, visual assets, and descriptions for organic growth." }
    ]
  },
  {
    id: "Digital Marketing",
    label: "Digital Marketing",
    items: [
      { title: "Search Engine Optimization", desc: "Driving high-quality organic search traffic to your site with expert SEO." },
      { title: "Social Media Marketing", desc: "Creating high-engagement social media campaigns on Facebook, LinkedIn, and Instagram." },
      { title: "Pay Per Click (PPC)", desc: "Targeted Google Ads and social media advertising to maximize conversion rates." },
      { title: "Content Marketing", desc: "Producing high-quality blogs, whitepapers, and copy to establish authority." },
      { title: "Email Campaigns", desc: "Highly personalized, automated newsletter series to convert cold leads." },
      { title: "Analytics & Reporting", desc: "Full analytics dashboards tracking user behavior and conversion metrics." }
    ]
  },
  {
    id: "Cloud | Domain",
    label: "Cloud | Domain",
    items: [
      { title: "AWS Cloud Management", desc: "Scalable virtual servers, load balancing, serverless, and cloud hosting configurations." },
      { title: "Azure Infrastructure", desc: "Enterprise Microsoft Azure integration, active directory, and hybrid cloud hosting." },
      { title: "Google Cloud Platform", desc: "GCP setup, big data analysis tools, Kubernetes engines, and hosting services." },
      { title: "Domain Registration", desc: "Help you secure, transfer, and manage corporate domains with private DNS." },
      { title: "SSL Certificates", desc: "Advanced encryption to protect client data and gain browser trust badges." },
      { title: "Cloud Migration", desc: "Migrate existing on-premise systems to cloud environments with zero downtime." }
    ]
  },
  {
    id: "Collaboration & Productivity",
    label: "Collaboration & Productivity",
    items: [
      { title: "Google Workspace", desc: "Setup, migration, and daily support for professional corporate Gmail and Drive." },
      { title: "Microsoft Office 365", desc: "Outlook, Teams, Word, Excel, and advanced security configurations." },
      { title: "Slack & Teams Setup", desc: "Collaborative chat hubs structured for clean project communications." },
      { title: "Project Management Tools", desc: "Asana, Jira, Monday.com, and Trello integrations customized for teams." },
      { title: "Corporate Email Server", desc: "Secure, custom-domain email setup with advanced spam filtering shields." },
      { title: "Shared Drive Security", desc: "Permission hierarchies, backup strategies, and multi-factor authentication." }
    ]
  },
  {
    id: "Maintenance",
    label: "Maintenance",
    items: [
      { title: "Website Maintenance", desc: "Daily backups, core updates, plugin maintenance, and security monitoring." },
      { title: "Mobile App Maintenance", desc: "Upgrades for the latest iOS/Android versions, API compatibility, and bug fixes." },
      { title: "Performance Optimization", desc: "Image compression, script minification, and database indexing to speed up load times." },
      { title: "Security Audits", desc: "Continuous malware scans, vulnerability patches, and firewalls configuration." },
      { title: "Disaster Recovery", desc: "Automatic backup scheduling and instant server restore procedures." },
      { title: "Content Updates", desc: "Fast, on-demand text updates, banner replacements, and blog publication." }
    ]
  },
  {
    id: "Integration",
    label: "Integration",
    items: [
      { title: "Payment Gateways", desc: "Stripe, PayPal, Razorpay, and merchant account integrations." },
      { title: "Third-Party APIs", desc: "Restful and GraphQL API connections to synchronize external data streams." },
      { title: "CRM & ERP Syncing", desc: "Automatically feed website leads into Salesforce, Zoho, or custom systems." },
      { title: "WhatsApp API Integration", desc: "Smart chatbots, automated updates, and notification triggers." },
      { title: "SMS & Push Triggers", desc: "Twilio, SendGrid, and push messaging triggers based on user actions." },
      { title: "Legacy System Bridges", desc: "Connect older corporate software to modern web and mobile frontends." }
    ]
  }
];

const techTabs = [
  {
    id: "UI/UX",
    label: "UI/UX",
    items: [
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }
    ]
  },
  {
    id: "Frontend",
    label: "Frontend",
    items: [
      { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML 5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS 3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" }
    ]
  },
  {
    id: "Backend",
    label: "Backend",
    items: [
      { name: "Node Js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
      { name: "CodeIgniter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" },
      { name: "CakePHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cakephp/cakephp-original.svg" },
      { name: "Zend", icon: "https://cdn.simpleicons.org/zendframework/30A30B" },
      { name: "Yii", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/yii/yii-original.svg" }
    ]
  },
  {
    id: "eCommerce",
    label: "eCommerce",
    items: [
      { name: "Shopify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg" },
      { name: "WooCommerce", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/woocommerce/woocommerce-original.svg" },
      { name: "Shopify Plus", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg" }
    ]
  },
  {
    id: "Framework",
    label: "Framework",
    items: [
      { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
      { name: "CodeIgniter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" },
      { name: "CakePHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cakephp/cakephp-original.svg" }
    ]
  },
  {
    id: "Mobile",
    label: "Mobile",
    items: [
      { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "iOS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" },
      { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" }
    ]
  },
  {
    id: "Database",
    label: "Database",
    items: [
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MS SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg" },
      { name: "Parse", icon: "https://cdn.simpleicons.org/parseplatform/611D59" }
    ]
  },
  {
    id: "Cloud",
    label: "Cloud",
    items: [
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" }
    ]
  }
];

function App() {
  const [showPopup, setShowPopup] = useState(true);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [activeServiceTab, setActiveServiceTab] = useState('Website');
  const [activeTechTab, setActiveTechTab] = useState('UI/UX');
  const canvasRef = React.useRef(null);

  // Scroll reveals, cursor spotlight, 3D card tilt & scroll progress calculations
  React.useEffect(() => {
    // 1. IntersectionObserver for scroll reveals
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px'
    });

    const revealElements = document.querySelectorAll('.reveal-element');
    revealElements.forEach(el => observer.observe(el));

    // 2. High-Performance Scroll Progress Indicator & Scroll-To-Top Widget Handler
    const handleScroll = () => {
      const progressEl = document.querySelector('.scroll-progress-bar');
      const scrollTopWidget = document.querySelector('.scroll-top-widget');
      const progressCircle = document.querySelector('.scroll-top-circle-progress');

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressEl) {
        progressEl.style.width = `${scrollPercent}%`;
      }

      if (scrollTopWidget) {
        if (scrollTop > 400) {
          scrollTopWidget.classList.add('visible');
        } else {
          scrollTopWidget.classList.remove('visible');
        }
      }

      if (progressCircle) {
        const radius = 24;
        const circumference = 2 * Math.PI * radius; // ~150.796
        const offset = circumference - (scrollPercent / 100) * circumference;
        progressCircle.style.strokeDashoffset = `${offset}`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial run
    handleScroll();

    // 4. Split 3D Cursor Interactivity Hovers
    const handleMouseOver = (e) => {
      const dot = document.querySelector('.cursor-dot');
      const ring = document.querySelector('.cursor-ring');
      if (!dot || !ring) return;
      const interactive = e.target.closest(
        'a, button, select, input, textarea, .service-card, .solution-detail-card, .va-card, .testimonial-card, .quote-form-card, .logo-container, .top-right a, .sidebar-tab-btn, .follow-text, .nav-dropdown-trigger, .scroll-storyline-node'
      );
      if (interactive) {
        dot.classList.add('hovered');
        ring.classList.add('hovered');
      } else {
        dot.classList.remove('hovered');
        ring.classList.remove('hovered');
      }
    };
    window.addEventListener('mouseover', handleMouseOver);

    // 5. 3D Card Hover Tilting System (Event Delegation)
    const handleCardTilt = (e) => {
      const card = e.target.closest('.service-card, .solution-detail-card, .va-card, .testimonial-card, .quote-form-card');
      if (!card) return;
      
      card.classList.add('tilted');
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const rx = ((rect.height / 2 - y) / (rect.height / 2)) * 8; // rotateX bounds: -8 to 8 deg
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 8;  // rotateY bounds: -8 to 8 deg
      
      card.style.setProperty('--rx', `${rx}deg`);
      card.style.setProperty('--ry', `${ry}deg`);
    };

    const handleCardLeave = (e) => {
      const card = e.target.closest('.service-card, .solution-detail-card, .va-card, .testimonial-card, .quote-form-card');
      if (card) {
        card.classList.remove('tilted');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      }
    };

    window.addEventListener('pointermove', handleCardTilt, { passive: true });
    window.addEventListener('mouseout', handleCardLeave);

    // 6. Viewport Scroll-Triggered Stat Counters using Quadratic Ease-out
    const easeOutQuad = (t) => t * (2 - t);
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (el.classList.contains('counted')) return;
          el.classList.add('counted');
          
          const target = parseInt(el.getAttribute('data-target'), 10) || 0;
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800; // 1.8 seconds duration
          let startTime = null;
          
          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const easedPercentage = easeOutQuad(percentage);
            const currentCount = Math.floor(easedPercentage * target);
            
            el.innerText = `${currentCount}${suffix}`;
            
            if (percentage < 1) {
              requestAnimationFrame(animate);
            } else {
              el.innerText = `${target}${suffix}`;
            }
          };
          
          requestAnimationFrame(animate);
          counterObserver.unobserve(el); // Only run once per viewport entry
        }
      });
    }, {
      threshold: 0.1
    });
    
    const countElements = document.querySelectorAll('.count-animate');
    countElements.forEach(el => counterObserver.observe(el));

    // Cleanup all listeners
    return () => {
      revealElements.forEach(el => observer.unobserve(el));
      countElements.forEach(el => counterObserver.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('pointermove', handleCardTilt);
      window.removeEventListener('mouseout', handleCardLeave);
    };
  }, []);

  // 7. Interactive Particle Network Canvas Effect
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      initParticles();
    };

    class Particle {
      constructor(width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1.5;
        this.baseColor = 'rgba(0, 210, 255, 0.4)';
        this.color = this.baseColor;
      }

      update(width, height) {
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.x += this.vx;
        this.y += this.vy;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x += (dx / distance) * force * 0.8;
            this.y += (dy / distance) * force * 0.8;
            this.color = 'rgba(138, 124, 255, 0.8)';
          } else {
            this.color = this.baseColor;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const density = Math.floor((canvas.width * canvas.height) / 10000);
      const particleCount = Math.min(Math.max(density, 45), 90);
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(canvas.width, canvas.height);
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const alpha = ((100 - dist) / 100) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const alpha = ((mouse.radius - dist) / mouse.radius) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(138, 124, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // 8. Inertia Smooth Scroll Engine
  React.useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let isMoving = false;

    const onWheel = (e) => {
      e.preventDefault();
      
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetY += e.deltaY * 0.95;
      targetY = Math.max(0, Math.min(targetY, maxScroll));
      
      if (!isMoving) {
        isMoving = true;
        tick();
      }
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) > 0.3) {
        currentY += diff * 0.08;
        window.scrollTo(0, currentY);
        requestAnimationFrame(tick);
      } else {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isMoving = false;
      }
    };

    const syncScroll = () => {
      if (!isMoving) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', syncScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', syncScroll);
    };
  }, []);

  // 9. Dual-Stage Spring-Physics 3D Trailing Cursor
  React.useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let ringVX = 0, ringVY = 0;

    const stiffness = 0.08;
    const damping = 0.65;
    const mass = 1.0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('pointermove', handleMouseMove, { passive: true });

    let animationFrameId;
    const animateCursor = () => {
      dotX += (mouseX - dotX) * 0.85;
      dotY += (mouseY - dotY) * 0.85;
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;

      const forceX = (mouseX - ringX) * stiffness;
      const forceY = (mouseY - ringY) * stiffness;
      const accelX = forceX / mass;
      const accelY = forceY / mass;

      ringVX = (ringVX + accelX) * damping;
      ringVY = (ringVY + accelY) * damping;
      ringX += ringVX;
      ringY += ringVY;

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      animationFrameId = requestAnimationFrame(animateCursor);
    };
    animateCursor();

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // 10. Glassmorphic Ambient Parallax Background Orbs
  React.useEffect(() => {
    const orb1 = document.querySelector('.floating-bg-orb-1');
    const orb2 = document.querySelector('.floating-bg-orb-2');
    const orb3 = document.querySelector('.floating-bg-orb-3');
    if (!orb1 && !orb2 && !orb3) return;

    let targetScrollY = window.scrollY;
    let mouseX = 0, mouseY = 0;

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handleMouseMove, { passive: true });

    let animationFrameId;
    const animateOrbs = () => {
      const scrollVal = targetScrollY;
      
      if (orb1) {
        orb1.style.transform = `translate3d(${(mouseX - window.innerWidth / 2) * 0.03}px, ${scrollVal * 0.05 + (mouseY - window.innerHeight / 2) * 0.03}px, 0)`;
      }
      if (orb2) {
        orb2.style.transform = `translate3d(${(window.innerWidth / 2 - mouseX) * 0.02}px, ${scrollVal * -0.03 + (window.innerHeight / 2 - mouseY) * 0.02}px, 0)`;
      }
      if (orb3) {
        orb3.style.transform = `translate3d(${(mouseX - window.innerWidth / 2) * 0.015}px, ${scrollVal * 0.02 + (mouseY - window.innerHeight / 2) * 0.015}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateOrbs);
    };
    animateOrbs();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);



  // 12. Scroll Storyline Sidebar Navigation Tracker
  React.useEffect(() => {
    const navNodes = document.querySelectorAll('.scroll-storyline-node');
    const sections = [
      { id: 'home', selector: '.hero-video-container' },
      { id: 'clients', selector: '.clients-section' },
      { id: 'technology', selector: '.technology-section' },
      { id: 'about', selector: '.about-section' },
      { id: 'services', selector: '.services-section' },
      { id: 'solutions', selector: '.solutions-section' },
      { id: 'value', selector: '.value-added-section' },
      { id: 'contact', selector: '.quote-reviews-section' }
    ];

    const activeNodeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = sections.findIndex(s => entry.target.matches(s.selector));
          if (index !== -1) {
            navNodes.forEach((node, idx) => {
              if (idx === index) {
                node.classList.add('active');
              } else {
                node.classList.remove('active');
              }
            });

            const progress = document.querySelector('.scroll-storyline-progress');
            if (progress) {
              const pct = (index / (sections.length - 1)) * 100;
              progress.style.height = `${pct}%`;
            }
          }
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '-20% 0px -40% 0px'
    });

    sections.forEach(s => {
      const el = document.querySelector(s.selector);
      if (el) activeNodeObserver.observe(el);
    });

    return () => {
      sections.forEach(s => {
        const el = document.querySelector(s.selector);
        if (el) activeNodeObserver.unobserve(el);
      });
    };
  }, []);

  // 13. Dynamic Card Spotlight & Magnetic Hover Buttons
  React.useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;

    const handleCardSpotlight = (e) => {
      const card = e.target.closest('.service-card, .solution-detail-card, .va-card, .testimonial-card, .quote-form-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    };
    window.addEventListener('pointermove', handleCardSpotlight, { passive: true });

    const magneticBtns = document.querySelectorAll('.xpecto-ai, .technology-cta-button, .popup-btn-primary, .popup-btn-secondary, .technology-contact, .chat-bubble');
    
    const handleMagneticMove = (e) => {
      magneticBtns.forEach(btn => {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 65) {
          const strength = 0.25;
          const tx = dx * strength;
          const ty = dy * strength;
          btn.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.05)`;
          btn.style.boxShadow = '0 10px 25px rgba(0, 210, 255, 0.35)';
        } else {
          btn.style.transform = 'translate3d(0, 0, 0) scale(1)';
          btn.style.removeProperty('box-shadow');
        }
      });
    };
    window.addEventListener('pointermove', handleMagneticMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleCardSpotlight);
      window.removeEventListener('pointermove', handleMagneticMove);
      magneticBtns.forEach(btn => {
        btn.style.transform = '';
        btn.style.removeProperty('box-shadow');
      });
    };
  }, []);

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const targetOffset = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: targetOffset - 60,
      behavior: 'smooth'
    });
  };

  const handlePrevProject = () => {
    setCurrentProjectIndex((prev) => (prev === 0 ? projectQuotes.length - 1 : prev - 1));
  };

  const handleNextProject = () => {
    setCurrentProjectIndex((prev) => (prev === projectQuotes.length - 1 ? 0 : prev + 1));
  };

  // Testimonials Carousel State
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handlePrevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Quote Form State & Interactive Actions
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    email: '',
    country: 'India',
    description: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleQuoteChange = (e) => {
    const { name, value } = e.target;
    setQuoteForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.phone || !quoteForm.email || !quoteForm.description) {
      return;
    }
    setFormSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="xpecto-container">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar"></div>

      {/* Dual-Stage Spring Trailing Cursor */}
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>

      {/* Glassmorphic Ambient Parallax Orbs */}
      <div className="floating-bg-orb floating-bg-orb-1"></div>
      <div className="floating-bg-orb floating-bg-orb-2"></div>
      <div className="floating-bg-orb floating-bg-orb-3"></div>

      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-left">
          <span>🇮🇳 Sales: +91 997-139-2828</span>
          <span>🇮🇳 Support: +91 997-188-8346</span>
          <span>🇲🇽 +52-984-278-8753</span>
        </div>
        <div className="top-right">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSdOn6vxhVIJS1Frb-DYyN52o8zIAFf_t7YWXgakqi66q6d2HQ/viewform" target="_blank" rel="noopener noreferrer">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg> 
            Internship
          </a>
          <a href="https://www.xpectoitsolutions.com/contact" target="_blank" rel="noopener noreferrer">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg> 
            Support
          </a>
          <a href="https://www.xpectocrm.com/crm/authentication/login" target="_blank" rel="noopener noreferrer">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg> 
            Client Login
          </a>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-container">
          <svg className="xpecto-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 75 L65 35 M25 35 L65 75" stroke="#00d2ff" strokeWidth="12" strokeLinecap="round" />
            <circle cx="65" cy="35" r="8" fill="#00d2ff" />
          </svg>
          <span className="logo-text">pecto</span>
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <div className="nav-dropdown-wrapper">
            <a href="#" className="nav-dropdown-trigger">About Us <span className="chevron">▼</span></a>
            <div className="nav-dropdown">
              <a href="#">Who We Are</a>
              <a href="#">Our History</a>
              <a href="#">Testimonials</a>
              <a href="#">Clients</a>
              <a href="#">We Work In</a>
              <a href="#">Mission/Vission</a>
              <a href="#">Engagement Module</a>
              <a href="#">Project Methodlogy</a>
            </div>
          </div>
          <div className="nav-dropdown-wrapper mega-dropdown-wrapper">
            <a href="#" className="nav-dropdown-trigger">Services <span className="chevron">▼</span></a>
            <div className="services-mega-dropdown">
              {/* Left Sidebar */}
              <div className="services-mega-sidebar">
                {serviceTabs.map(tab => (
                  <button 
                    key={tab.id}
                    className={`sidebar-tab-btn ${activeServiceTab === tab.id ? 'active' : ''}`}
                    onMouseEnter={() => setActiveServiceTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {/* Right Content */}
              <div className="services-mega-content">
                <div className="services-mega-grid">
                  {serviceTabs.find(tab => tab.id === activeServiceTab)?.items.map((item, idx) => (
                    <div key={idx} className="services-mega-card">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="nav-dropdown-wrapper mega-dropdown-wrapper">
            <a href="#" className="nav-dropdown-trigger">Technology <span className="chevron">▼</span></a>
            <div className="services-mega-dropdown">
              {/* Left Sidebar */}
              <div className="services-mega-sidebar">
                {techTabs.map(tab => (
                  <button 
                    key={tab.id}
                    className={`sidebar-tab-btn ${activeTechTab === tab.id ? 'active' : ''}`}
                    onMouseEnter={() => setActiveTechTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {/* Right Content */}
              <div className="services-mega-content">
                <div className="tech-mega-grid">
                  {techTabs.find(tab => tab.id === activeTechTab)?.items.map((item, idx) => (
                    <div key={idx} className="tech-mega-card">
                      <div className="tech-mega-icon-wrapper">
                        <img src={item.icon} alt={item.name} className="tech-mega-icon-img" />
                      </div>
                      <span className="tech-mega-name">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="nav-dropdown-wrapper">
            <a href="#" className="nav-dropdown-trigger">Industry <span className="chevron">▼</span></a>
            <div className="nav-dropdown">
              <a href="#">Education</a>
              <a href="#">Retail</a>
              <a href="#">Food, Travel & Hotel</a>
              <a href="#">Media & Entertainment</a>
              <a href="#">Real Estate</a>
            </div>
          </div>
          <a href="#">Blogs</a>
          <a href="#">Contact Us</a>
          <a href="#" className="xpecto-ai">Xpecto AI</a>
        </div>
      </nav>

      {/* Main Hero */}
      <div className="hero-video-container reveal-element" style={{ position: 'relative' }}>
        <canvas ref={canvasRef} className="hero-particles-canvas"></canvas>
        


        <video 
          src="/xpecto.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-video"
        />
      </div>

      {/* Clients Section */}
      <section className="clients-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon clients-bg-aws">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 70 C30 80 70 80 80 70" stroke="#FF9900" strokeWidth="6" strokeLinecap="round"/>
            <path d="M75 62 L82 70 L75 78" stroke="#FF9900" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="50" y="52" fontFamily="sans-serif" fontWeight="900" fontSize="30" fill="#232F3E" textAnchor="middle">aws</text>
          </svg>
        </div>
        <div className="floating-bg-icon clients-bg-html5">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 10 L90 10 L82 85 L50 95 L18 85 Z" fill="#E34F26"/>
            <path d="M50 18 L50 86.5 L74 80 L80 26 Z" fill="#EF652A"/>
            <path d="M50 35 L33 35 L34 47 L50 47 M50 58 L35 58 L35 70 L50 75" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50 35 L67 35 L66 47 L50 47 M50 58 L65 58 L64.5 64 L50 68" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="reveal-element">
          <h2 className="clients-title">A Decade Of Empowering Businesses Worldwide</h2>
          <h3 className="clients-subtitle">A Commitment To Deliver Trust And Ethical Practices</h3>
        </div>
        
        <div className="clients-slider reveal-element delay-200">
          <div className="clients-track">
            {clientLogos.map((client, index) => (
              <div key={`logo-1-${index}`} className="client-logo-box">
                <img src={`/r/${clientImages[index]}`} alt={`${client} logo`} className="client-logo-img" />
              </div>
            ))}
            {clientLogos.map((client, index) => (
              <div key={`logo-2-${index}`} className="client-logo-box">
                <img src={`/r/${clientImages[index]}`} alt={`${client} logo`} className="client-logo-img" />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Technology Experience Section */}
      <section className="technology-section">
        <div className="technology-header reveal-element">
          <h2>Offering The Best Experience Of Technology Implementation</h2>
        </div>
        <div className="technology-marquee-container reveal-element delay-100">
          <div className="technology-marquee-row">
            <div className="marquee-track-left">
              {row1.map((tech, index) => (
                <div 
                  key={`t1-a-${index}`} 
                  className="technology-badge" 
                  style={{ 
                    "--brand-color": tech.color, 
                    "--brand-color-glow": tech.glow 
                  }}
                >
                  <div className="technology-icon-wrapper">
                    <img 
                      src={tech.icon} 
                      alt={`${tech.name} logo`} 
                      className="technology-icon-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = e.target.nextSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <span className="technology-icon-fallback" style={{ display: 'none' }}>
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
              {row1.map((tech, index) => (
                <div 
                  key={`t1-b-${index}`} 
                  className="technology-badge" 
                  style={{ 
                    "--brand-color": tech.color, 
                    "--brand-color-glow": tech.glow 
                  }}
                >
                  <div className="technology-icon-wrapper">
                    <img 
                      src={tech.icon} 
                      alt={`${tech.name} logo`} 
                      className="technology-icon-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = e.target.nextSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <span className="technology-icon-fallback" style={{ display: 'none' }}>
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="technology-marquee-row">
            <div className="marquee-track-right">
              {row2.map((tech, index) => (
                <div 
                  key={`t2-a-${index}`} 
                  className="technology-badge" 
                  style={{ 
                    "--brand-color": tech.color, 
                    "--brand-color-glow": tech.glow 
                  }}
                >
                  <div className="technology-icon-wrapper">
                    <img 
                      src={tech.icon} 
                      alt={`${tech.name} logo`} 
                      className="technology-icon-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = e.target.nextSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <span className="technology-icon-fallback" style={{ display: 'none' }}>
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
              {row2.map((tech, index) => (
                <div 
                  key={`t2-b-${index}`} 
                  className="technology-badge" 
                  style={{ 
                    "--brand-color": tech.color, 
                    "--brand-color-glow": tech.glow 
                  }}
                >
                  <div className="technology-icon-wrapper">
                    <img 
                      src={tech.icon} 
                      alt={`${tech.name} logo`} 
                      className="technology-icon-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = e.target.nextSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <span className="technology-icon-fallback" style={{ display: 'none' }}>
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="technology-cta-row reveal-element delay-200">
          <button className="technology-cta-button">REQUEST A FREE CALL →</button>
          <div className="technology-contact">
            <span className="technology-phone-icon">📞</span>
            <span>+91 997 139 2828</span>
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className="about-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon about-bg-react">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="50" cy="50" rx="8" ry="20" stroke="currentColor" strokeWidth="2.5" transform="rotate(0 50 50)"/>
            <ellipse cx="50" cy="50" rx="8" ry="20" stroke="currentColor" strokeWidth="2.5" transform="rotate(60 50 50)"/>
            <ellipse cx="50" cy="50" rx="8" ry="20" stroke="currentColor" strokeWidth="2.5" transform="rotate(120 50 50)"/>
            <circle cx="50" cy="50" r="4" fill="currentColor"/>
          </svg>
        </div>
        <div className="floating-bg-icon about-bg-figma">
          <svg viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 25C25 11.1929 36.1929 0 50 0C63.8071 0 75 11.1929 75 25C75 38.8071 63.8071 50 50 50C36.1929 50 25 38.8071 25 25Z" fill="#F24E1E"/>
            <path d="M25 75C25 61.1929 36.1929 50 50 50C63.8071 50 75 61.1929 75 75C75 88.8071 63.8071 100 50 100C36.1929 100 25 88.8071 25 75Z" fill="#A259FF"/>
            <path d="M25 125C25 111.193 36.1929 100 50 100L75 100L75 125C75 138.807 63.8071 150 50 150C36.1929 150 25 138.807 25 125Z" fill="#0ACF83"/>
            <path d="M75 125C75 111.193 86.1929 100 100 100C113.807 100 125 111.193 125 125C125 138.807 113.807 150 100 150C86.1929 150 75 138.807 75 125Z" fill="#1ABCFE" transform="translate(-50,-50)"/>
            <path d="M75 75C75 61.1929 86.1929 50 100 50C113.807 50 125 61.1929 125 75C125 88.8071 113.807 100 100 100L75 100L75 75Z" fill="#FF7262" transform="translate(-50,-50)"/>
          </svg>
        </div>
        <div className="floating-bg-icon about-bg-js">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#F7DF1E" rx="8"/>
            <path d="M70 70C70 65 67 62 60 62C55 62 53 64 53 67C53 72 70 71 70 82C70 88 65 91 58 91C50 91 46 86 46 80L53 80C53 83 55 85 58 85C62 85 63 83 63 81C63 76 46 77 46 67C46 60 51 56 58 56C65 56 69 60 69 66L70 70ZM85 57L85 85C85 88 83 89 80 89C77 89 75 87 75 84L75 57L82 57L82 82C82 83 83 84 84 84C85 84 85 83 85 82L85 57L85 57Z" fill="#323330"/>
          </svg>
        </div>
        <div className="floating-bg-icon about-bg-node">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 12 L82 30.5 V67.5 L50 86 L18 67.5 V30.5 Z" stroke="#339933" strokeWidth="6" fill="none" strokeLinejoin="round"/>
            <path d="M50 25 L70 36.5 V59.5 L50 71 L30 59.5 V36.5 Z" fill="#339933"/>
          </svg>
        </div>

        <div className="about-left reveal-element">
          <img src="/w3.webp" alt="Proudly serves clients in 23 countries map" className="about-map-image" />
        </div>
        
        <div className="about-right reveal-element delay-200">
          <h4 className="about-subtitle">ABOUT OUR COMPANY</h4>
          <h2 className="about-title">Providing Expert Advice On<br/>Business Consulting,<br/>Planning & Success</h2>
          <p className="about-desc">
            Our Consultation will help to optimizing operations, developing tailored strategies, and achieving long-term growth. Whether you're starting out or scaling up, our comprehensive solutions ensure your business thrives in a competitive market.
          </p>
          
          <div className="experience-box">
            <div className="exp-left">
              <span className="exp-number count-animate" data-target="11" data-suffix="">0</span>
              <span className="exp-text">YEARS<br/>EXPERIENCE<br/>IN CONSULTING</span>
            </div>
            <div className="exp-right">
              <ul className="exp-list">
                <li><span className="arrow-icon">➔</span> Free Consulting</li>
                <li><span className="arrow-icon">➔</span> Tailored Solutions</li>
                <li><span className="arrow-icon">➔</span> Managed Service</li>
              </ul>
            </div>
          </div>
          
          <div className="contact-blocks">
            <div className="contact-block">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-info">
                <span className="contact-label">For Sales</span>
                <span className="contact-value">+91 997 139 2828</span>
              </div>
            </div>
            <div className="contact-block">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-info">
                <span className="contact-label">For Support</span>
                <span className="contact-value">+91 0120-4331618</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="reveal-element">
          <h4 className="services-subtitle">WHAT WE OFFER</h4>
          <h2 className="services-title">Let's Discover Our Services</h2>
        </div>
        
        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card reveal-element">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Website<br/>Development</h3>
            </div>
            <p className="service-card-desc">We offer professional website creation services, delivering custom designs, responsive layouts, and functionality</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>

          {/* Card 2 */}
          <div className="service-card reveal-element delay-100">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                  <line x1="14" y1="4" x2="10" y2="20"></line>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Application<br/>Development</h3>
            </div>
            <p className="service-card-desc">Web applications provide interactive user experiences and access to online services through web browsers</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>

          {/* Card 3 */}
          <div className="service-card reveal-element delay-200">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Custom<br/>Application</h3>
            </div>
            <p className="service-card-desc">Designed to fit precise needs, custom applications enhance productivity and provide competitive advantage</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>

          {/* Card 4 */}
          <div className="service-card reveal-element delay-300">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Mobile<br/>Application</h3>
            </div>
            <p className="service-card-desc">Mobile apps make daily tasks easier and connect users instantly, enhancing convenience</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>

          {/* Card 5 */}
          <div className="service-card reveal-element delay-400">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Digital<br/>Marketing</h3>
            </div>
            <p className="service-card-desc">Digital marketing uses online tools and strategies to boost brand visibility and engagement</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>

          {/* Card 6 */}
          <div className="service-card reveal-element delay-500">
            <div className="service-card-header">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <div className="service-header-divider"></div>
              <h3 className="service-card-title">Cloud /<br/>Hosting</h3>
            </div>
            <p className="service-card-desc">Secure your website with SSL certificates to protect user data and enhance trust online</p>
            <button className="service-card-btn">READ MORE &rarr;</button>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="solutions-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon solutions-bg-docker">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 50 Q20 53 30 50 T50 50 T70 50 Q85 45 90 35 Q85 30 75 35 Q70 20 55 25 Q50 15 35 25 Q30 20 20 28 Q10 32 10 50" fill="#0db7ed"/>
            <rect x="25" y="32" width="6" height="6" fill="#0db7ed"/>
            <rect x="33" y="32" width="6" height="6" fill="#0db7ed"/>
            <rect x="41" y="32" width="6" height="6" fill="#0db7ed"/>
            <rect x="49" y="32" width="6" height="6" fill="#0db7ed"/>
            <rect x="29" y="24" width="6" height="6" fill="#0db7ed"/>
            <rect x="37" y="24" width="6" height="6" fill="#0db7ed"/>
            <rect x="45" y="24" width="6" height="6" fill="#0db7ed"/>
            <rect x="33" y="16" width="6" height="6" fill="#0db7ed"/>
            <rect x="41" y="16" width="6" height="6" fill="#0db7ed"/>
          </svg>
        </div>
        <div className="floating-bg-icon solutions-bg-gcp">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" stroke="#4285F4" strokeWidth="6" fill="none" strokeLinejoin="round"/>
            <path d="M50 25 L72 37 L72 63 L50 75 L28 63 L28 37 Z" fill="#4285F4"/>
            <path d="M50 25 L72 37 L50 49 L28 37 Z" fill="#34A853"/>
            <path d="M28 37 L50 49 L50 75 L28 63 Z" fill="#EA4335"/>
            <path d="M72 37 L72 63 L50 75 L50 49 Z" fill="#FBBC05"/>
          </svg>
        </div>

        {/* Top Part: Cloud Solutions */}
        <div className="cloud-solutions">
          <div className="reveal-element">
            <h4 className="solutions-subtitle">END-TO-END MANAGED SOLUTIONS</h4>
            <h2 className="solutions-title">Cloud Solutions That Scale With Your Business</h2>
            <p className="solutions-desc">
              From planning to continuous optimization, we handle everything — architecture design, seamless migration,<br/>
              proactive monitoring, and managed services across AWS, Azure, GCP, and hybrid infrastructures — helping you<br/>
              innovate faster while reducing operational complexity.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card reveal-element">
              <h3 className="stat-number count-animate" data-target="4000" data-suffix="+">0+</h3>
              <p className="stat-label">Successful Projects</p>
            </div>
            <div className="stat-card reveal-element delay-100">
              <h3 className="stat-number count-animate" data-target="11" data-suffix="+ Year">0+ Year</h3>
              <p className="stat-label">Experience</p>
            </div>
            <div className="stat-card reveal-element delay-200">
              <h3 className="stat-number count-animate" data-target="500" data-suffix="+">0+</h3>
              <p className="stat-label">Clients</p>
            </div>
            <div className="stat-card reveal-element delay-300">
              <h3 className="stat-number count-animate" data-target="80" data-suffix="+">0+</h3>
              <p className="stat-label">From Reference</p>
            </div>
          </div>
        </div>

        {/* Bottom Part: Digital Solutions */}
        <div className="digital-solutions">
          <div className="reveal-element">
            <h2 className="digital-title">End-to-End Digital Solutions</h2>
            <p className="digital-desc">
              From custom applications and mobile development to cloud and email solutions, we provide<br/>
              scalable, secure, and future-ready services.
            </p>
          </div>

          <div className="solutions-cards-grid">
            {/* Card 1 */}
            <div className="solution-detail-card reveal-element">
              <div className="solution-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#fff"></polygon>
                </svg>
              </div>
              <h3 className="solution-card-title">Advisory & Strategy</h3>
              <ul className="solution-list">
                <li><span className="check-icon">✔</span> <span>Requirement Analysis & Technology Consultation</span></li>
                <li><span className="check-icon">✔</span> <span>Solution Architecture & Scalability Planning</span></li>
                <li><span className="check-icon">✔</span> <span>UI/UX Consulting for Web & Mobile Apps</span></li>
                <li><span className="check-icon">✔</span> <span>Security, Compliance & Performance Reviews</span></li>
                <li><span className="check-icon">✔</span> <span>Digital Transformation & Automation Roadmaps</span></li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="solution-detail-card reveal-element delay-150">
              <div className="solution-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
                  <polyline points="12 12 12 8 9 11"></polyline>
                  <polyline points="12 8 15 11"></polyline>
                </svg>
              </div>
              <h3 className="solution-card-title">Build & Deploy</h3>
              <ul className="solution-list">
                <li><span className="check-icon">✔</span> <span>Custom Web & Enterprise Application Development</span></li>
                <li><span className="check-icon">✔</span> <span>Mobile App Development (iOS, Android, React Native, Flutter)</span></li>
                <li><span className="check-icon">✔</span> <span>API Development & Third-Party Integrations</span></li>
                <li><span className="check-icon">✔</span> <span>Cloud-Native Applications (AWS, Azure, GCP)</span></li>
                <li><span className="check-icon">✔</span> <span>Email & Communication Solutions (Google Workspace, Microsoft 365, WhatsApp API)</span></li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="solution-detail-card reveal-element delay-300">
              <div className="solution-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
              </div>
              <h3 className="solution-card-title">Operate & Enhance</h3>
              <ul className="solution-list">
                <li><span className="check-icon">✔</span> <span>Future Ready, Managed Services & Maintenance</span></li>
                <li><span className="check-icon">✔</span> <span>Application Optimization & Version Upgrades</span></li>
                <li><span className="check-icon">✔</span> <span>Continuous Monitoring, Backup & Disaster Recovery</span></li>
                <li><span className="check-icon">✔</span> <span>DevOps & CI/CD Automation</span></li>
                <li><span className="check-icon">✔</span> <span>Cost Optimization</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Value Added Services */}
      <section className="value-added-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon value-bg-wordpress">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="45" stroke="#21759b" strokeWidth="6"/>
            <path d="M50 8 A42 42 0 0 1 80 80 L68 47 L74 47 L61 14 L50 45 L39 14 L26 47 L32 47 L20 80 A42 42 0 0 1 50 8 Z" fill="#21759b"/>
            <path d="M22 81 L35 44 L44 71 A40 40 0 0 1 22 81 Z M78 81 L56 71 L65 44 L78 81 Z" fill="#21759b"/>
          </svg>
        </div>
        <div className="floating-bg-icon value-bg-shopify">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 30 L70 30 L80 90 L20 90 Z" fill="#95bf47"/>
            <path d="M35 30 C35 15 65 15 65 30" stroke="#95bf47" strokeWidth="6" fill="none"/>
            <path d="M40 45 L60 45" stroke="#7ab53c" strokeWidth="5" strokeLinecap="round"/>
            <path d="M50 35 L50 55" stroke="#7ab53c" strokeWidth="5" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="value-added-container">
          <div className="reveal-element">
            <h2 className="value-added-title">Value-Added Services</h2>
          </div>
          
          <div className="value-added-grid">
            {/* Card 1 */}
            <div className="va-card reveal-element">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <h4 className="va-card-title">Google Workspace</h4>
              <p className="va-card-desc">Setup, management, and automation of Gmail, Drive, and collaborative apps for businesses.</p>
            </div>

            {/* Card 2 */}
            <div className="va-card reveal-element delay-100">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h4 className="va-card-title">Microsoft Office 365</h4>
              <p className="va-card-desc">Licensing, deployment, and advanced security for Outlook, Teams, and productivity tools.</p>
            </div>

            {/* Card 3 */}
            <div className="va-card reveal-element delay-200">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2"></path>
                </svg>
              </div>
              <h4 className="va-card-title">AWS Cloud</h4>
              <p className="va-card-desc">Cloud architecture, DevOps pipelines, and fully managed AWS services with cost optimization.</p>
            </div>

            {/* Card 4 */}
            <div className="va-card reveal-element delay-300">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                </svg>
              </div>
              <h4 className="va-card-title">Azure Cloud</h4>
              <p className="va-card-desc">Comprehensive Azure solutions including infrastructure setup, Active Directory, app hosting, and enterprise-grade security.</p>
            </div>

            {/* Card 5 */}
            <div className="va-card reveal-element delay-400">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </div>
              <h4 className="va-card-title">WhatsApp Business API</h4>
              <p className="va-card-desc">Automated messaging, customer engagement, and CRM integration with WhatsApp Business API.</p>
            </div>

            {/* Card 6 */}
            <div className="va-card reveal-element delay-500">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2 2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
              </div>
              <h4 className="va-card-title">Managed Services</h4>
              <p className="va-card-desc">Design, development, maintenance, feature enhancements, cloud monitoring, and backups so you can focus on your business.</p>
            </div>

            {/* Card 7 */}
            <div className="va-card reveal-element delay-200">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                </svg>
              </div>
              <h4 className="va-card-title">API Development & Integration</h4>
              <p className="va-card-desc">Custom API design, integration, and automation with third-party platforms and services.</p>
            </div>

            {/* Card 8 */}
            <div className="va-card reveal-element delay-300">
              <div className="va-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 3 21 3 21 8"></polyline>
                  <line x1="4" y1="14" x2="21" y2="3"></line>
                  <polyline points="8 21 3 21 3 16"></polyline>
                  <line x1="20" y1="10" x2="3" y2="21"></line>
                </svg>
              </div>
              <h4 className="va-card-title">Migration</h4>
              <p className="va-card-desc">Seamless cloud migration with zero downtime, data security, and optimized performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar Section */}
      <section className="stats-bar-section">
        <div className="stats-bar-container">
          <div className="stat-bar-item reveal-element">
            <div className="stat-bar-icon-wrapper">
              <svg className="stat-bar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <div className="stat-bar-text">
              <span className="stat-bar-number count-animate" data-target="4000" data-suffix="+">0+</span>
              <span className="stat-bar-label">Successful Projects</span>
            </div>
          </div>

          <div className="stat-bar-item reveal-element delay-100">
            <div className="stat-bar-icon-wrapper">
              <svg className="stat-bar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="stat-bar-text">
              <span className="stat-bar-number count-animate" data-target="11" data-suffix="+">0+</span>
              <span className="stat-bar-label">Years of Experience</span>
            </div>
          </div>

          <div className="stat-bar-item reveal-element delay-200">
            <div className="stat-bar-icon-wrapper">
              <svg className="stat-bar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
              </svg>
            </div>
            <div className="stat-bar-text">
              <span className="stat-bar-number count-animate" data-target="500" data-suffix="+">0+</span>
              <span className="stat-bar-label">Satisfied Clients</span>
            </div>
          </div>

          <div className="stat-bar-item reveal-element delay-300">
            <div className="stat-bar-icon-wrapper">
              <svg className="stat-bar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <div className="stat-bar-text">
              <span className="stat-bar-number count-animate" data-target="80" data-suffix="%">0%</span>
              <span className="stat-bar-label">From Reference</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote & Reviews Section */}
      <section className="quote-reviews-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon quote-bg-tailwind">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 25C37.5 25 29.2 31.2 25 43.8C29.2 37.5 35.4 35.4 43.8 37.5C48.5 38.7 51.9 42.1 55.7 46C61.9 52.3 69.8 60.3 87.5 60.3C100 60.3 108.3 54.2 112.5 41.7C108.3 47.9 102.1 50 93.8 47.9C89.1 46.7 85.7 43.3 81.9 39.4C75.7 33.1 67.8 25 50 25ZM25 60.3C12.5 60.3 4.2 66.5 0 79C4.2 72.8 10.4 70.7 18.8 72.8C23.5 74 26.9 77.4 30.7 81.3C36.9 87.6 44.8 95.6 62.5 95.6C75 95.6 83.3 89.4 87.5 76.9C83.3 83.1 77.1 85.2 68.8 83.1C64.1 81.9 60.7 78.5 56.9 74.6C50.7 68.3 42.8 60.3 25 60.3Z" fill="#06B6D4" transform="scale(0.8) translate(10, 5)"/>
          </svg>
        </div>
        <div className="floating-bg-icon quote-bg-css3">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 10 L90 10 L82 85 L50 95 L18 85 Z" fill="#1572B6"/>
            <path d="M50 18 L50 86.5 L74 80 L80 26 Z" fill="#33A9FF"/>
            <path d="M50 35 L33 35 L34 47 L50 47 M50 58 L35 58 L35 70 L50 75" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50 35 L67 35 L66 47 L50 47 M50 58 L65 58 L64.5 64 L50 68" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="quote-reviews-container">
          
          {/* Quote Form Card */}
          <div className="quote-form-card reveal-element">
            <h3>Get A Quote</h3>
            {formSubmitted ? (
              <div className="form-success-message" style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '50px', marginBottom: '20px', color: '#00b4d8' }}>✓</div>
                <h4 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px', color: '#1a2258' }}>Request Received!</h4>
                <p style={{ color: '#555b7d', fontSize: '14px', lineHeight: '1.6' }}>
                  Thank you for reaching out. Our software strategy experts will review your request and get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  style={{
                    marginTop: '20px',
                    border: 'none',
                    background: '#f1f5f9',
                    color: '#1a2258',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit}>
                <div className="form-group">
                  <label htmlFor="quote-name"><span className="required">*</span> Your Name</label>
                  <input 
                    type="text" 
                    id="quote-name" 
                    name="name" 
                    placeholder="Your Name" 
                    value={quoteForm.name} 
                    onChange={handleQuoteChange} 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="quote-phone"><span className="required">*</span> Phone Number</label>
                  <input 
                    type="tel" 
                    id="quote-phone" 
                    name="phone" 
                    placeholder="Phone Number" 
                    value={quoteForm.phone} 
                    onChange={handleQuoteChange} 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="quote-email"><span className="required">*</span> Email Address</label>
                  <input 
                    type="email" 
                    id="quote-email" 
                    name="email" 
                    placeholder="Email Address" 
                    value={quoteForm.email} 
                    onChange={handleQuoteChange} 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="quote-country"><span className="required">*</span> Country</label>
                  <select 
                    id="quote-country" 
                    name="country" 
                    value={quoteForm.country} 
                    onChange={handleQuoteChange}
                    required
                  >
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="Mexico">Mexico</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="quote-description"><span className="required">*</span> Description</label>
                  <textarea 
                    id="quote-description" 
                    name="description" 
                    placeholder="Tell us about your project..." 
                    rows="4" 
                    value={quoteForm.description} 
                    onChange={handleQuoteChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="quote-submit-btn">Send Message</button>
              </form>
            )}
          </div>

          {/* Testimonials Side */}
          <div className="testimonials-side reveal-element delay-200">
            <div className="testimonials-carousel-wrapper">
              
              {/* Quote Icon Badge */}
              <div className="quote-icon-badge">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.192 15.757c0-.907-.188-1.754-.565-2.54a5.72 5.72 0 0 1-1.495-2.22 5.8 5.8 0 0 1-.529-2.315 5.72 5.72 0 0 1 1.62-4.07 5.7 5.7 0 0 1 4.108-1.612 5.7 5.7 0 0 1 4.12 1.613 5.72 5.72 0 0 1 1.62 4.07c0 3.061-1.214 5.82-3.643 8.274l-.774.774-3.467-2.074zm-8 0c0-.907-.188-1.754-.565-2.54A5.72 5.72 0 0 1 1.132 11c-.353-.8-.529-1.57-.529-2.315a5.72 5.72 0 0 1 1.62-4.07A5.7 5.7 0 0 1 6.331 3a5.7 5.7 0 0 1 4.12 1.613 5.72 5.72 0 0 1 1.62 4.07c0 3.061-1.214 5.82-3.643 8.274l-.774.774-3.467-2.074z" transform="scale(-1, 1) translate(-24, 0)"/>
                </svg>
              </div>

              {/* Active Testimonial Card */}
              <div key={currentTestimonialIndex} className="testimonial-card">
                <h3 className="testimonial-author">{testimonials[currentTestimonialIndex].name}</h3>
                <span className="testimonial-company">{testimonials[currentTestimonialIndex].company}</span>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill={i < testimonials[currentTestimonialIndex].rating ? "#00b4d8" : "rgba(255,255,255,0.2)"} style={{ width: '18px', height: '18px', marginRight: '4px' }}>
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  ))}
                </div>
                <p className="testimonial-text">
                  "{testimonials[currentTestimonialIndex].text}"
                </p>
              </div>

              {/* Peek Card (shows next testimonial on the side) */}
              <div className="testimonial-peek-card">
                <div className="peek-quote-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.192 15.757c0-.907-.188-1.754-.565-2.54a5.72 5.72 0 0 1-1.495-2.22 5.8 5.8 0 0 1-.529-2.315 5.72 5.72 0 0 1 1.62-4.07 5.7 5.7 0 0 1 4.108-1.612 5.7 5.7 0 0 1 4.12 1.613 5.72 5.72 0 0 1 1.62 4.07c0 3.061-1.214 5.82-3.643 8.274l-.774.774-3.467-2.074zm-8 0c0-.907-.188-1.754-.565-2.54A5.72 5.72 0 0 1 1.132 11c-.353-.8-.529-1.57-.529-2.315a5.72 5.72 0 0 1 1.62-4.07A5.7 5.7 0 0 1 6.331 3a5.7 5.7 0 0 1 4.12 1.613 5.72 5.72 0 0 1 1.62 4.07c0 3.061-1.214 5.82-3.643 8.274l-.774.774-3.467-2.074z" transform="scale(-1, 1) translate(-24, 0)"/>
                  </svg>
                </div>
                <h4 className="peek-author">{testimonials[(currentTestimonialIndex + 1) % testimonials.length].name}</h4>
                <span className="peek-company">{testimonials[(currentTestimonialIndex + 1) % testimonials.length].company}</span>
                <div className="peek-stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill={i < testimonials[(currentTestimonialIndex + 1) % testimonials.length].rating ? "#00b4d8" : "rgba(255,255,255,0.1)"} style={{ width: '14px', height: '14px', marginRight: '4px' }}>
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  ))}
                </div>
                <p className="peek-text" style={{ fontSize: '13px', lineHeight: '1.6', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  "{testimonials[(currentTestimonialIndex + 1) % testimonials.length].text}"
                </p>
              </div>

            </div>

            {/* Navigation Arrows */}
            <div className="testimonials-nav">
              <button className="nav-arrow" onClick={handlePrevTestimonial} aria-label="Previous testimonial">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
              </button>
              <button className="nav-arrow" onClick={handleNextTestimonial} aria-label="Next testimonial">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
            
          </div>
          
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon projects-bg-mongodb">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 5 C50 5 80 30 80 55 C80 80 50 95 50 95 C50 95 20 80 20 55 C20 30 50 5 Z" fill="#47A248"/>
            <path d="M50 5 C50 5 65 30 65 55 C65 75 50 90 50 90 Z" fill="#589636"/>
            <path d="M50 95 L50 5" stroke="#3F3F3F" strokeWidth="4"/>
          </svg>
        </div>
        <div className="floating-bg-icon projects-bg-python">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 5 C30 5 25 15 25 25 L25 35 L50 35 L50 40 L30 40 C15 40 10 45 10 65 C10 80 20 85 35 85 L42 85 L42 75 C42 65 48 60 58 60 L75 60 C85 60 90 55 90 35 C90 15 80 5 50 5 Z" fill="#3776AB"/>
            <path d="M50 95 C70 95 75 85 75 75 L75 65 L50 65 L50 60 L70 60 C85 60 90 55 90 35 C90 20 80 15 65 15 L58 15 L58 25 C58 35 52 40 42 40 L25 40 C15 40 10 45 10 65 C10 85 20 95 50 95 Z" fill="#FFE052"/>
            <circle cx="37" cy="18" r="4.5" fill="#FFFFFF"/>
            <circle cx="63" cy="82" r="4.5" fill="#FFFFFF"/>
          </svg>
        </div>

        <div className="projects-header reveal-element">
          <h4 className="projects-subtitle">OUR PROJECTS</h4>
          <h2 className="projects-title">We Provide Solutions To<br/>Big & Small Organizations For Work</h2>
        </div>
        
        <div className="projects-carousel reveal-element delay-200">
          <button className="carousel-btn prev-btn" onClick={handlePrevProject}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          
          <div className="carousel-slide">
            <div className="carousel-card">
              <h3 className="carousel-card-title">{projectQuotes[currentProjectIndex].title}</h3>
              <p className="carousel-card-desc">
                {projectQuotes[currentProjectIndex].desc}
              </p>
            </div>
            <div className="carousel-image-wrapper">
              <div className="vertical-scroller">
                <img src="/t/1w.webp" alt="Project 1" className="scrolling-image" />
                <img src="/t/2w.webp" alt="Project 2" className="scrolling-image" />
                <img src="/t/3w.png" alt="Project 3" className="scrolling-image" />
                <img src="/t/4w.webp" alt="Project 4" className="scrolling-image" />
                {/* Duplicate set for seamless infinite scrolling */}
                <img src="/t/1w.webp" alt="Project 1" className="scrolling-image" />
                <img src="/t/2w.webp" alt="Project 2" className="scrolling-image" />
                <img src="/t/3w.png" alt="Project 3" className="scrolling-image" />
                <img src="/t/4w.webp" alt="Project 4" className="scrolling-image" />
              </div>
            </div>
          </div>
          
          <button className="carousel-btn next-btn" onClick={handleNextProject}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
        
        <div className="portfolio-link-wrapper reveal-element delay-300">
          <a href="#" className="portfolio-link">PORTFOLIO - WEB/APPS & MOBILE</a>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="partners-section">
        {/* Floating background 3D-like tech logos */}
        <div className="floating-bg-icon partners-bg-typescript">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#3178C6" rx="8"/>
            <path d="M30 30 L50 30 M40 30 L40 80 M55 58 Q55 50 65 50 T75 58 T68 76 Q60 80 55 70" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="floating-bg-icon partners-bg-bootstrap">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#7952B3" rx="16"/>
            <path d="M30 22 H55 C65 22 72 26 72 34 C72 40 68 44 60 46 C69 48 74 53 74 61 C74 70 66 78 54 78 H30 Z M44 34 V45 H53 C58 45 60 43 60 39 C60 35 58 34 53 34 Z M44 54 V66 H55 C60 66 63 64 63 60 C63 56 60 54 55 54 Z" fill="#FFFFFF"/>
          </svg>
        </div>

        <div className="reveal-element">
          <h2 className="partners-title">Our Partners</h2>
          <div className="partners-grid">
            {/* Microsoft Partner */}
            <div className="partner-logo-box reveal-element">
              <svg className="partner-logo-svg" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="10" width="13" height="13" fill="#F25022"/>
                <rect x="25" y="10" width="13" height="13" fill="#7FBA00"/>
                <rect x="10" y="25" width="13" height="13" fill="#00A4EF"/>
                <rect x="25" y="25" width="13" height="13" fill="#FFB900"/>
                <text x="48" y="22" fontFamily="'Segoe UI', 'Inter', sans-serif" fontWeight="600" fontSize="16" fill="#333333">Microsoft</text>
                <text x="48" y="36" fontFamily="'Segoe UI', 'Inter', sans-serif" fontWeight="400" fontSize="13" fill="#555555">Partner</text>
              </svg>
            </div>

            {/* Interakt */}
            <div className="partner-logo-box reveal-element delay-100">
              <svg className="partner-logo-svg" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M90 5 C86 5 82 8 82 13 L82 17 L98 17 L98 13 C98 8 94 5 90 5 Z" fill="#00B894"/>
                <rect x="78" y="15" width="24" height="22" rx="6" fill="#00B894"/>
                <circle cx="85" cy="23" r="2" fill="#FFFFFF"/>
                <circle cx="95" cy="23" r="2" fill="#FFFFFF"/>
                <path d="M86 28 C88 31 92 31 94 28" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                <text x="90" y="50" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="13" fill="#111111" textAnchor="middle">interakt</text>
                <text x="90" y="58" fontFamily="'Inter', sans-serif" fontWeight="500" fontSize="6" fill="#666666" textAnchor="middle">a product by Jio | Haptik</text>
              </svg>
            </div>

            {/* AWS Partner */}
            <div className="partner-logo-box reveal-element delay-200">
              <svg className="partner-logo-svg" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 27 C15 31 23 31 27 27" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M25 24 L28 27 L25 30" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="18" y="24" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="20" fill="#232F3E" letterSpacing="-1">aws</text>
                <text x="48" y="20" fontFamily="'Inter', sans-serif" fontWeight="400" fontSize="13" fill="#555555">partner</text>
                <text x="48" y="34" fontFamily="'Inter', sans-serif" fontWeight="600" fontSize="13" fill="#232F3E">network</text>
              </svg>
            </div>

            {/* Monday.com Partner */}
            <div className="partner-logo-box reveal-element delay-300">
              <svg className="partner-logo-svg" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M90 5 L120 12 L120 38 L90 55 L60 38 L60 12 Z" fill="#615BFF"/>
                <circle cx="82" cy="18" r="2.5" fill="#FF3D57"/>
                <circle cx="90" cy="18" r="2.5" fill="#FFCC00"/>
                <circle cx="98" cy="18" r="2.5" fill="#00C875"/>
                <text x="90" y="28" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="8" fill="#FFFFFF" textAnchor="middle">monday.com</text>
                <text x="90" y="38" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="9" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">Partner</text>
                <text x="90" y="47" fontFamily="'Inter', sans-serif" fontWeight="500" fontSize="6" fill="#D3D1FF" textAnchor="middle" letterSpacing="1">CERTIFIED</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-header reveal-element">
          <h2 className="footer-brand-title">Xpecto® IT Solutions Pvt Ltd</h2>
          <span className="footer-brand-subtitle">A Reference Based Company</span>
        </div>

        <div className="footer-columns-grid">
          {/* Expertise Column */}
          <div className="footer-column reveal-element">
            <h3 className="footer-column-title">Expertise</h3>
            <ul className="footer-links-list">
              <li><a href="#">Website Development</a></li>
              <li><a href="#">Web Applications</a></li>
              <li><a href="#">Custom Applications</a></li>
              <li><a href="#">Mobile Applications</a></li>
              <li><a href="#">Digital Marketing</a></li>
              <li><a href="#">Cloud / Hosting</a></li>
              <li><a href="#">Email Solutions</a></li>
              <li><a href="#">Web / Mobile Maintenance</a></li>
            </ul>
          </div>

          {/* Consulting Column */}
          <div className="footer-column reveal-element delay-100">
            <h3 className="footer-column-title">Consulting</h3>
            <ul className="footer-links-list">
              <li><a href="#">Blockchain</a></li>
              <li><a href="#">Artificial Intelligence</a></li>
              <li><a href="#">Information of Technology (IOT)</a></li>
              <li><a href="#">NFT</a></li>
              <li><a href="#">Digital Transformation</a></li>
              <li><a href="#">ChatBot</a></li>
              <li><a href="#">Web 3.0</a></li>
            </ul>
          </div>

          {/* Hire Column */}
          <div className="footer-column reveal-element delay-200">
            <h3 className="footer-column-title">Hire</h3>
            <ul className="footer-links-list">
              <li><a href="#">Full Stack Developers</a></li>
              <li><a href="#">Web Developers</a></li>
              <li><a href="#">MERN Stack Developers</a></li>
              <li><a href="#">UI/UX Designers</a></li>
              <li><a href="#">Others</a></li>
            </ul>
          </div>

          {/* Informations Column */}
          <div className="footer-column reveal-element delay-300">
            <h3 className="footer-column-title">Informations</h3>
            <ul className="footer-links-list">
              <li><a href="#">Who We Are</a></li>
              <li><a href="#">Clients</a></li>
              <li><a href="#">We Work In</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Row containing trust badges and social profiles */}
        <div className="footer-bottom-row reveal-element delay-300">
          
          {/* Trust Badges Container */}
          <div className="trust-badges-container">
            {/* D&B Registered Badge */}
            <svg width="45" height="45" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="25" cy="25" r="22" fill="#0A2240"/>
              <circle cx="25" cy="25" r="19" stroke="#00A4EF" strokeWidth="1.5" strokeDasharray="3 3"/>
              <text x="25" y="29" fontFamily="'Georgia', serif" fontWeight="bold" fontSize="13" fill="#FFFFFF" textAnchor="middle">D&B</text>
            </svg>

            <div className="trust-badge-divider"></div>

            {/* Clutch Badge */}
            <svg width="65" height="25" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="5" y="30" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="28" fill="#1E2022">Clutch</text>
              <circle cx="92" cy="18" r="4" fill="#FF5A5F"/>
            </svg>

            <div className="trust-badge-divider"></div>

            {/* Top Software Developers Badge */}
            <svg width="70" height="45" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 10 H100 V50 L60 70 L20 50 Z" fill="#0F172A"/>
              <polygon points="60 15 63 22 71 23 65 28 67 36 60 32 53 36 55 28 49 23 57 22" fill="#FFB900"/>
              <text x="60" y="48" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="9" fill="#FFFFFF" textAnchor="middle">★ TOP ★</text>
              <text x="60" y="60" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="8" fill="#38BDF8" textAnchor="middle">DEVELOPERS</text>
            </svg>

            <div className="trust-badge-divider"></div>

            {/* Top Custom Software Development Badge */}
            <svg width="70" height="45" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="40" r="30" fill="#0284C7"/>
              <circle cx="60" cy="40" r="26" stroke="#FFFFFF" strokeDasharray="2 2"/>
              <text x="60" y="36" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="8" fill="#FFFFFF" textAnchor="middle">★★★★★</text>
              <text x="60" y="46" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="7" fill="#FFFFFF" textAnchor="middle">TOP CUSTOM</text>
              <text x="60" y="54" fontFamily="'Inter', sans-serif" fontWeight="600" fontSize="6" fill="#E0F2FE" textAnchor="middle">DEVELOPER</text>
            </svg>
          </div>

          {/* Social Profiles */}
          <div className="footer-social-wrapper">
            <span className="footer-social-label">Follow Us On:</span>
            <div className="footer-social-icons">
              <a href="#" className="footer-social-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Medium">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm5.74 0c0 3.51-1.3 6.36-2.9 6.36S13.48 15.51 13.48 12s1.3-6.36 2.9-6.36 2.9 2.85 2.9 6.36zm4.72 0c0 3.01-.31 5.46-.7 5.46s-.7-2.45-.7-5.46.31-5.46.7-5.46.7 2.45.7 5.46z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Pinterest">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="2" x2="6" y2="22"></line>
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.27 2.68 7.91 6.46 9.35-.09-.8-.17-2.02.04-2.89l1.67-7.07s-.43-.85-.43-2.1c0-1.97 1.14-3.44 2.56-3.44 1.21 0 1.79.91 1.79 2.01 0 1.21-.77 3.03-1.17 4.71-.33 1.42.71 2.58 2.11 2.58 2.53 0 4.48-2.67 4.48-6.52 0-3.41-2.45-5.8-5.95-5.8-4.06 0-6.44 3.04-6.44 6.19 0 1.22.47 2.53 1.06 3.25a.39.39 0 0 1 .09.37l-.39 1.62c-.06.27-.22.37-.51.24-1.93-.9-3.14-3.72-3.14-5.99 0-4.88 3.55-9.36 10.22-9.36 5.37 0 9.54 3.82 9.54 8.94 0 5.33-3.36 9.63-8.03 9.63-1.57 0-3.04-.81-3.55-1.78l-.97 3.68c-.35 1.34-1.3 3.02-1.94 4.08C10.52 21.83 11.25 22 12c0 5.52 4.48 10 10 10s10-4.48 10-10c0-5.52-4.48-10-10-10z"></path>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Google">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.985 0-.74-.078-1.3-.173-1.86H12.24z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <div className="social-sidebar">
        <span className="follow-text">FOLLOW US</span>
        <div className="social-line"></div>
        <div className="social-icons">
          <a href="#">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 2H3v16h5v4l4-4h9z"></path>
            </svg>
          </a>
          <a href="#">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
            </svg>
          </a>
          <a href="#">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="#">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a href="#">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
        </div>
      </div>
      
      <div className="chat-widget">
        <div className="chat-bubble">
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
             <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
        </div>
        <div className="chat-text">Chat with us</div>
      </div>

      {/* Xpecto AI Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-container">
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <h2 className="popup-title">
              <span className="text-light">Xpecto</span> <span className="text-gradient-pink">AI</span>
            </h2>
            <p className="popup-desc">
              Looking for AI Automation, AI Chatbots,<br/>
              Customer Support Automation or Smart<br/>
              Business Solutions?
            </p>
            <button className="popup-btn-primary">Explore AI Solutions &rarr;</button>
            <button className="popup-btn-secondary">Looking for AI Chatbot?</button>
          </div>
        </div>
      )}

      {/* Scroll-to-Top Rocket Progress Widget */}
      <div className="scroll-top-widget" onClick={scrollToTop} aria-label="Scroll to top">
        <svg className="scroll-top-svg-ring" viewBox="0 0 56 56">
          <defs>
            <linearGradient id="scroll-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2ff" />
              <stop offset="100%" stopColor="#8a7cff" />
            </linearGradient>
          </defs>
          <circle className="scroll-top-circle-bg" cx="28" cy="28" r="24" />
          <circle 
            className="scroll-top-circle-progress" 
            cx="28" 
            cy="28" 
            r="24" 
            strokeDasharray="150.8" 
            strokeDashoffset="150.8" 
          />
        </svg>
        {/* Rocket Icon */}
        <svg 
          className="scroll-top-rocket" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M4.5 16.5c-1.5 1.25-2.5 3.5-2.5 3.5s2.25-1 3.5-2.5M19.5 4.5c1.5-1.25 2.5-3.5 2.5-3.5s-2.25 1-3.5 2.5" />
          <path d="M12 12L4 20l4 2 8-8" />
          <path d="M12 12l8-8 2 4-8 8" />
          <path d="M9 15l3-3M15 9l3-3" />
          <path d="M9 15a13 13 0 0 1-5-5L14 4a13 13 0 0 1 10 10l-6 6a13 13 0 0 1-5-5z" />
        </svg>
      </div>

      {/* Section Storyline Progress Sidebar Tracker */}
      <div className="scroll-storyline-nav">
        <div className="scroll-storyline-track"></div>
        <div className="scroll-storyline-progress"></div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.hero-video-container')}>
          <div className="scroll-storyline-tooltip">Home</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.clients-section')}>
          <div className="scroll-storyline-tooltip">Clients</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.technology-section')}>
          <div className="scroll-storyline-tooltip">Technology</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.about-section')}>
          <div className="scroll-storyline-tooltip">About</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.services-section')}>
          <div className="scroll-storyline-tooltip">Services</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.solutions-section')}>
          <div className="scroll-storyline-tooltip">Solutions</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.value-added-section')}>
          <div className="scroll-storyline-tooltip">Value Added</div>
        </div>
        <div className="scroll-storyline-node" onClick={() => scrollToSection('.quote-reviews-section')}>
          <div className="scroll-storyline-tooltip">Contact</div>
        </div>
      </div>
    </div>
  );
}

export default App;

import { useState, useEffect, useRef } from "react";
import baLogo from "./assets/BA_Logo_gross.png";
import rossmannLogo from "./assets/Logo_rossmann_2024.svg.png";
import metroLogo from "./assets/Metro_4c_321x186.png.avif";
import beamSuntoryLogo from "./assets/beam_suntory_logo-1687767373602.png";
import assimaLogo from "./assets/images.png";
import anwrLogo from "./assets/images.jpeg";
import technoDesignLogo from "./assets/techno-design-logo-1-gwm5rebyfsskkqs6d-dts37r0y-2022-10-17.jpeg";

const clientLogos = [
  { src: baLogo, alt: "BA" },
  { src: rossmannLogo, alt: "Rossmann" },
  { src: metroLogo, alt: "Metro" },
  { src: beamSuntoryLogo, alt: "Beam Suntory" },
  { src: assimaLogo, alt: "Assima" },
  { src: anwrLogo, alt: "ANWR Group" },
  { src: technoDesignLogo, alt: "Techno Design" },
];

const colors = {
  blue: "#000064",
  orange: "#F67028",
  cream: "#F7F0E8",
  white: "#FFFFFF",
  darkFooter: "#000032",
  textMuted: "rgba(0,0,100,0.5)",
};

const fonts = {
  sans: "'DM Sans', sans-serif",
  serif: "'Instrument Serif', serif",
};

// ── Translations ──
const translations = {
  de: {
    nav: {
      home: "Startseite", products: "Ihr Produkt", solutions: "Lösungen",
      references: "Referenzen", company: "Unternehmen", cta: "Demo buchen",
    },
    hero: {
      overline: "KI-gestützte Unternehmens­intelligenz",
      h1a: "Von Daten zu Handlung.", h1b: "Ihr", h1em: "Vorsprung.",
      p: "Gravium transformiert Unternehmensdaten in vorausschauende Erkenntnisse – mit KI, die für Ihr Business arbeitet.",
      ctaPrimary: "Demo buchen", ctaSecondary: "Produkte entdecken", scroll: "Scrollen",
    },
    stats: [
      { n:"50+",   l:"Enterprise-Kunden" }, { n:"98%",   l:"Genauigkeitsrate" },
      { n:"3×",    l:"Schnellere Entscheidungen" }, { n:"€40M+", l:"Generierter Wert" },
    ],
    useCases: {
      label: "Anwendungsfälle", headingA: "Wie Gravium", headingEm: "Wert schafft",
      sub: "Entdecken Sie, wie unsere KI-Plattform in verschiedenen Szenarien arbeitet.",
      cards: [
        {
          tag: "Supply Chain",
          title: "Markt- & Wettbewerbsanalyse",
          desc: "Wissen, was der Markt als nächstes tut – bevor Ihre Mitbewerber reagieren. FMCG-Märkte bewegen sich schnell, Fashion-Märkte noch schneller. Preise, Sortimente und Kampagnen Ihrer Wettbewerber ändern sich täglich – Trendzyklen in Wochen. Graviums KI-Agenten monitoren kontinuierlich Marktdaten, Handelssignale, Social-Trend-Indikatoren und Konsumverhalten – und verdichten diese zu klaren strategischen Empfehlungen. Kein manuelles Reporting. Kein Informationsverzug.",
          nutzen: "Frühere Marktreaktionen, schärfere Positionierung, weniger Überraschungen.",
        },
        {
          tag: "Innovation",
          title: "Produktentwicklung",
          desc: "Was Kunden morgen wollen – heute verstehen. Neuproduktentscheidungen auf Basis von Marktforschung allein sind zu langsam. Gravium analysiert Abverkaufsmuster und Konsumentenfeedback, Social Signals, Runway-Daten, Influencer-Dynamiken und Suchtrends – und zeigt, welche Styles und Kategorien Nachfrage aufbauen, bevor sie im Mainstream ankommen.",
          nutzen: "Datengestützte Innovations- und Designentscheidungen, schnellere Time-to-Market, höhere Trefferquote bei Neuprodukten und Kollektionen.",
        },
        {
          tag: "Vertrieb",
          title: "Vertrieb & Umsatzprognose",
          desc: "Wachstumspotenziale erkennen, bevor sie sichtbar werden. Absatzprognosen auf Basis von Vergangenheitswerten reichen nicht mehr. Gravium kombiniert interne Verkaufsdaten mit externen Signalen und erstellt präzise Forecasts auf Artikel-, Kanal- und Regionsebene. Ihre Vertriebssteuerung trifft Entscheidungen auf Faktenbasis, nicht auf Intuition.",
          nutzen: "Höhere Forecast-Genauigkeit, bessere Allokation, weniger entgangener Umsatz und höhere Bruttomarge.",
        },
        {
          tag: "Supply Chain",
          title: "Supply Chain & Demand Forecasting",
          desc: "Die richtige Ware. Am richtigen Ort. Zum richtigen Zeitpunkt. Gravium verknüpft POS-Daten, Lieferanteninformationen, Kollektionsplanung und externe Nachfragesignale zu einem dynamischen Forecast-Modell. Im FMCG steuert es Replenishment-Zyklen, in Fashion antizipiert es Trendpeaks und optimiert Tiefenstaffeln bereits vor dem Saisonstart.",
          nutzen: "Reduzierte Lagerkosten, weniger Abschriften, höhere Regalverfügbarkeit.",
        },
        {
          tag: "Finanzen",
          title: "Finanzplanung & Risikoerkennung",
          desc: "Risiken sehen, bevor sie zur Zahl werden. Preissteigerungen, Lieferantenausfälle, veränderte Nachfragestrukturen – FMCG-Unternehmen kennen diese Risiken gut. Graviums Agenten überwachen kontinuierlich relevante Risikoparameter und schlagen frühzeitig Alarm, wenn Szenarien kippen.",
          nutzen: "Frühwarnung bei Risiken, solidere Budgetplanung, weniger ungeplante Ergebnisabweichungen.",
        },
        {
          tag: "Marketing",
          title: "Churn-Prävention & Kundenbindung",
          desc: "Erkennen, wer abspringt – rechtzeitig genug, um zu handeln. Graviums Agenten analysieren Kaufmuster, Frequenzveränderungen und Warenkorbsignale in Echtzeit, identifizieren gefährdete Kunden frühzeitig und ermöglichen gezielte Interventionen statt pauschaler Rabattaktionen.",
          nutzen: "Höhere Kundenbindungsrate, effizienterer Marketingeinsatz, nachhaltigere CLV-Entwicklung.",
        },
        {
          tag: "Marketing",
          title: "Optimierung der Marketingplanung",
          desc: "Das richtige Budget. Der richtige Kanal. Der richtige Moment. Graviums KI-Agenten analysieren kanalübergreifend, welche Maßnahmen tatsächlich Wirkung erzeugen. Mediaplanung, Promotionkalender und Kampagnensteuerung werden auf Basis von Echtzeit-Performance-Daten kontinuierlich optimiert.",
          nutzen: "Höherer Marketing-ROI, präzisere Zielgruppenansprache, schnellere Reaktion auf Marktveränderungen – bei gleichem oder reduziertem Budgeteinsatz.",
        },
      ],
    },
    valueProps: {
      label: "Warum Gravium", headingA: "Drei Gründe, die den", headingEm: "Unterschied", headingB: "machen",
      sub: "Entdecken Sie, wie Gravium Daten in strategischen Vorsprung verwandelt.",
      cards: [
        { n:"01", title:"Agentic AI – nicht nur Dashboards", desc:"Unsere KI-Agenten analysieren kontinuierlich, erkennen Muster und liefern proaktiv Handlungsempfehlungen – ohne dass Sie manuell anfragen müssen." },
        { n:"02", title:"Vom Signal zur Entscheidung",       desc:"Gravium übersetzt Datensignale direkt in entscheidungsrelevante Erkenntnisse – für Management und Führungsteams, nicht für Data Scientists." },
        { n:"03", title:"Schnelle Time-to-Value",            desc:"Kein Jahresprojekt. Erste messbare Ergebnisse in Tagen und Wochen. Gravium ist darauf ausgelegt, schnell zu liefern – und nachhaltig zu wirken." },
      ],
    },
    products: {
      label: "Gravium Produkte", headingA: "Die KI-Plattform für", headingEm: "vorausschauende", headingB: "Unternehmen",
      sub: "Unsere Produktsuite verwandelt Rohdaten in strategische Entscheidungen – powered by Datamotor.",
      readMore: "Mehr erfahren",
      blocks: [
        { tag:"Analytics",       title:"KI-gestützte Analytik",        desc:"Verstehen Sie Ihre Daten wie nie zuvor. Unsere Analytics-Engine erkennt Muster, die manuell unsichtbar bleiben, und liefert handlungsrelevante Erkenntnisse in Echtzeit." },
        { tag:"Prognose",        title:"Predictive Forecasting",        desc:"Antizipieren Sie Marktveränderungen, bevor sie eintreten. Unsere KI-Modelle prognostizieren Nachfrage, Umsatz und Risiken mit bisher unerreichter Präzision." },
        { tag:"Automatisierung", title:"Intelligente Automatisierung",  desc:"Automatisieren Sie Entscheidungsprozesse mit KI-gesteuerten Workflows. Von der Datenaufbereitung bis zur Handlungsempfehlung – vollständig automatisiert." },
        { tag:"Plattform",       title:"Datamotor Plattform",           desc:"Das Herzstück von Gravium. Datamotor verbindet Ihre Datenquellen, orchestriert KI-Modelle und liefert Ergebnisse in einer einheitlichen Plattform." },
      ],
    },
    solutions: {
      label: "Branchenlösungen", headingA: "KI-Lösungen für", headingEm: "Ihre Branche",
      sub: "Maßgeschneiderte KI-Anwendungen für die spezifischen Herausforderungen Ihrer Industrie.",
      industries: [
        { n:"01", title:"Fertigung",               desc:"Predictive Maintenance, Qualitätskontrolle, Lieferkettenoptimierung" },
        { n:"02", title:"Finanzdienstleistungen",  desc:"Risikobewertung, Betrugserkennung, Portfoliooptimierung" },
        { n:"03", title:"Handel & E-Commerce",     desc:"Nachfrageprognose, Kundensegmentierung, Preisoptimierung" },
      ],
    },
    references: {
      clientsLabel: "Unsere Kunden", testimonialsLabel: "Kundenstimmen",
      headingA: "Was unsere Kunden", headingEm: "sagen",
      testimonials: [
        { q:'"Gravium hat unsere Datenanalyse revolutioniert. Die KI-gestützten Prognosen haben uns geholfen, 30 % der ungeplanten Ausfallzeiten zu reduzieren."', name:"Max Mustermann", position:"CTO", company:"TechCorp GmbH", photo:"👤" },
        { q:'"Die Integration war nahtlos und die Ergebnisse übertrafen unsere Erwartungen. Wir können jetzt 2× schneller Risikobewertungen durchführen."', name:"Anna Schmidt", position:"Head of Analytics", company:"Finance Solutions AG", photo:"👤" },
        { q:'"Die Echtzeit-Insights von Gravium haben unsere Entscheidungsfindung komplett verändert. Wir sehen jetzt Muster, die wir vorher übersehen haben."', name:"Thomas Weber", position:"Operations Director", company:"Manufacturing Plus", photo:"👤" },
        { q:'"Die Plattform ist intuitiv und leistungsstark. Unser Team konnte sofort produktiv arbeiten und spart jetzt täglich mehrere Stunden."', name:"Sarah Müller", position:"Data Science Lead", company:"Innovation Labs", photo:"👤" },
      ],
    },
    company: {
      missionLabel: "Über Gravium", headingA: "Wir gestalten die", headingEm: "Predictive Enterprise",
      missionBody: "Wir glauben daran, dass Daten das Fundament jeder zukunftsfähigen Entscheidung sind. Unsere Mission ist es, Unternehmen zu befähigen, ihre Daten in vorausschauendes Handeln zu verwandeln.",
      missionQuote: "„Von Daten zu Handlung. Ihr Vorsprung.",
      techLabel: "Technologie", techHeadingA: "Warum", techHeadingEm: "Datamotor?",
      techSub: "Die Technologie hinter Gravium – und warum sie den Unterschied macht.",
      tech: [
        { n:"01", title:"Modular & Skalierbar",    desc:"Von Startup bis Enterprise – Datamotor wächst mit Ihren Anforderungen." },
        { n:"02", title:"DSGVO-konform",            desc:"Made in Germany. Höchste Datenschutzstandards by design." },
        { n:"03", title:"Echtzeit-Verarbeitung",    desc:"Streaming-fähige Architektur für Entscheidungen in Millisekunden." },
      ],
      milestonesLabel: "Meilensteine", milestonesHeadingA: "Unsere", milestonesHeadingEm: "Reise",
      milestonesSub: "Von der Idee zum Produkt – und darüber hinaus.",
      milestones: [
        { yr:"2020", txt:"Gründung in Deutschland. Erste Vision für Datamotor." },
        { yr:"2021", txt:"Seed-Finanzierung. Erster Prototyp der KI-Plattform." },
        { yr:"2022", txt:"Erste Enterprise-Kunden. Produktlaunch v1.0." },
        { yr:"2023", txt:"Series A. Expansion und internationale Kunden." },
        { yr:"2024", txt:"Datamotor 2.0. 50+ Enterprise-Kunden." },
      ],
    },
    cta: {
      headingA: "Bereit, Ihre", headingEm: "Daten", headingB: "zu transformieren?",
      sub: "Vereinbaren Sie eine persönliche Demo und entdecken Sie, wie Gravium Ihre Daten in Wettbewerbsvorteile verwandelt.",
      btn: "Demo buchen",
    },
    footer: {
      tagline: "Von Daten zu Handlung.\nIhr Vorsprung.",
      cols: [
        { h:"Produkte",    links:["KI-Analytik","KI-Prognose","KI-Automatisierung","Datamotor"] },
        { h:"Unternehmen", links:["Über uns","Team","Karriere","Kontakt"] },
        { h:"Rechtliches", links:["Impressum","Datenschutz","AGB"] },
      ],
      copy: "© 2026 Gravium GmbH", made: "Made in Germany 🇩🇪",
    },
  },

  en: {
    nav: {
      home: "Home", products: "Our Product", solutions: "Solutions",
      references: "References", company: "Company", cta: "Book a Demo",
    },
    hero: {
      overline: "AI-Powered Enterprise Intelligence",
      h1a: "From data to action.", h1b: "Your", h1em: "step ahead.",
      p: "Gravium coverts company, market and customer data into predictive insights – with agentic AI working for your business. Turn your data into predictive insights. Gravium's agentic AI works for your business.",
      ctaPrimary: "Book a Demo", ctaSecondary: "Explore Product", scroll: "Scroll",
    },
    stats: [
      { n:"50+",   l:"Enterprise Clients" }, { n:"98%",  l:"Accuracy Rate" },
      { n:"3×",    l:"Faster Decisions" },   { n:"€40M+",l:"Value Generated" },
    ],
    useCases: {
      label: "Use Cases", headingA: "How Gravium", headingEm: "creates value",
      sub: "Discover how our AI platform operates across different scenarios.",
      cards: [
        {
          tag: "Supply Chain",
          title: "Market & Competitive Intelligence",
          desc: "Know what the market will do next — before your competitors react. FMCG markets move fast, fashion markets even faster. Gravium's AI agents continuously monitor market data, trade signals, social trend indicators and consumer behaviour, condensing them into clear strategic recommendations. No manual reporting. No information lag.",
          nutzen: "Earlier market reactions, sharper positioning, fewer surprises.",
        },
        {
          tag: "Innovation",
          title: "Product Development",
          desc: "Understand what customers will want tomorrow — today. Gravium analyses sales patterns and consumer feedback, social signals, runway data, influencer dynamics and search trends — showing which styles and categories are building demand before they hit the mainstream.",
          nutzen: "Data-driven innovation and design decisions, faster time-to-market, higher hit rate for new products and collections.",
        },
        {
          tag: "Sales",
          title: "Sales & Revenue Forecasting",
          desc: "Identify growth potential before it becomes visible. Gravium combines internal sales data with external signals to produce precise forecasts at item, channel and regional level. Your sales management makes decisions on facts, not intuition.",
          nutzen: "Higher forecast accuracy, better allocation, less lost revenue and higher gross margin.",
        },
        {
          tag: "Supply Chain",
          title: "Supply Chain & Demand Forecasting",
          desc: "The right product. In the right place. At the right time. Gravium links POS data, supplier information, collection planning and external demand signals into a dynamic forecast model — steering replenishment cycles in FMCG and anticipating trend peaks in fashion before the season starts.",
          nutzen: "Reduced inventory costs, fewer markdowns, higher shelf availability.",
        },
        {
          tag: "Finance",
          title: "Financial Planning & Risk Detection",
          desc: "See risks before they become a number. Gravium's agents continuously monitor relevant risk parameters — from price increases and supplier failures to shifting demand structures — and raise the alarm early when scenarios deteriorate.",
          nutzen: "Early risk warnings, more solid budget planning, fewer unplanned earnings variances.",
        },
        {
          tag: "Marketing",
          title: "Churn Prevention & Customer Retention",
          desc: "Identify who is about to leave — early enough to act. Gravium's agents analyse purchase patterns, frequency changes and basket signals in real time, spotting at-risk customers early and enabling targeted interventions instead of blanket discount campaigns.",
          nutzen: "Higher customer retention rate, more efficient marketing spend, more sustainable CLV development.",
        },
        {
          tag: "Marketing",
          title: "Marketing Planning Optimisation",
          desc: "The right budget. The right channel. The right moment. Gravium's AI agents analyse cross-channel performance to identify which measures actually drive results. Media planning, promotion calendars and campaign management are continuously optimised based on real-time performance data.",
          nutzen: "Higher marketing ROI, more precise audience targeting, faster response to market changes — with the same or reduced budget.",
        },
      ],
    },
    valueProps: {
      label: "Why Gravium", headingA: "Three reasons that make the", headingEm: "difference", headingB: "",
      sub: "Discover how Gravium turns data into strategic advantage.",
      cards: [
        { n:"01", title:"Agentic AI — Beyond Dashboards", desc:"Our AI agents continuously analyze data, identify patterns, and proactively provide actionable recommendations — without the need for manual prompts." },
        { n:"02", title:"From Signal to Decision",        desc:"Gravium turns data signals directly into decision-ready insights — for management and leadership teams, not data scientists." },
        { n:"03", title:"Fast Time-to-Value",             desc:"No year-long implementation project. Initial measurable results in days or weeks. Gravium is built for speed — and designed for lasting impact." },
      ],
    },
    products: {
      label: "Gravium Products", headingA: "The AI platform for", headingEm: "forward-thinking", headingB: "companies",
      sub: "Our product suite turns raw data into strategic decisions — powered by Datamotor.",
      readMore: "Learn more",
      blocks: [
        { tag:"Analytics",   title:"AI-Powered Analytics",      desc:"Understand your data like never before. Our analytics engine detects patterns that remain invisible manually, delivering actionable insights in real time." },
        { tag:"Forecasting", title:"Predictive Forecasting",     desc:"Anticipate market shifts before they happen. Our AI models forecast demand, revenue, and risk with previously unachievable precision." },
        { tag:"Automation",  title:"Intelligent Automation",     desc:"Automate decision processes with AI-driven workflows — from data preparation to actionable recommendations, fully automated." },
        { tag:"Platform",    title:"Datamotor Platform",         desc:"The core of Gravium. Datamotor connects your data sources, orchestrates AI models, and delivers results within a unified platform." },
      ],
    },
    solutions: {
      label: "Solutions by Industry", headingA: "AI solutions for", headingEm: "your industry",
      sub: "Tailored AI applications for the specific challenges of your sector.",
      industries: [
        { n:"01", title:"Manufacturing",       desc:"Predictive Maintenance, Quality Control, Supply Chain Optimisation" },
        { n:"02", title:"Financial Services",  desc:"Risk Assessment, Fraud Detection, Portfolio Optimisation" },
        { n:"03", title:"Retail & E-Commerce", desc:"Demand Forecasting, Customer Segmentation, Pricing Optimisation" },
      ],
    },
    references: {
      clientsLabel: "Our Clients", testimonialsLabel: "Testimonials",
      headingA: "What our clients", headingEm: "say",
      testimonials: [
        { q:'"Gravium has revolutionised our data analysis. The AI-powered forecasts helped us reduce unplanned downtime by 30%."', name:"Max Mustermann", position:"CTO", company:"TechCorp GmbH", photo:"👤" },
        { q:'"The integration was seamless and the results exceeded our expectations. We can now carry out risk assessments twice as fast."', name:"Anna Schmidt", position:"Head of Analytics", company:"Finance Solutions AG", photo:"👤" },
        { q:'"Gravium\'s real-time insights have completely changed our decision-making. We now see patterns we previously overlooked."', name:"Thomas Weber", position:"Operations Director", company:"Manufacturing Plus", photo:"👤" },
        { q:'"The platform is intuitive and powerful. Our team was productive immediately and now saves several hours every day."', name:"Sarah Müller", position:"Data Science Lead", company:"Innovation Labs", photo:"👤" },
      ],
    },
    company: {
      missionLabel: "About Gravium", headingA: "We are shaping the", headingEm: "Predictive Enterprise",
      missionBody: "We believe data is the foundation of every future-proof decision. Our mission is to empower companies to turn their data into proactive action.",
      missionQuote: '"From data to action. Your step ahead."',
      techLabel: "Technology", techHeadingA: "Why", techHeadingEm: "Datamotor?",
      techSub: "The technology behind Gravium — and why it makes the difference.",
      tech: [
        { n:"01", title:"Modular & Scalable",    desc:"From startup to enterprise — Datamotor grows with your requirements." },
        { n:"02", title:"GDPR-compliant",         desc:"Made in Germany. The highest data protection standards by design." },
        { n:"03", title:"Real-time Processing",   desc:"Streaming-capable architecture for decisions in milliseconds." },
      ],
      milestonesLabel: "Milestones", milestonesHeadingA: "Our", milestonesHeadingEm: "journey",
      milestonesSub: "From idea to product — and beyond.",
      milestones: [
        { yr:"2020", txt:"Founded in Germany. First vision for Datamotor." },
        { yr:"2021", txt:"Seed funding. First prototype of the AI platform." },
        { yr:"2022", txt:"First enterprise clients. Product launch v1.0." },
        { yr:"2023", txt:"Series A. Expansion and international clients." },
        { yr:"2024", txt:"Datamotor 2.0. 50+ enterprise clients." },
      ],
    },
    cta: {
      headingA: "Ready to transform", headingEm: "your data", headingB: "?",
      sub: "Book a personal demo and discover how Gravium turns your data into competitive advantage.",
      btn: "Book a Demo",
    },
    footer: {
      tagline: "From data to action.\nYour step ahead.",
      cols: [
        { h:"Solutions", links:["AI Analytics","AI Forecasting","AI Automation","Datamotor"] },
        { h:"Company",  links:["About Us","Team","Careers","Contact"] },
        { h:"Legal",    links:["Imprint","Privacy Policy","Terms"] },
      ],
      copy: "© 2026 Gravium GmbH", made: "Made in Germany 🇩🇪",
    },
  },
};

// ── Global CSS ──
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 80px; }
  body { font-family: ${fonts.sans}; background: ${colors.cream}; color: ${colors.blue}; overflow-x: hidden; -webkit-font-smoothing: antialiased; width: 100%; }
  #root { width: 100%; min-height: 100vh; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.88); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes pulseNode {
    0%,100% { opacity: 0.55; }
    50%      { opacity: 1; }
  }
  @keyframes dashFlow {
    to { stroke-dashoffset: -40; }
  }
  @keyframes floatDot {
    0%   { transform: translateY(0);     opacity: 0; }
    10%  { opacity: 0.8; }
    90%  { opacity: 0.5; }
    100% { transform: translateY(-160px); opacity: 0; }
  }
  @keyframes glowPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(246,112,40,0); }
    50%      { box-shadow: 0 0 0 8px rgba(246,112,40,0.12); }
  }
  @keyframes numberPop {
    0%   { transform: scale(0.7); opacity: 0; }
    70%  { transform: scale(1.08); }
    100% { transform: scale(1);   opacity: 1; }
  }
  @keyframes barGrow {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  @keyframes ctaPulseRing {
    0%   { transform: scale(1);   opacity: .35; }
    100% { transform: scale(1.55); opacity: 0; }
  }

  /* scroll-reveal */
  .reveal        { opacity: 0; }
  .reveal.visible         { animation: fadeUp      .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-left.visible    { animation: slideInLeft  .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-right.visible   { animation: slideInRight .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-scale.visible   { animation: scaleIn      .6s  cubic-bezier(.4,0,.2,1) forwards; }

  /* product vis floating particles */
  .p-dot { animation: floatDot 3.2s ease-in-out infinite; }

  /* hero entry animations */
  @keyframes fu {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bob {
    0%,100% { transform: translateY(0); }
    50%     { transform: translateY(5px); }
  }

  /* Hero diagonal line sweep — a single sharp light beam that slides across */
  @keyframes heroSheen {
    0%   { transform: translateX(-120%) skewX(-18deg); }
    100% { transform: translateX(220%) skewX(-18deg); }
  }

  .hero-over  { opacity:0; animation: fu .7s .15s forwards; }
  .hero-h1    { opacity:0; animation: fu .7s .35s forwards; }
  .hero-p     { opacity:0; animation: fu .7s .55s forwards; }
  .hero-btns  { opacity:0; animation: fu .7s .75s forwards; }
  .scroll-hint{ opacity:0; animation: fu .7s 1.1s forwards; }
  .scroll-hint svg { animation: bob 2s ease-in-out infinite; }

  .val-card:hover { transform: translateY(-3px); }
  .val-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:${colors.orange}; transform:scaleX(0); transform-origin:left; transition:transform .45s cubic-bezier(.4,0,.2,1); }
  .val-card:hover::before { transform:scaleX(1); }
  .val-card:hover .val-num { opacity:.35 !important; }

  .ind-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:${colors.orange}; transform:scaleX(0); transform-origin:left; transition:transform .45s cubic-bezier(.4,0,.2,1); }
  .ind-card:hover::before { transform:scaleX(1); }
  .ind-card:hover .ind-num { opacity:.32 !important; }

  .btn-cta:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(246,112,40,.35) !important; }
  .btn-cta:hover svg { transform:translateX(3px); }
  .btn-link:hover { gap:10px !important; }
  .btn-sec:hover  { border-color:${colors.orange} !important; color:${colors.orange} !important; }
  .logo-slot:hover { border-color:${colors.orange} !important; color:${colors.orange} !important; }
  .car-card:hover  { transform:translateY(-6px); box-shadow:0 12px 40px rgba(0,0,100,.08) !important; }
  .uc-scroll::-webkit-scrollbar { display: none; }
  .test-card:hover { transform:translateY(-3px); box-shadow:0 8px 28px rgba(246,112,40,.08) !important; }
  .tl-i:hover .tl-dot { background:${colors.orange} !important; transform:translateX(-50%) scale(1.25) !important; }
  .nlink:hover { color:${colors.orange} !important; }
  .ft-col-link:hover { color:${colors.orange} !important; }

  /* cta pulse rings */
  .cta-ring { animation: ctaPulseRing 2s ease-out infinite; }
  .cta-ring2 { animation: ctaPulseRing 2s ease-out .7s infinite; }

  .lang-btn { cursor:pointer; background:none; border:none; padding:0; display:flex; align-items:center; transition:transform .2s; }
  .lang-btn:hover { transform:scale(1.08); }
  .lang-flag { width:28px; height:20px; border-radius:3px; overflow:hidden; display:block; transition:all .25s; }
  .lang-flag.active { box-shadow:0 0 0 2px ${colors.orange}; }
  .lang-flag.inactive { opacity:.35; filter:grayscale(30%); }
  .lang-flag.inactive:hover { opacity:.75; filter:grayscale(0%); }

  @media(max-width:900px) {
    .nav-mid { display:none !important; }
    .val-grid, .ind-grid { grid-template-columns:1fr !important; }
    .uc-block { grid-template-columns:1fr !important; }
    .mis-grid { grid-template-columns:1fr !important; }
    .uc-vis   { min-height:220px !important; }
    .uc-cnt   { padding:36px 24px !important; }
    .stats    { grid-template-columns:1fr 1fr !important; }
    .ft-in    { grid-template-columns:1fr 1fr !important; }
    .tl       { flex-direction:column !important; gap:20px !important; }
    .tl-before{ display:none !important; }
    .tl-i     { padding-top:0 !important; text-align:left !important; padding-left:34px !important; }
    .tl-dot   { left:0 !important; top:4px !important; transform:none !important; }
    .sec      { padding:72px 20px !important; }
    .cta-sec  { padding:80px 20px !important; }
    .test-card { padding:36px 28px !important; }
    .slider-arrow { width:40px !important; height:40px !important; }
    .uc-scroll .car-card { width:80vw !important; min-width:80vw !important; max-width:80vw !important; }
  }
`;

// ── useInView ──
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── useCountUp ──
function useCountUp(target, duration = 1400, active = false) {
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (!active) return;
    const prefix = target.match(/^[^0-9]*/)?.[0] || "";
    const suffix = target.match(/[^0-9]+$/)?.[0] || "";
    const num = parseFloat(target.replace(/[^0-9.]/g, "")) || 0;
    if (!num) { setDisplay(target); return; }
    let t0 = null;
    const step = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      const ease = p < 0.5 ? 2*p*p : -1+(4-2*p)*p;
      setDisplay(prefix + Math.floor(ease * num) + suffix);
      if (p < 1) requestAnimationFrame(step);
      else setDisplay(target);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return display;
}

// ── Flag SVGs ──
const FlagDE = ({ className }) => (
  <svg className={className} viewBox="0 0 5 3" xmlns="http://www.w3.org/2000/svg">
    <rect width="5" height="1" y="0" fill="#000"/>
    <rect width="5" height="1" y="1" fill="#D00"/>
    <rect width="5" height="1" y="2" fill="#FFCE00"/>
  </svg>
);

const FlagGB = ({ className }) => (
  <svg className={className} viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
    <rect width="60" height="30" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4"/>
    <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10"/>
    <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6"/>
  </svg>
);

// ── Primitives ──
const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0,transition:"transform .3s"}}>
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const BtnCta = ({ children, href }) => (
  <a href={href||"#contact"} className="btn-cta" style={{
    display:"inline-flex",alignItems:"center",gap:7,padding:"9px 22px",
    borderRadius:100,background:colors.orange,color:colors.white,
    fontSize:12.5,fontWeight:600,textDecoration:"none",cursor:"pointer",
    border:"none",transition:"all .3s cubic-bezier(.4,0,.2,1)",
    boxShadow:"0 2px 12px rgba(246,112,40,.22)"
  }}>{children} <ArrowIcon/></a>
);

const BtnLink = ({ children }) => (
  <button className="btn-link" style={{
    display:"inline-flex",alignItems:"center",gap:6,
    fontSize:13,fontWeight:600,color:colors.orange,
    background:"none",border:"none",cursor:"pointer",transition:"gap .3s"
  }}>{children}
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0}}>
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </button>
);

const SectionLabel = ({ children }) => (
  <div style={{fontSize:10,fontWeight:800,letterSpacing:".22em",textTransform:"uppercase",color:colors.orange,marginBottom:14}}>{children}</div>
);

const SectionHeading = ({ children }) => (
  <div style={{fontFamily:fonts.serif,fontSize:"clamp(30px,3.8vw,48px)",fontWeight:400,lineHeight:1.12,marginBottom:18}}>{children}</div>
);

// ── Nav ──
function Nav({ scrolled, lang, setLang }) {
  const T = translations[lang].nav;
  const linkStyle = () => ({
    fontSize:12.5,fontWeight:500,letterSpacing:".015em",
    color:scrolled?"rgba(255,255,255,.45)":colors.blue,
    textDecoration:"none",cursor:"pointer",transition:"color .8s ease-in-out",
  });
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:1000,
      display:"flex",alignItems:"center",justifyContent:"space-between",
      padding:"0 48px",height:68,
      background:scrolled?"rgba(0,0,100,0.97)":"rgba(247,240,232,0.92)",
      backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",
      borderBottom:scrolled?"1px solid rgba(246,112,40,.15)":"1px solid rgba(0,0,100,.05)",
      transition:"all .4s"
    }}>
      <a href="#hero" style={{fontSize:13,fontWeight:700,letterSpacing:".38em",textTransform:"uppercase",color:colors.orange,textDecoration:"none",cursor:"pointer"}}>
        G R A V I U M
      </a>
      <div className="nav-mid" style={{display:"flex",gap:32,alignItems:"center"}}>
        <a href="#hero"       className="nlink" style={linkStyle()}>{T.home}</a>
        <a href="#products"   className="nlink" style={linkStyle()}>{T.products}</a>
        <a href="#solutions"  className="nlink" style={linkStyle()}>{T.solutions}</a>
        <a href="#references" className="nlink" style={linkStyle()}>{T.references}</a>
        <a href="#company"    className="nlink" style={linkStyle()}>{T.company}</a>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:20}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <button className="lang-btn" onClick={() => setLang("de")} title="Deutsch">
            <FlagDE className={`lang-flag ${lang==="de"?"active":"inactive"}`}/>
          </button>
          <button className="lang-btn" onClick={() => setLang("en")} title="English">
            <FlagGB className={`lang-flag ${lang==="en"?"active":"inactive"}`}/>
          </button>
        </div>
        <BtnCta href="#contact">{T.cta}</BtnCta>
      </div>
    </nav>
  );
}

// ── Constellation Canvas ──
function ConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width, height, nodes, raf;
    const NODE_COUNT = 60;
    const MAX_DIST = 280;
    const ORANGE = [246, 112, 40];

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function makeNode() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.0 + 1.8,
        color: ORANGE,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.025 + Math.random() * 0.035,
      };
    }

    function init() {
      resize();
      nodes = Array.from({ length: NODE_COUNT }, makeNode);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.45;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(180,190,255,${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      // node-to-node repulsion (anti-clustering)
      const MIN_DIST = 55;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < MIN_DIST) {
            const force = (MIN_DIST - d) / MIN_DIST * 0.018;
            const nx = dx / d, ny = dy / d;
            nodes[i].vx += nx * force; nodes[i].vy += ny * force;
            nodes[j].vx -= nx * force; nodes[j].vy -= ny * force;
          }
        }
      }

      // draw nodes
      for (const n of nodes) {
        n.pulse += n.pulseSpeed;
        const pulseFactor = 0.85 + Math.sin(n.pulse) * 0.15;
        const [r, g, b] = n.color;
        const baseAlpha = 0.50;
        const alpha = baseAlpha * pulseFactor;

        // soft glow
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 8);
        grd.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.35})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 8, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // core dot (white)
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulseFactor, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247,240,232,${alpha})`;
        ctx.fill();

        // gentle center repulsion
        const cx = width / 2, cy = height / 2;
        const rdx = n.x - cx, rdy = n.y - cy;
        const rd = Math.sqrt(rdx * rdx + rdy * rdy) || 1;
        const repulseRadius = Math.min(width, height) * 0.18;
        if (rd < repulseRadius) {
          const strength = (1 - rd / repulseRadius) * 0.012;
          n.vx += (rdx / rd) * strength;
          n.vy += (rdy / rd) * strength;
          const spd = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
          if (spd > 0.6) { n.vx = (n.vx / spd) * 0.6; n.vy = (n.vy / spd) * 0.6; }
        }

        // move
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }

      raf = requestAnimationFrame(draw);
    }

    init();
    draw();

    const ro = new ResizeObserver(() => { resize(); });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 1, opacity: 1,
      }}
    />
  );
}

// ── Hero ──
// Clean background: deep navy base + subtle angled gradient + a single fine horizontal rule
// + a very faint topographic-style SVG line pattern (static, no animation)
function Hero({ lang }) {
  const T = translations[lang].hero;

  // Topographic contour lines: concentric irregular paths, very faint
  // All generated as static SVG — no JS animation whatsoever
  return (
    <section id="hero" style={{
      minHeight:"100vh",
      display:"flex",alignItems:"center",justifyContent:"center",
      position:"relative",overflow:"hidden",
      background:"#000064",
      paddingTop:68,
    }}>

      {/* ── Layer 1: angled colour gradient — creates depth without busyness ── */}
      <div style={{
        position:"absolute",inset:0,pointerEvents:"none",
        background:`
          linear-gradient(
            142deg,
            #00003a 0%,
            #000064 38%,
            #04046e 55%,
            #08085a 72%,
            #000040 100%
          )
        `,
      }}/>

      {/* ── Layer 2: a single warm accent glow — bottom-left, very soft ── */}
      <div style={{
        position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 55% 45% at 10% 90%, rgba(246,112,40,0.09) 0%, transparent 70%)",
      }}/>

      {/* ── Layer 2b: constellation / datapoint canvas ── */}
      <ConstellationCanvas />

      {/* ── Layer 3: topographic / contour line SVG — pure geometry, zero animation ── */}
      <svg
        style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1,opacity:0.55}}
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#F67028" stopOpacity="0"/>
            <stop offset="30%"  stopColor="#F67028" stopOpacity="0.22"/>
            <stop offset="70%"  stopColor="#F67028" stopOpacity="0.18"/>
            <stop offset="100%" stopColor="#F67028" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0"/>
            <stop offset="40%"  stopColor="#ffffff" stopOpacity="0.06"/>
            <stop offset="60%"  stopColor="#ffffff" stopOpacity="0.06"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
          </linearGradient>
        </defs>

        {/* Horizontal rule — fine dividing line */}
        <line x1="0" y1="450" x2="1440" y2="450" stroke="url(#lineGrad2)" strokeWidth="1"/>

        {/* Contour lines — right side organic curves, very subtle */}
        {/* Outer ring */}
        <path
          d="M 1440,820 C 1300,780 1180,710 1120,620 C 1060,530 1080,430 1140,350 C 1200,270 1290,220 1380,180 C 1420,165 1440,158 1440,158"
          fill="none" stroke="rgba(246,112,40,0.10)" strokeWidth="1.2"
        />
        <path
          d="M 1440,760 C 1310,725 1200,660 1150,575 C 1095,485 1115,385 1170,308 C 1225,232 1310,182 1400,148 C 1425,139 1440,133 1440,133"
          fill="none" stroke="rgba(246,112,40,0.08)" strokeWidth="1"
        />
        <path
          d="M 1440,700 C 1320,668 1220,607 1178,528 C 1132,444 1150,344 1200,268 C 1252,194 1332,146 1420,116 C 1432,112 1440,109 1440,109"
          fill="none" stroke="rgba(246,112,40,0.065)" strokeWidth="0.8"
        />
        <path
          d="M 1440,640 C 1330,610 1240,553 1205,478 C 1166,398 1184,302 1230,228 C 1278,155 1353,110 1440,84"
          fill="none" stroke="rgba(246,112,40,0.05)" strokeWidth="0.7"
        />
        <path
          d="M 1440,580 C 1342,552 1258,499 1230,428 C 1198,351 1218,258 1262,188 C 1304,120 1374,76 1440,55"
          fill="none" stroke="rgba(246,112,40,0.04)" strokeWidth="0.6"
        />

        {/* Left side mirrored contours — lighter */}
        <path
          d="M 0,80 C 120,110 240,175 290,265 C 345,360 325,465 265,545 C 205,625 115,672 20,705 C 14,707 0,710 0,710"
          fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1"
        />
        <path
          d="M 0,140 C 110,168 220,228 268,314 C 318,406 300,508 244,584 C 188,660 100,705 10,736 C 6,737 0,739 0,739"
          fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.8"
        />
        <path
          d="M 0,200 C 102,226 205,282 248,364 C 292,452 276,550 224,622 C 172,694 88,737 0,765"
          fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="0.7"
        />

        {/* Accent orange horizontal stripe — very faint, wide */}
        <rect x="0" y="447" width="1440" height="6"
          fill="url(#lineGrad)" opacity="0.6"/>

        {/* Fine vertical rule at golden ratio position */}
        <line x1="891" y1="0" x2="891" y2="900"
          stroke="rgba(246,112,40,0.05)" strokeWidth="1"/>
      </svg>

      {/* ── Layer 4: vignette to focus centre ── */}
      <div style={{
        position:"absolute",inset:0,pointerEvents:"none",zIndex:2,
        background:"radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(0,0,40,0.45) 100%)",
      }}/>

      {/* ── Content ── */}
      <div style={{position:"relative",zIndex:3,maxWidth:1400,width:"100%",textAlign:"center",padding:"0 48px"}}>
        <div className="hero-over" style={{display:"inline-flex",alignItems:"center",gap:10,fontSize:11,fontWeight:700,letterSpacing:".18em",textTransform:"uppercase",color:colors.orange,marginBottom:28}}>
          <span style={{width:22,height:1,background:colors.orange,opacity:.4,display:"inline-block"}}/>
          {T.overline}
          <span style={{width:22,height:1,background:colors.orange,opacity:.4,display:"inline-block"}}/>
        </div>
        <h1 className="hero-h1" style={{fontFamily:fonts.serif,fontSize:"clamp(42px,5.5vw,70px)",fontWeight:400,lineHeight:1.08,color:colors.white,marginBottom:24}}>
          {T.h1a}<br/>{T.h1b} <em style={{fontStyle:"italic",color:colors.orange}}>{T.h1em}</em>
        </h1>
        <p className="hero-p" style={{fontSize:16,lineHeight:1.75,color:"rgba(255,255,255,1)",maxWidth:480,margin:"0 auto 38px"}}>{T.p}</p>
        <div className="hero-btns" style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <BtnCta href="#contact">{T.ctaPrimary}</BtnCta>
          <a href="#products" className="btn-sec" style={{display:"inline-flex",alignItems:"center",gap:7,padding:"9px 22px",borderRadius:100,background:colors.blue,color:colors.white,fontSize:12.5,fontWeight:500,textDecoration:"none",cursor:"pointer",border:"1.5px solid rgba(255,255,255,1)",transition:"all .3s"}}>{T.ctaSecondary}</a>
        </div>
      </div>

      {/* Scroll hint */}
      <a href="#stats" className="scroll-hint" style={{position:"absolute",bottom:36,left:"50%",transform:"translateX(-50%)",zIndex:4,display:"flex",flexDirection:"column",alignItems:"center",gap:8,cursor:"pointer",textDecoration:"none"}}>
        <span style={{fontSize:10,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",color:"rgba(255,255,255,.28)"}}>{T.scroll}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </a>
    </section>
  );
}

// ── Animated stat item ──
function StatItem({ n, l, index, active }) {
  const count = useCountUp(n, 1200 + index * 100, active);
  return (
    <div style={{padding:"44px 32px",borderRight:index<3?"1px solid rgba(255,255,255,.05)":"none",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:5,display:"flex",alignItems:"flex-end",gap:2,padding:"0 18px",opacity:.18,pointerEvents:"none"}}>
        {[...Array(8)].map((_,i)=>(
          <div key={i} style={{flex:1,background:colors.orange,borderRadius:"2px 2px 0 0",height:`${30+Math.sin(i+index)*25}%`,
            transformOrigin:"bottom",
            animation: active ? `barGrow .7s ${i*0.06}s cubic-bezier(.4,0,.2,1) both` : "none"
          }}/>
        ))}
      </div>
      <div style={{fontFamily:fonts.serif,fontSize:48,fontWeight:400,color:colors.orange,lineHeight:1,marginBottom:8,
        animation: active ? `numberPop .5s ${index*0.15}s cubic-bezier(.4,0,.2,1) both` : "none"
      }}>{count}</div>
      <div style={{fontSize:12,fontWeight:500,letterSpacing:".04em",color:"rgba(255,255,255,.35)",textTransform:"uppercase"}}>{l}</div>
    </div>
  );
}

// ── Stats ──
function Stats({ lang }) {
  const [ref, visible] = useInView(0.3);
  return (
    <div id="stats" ref={ref} className="stats" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",background:colors.blue}}>
      {translations[lang].stats.map((s,i) => (
        <StatItem key={i} n={s.n} l={s.l} index={i} active={visible}/>
      ))}
    </div>
  );
}

// ── Per-card animated visuals ──
const cardAnimCSS = `
  /* 1 — Market radar */
  @keyframes radarSpin  { to { transform: rotate(360deg); } }
  @keyframes radarBlip  { 0%,100%{opacity:0;transform:scale(0.4)} 30%{opacity:1;transform:scale(1)} 70%{opacity:.6;transform:scale(1)} 100%{opacity:0;transform:scale(1.3)} }
  @keyframes radarTrail { 0%{opacity:.18} 100%{opacity:0} }
  .radar-sweep { transform-origin: 0px 0px; animation: radarSpin 3s linear infinite; }
  .radar-blip  { transform-origin: center; animation: radarBlip 3s ease-out infinite; }
  .radar-blip2 { transform-origin: center; animation: radarBlip 3s ease-out 1.5s infinite; }
  .radar-blip3 { transform-origin: center; animation: radarBlip 3s ease-out 2.2s infinite; }

  /* 2 — Product trend */
  @keyframes trendRise  { from{opacity:0;transform:scaleY(0)} to{opacity:1;transform:scaleY(1)} }
  .trend-bar   { transform-origin: bottom; animation: trendRise .5s cubic-bezier(.4,0,.2,1) both; }

  /* 3 — Sales forecast bars */
  @keyframes barPop { from{transform:scaleY(0)} to{transform:scaleY(1)} }
  @keyframes forecastPulse { 0%,100%{opacity:.35} 50%{opacity:.9} }
  .fc-bar  { transform-origin:bottom; animation: barPop 1.1s cubic-bezier(.4,0,.2,1) both; }
  .fc-proj { animation: forecastPulse 2s ease-in-out infinite; }

  /* 4 — Supply chain */
  @keyframes pkgDrop     { 0%{opacity:0;transform:translateY(-6px)} 20%{opacity:1;transform:translateY(0)} 80%{opacity:1} 100%{opacity:0;transform:translateY(4px)} }
  @keyframes shelfStock  { 0%,100%{opacity:.25} 60%{opacity:.9} }
  @keyframes custArrive  { 0%,40%{transform:translateX(0);opacity:.3} 60%,100%{transform:translateX(-8px);opacity:1} }
  .pkg-drop    { animation: pkgDrop    2.8s ease-in-out infinite; }
  .shelf-stock { animation: shelfStock 2.8s ease-in-out infinite; }
  .cust-arrive { animation: custArrive 2.8s ease-in-out infinite; }

  /* 5 — Finance dashboard */
  @keyframes liveFlicker { 0%,100%{opacity:.25} 50%{opacity:1} }
  .live-flicker { animation: liveFlicker 1.2s ease-in-out infinite; }
  .risk-dot-static { opacity: 1; }

  /* 6 — Voice of Customer: dialogue bubbles — all fade out together at t=13s of a 15s cycle */
  @keyframes cv5Bub1 { 0%{opacity:0;transform:translateX(-10px)} 8%{opacity:1;transform:translateX(0)} 87%{opacity:1} 93%{opacity:0} 100%{opacity:0} }
  @keyframes cv5Bub2 { 0%{opacity:0;transform:translateX( 10px)} 8%{opacity:1;transform:translateX(0)} 67%{opacity:1} 73%{opacity:0} 100%{opacity:0} }
  @keyframes cv5Bub3 { 0%{opacity:0;transform:translateX(-10px)} 8%{opacity:1;transform:translateX(0)} 47%{opacity:1} 53%{opacity:0} 100%{opacity:0} }
  .cv5bb1 { animation: cv5Bub1 7s ease-in-out infinite; }
  .cv5bb2 { animation: cv5Bub2 7s ease-in-out 1.4s infinite; }
  .cv5bb3 { animation: cv5Bub3 7s ease-in-out 2.8s infinite; }

  /* 7 — Marketing Optimization */
  @keyframes mktTrendDraw { from{stroke-dashoffset:120} to{stroke-dashoffset:0} }
  @keyframes mktDotGlow   { 0%,100%{opacity:1} 50%{opacity:.45} }
  @keyframes mktRingFade  { 0%{opacity:.55;r:4} 100%{opacity:0;r:10} }
  @keyframes mktScanLine  { 0%{transform:translateX(-4px);opacity:0} 15%{opacity:.6} 85%{opacity:.6} 100%{transform:translateX(90px);opacity:0} }
  .mkt-trend  { stroke-dasharray:120;stroke-dashoffset:120; animation:mktTrendDraw 1.8s cubic-bezier(.4,0,.2,1) .2s forwards; }
  .mkt-trend2 { stroke-dasharray:120;stroke-dashoffset:120; animation:mktTrendDraw 1.8s cubic-bezier(.4,0,.2,1) .7s forwards; }
  .mkt-dot    { animation:mktDotGlow 2.2s ease-in-out infinite; }
  .mkt-scan   { animation:mktScanLine 3.5s cubic-bezier(.4,0,.6,1) 2s infinite; }
`;

// Individual animated SVG components per card
const CardVis0 = () => (
  <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
    <rect width="200" height="140" fill="#000064"/>
    <g transform="translate(100,70)">
      <circle cx="0" cy="0" r="52" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth=".8"/>
      <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".8"/>
      <circle cx="0" cy="0" r="20" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth=".8"/>
      <line x1="0" y1="-55" x2="0" y2="55"  stroke="rgba(255,255,255,.1)" strokeWidth=".5"/>
      <line x1="-55" y1="0" x2="55" y2="0"  stroke="rgba(255,255,255,.1)" strokeWidth=".5"/>
      <g className="radar-sweep">
        <path d="M0,0 L0,-52 A52,52 0 0,1 52,0 Z" fill="rgba(246,112,40,.14)" stroke="none"/>
        <line x1="0" y1="0" x2="0" y2="-52" stroke="rgba(246,112,40,.75)" strokeWidth="1.4" strokeLinecap="round"/>
      </g>
      <g className="radar-blip"  style={{transformOrigin:"36px -28px"}}>
        <circle cx="36" cy="-28" r="3.5" fill="#F67028"/>
        <circle cx="36" cy="-28" r="6"   fill="none" stroke="#F67028" strokeWidth=".8" opacity=".4"/>
      </g>
      <g className="radar-blip2" style={{transformOrigin:"-22px -42px"}}>
        <circle cx="-22" cy="-42" r="2.8" fill="#F67028"/>
        <circle cx="-22" cy="-42" r="5"   fill="none" stroke="#F67028" strokeWidth=".8" opacity=".4"/>
      </g>
      <g className="radar-blip3" style={{transformOrigin:"44px 18px"}}>
        <circle cx="44" cy="18" r="2.5" fill="#F67028"/>
        <circle cx="44" cy="18" r="4.5" fill="none" stroke="#F67028" strokeWidth=".7" opacity=".35"/>
      </g>
      <circle cx="0" cy="0" r="3" fill="#F67028" opacity=".9"/>
    </g>
  </svg>
);

const CardVis1 = () => {
  const W = 148, H = 88;
  const ox = 28, oy = 18;
  const axisY = oy + H;
  const points = 7;
  const heights = [22, 38, 30, 52, 42, 64, 78];
  const stepX = W / (points - 1);
  const bx = heights.map((_,i) => ox + i * stepX);
  const by = heights.map(h => axisY - h);
  const projX = bx[bx.length - 1];
  const projY = by[by.length - 1];
  const wayX = bx;
  const wayY = by;
  const total = wayX.length;
  const ease = t => t < .5 ? 2*t*t : -1+(4-2*t)*p;
  const tRef   = useRef(0);
  const rafRef = useRef(null);
  const [pos, setPos] = useState({ x: wayX[0], y: wayY[0], seg: 0, frac: 0, holding: false, resetting: false });

  useEffect(() => {
    const speed = 0.045;
    const pauseAt = 0.3;
    const endPauseFrames = 52;
    let holdFrames = 0;
    let holding = false;
    const easeF = t => t < .5 ? 2*t*t : -1+(4-2*t)*t;
    const tick = () => {
      if (holding) {
        holdFrames++;
        if (holdFrames >= endPauseFrames) {
          holdFrames = 0; holding = false; tRef.current = 0;
          setPos({ x: wayX[0], y: wayY[0], seg: 0, frac: 0, resetting: false, holding: false });
          rafRef.current = requestAnimationFrame(tick); return;
        }
        setPos({ x: projX, y: projY, seg: total - 2, frac: 1, resetting: false, holding: true });
        rafRef.current = requestAnimationFrame(tick); return;
      }
      tRef.current += speed;
      if (tRef.current >= total - 1) {
        tRef.current = total - 1; holding = true;
        setPos({ x: projX, y: projY, seg: total - 2, frac: 1, resetting: false, holding: true });
        rafRef.current = requestAnimationFrame(tick); return;
      }
      const seg  = Math.floor(tRef.current);
      const frac = tRef.current - seg;
      const clampedSeg = Math.min(seg, total - 2);
      const displayFrac = frac < pauseAt ? 0 : easeF((frac - pauseAt) / (1 - pauseAt));
      setPos({ x: wayX[clampedSeg] + (wayX[clampedSeg+1] - wayX[clampedSeg]) * displayFrac, y: wayY[clampedSeg] + (wayY[clampedSeg+1] - wayY[clampedSeg]) * displayFrac, seg: clampedSeg, frac: displayFrac, resetting: false, holding: false });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const visitedCount = pos.holding ? total : pos.seg + 1;
  const showLine = !pos.resetting;
  const linePoints = showLine ? [...wayX.slice(0, visitedCount).map((x,i) => [x, wayY[i]]), ...(pos.holding ? [] : [[pos.x, pos.y]])] : [];
  const residualDots = heights.map((_,i) => {
    if (i >= visitedCount) return false;
    if (i === pos.seg && pos.frac === 0) return false;
    if (pos.holding && i === total - 1) return false;
    return true;
  });
  const areaPath = linePoints.length >= 2 ? `M${linePoints[0][0]},${axisY} ` + linePoints.map(([x,y]) => `L${x},${y}`).join(" ") + ` L${linePoints[linePoints.length-1][0]},${axisY} Z` : "";
  const xLabels = ["Jan","Mar","May","Jul","Sep","Nov","Jan+"];
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F67028" stopOpacity="0.22"/><stop offset="100%" stopColor="#F67028" stopOpacity="0"/></linearGradient></defs>
      <rect width="200" height="140" fill="#000064"/>
      <g transform="translate(14, 10) scale(0.86)">
        {[20,40,60,80].map((v,i) => <line key={i} x1={ox} y1={axisY-v} x2={ox+W} y2={axisY-v} stroke="rgba(255,255,255,.06)" strokeWidth=".5"/>)}
        <line x1={ox} y1={oy-2} x2={ox} y2={axisY+1} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${ox-2},${oy} L${ox},${oy-5} L${ox+2},${oy}`} fill="rgba(255,255,255,.5)"/>
        <line x1={ox} y1={axisY} x2={ox+W+6} y2={axisY} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${ox+W+4},${axisY-2} L${ox+W+8},${axisY} L${ox+W+4},${axisY+2}`} fill="rgba(255,255,255,.5)"/>
        {xLabels.map((l,i) => <text key={i} x={bx[i]} y={axisY+9} textAnchor="middle" fill="rgba(255,255,255,.35)" fontSize="5" fontFamily="monospace">{l}</text>)}
        <polyline points={wayX.map((x,i)=>`${x},${wayY[i]}`).join(" ")} fill="none" stroke="rgba(246,112,40,.12)" strokeWidth="1.2" strokeDasharray="3 2"/>
        {areaPath && <path d={areaPath} fill="url(#areaGrad)"/>}
        {showLine && linePoints.length >= 2 && <polyline points={linePoints.map(([x,y])=>`${x},${y}`).join(" ")} fill="none" stroke="#F67028" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>}
        {residualDots.map((show, i) => show && <circle key={i} cx={bx[i]} cy={by[i]} r="2" fill="#F67028" opacity=".7"/>)}
        <circle cx={pos.x} cy={pos.y} r="6" fill="rgba(246,112,40,.18)" stroke="none"/>
        <circle cx={pos.x} cy={pos.y} r="3.2" fill="#F67028" stroke="rgba(0,0,100,.4)" strokeWidth="1"/>
      </g>
    </svg>
  );
};

const CardVis2 = () => {
  const bars = [{h:38,x:16},{h:48,x:38},{h:32,x:60},{h:56,x:82},{h:42,x:104}];
  const proj = [{h:60,x:126},{h:66,x:148}];
  const ox = 28, oy = 14, axisY = 88, axisXEnd = 158;
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      <g transform="translate(14, 10) scale(0.86)">
      <g transform={`translate(${ox},${oy})`}>
        {[20,40,60,80].map((y,i)=><line key={i} x1="0" y1={axisY-y} x2={axisXEnd} y2={axisY-y} stroke="rgba(255,255,255,.05)" strokeWidth=".5"/>)}
        <line x1="0" y1={axisY+1} x2="0" y2="4" stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d="M-2,6 L0,1 L2,6" fill="rgba(255,255,255,.5)"/>
        <line x1="0" y1={axisY} x2={axisXEnd+4} y2={axisY} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${axisXEnd+2},${axisY-2} L${axisXEnd+6},${axisY} L${axisXEnd+2},${axisY+2}`} fill="rgba(255,255,255,.5)"/>
        {bars.map((b,i)=><rect key={i} className="fc-bar" x={b.x} y={axisY-b.h} width="11" height={b.h} fill="#F67028" opacity=".55" rx="1.5" style={{animationDelay:`${i*.18}s`}}/>)}
        {proj.map((b,i)=><rect key={i} className="fc-bar fc-proj" x={b.x} y={axisY-b.h} width="11" height={b.h} fill="#F67028" opacity=".25" rx="1.5" stroke="#F67028" strokeWidth="1" strokeDasharray="3 2" style={{animationDelay:`${(i+5)*.1}s`}}/>)}
        <line x1="118" y1="6" x2="118" y2={axisY+2} stroke="rgba(246,112,40,.3)" strokeWidth="1" strokeDasharray="3 2"/>
        <text x="120" y="13" fill="rgba(246,112,40,.5)" fontSize="6.5" fontFamily="monospace">FORECAST</text>
      </g>
      </g>
    </svg>
  );
};

const CardVis3 = () => {
  const nodeCount = 5;
  const nodeSpacing = 36;
  const totalW = (nodeCount - 1) * nodeSpacing;
  const offsetX = (200 - totalW) / 2;
  const nodeXs = Array.from({length: nodeCount}, (_, i) => offsetX + i * nodeSpacing);
  const nodeY  = 90;
  const trackY = 70;
  const vanH   = 8;
  const vanW   = 16;
  const startX = nodeXs[0];
  const endX   = nodeXs[nodeCount - 1];
  const labels = ["MFG","HUB","WHS","SHOP","END"];
  const emojis = ["🏭","📦","🏗","🛒","👤"];
  const tRef    = useRef(0);
  const rafRef  = useRef(null);
  const holdRef = useRef(0);
  const [vanX, setVanX] = useState(startX - vanW / 2);
  const ease = t => t < .5 ? 2*t*t : -1+(4-2*t)*t;
  useEffect(() => {
    const speed = 0.007;
    const endHold = 40;
    const tick = () => {
      if (holdRef.current > 0) { holdRef.current--; rafRef.current = requestAnimationFrame(tick); return; }
      tRef.current += speed;
      if (tRef.current >= 1) { tRef.current = 1; holdRef.current = endHold; setTimeout(() => { tRef.current = 0; }, endHold * 16); }
      setVanX(startX + (endX - startX) * ease(Math.min(tRef.current, 1)) - vanW / 2);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
  const vanCentreX = vanX + vanW / 2;
  const trailWidth = Math.max(0, vanCentreX - startX);
  const VanFixed = ({ x }) => {
    const wr = 1.8;
    const bodyY = trackY - vanH;
    const cabX  = x + vanW * 0.58;
    const cabW  = vanW * 0.42;
    return (
      <g opacity=".85">
        <rect x={x} y={bodyY} width={vanW * 0.60} height={vanH} fill="rgba(246,112,40,.75)" rx="1"/>
        <rect x={cabX} y={bodyY} width={cabW} height={vanH} fill="rgba(246,112,40,.55)" rx="1"/>
        <rect x={cabX+.6} y={bodyY+.6} width={cabW-1.2} height={vanH-1.2} fill="rgba(255,220,160,.25)" rx=".5"/>
        <circle cx={x+2.4} cy={trackY} r={wr} fill="rgba(246,112,40,.95)" stroke="rgba(255,255,255,.3)" strokeWidth=".5"/>
        <circle cx={x+vanW-2.4} cy={trackY} r={wr} fill="rgba(246,112,40,.95)" stroke="rgba(255,255,255,.3)" strokeWidth=".5"/>
      </g>
    );
  };
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      {nodeXs.slice(0,-1).map((x,i) => <line key={i} x1={x + 9} y1={nodeY} x2={nodeXs[i+1] - 9} y2={nodeY} stroke="rgba(246,112,40,.25)" strokeWidth=".8" strokeDasharray="3 2"/>)}
      {trailWidth > 0 && <line x1={startX} y1={trackY} x2={startX + trailWidth} y2={trackY} stroke="rgba(246,112,40,.45)" strokeWidth=".7"/>}
      {nodeXs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={nodeY} r="9" fill={i === 0 || i === nodeCount-1 ? "rgba(246,112,40,.28)" : "rgba(246,112,40,.12)"} stroke="rgba(246,112,40,.65)" strokeWidth=".8"/>
          <text x={x} y={nodeY + 4} textAnchor="middle" fill="rgba(255,255,255,.85)" fontSize="4.5" fontFamily="monospace" fontWeight="bold">{labels[i]}</text>
          <text x={x} y={nodeY + 22} textAnchor="middle" fontSize="10">{emojis[i]}</text>
        </g>
      ))}
      <VanFixed x={vanX}/>
    </svg>
  );
};

const CardVis4 = () => {
  const rafRef = useRef(null);
  const stateRef = useRef({ rev:{ cur: 2.84, tgt: 2.84, spd: 0 }, mar:{ cur: 34.2, tgt: 34.2, spd: 0 }, cash:{ cur: 1.2, tgt: 1.2, spd: 0 }, risk:{ cur: 0, tgt: 0, spd: 0 } });
  const [kpi, setKpi] = useState({ rev:2.84, mar:34.2, cash:1.2, risk:0 });
  const nextRetargetRef = useRef(0);
  useEffect(() => {
    const rand = (min, max) => min + Math.random() * (max - min);
    const spring = (k, stiffness = 0.018, damping = 0.72) => { const force = (k.tgt - k.cur) * stiffness; k.spd = k.spd * damping + force; k.cur += k.spd; };
    const tick = (ts) => {
      const s = stateRef.current;
      if (ts >= nextRetargetRef.current) { s.rev.tgt = rand(2.55,3.10); s.mar.tgt = rand(28.5,37.0); s.cash.tgt = rand(0.4,1.55); s.risk.tgt = rand(0,2); nextRetargetRef.current = ts + rand(900,1800); }
      spring(s.rev,0.016,0.74); spring(s.mar,0.018,0.72); spring(s.cash,0.014,0.76); spring(s.risk,0.012,0.78);
      setKpi({ rev: s.rev.cur, mar: s.mar.cur, cash: s.cash.cur, risk: s.risk.cur });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
  const rev   = kpi.rev.toFixed(2), mar = kpi.mar.toFixed(1), cash = kpi.cash.toFixed(2);
  const riskN = Math.max(0, Math.min(2, kpi.risk));
  const revSpd = stateRef.current.rev.spd, marSpd = stateRef.current.mar.spd, cashSpd = stateRef.current.cash.spd;
  const revUp = revSpd >= 0, marUp = marSpd >= 0, cashUp = cashSpd >= 0;
  const fmtDelta = (spd, scale) => (spd >= 0 ? "+" : "−") + (Math.abs(spd) * scale).toFixed(1) + "%";
  const riskLabel = riskN < 0.8 ? "LOW" : riskN < 1.5 ? "MED" : "HIGH";
  const lerp = (a, b, t) => a + (b - a) * t;
  const riskT = riskN < 1 ? riskN : riskN - 1;
  const riskR = riskN < 1 ? lerp(100,246,riskT) : lerp(246,246,riskT);
  const riskG = riskN < 1 ? lerp(210,200,riskT) : lerp(200,112,riskT);
  const riskB = riskN < 1 ? lerp(120,40,riskT) : lerp(40,40,riskT);
  const riskCol = `rgba(${Math.round(riskR)},${Math.round(riskG)},${Math.round(riskB)},.95)`;
  const riskFill = riskN < 1 ? `rgba(${Math.round(lerp(100,246,riskT))},${Math.round(lerp(210,200,riskT))},${Math.round(lerp(120,40,riskT))},.07)` : `rgba(${Math.round(lerp(246,246,riskT))},${Math.round(lerp(200,112,riskT))},${Math.round(lerp(40,40,riskT))},.1)`;
  const histRef = useRef({ rev: Array(24).fill(2.84), mar: Array(24).fill(34.2), cash: Array(24).fill(1.2) });
  const frameCountRef = useRef(0);
  frameCountRef.current++;
  if (frameCountRef.current % 4 === 0) { histRef.current.rev = [...histRef.current.rev.slice(1), kpi.rev]; histRef.current.mar = [...histRef.current.mar.slice(1), kpi.mar]; histRef.current.cash = [...histRef.current.cash.slice(1), kpi.cash]; }
  const sparkPath = (vals, x0, y0, w, h) => { const mn = Math.min(...vals), mx = Math.max(...vals); const range = mx - mn || 0.001; const pts = vals.map((v,i) => [x0+(i/(vals.length-1))*w, y0+h-((v-mn)/range)*h]); return "M"+pts.map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(" L"); };
  const cashBarW = Math.max(0, Math.min(184, (kpi.cash / 1.6) * 184));
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      {[22,50,78,106].map((y,i) => <line key={i} x1="8" y1={y} x2="192" y2={y} stroke="rgba(255,255,255,.03)" strokeWidth=".5"/>)}
      <rect x="8" y="8" width="88" height="44" rx="4" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="14" y="19" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace" letterSpacing=".08em">REVENUE</text>
      <text x="52" y="36" textAnchor="middle" fill="rgba(255,255,255,.92)" fontSize="13" fontFamily="monospace" fontWeight="bold">€{rev}M</text>
      <text x="52" y="47" textAnchor="middle" fill={revUp ? "rgba(100,210,120,.9)" : "rgba(246,112,40,.9)"} fontSize="6" fontFamily="monospace">{fmtDelta(revSpd, 120)} MoM</text>
      <path d={sparkPath(histRef.current.rev, 8, 8, 88, 20)} fill="none" stroke={revUp ? "rgba(100,210,120,.4)" : "rgba(246,112,40,.4)"} strokeWidth=".8"/>
      <rect x="104" y="8" width="88" height="44" rx="4" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="110" y="19" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace" letterSpacing=".08em">MARGIN</text>
      <text x="148" y="36" textAnchor="middle" fill="rgba(255,255,255,.92)" fontSize="13" fontFamily="monospace" fontWeight="bold">{mar}%</text>
      <text x="148" y="47" textAnchor="middle" fill={marUp ? "rgba(100,210,120,.9)" : "rgba(246,112,40,.9)"} fontSize="6" fontFamily="monospace">{fmtDelta(marSpd, 800)} MoM</text>
      <path d={sparkPath(histRef.current.mar, 104, 8, 88, 20)} fill="none" stroke={marUp ? "rgba(100,210,120,.4)" : "rgba(246,112,40,.4)"} strokeWidth=".8"/>
      <rect x="8" y="58" width="184" height="26" rx="4" fill={riskFill} stroke={riskCol} strokeWidth=".6"/>
      <text x="14" y="74" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace">RISK</text>
      <circle cx="50" cy="71" r="3.5" fill={riskCol} className="risk-dot-static"/>
      <text x="57" y="75" fill={riskCol} fontSize="8.5" fontFamily="monospace" fontWeight="bold">{riskLabel}</text>
      <line x1="108" y1="62" x2="108" y2="80" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="116" y="68" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">VOLATILITY</text>
      <text x="116" y="77" fill={riskN > 1 ? "rgba(246,112,40,.85)" : "rgba(100,210,120,.85)"} fontSize="6.5" fontFamily="monospace" fontWeight="bold">{(Math.abs(stateRef.current.risk.spd) * 600).toFixed(1)}%</text>
      <text x="158" y="68" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">SCORE</text>
      <text x="158" y="77" fill="rgba(255,255,255,.75)" fontSize="6.5" fontFamily="monospace" fontWeight="bold">{Math.round(100 - riskN * 28)}/100</text>
      <text x="8" y="100" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">CASH FLOW</text>
      <rect x="8" y="103" width="184" height="7" rx="3" fill="rgba(255,255,255,.06)"/>
      <rect x="8" y="103" width={cashBarW} height="7" rx="3" fill={cashUp ? "rgba(100,210,120,.6)" : "rgba(246,112,40,.55)"}/>
      <path d={sparkPath(histRef.current.cash, 8, 96, 184, 14)} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth=".6"/>
      <text x="196" y="109" textAnchor="end" fill="rgba(255,255,255,.55)" fontSize="5.5" fontFamily="monospace">€{cash}M</text>
      <rect x="0" y="118" width="200" height="22" fill="rgba(0,0,40,.55)"/>
      <circle cx="8" cy="131" r="3" fill="rgba(100,210,120,.7)" className="live-flicker"/>
      <text x="15" y="133" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">LIVE · GRAVIUM FINANCE MONITOR</text>
    </svg>
  );
};

const CardVis5 = () => {
  const Star = ({cx, cy, f}) => {
    const r=2.8, ri=r*0.42;
    const pts=Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180;const rad=i%2===0?r:ri;return `${(cx+rad*Math.cos(a)).toFixed(2)},${(cy+rad*Math.sin(a)).toFixed(2)}`;}).join(" ");
    return <polygon points={pts} fill={f?"#F6C028":"none"} stroke="#F6C028" strokeWidth={f?0:.5} opacity={f?.9:.2}/>;
  };
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <defs>
        <radialGradient id="cv5bg" cx="50%" cy="40%" r="72%">
          <stop offset="0%" stopColor="#0c0f58"/><stop offset="100%" stopColor="#050518"/>
        </radialGradient>
      </defs>
      <rect width="200" height="140" fill="url(#cv5bg)"/>
      {/* subtle horizontal lines */}
      {[0,1,2,3,4].map(i=><line key={i} x1="0" y1={20+i*24} x2="200" y2={20+i*24} stroke="rgba(255,255,255,.022)" strokeWidth=".5"/>)}

      {/* ── Bubble 1 — left, 5 stars ── */}
      <g className="cv5bb1" style={{opacity:0}}>
        <circle cx="15" cy="37" r="8.5" fill="rgba(246,112,40,.14)" stroke="rgba(246,112,40,.52)" strokeWidth=".9"/>
        <text x="15" y="40.5" textAnchor="middle" fill="rgba(246,112,40,.88)" fontSize="6.5" fontFamily="monospace" fontWeight="700">M</text>
        <rect x="27" y="12" width="82" height="48" rx="8" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth=".6"/>
        <polygon points="27,32 27,40 22,36" fill="rgba(255,255,255,.07)"/>
        <text x="34" y="22" fill="rgba(255,255,255,.52)" fontSize="4" fontFamily="monospace" fontWeight="700">Markus R.</text>
        <text x="73" y="22" fill="rgba(76,217,100,.5)" fontSize="3.4" fontFamily="monospace">✓ Verifiziert</text>
        {[0,1,2,3,4].map(s=><Star key={s} cx={34+s*7} cy={29} f={true}/>)}
        <text x="34" y="40" fill="rgba(255,255,255,.68)" fontSize="4.3" fontFamily="monospace">Sehr empfehlenswert!</text>
        <text x="34" y="47" fill="rgba(255,255,255,.32)" fontSize="3.6" fontFamily="monospace">Schnell &amp; zuverlässig.</text>
        <text x="83" y="55" fill="rgba(255,255,255,.18)" fontSize="3" fontFamily="monospace">vor 2 Min.</text>
      </g>

      {/* ── Bubble 2 — right, 4 stars ── */}
      <g className="cv5bb2" style={{opacity:0}}>
        <circle cx="185" cy="78" r="8.5" fill="rgba(76,217,100,.14)" stroke="rgba(76,217,100,.52)" strokeWidth=".9"/>
        <text x="185" y="81.5" textAnchor="middle" fill="rgba(76,217,100,.88)" fontSize="6.5" fontFamily="monospace" fontWeight="700">L</text>
        <rect x="91" y="55" width="82" height="47" rx="8" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth=".6"/>
        <polygon points="173,73 173,81 178,77" fill="rgba(255,255,255,.07)"/>
        <text x="98" y="65" fill="rgba(255,255,255,.52)" fontSize="4" fontFamily="monospace" fontWeight="700">Laura K.</text>
        <text x="136" y="65" fill="rgba(76,217,100,.5)" fontSize="3.4" fontFamily="monospace">✓ Verifiziert</text>
        {[0,1,2,3,4].map(s=><Star key={s} cx={98+s*7} cy={72} f={s<4}/>)}
        <text x="98" y="83" fill="rgba(255,255,255,.68)" fontSize="4.3" fontFamily="monospace">Guter Service!</text>
        <text x="98" y="90" fill="rgba(255,255,255,.32)" fontSize="3.6" fontFamily="monospace">Schnelle Reaktion.</text>
        <text x="142" y="97" fill="rgba(255,255,255,.18)" fontSize="3" fontFamily="monospace">vor 5 Min.</text>
      </g>

      {/* ── Bubble 3 — left, 5 stars ── */}
      <g className="cv5bb3" style={{opacity:0}}>
        <circle cx="15" cy="116" r="8.5" fill="rgba(100,160,255,.14)" stroke="rgba(100,160,255,.52)" strokeWidth=".9"/>
        <text x="15" y="119.5" textAnchor="middle" fill="rgba(100,160,255,.88)" fontSize="6.5" fontFamily="monospace" fontWeight="700">S</text>
        <rect x="27" y="95" width="82" height="38" rx="8" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth=".6"/>
        <polygon points="27,111 27,119 22,115" fill="rgba(255,255,255,.07)"/>
        <text x="34" y="105" fill="rgba(255,255,255,.52)" fontSize="4" fontFamily="monospace" fontWeight="700">Stefan W.</text>
        <text x="73" y="105" fill="rgba(76,217,100,.5)" fontSize="3.4" fontFamily="monospace">✓ Verifiziert</text>
        {[0,1,2,3,4].map(s=><Star key={s} cx={34+s*7} cy={112} f={true}/>)}
        <text x="34" y="123" fill="rgba(255,255,255,.68)" fontSize="4.3" fontFamily="monospace">Top Qualität, danke!</text>
        <text x="80" y="129" fill="rgba(255,255,255,.18)" fontSize="3" fontFamily="monospace">vor 8 Min.</text>
      </g>

    </svg>
  );
};

const CardVis6 = () => {
  const rafRef = useRef(null);
  const stateRef = useRef({
    roi: { cur: 2.4, tgt: 2.4, spd: 0 },
    sea: { cur: 72, tgt: 72, spd: 0 },
    sm:  { cur: 55, tgt: 55, spd: 0 },
    tv:  { cur: 38, tgt: 38, spd: 0 },
    crm: { cur: 61, tgt: 61, spd: 0 },
    pr:  { cur: 44, tgt: 44, spd: 0 },
  });
  const [vals, setVals] = useState({ roi: 2.4, sea: 72, sm: 55, tv: 38, crm: 61, pr: 44 });
  const nextRef = useRef(0);
  useEffect(() => {
    const rand = (a, b) => a + Math.random() * (b - a);
    const spring = (k) => { const f = (k.tgt - k.cur) * 0.016; k.spd = k.spd * 0.76 + f; k.cur += k.spd; };
    const tick = (ts) => {
      const s = stateRef.current;
      if (ts >= nextRef.current) {
        s.roi.tgt = rand(1.7, 3.5); s.sea.tgt = rand(42, 96); s.sm.tgt = rand(28, 88);
        s.tv.tgt = rand(18, 62); s.crm.tgt = rand(38, 92); s.pr.tgt = rand(22, 72);
        nextRef.current = ts + rand(1300, 2500);
      }
      spring(s.roi); spring(s.sea); spring(s.sm); spring(s.tv); spring(s.crm); spring(s.pr);
      setVals({ roi: s.roi.cur, sea: s.sea.cur, sm: s.sm.cur, tv: s.tv.cur, crm: s.crm.cur, pr: s.pr.cur });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
  const BM = 54;
  const chs = [
    { label:"SEA", val:vals.sea },
    { label:"SM",  val:vals.sm  },
    { label:"TV",  val:vals.tv  },
    { label:"CRM", val:vals.crm },
    { label:"PR",  val:vals.pr  },
  ];
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      {/* chart bg */}
      <rect x="7" y="9" width="101" height="86" rx="3" fill="rgba(246,112,40,.04)" stroke="rgba(246,112,40,.08)" strokeWidth=".5"/>
      {/* grid */}
      {[27,43,59,75].map((y,i)=><line key={i} x1="20" y1={y} x2="106" y2={y} stroke="rgba(246,112,40,.1)" strokeWidth=".5" strokeDasharray="2 3"/>)}
      {/* area fill */}
      <polygon points="20,77 36,69 52,61 68,51 84,42 100,33 100,84 20,84" fill="rgba(246,112,40,.07)"/>
      {/* primary trend */}
      <polyline className="mkt-trend" points="20,77 36,69 52,61 68,51 84,42 100,33"
        fill="none" stroke="rgba(246,112,40,.82)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      {/* secondary trend */}
      <polyline className="mkt-trend2" points="20,81 36,76 52,72 68,68 84,64 100,59"
        fill="none" stroke="rgba(246,112,40,.28)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      {/* axes */}
      <line x1="20" y1="15" x2="20" y2="84" stroke="rgba(246,112,40,.3)" strokeWidth=".8"/>
      <line x1="20" y1="84" x2="107" y2="84" stroke="rgba(246,112,40,.3)" strokeWidth=".8"/>
      {/* axis arrow */}
      <path d="M104,81 L107,84 L104,87" fill="none" stroke="rgba(246,112,40,.3)" strokeWidth=".8"/>
      {/* time labels */}
      {["Q1","Q2","Q3","Q4","NOW"].map((l,i)=>(
        <text key={i} x={20+i*20} y="92" textAnchor="middle" fill="rgba(246,112,40,.3)" fontSize="4.5" fontFamily="monospace">{l}</text>
      ))}
      {/* scan line */}
      <line className="mkt-scan" x1="20" y1="16" x2="20" y2="83" stroke="rgba(246,112,40,.35)" strokeWidth=".8"/>
      {/* live dot */}
      <circle cx="100" cy="33" r="2.6" fill="#F67028" className="mkt-dot"/>
      <circle cx="100" cy="33" r="5.5" fill="none" stroke="rgba(246,112,40,.25)" strokeWidth=".8"/>
      {/* chart label */}
      <text x="9" y="103" fill="rgba(246,112,40,.38)" fontSize="5" fontFamily="monospace" letterSpacing=".5">KANALPERFORMANCE</text>
      <text x="9" y="110" fill="rgba(246,112,40,.18)" fontSize="4" fontFamily="monospace">ECHTZEIT · OPTIMIERT</text>
      {/* divider */}
      <line x1="115" y1="5" x2="115" y2="135" stroke="rgba(246,112,40,.12)" strokeWidth=".5" strokeDasharray="3 3"/>
      {/* ROI metric */}
      <text x="120" y="17" fill="rgba(246,112,40,.38)" fontSize="5" fontFamily="monospace" letterSpacing="1">MARKETING ROI</text>
      <text x="120" y="35" fill="#F67028" fontSize="17" fontFamily="monospace" fontWeight="bold">{vals.roi.toFixed(1)}×</text>
      <line x1="120" y1="41" x2="192" y2="41" stroke="rgba(246,112,40,.14)" strokeWidth=".5"/>
      {/* budget bars */}
      <text x="120" y="51" fill="rgba(246,112,40,.28)" fontSize="4.5" fontFamily="monospace" letterSpacing=".8">BUDGET ALLOKATION</text>
      {chs.map((ch,i)=>{
        const y = 57 + i*16;
        const bw = (ch.val/100)*BM;
        return (
          <g key={ch.label}>
            <text x="120" y={y+7} fill="rgba(246,112,40,.55)" fontSize="5.5" fontFamily="monospace">{ch.label}</text>
            <rect x="137" y={y} width={BM} height="7" rx="1.5" fill="rgba(246,112,40,.08)"/>
            <rect x="137" y={y} width={bw} height="7" rx="1.5" fill="rgba(246,112,40,.55)"/>
            <text x={140+bw} y={y+6} fill="rgba(246,112,40,.35)" fontSize="4" fontFamily="monospace">{Math.round(ch.val)}%</text>
          </g>
        );
      })}
    </svg>
  );
};

const CARD_VIS = [CardVis0, CardVis1, CardVis2, CardVis3, CardVis4, CardVis5, CardVis6];

// ── Use Cases ──
function UseCases({ lang }) {
  const T = translations[lang].useCases;
  const [headRef, headVis] = useInView();
  const [slidesPerView, setSlidesPerView] = useState(3);
  useEffect(() => {
    const compute = () => setSlidesPerView(window.innerWidth < 720 ? 1 : window.innerWidth < 1100 ? 2 : 3);
    compute(); window.addEventListener("resize", compute); return () => window.removeEventListener("resize", compute);
  }, []);
  const total = T.cards.length;
  // Infinite loop: clone cards before and after
  // real indices: 0..total-1, displayed with offset = slidesPerView (clones prepended)
  const clonesBefore = T.cards.slice(-slidesPerView);
  const clonesAfter  = T.cards.slice(0, slidesPerView);
  const allCards = [...clonesBefore, ...T.cards, ...clonesAfter];
  const offset = slidesPerView; // real[0] sits at allCards[offset]

  const [pos, setPos] = useState(offset);          // current index in allCards
  const [animated, setAnimated] = useState(true);  // whether transition is on
  const dotIndex = ((pos - offset) % total + total) % total; // 0-based real dot

  // Reset position when slidesPerView changes (e.g. resize)
  useEffect(() => { setAnimated(false); setPos(slidesPerView); }, [slidesPerView]);

  const jump = (nextPos) => {
    setAnimated(true);
    setPos(nextPos);
  };

  // After sliding to a clone, instantly jump to the real counterpart
  useEffect(() => {
    if (!animated) return;
    const timer = setTimeout(() => {
      if (pos < offset) {
        setAnimated(false);
        setPos(pos + total);
      } else if (pos >= offset + total) {
        setAnimated(false);
        setPos(pos - total);
      }
    }, 620); // slightly longer than transition
    return () => clearTimeout(timer);
  }, [pos, animated, offset, total]);

  const isMobile = slidesPerView === 1;
  const arrowSize = isMobile ? 44 : 64;
  const ArrowBtn = ({ onClick, children }) => (
    <button onClick={onClick} className="slider-arrow"
      style={{width:arrowSize,height:arrowSize,borderRadius:"50%",flexShrink:0,background:colors.white,border:`2px solid ${colors.orange}`,color:colors.orange,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",boxShadow:"0 4px 12px rgba(0,0,100,.1)"}}
      onMouseEnter={e=>{e.currentTarget.style.background=colors.orange;e.currentTarget.style.color=colors.white;e.currentTarget.style.transform="scale(1.08)";}}
      onMouseLeave={e=>{e.currentTarget.style.background=colors.white;e.currentTarget.style.color=colors.orange;e.currentTarget.style.transform="scale(1)";}}
    >{children}</button>
  );

  const CardSlide = ({ c, globalI }) => (
    <div style={{flex:`0 0 ${100/slidesPerView}%`,padding:"0 12px",boxSizing:"border-box",display:"flex"}}>
      <div className="car-card" style={{
        width:"100%",borderRadius:14,overflow:"hidden",background:colors.white,
        boxShadow:"0 2px 18px rgba(0,0,100,.035)",
        transition:"transform .4s cubic-bezier(.4,0,.2,1), box-shadow .4s",
        display:"flex",flexDirection:"column",
      }}>
        <div style={{width:"100%",paddingTop:"70%",position:"relative",overflow:"hidden",flexShrink:0}}>
          <div style={{position:"absolute",inset:0}}>
            {(() => { const Vis = CARD_VIS[globalI % CARD_VIS.length]; return <Vis/>; })()}
          </div>
        </div>
        <div style={{padding:26,display:"flex",flexDirection:"column",flex:1}}>
          <div style={{fontSize:9,fontWeight:800,letterSpacing:".16em",textTransform:"uppercase",color:colors.orange,marginBottom:8}}>{c.tag}</div>
          <div style={{fontFamily:fonts.serif,fontSize:18,fontWeight:400,color:colors.blue,marginBottom:8,lineHeight:1.3}}>{c.title}</div>
          <div style={{fontSize:12.5,lineHeight:1.72,color:colors.textMuted,flex:1,marginBottom:20,wordBreak:"break-word",overflowWrap:"break-word",whiteSpace:"normal"}}>{c.desc}</div>
          <div style={{borderTop:`1px solid rgba(0,0,100,.07)`,paddingTop:16,marginTop:"auto"}}>
            <div style={{fontSize:9,fontWeight:800,letterSpacing:".16em",textTransform:"uppercase",color:colors.blue,opacity:.4,marginBottom:7}}>Ihr Nutzen:</div>
            <div style={{fontSize:12.5,lineHeight:1.65,color:colors.blue,fontWeight:500,wordBreak:"break-word",overflowWrap:"break-word",whiteSpace:"normal"}}>{c.nutzen}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="sec" style={{padding:isMobile?"64px 16px":"110px 48px",background:colors.cream}}>
      <div style={{maxWidth:1600,width:"100%",padding:isMobile?"0 8px":"0 48px",margin:"0 auto"}}>
        <div ref={headRef} className={`reveal${headVis?" visible":""}`}>
          <SectionLabel>{T.label}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:52}}>{T.sub}</p>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:isMobile?8:16}}>
          <ArrowBtn onClick={() => jump(pos - 1)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </ArrowBtn>

          <div style={{flex:1,minWidth:0,overflow:"hidden",padding:"8px 0 28px"}}>
            <div style={{
              display:"flex",
              width:"100%",
              transform:`translateX(-${(pos * 100) / slidesPerView}%)`,
              transition: animated ? "transform 0.6s cubic-bezier(.4,0,.2,1)" : "none",
              willChange:"transform",
              alignItems:"stretch",
            }}>
              {allCards.map((c, i) => {
                const realI = ((i - offset) % total + total) % total;
                return <CardSlide key={i} c={c} globalI={realI}/>;
              })}
            </div>
          </div>

          <ArrowBtn onClick={() => jump(pos + 1)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </ArrowBtn>
        </div>

        {/* Dot indicators */}
        <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:8}}>
          {T.cards.map((_,i) => (
            <button key={i} onClick={() => jump(offset + i)} style={{width:dotIndex===i?32:10,height:10,borderRadius:5,background:dotIndex===i?colors.orange:"rgba(0,0,100,.2)",border:"none",cursor:"pointer",transition:"all .3s",padding:0}}/>
          ))}
        </div>
      </div>
    </section>
  );
}


// ── Value Props ──
function ValueProps({ lang }) {
  const T = translations[lang].valueProps;
  const [ref, visible] = useInView();
  const icons = [
    <><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></>,
    <><circle cx="12" cy="12" r="3"/><path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/></>,
    <><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></>,
  ];
  return (
    <section className="sec" style={{padding:"110px 48px",background:colors.white}}>
      <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
        <div ref={ref} className={`reveal${visible?" visible":""}`}>
          <SectionLabel>{T.label}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em>{T.headingB?" "+T.headingB:""}</SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:48}}>{T.sub}</p>
        </div>
        <div className="val-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2}}>
          {T.cards.map((c,i) => (
            <div key={i} className="val-card" style={{background:colors.white,padding:"46px 34px",position:"relative",overflow:"hidden",transition:"all .45s cubic-bezier(.4,0,.2,1)",cursor:"default",opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(28px)",transitionDelay:`${0.15+i*0.12}s`,transitionProperty:"opacity,transform",transitionDuration:".6s",transitionTimingFunction:"cubic-bezier(.4,0,.2,1)"}}>
              <div className="val-num" style={{fontFamily:fonts.serif,fontSize:54,fontWeight:400,color:colors.orange,opacity:.12,lineHeight:1,marginBottom:20,transition:"opacity .4s"}}>{c.n}</div>
              <div style={{width:46,height:46,borderRadius:10,background:"rgba(246,112,40,.07)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="1.5">{icons[i]}</svg>
              </div>
              <div style={{fontFamily:fonts.serif,fontSize:21,fontWeight:400,marginBottom:10,color:colors.blue}}>{c.title}</div>
              <div style={{fontSize:13.5,lineHeight:1.72,color:colors.textMuted}}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Product data-stream visual ──
function ProductVis() {
  const dots = Array.from({length:12},(_,i)=>({ left: `${8+((i*73)%84)}%`, delay: `${(i*0.28)%3}s`, dur: `${2.6+(i%4)*0.4}s`, size: i%3===0?4:i%3===1?3:2, opacity: i%3===0?0.9:i%3===1?0.65:0.4 }));
  const bars = [40,65,50,80,60,90,70,85,55,75];
  return (
    <div style={{position:"relative",width:"100%",height:"100%",minHeight:360,background:"linear-gradient(135deg,#000064,#0a0a6e)",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.015) 1px,transparent 1px)",backgroundSize:"40px 40px"}}/>
      {dots.map((d,i)=><div key={i} className="p-dot" style={{position:"absolute",bottom:"-8px",left:d.left,width:d.size,height:d.size,borderRadius:"50%",background:colors.orange,opacity:d.opacity,animationDelay:d.delay,animationDuration:d.dur}}/>)}
      <div style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"flex-end",gap:5,height:56}}>
        {bars.map((h,i)=><div key={i} style={{width:7,height:`${h}%`,background:colors.orange,borderRadius:"3px 3px 0 0",opacity:0.22+(i%3)*0.1,transformOrigin:"bottom",animation:`barGrow .8s ${0.05*i}s cubic-bezier(.4,0,.2,1) both`}}/>)}
      </div>
      <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{position:"absolute",width:80,height:80,borderRadius:"50%",border:"1.5px solid rgba(246,112,40,.3)",animation:"ctaPulseRing 2s ease-out infinite"}}/>
        <div style={{position:"absolute",width:80,height:80,borderRadius:"50%",border:"1.5px solid rgba(246,112,40,.2)",animation:"ctaPulseRing 2s ease-out .7s infinite"}}/>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(246,112,40,.55)" strokeWidth="1.2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      </div>
    </div>
  );
}

// ── Products ──
function Products({ lang }) {
  const T = translations[lang].products;
  const [headRef, headVis] = useInView();
  return (
    <section id="products">
      <div className="sec" style={{padding:"110px 48px 0",background:colors.cream}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <div ref={headRef} className={`reveal${headVis?" visible":""}`}>
            <SectionLabel>{T.label}</SectionLabel>
            <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em>{T.headingB?" "+T.headingB:""}</SectionHeading>
            <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:0}}>{T.sub}</p>
          </div>
        </div>
      </div>
      {T.blocks.map((b,i) => {
        const [blockRef, blockVis] = useInView(0.1); // eslint-disable-line
        return (
          <div key={i} className="uc-block" style={{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:460,overflow:"hidden",direction:i%2!==0?"rtl":"ltr"}}>
            <div style={{direction:"ltr",minHeight:360}} className="uc-vis"><ProductVis/></div>
            <div ref={blockRef} className="uc-cnt" style={{direction:"ltr",padding:"60px 52px",display:"flex",flexDirection:"column",justifyContent:"center",background:i%2!==0?colors.white:colors.cream,opacity:blockVis?1:0,transform:blockVis?"translateX(0)":(i%2!==0?"translateX(40px)":"translateX(-40px)"),transition:"opacity .7s cubic-bezier(.4,0,.2,1), transform .7s cubic-bezier(.4,0,.2,1)"}}>
              <div style={{fontSize:9,fontWeight:800,letterSpacing:".22em",textTransform:"uppercase",color:colors.orange,marginBottom:14}}>{b.tag}</div>
              <div style={{fontFamily:fonts.serif,fontSize:32,fontWeight:400,lineHeight:1.18,color:colors.blue,marginBottom:16}}>{b.title}</div>
              <div style={{fontSize:14,lineHeight:1.75,color:colors.textMuted,marginBottom:28,maxWidth:420}}>{b.desc}</div>
              <BtnLink>{T.readMore}</BtnLink>
            </div>
          </div>
        );
      })}
    </section>
  );
}

// ── Solutions ──
function Solutions({ lang }) {
  const T = translations[lang].solutions;
  const [ref, visible] = useInView();
  return (
    <section id="solutions" className="sec" style={{padding:"110px 48px",background:colors.cream}}>
      <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
        <div ref={ref} className={`reveal${visible?" visible":""}`}>
          <SectionLabel>{T.label}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:48}}>{T.sub}</p>
        </div>
        <div className="ind-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2}}>
          {T.industries.map((ind,i) => (
            <div key={i} className="ind-card" style={{background:colors.white,padding:"44px 32px",position:"relative",overflow:"hidden",transition:"all .4s cubic-bezier(.4,0,.2,1)",cursor:"default",opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(28px)",transitionDelay:`${0.1+i*0.13}s`,transitionProperty:"opacity,transform",transitionDuration:".6s",transitionTimingFunction:"cubic-bezier(.4,0,.2,1)"}}>
              <div className="ind-num" style={{fontFamily:fonts.serif,fontSize:52,fontWeight:400,color:colors.orange,opacity:.12,lineHeight:1,marginBottom:20,transition:"opacity .4s"}}>{ind.n}</div>
              <div style={{fontFamily:fonts.serif,fontSize:21,fontWeight:400,marginBottom:10,color:colors.blue}}>{ind.title}</div>
              <div style={{fontSize:13.5,lineHeight:1.72,color:colors.textMuted}}>{ind.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── References ──
function References({ lang }) {
  const T = translations[lang].references;
  const [current, setCurrent] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);
  useEffect(() => {
    const compute = () => setSlidesPerView(window.innerWidth < 720 ? 1 : window.innerWidth < 1100 ? 2 : 3);
    compute(); window.addEventListener("resize", compute); return () => window.removeEventListener("resize", compute);
  }, []);
  const maxIndex = Math.max(0, T.testimonials.length - slidesPerView);
  const canPrev = current > 0, canNext = current < maxIndex;
  useEffect(() => { setCurrent(p => Math.min(p, maxIndex)); }, [maxIndex]);
  const ArrowBtn = ({ onClick, disabled, children }) => (
    <button onClick={onClick} disabled={disabled} className="slider-arrow" style={{width:64,height:64,borderRadius:"50%",flexShrink:0,background:colors.white,border:`2px solid ${colors.orange}`,color:colors.orange,cursor:disabled?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",boxShadow:"0 4px 12px rgba(0,0,100,.1)",opacity:disabled?0.35:1}} onMouseEnter={e=>{if(disabled)return;e.currentTarget.style.background=colors.orange;e.currentTarget.style.color=colors.white;e.currentTarget.style.transform="scale(1.08)";}} onMouseLeave={e=>{if(disabled)return;e.currentTarget.style.background=colors.white;e.currentTarget.style.color=colors.orange;e.currentTarget.style.transform="scale(1)";}}>{children}</button>
  );
  return (
    <section id="references">
      <div style={{padding:"72px 48px",background:colors.white,borderTop:"1px solid rgba(0,0,100,.05)"}}>
        <div style={{textAlign:"center",fontSize:11,fontWeight:700,letterSpacing:".16em",textTransform:"uppercase",color:colors.textMuted,marginBottom:38}}>{T.clientsLabel}</div>
        <div style={{display:"flex",gap:48,alignItems:"center",justifyContent:"center",flexWrap:"wrap",maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          {clientLogos.map((logo, i) => (
            <div key={i} className="logo-slot" style={{width:112,height:44,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",cursor:"default"}}>
              <img src={logo.src} alt={logo.alt} style={{maxWidth:"100%",maxHeight:"100%",objectFit:"contain"}} />
            </div>
          ))}
        </div>
      </div>
      <div className="sec" style={{padding:"110px 48px",background:colors.white}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.testimonialsLabel}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
          <div style={{marginTop:52}}>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <ArrowBtn onClick={() => setCurrent(p => Math.max(p-1,0))} disabled={!canPrev}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg></ArrowBtn>
              <div style={{flex:1,overflowX:"clip",overflowY:"visible",padding:"8px 0 28px"}}>
                <div style={{display:"flex",transform:`translateX(-${(current*100)/slidesPerView}%)`,transition:"transform 0.6s cubic-bezier(.4,0,.2,1)",willChange:"transform"}}>
                  {T.testimonials.map((item,i) => (
                    <div key={i} style={{flex:`0 0 ${100/slidesPerView}%`,padding:"0 12px",boxSizing:"border-box"}}>
                      <div className="test-card" style={{background:colors.cream,borderRadius:16,padding:"48px 42px",transition:"all .3s",height:"100%",boxShadow:"6px 6px 14px rgba(0,0,100,.14)"}}>
                        <div style={{fontSize:48,color:colors.orange,opacity:0.15,marginBottom:20,lineHeight:1}}>"</div>
                        <p style={{fontFamily:fonts.serif,fontStyle:"italic",fontSize:20,color:colors.blue,lineHeight:1.65,marginBottom:32}}>{item.q}</p>
                        <div style={{display:"flex",alignItems:"center",gap:18}}>
                          <div style={{width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,#000064,#060668)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0,border:`2px solid ${colors.orange}`,boxShadow:"0 4px 12px rgba(246,112,40,.2)"}}>{item.photo}</div>
                          <div>
                            <div style={{fontFamily:fonts.serif,fontSize:18,fontWeight:400,color:colors.blue,marginBottom:4}}>{item.name}</div>
                            <div style={{fontSize:12,color:colors.orange,fontWeight:600,letterSpacing:".05em"}}>{item.position}</div>
                            <div style={{fontSize:11,color:colors.textMuted,marginTop:2}}>{item.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <ArrowBtn onClick={() => setCurrent(p => Math.min(p+1,maxIndex))} disabled={!canNext}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></ArrowBtn>
            </div>
            <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:8}}>
              {Array.from({length:maxIndex+1}).map((_,i) => <button key={i} onClick={() => setCurrent(i)} style={{width:current===i?32:10,height:10,borderRadius:5,background:current===i?colors.orange:"rgba(0,0,100,.2)",border:"none",cursor:"pointer",transition:"all .3s",padding:0}}/>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Company ──
function Company({ lang }) {
  const T = translations[lang].company;
  const techIcons = [
    <><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></>,
    <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    <><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></>,
  ];
  return (
    <section id="company">
      <div className="sec" style={{padding:"110px 48px",background:colors.white}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.missionLabel}</SectionLabel>
          <div className="mis-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:52,alignItems:"center"}}>
            <div>
              <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
              <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted}}>{T.missionBody}</p>
              <div style={{marginTop:24,fontFamily:fonts.serif,fontSize:24,color:colors.blue,fontStyle:"italic",lineHeight:1.38,paddingLeft:22,borderLeft:`3px solid ${colors.orange}`}}>{T.missionQuote}</div>
            </div>
            <div style={{height:300,borderRadius:16,border:"1.5px dashed rgba(0,0,100,.09)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,letterSpacing:".1em",textTransform:"uppercase",color:"rgba(0,0,100,.15)",fontWeight:600,background:"rgba(0,0,100,.02)"}}>Image / Visual</div>
          </div>
        </div>
      </div>
      <div className="sec" style={{padding:"110px 48px",background:colors.cream}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.techLabel}</SectionLabel>
          <SectionHeading>{T.techHeadingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.techHeadingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:48}}>{T.techSub}</p>
          <div className="val-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2}}>
            {T.tech.map((item,i) => (
              <div key={i} className="val-card" style={{background:colors.cream,padding:"46px 34px",position:"relative",overflow:"hidden",transition:"all .45s cubic-bezier(.4,0,.2,1)",cursor:"default"}}>
                <div className="val-num" style={{fontFamily:fonts.serif,fontSize:54,fontWeight:400,color:colors.orange,opacity:.12,lineHeight:1,marginBottom:20,transition:"opacity .4s"}}>{item.n}</div>
                <div style={{width:46,height:46,borderRadius:10,background:"rgba(246,112,40,.07)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="1.5">{techIcons[i]}</svg>
                </div>
                <div style={{fontFamily:fonts.serif,fontSize:21,fontWeight:400,marginBottom:10,color:colors.blue}}>{item.title}</div>
                <div style={{fontSize:13.5,lineHeight:1.72,color:colors.textMuted}}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sec" style={{display:"none",padding:"110px 48px",background:colors.cream}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.milestonesLabel}</SectionLabel>
          <SectionHeading>{T.milestonesHeadingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.milestonesHeadingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:0}}>{T.milestonesSub}</p>
          <div className="tl" style={{display:"flex",position:"relative",marginTop:52}}>
            <div className="tl-before" style={{position:"absolute",top:18,left:0,right:0,height:2,background:"linear-gradient(90deg,#F67028,rgba(246,112,40,.06))"}}/>
            {T.milestones.map((m,i) => (
              <div key={i} className="tl-i" style={{flex:1,textAlign:"center",position:"relative",paddingTop:52}}>
                <div className="tl-dot" style={{position:"absolute",top:11,left:"50%",transform:"translateX(-50%)",width:16,height:16,borderRadius:"50%",background:colors.cream,border:`3px solid ${colors.orange}`,zIndex:1,transition:"all .3s"}}/>
                <div style={{fontFamily:fonts.serif,fontSize:24,color:colors.orange,marginBottom:8}}>{m.yr}</div>
                <div style={{fontSize:12.5,lineHeight:1.65,color:colors.textMuted,padding:"0 12px"}}>{m.txt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── CTA ──
function CTA({ lang }) {
  const T = translations[lang].cta;
  const [ref, visible] = useInView(0.3);
  return (
    <section id="contact" className="cta-sec" style={{padding:"120px 48px",background:colors.blue,position:"relative",overflow:"hidden",textAlign:"center"}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 45% 65% at 50% 50%,rgba(246,112,40,.07),transparent)"}}/>
      <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.012) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.012) 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
      <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:200,height:200,borderRadius:"50%",border:"1px solid rgba(246,112,40,.2)",pointerEvents:"none"}} className="cta-ring"/>
      <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:200,height:200,borderRadius:"50%",border:"1px solid rgba(246,112,40,.15)",pointerEvents:"none"}} className="cta-ring2"/>
      <div ref={ref} style={{position:"relative",zIndex:2,opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(28px)",transition:"opacity .7s cubic-bezier(.4,0,.2,1), transform .7s cubic-bezier(.4,0,.2,1)"}}>
        <div style={{fontFamily:fonts.serif,fontSize:"clamp(34px,4.2vw,52px)",fontWeight:400,color:colors.white,lineHeight:1.12,marginBottom:18}}>
          {T.headingA}<br/><em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em>{T.headingB}
        </div>
        <p style={{fontSize:15,color:"rgba(255,255,255,.38)",lineHeight:1.75,maxWidth:460,margin:"0 auto 38px"}}>{T.sub}</p>
        <BtnCta>{T.btn}</BtnCta>
      </div>
    </section>
  );
}

// ── Footer ──
function Footer({ lang }) {
  const T = translations[lang].footer;
  return (
    <footer style={{background:colors.darkFooter,padding:"72px 48px 36px",borderTop:"1px solid rgba(246,112,40,.07)"}}>
      <div className="ft-in" style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto",display:"grid",gridTemplateColumns:"2.2fr 1fr 1fr 1fr",gap:44}}>
        <div>
          <span style={{fontSize:13,fontWeight:700,letterSpacing:".38em",textTransform:"uppercase",color:colors.orange}}>G R A V I U M</span>
          <p style={{fontSize:13,color:"rgba(255,255,255,.22)",lineHeight:1.75,marginTop:16,maxWidth:240,whiteSpace:"pre-line"}}>{T.tagline}</p>
        </div>
        {T.cols.map((col,i) => (
          <div key={i}>
            <h5 style={{fontSize:9,fontWeight:800,letterSpacing:".22em",textTransform:"uppercase",color:colors.orange,marginBottom:18}}>{col.h}</h5>
            {col.links.map((l,j) => <a key={j} className="ft-col-link" style={{display:"block",fontSize:12.5,color:"rgba(255,255,255,.28)",textDecoration:"none",lineHeight:2.3,cursor:"pointer",transition:"color .8s ease-in-out"}}>{l}</a>)}
          </div>
        ))}
      </div>
      <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"40px auto 0",paddingTop:28,borderTop:"1px solid rgba(255,255,255,.05)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:11,color:"rgba(255,255,255,.14)"}}>{T.copy}</span>
        <span style={{fontSize:11,color:"rgba(255,255,255,.14)"}}>{T.made}</span>
      </div>
    </footer>
  );
}

// ── App ──
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("de");

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalCSS + cardAnimCSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target && target.getAttribute('href') !== '#') {
        const el = document.getElementById(target.getAttribute('href').substring(1));
        if (el) {
          e.preventDefault();
          const start = window.pageYOffset;
          const end = el.getBoundingClientRect().top + window.pageYOffset - 80;
          const dist = end - start;
          const duration = 1200;
          let t0 = null;
          const ease = t => t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
          const step = ts => {
            if (!t0) t0 = ts;
            const p = ts - t0;
            window.scrollTo(0, start + dist * ease(Math.min(p/duration,1)));
            if (p < duration) requestAnimationFrame(step);
            else window.scrollTo(0, end);
          };
          requestAnimationFrame(step);
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      <Nav scrolled={scrolled} lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Stats lang={lang} />
      <UseCases lang={lang} />
      <ValueProps lang={lang} />
      <Products lang={lang} />
      <Solutions lang={lang} />
      <References lang={lang} />
      <Company lang={lang} />
      <CTA lang={lang} />
      <Footer lang={lang} />
    </>
  );
}
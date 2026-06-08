import { useState, useEffect, useRef } from "react";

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
      home: "Startseite", products: "Produkte", solutions: "Lösungen",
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
      teamLabel: "Team", teamHeadingA: "Die Menschen hinter", teamHeadingEm: "Gravium",
      teamSub: "Erfahrung trifft Ambition – unser Gründerteam.", teamPhotoPlaceholder: "Foto",
      team: [
        { name:"Max Mustermann",  role:"Co-Founder & CEO" },
        { name:"Anna Musterfrau", role:"Co-Founder & CTO" },
        { name:"Tom Beispiel",    role:"Head of AI" },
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
      home: "Home", products: "Products", solutions: "Solutions",
      references: "References", company: "Company", cta: "Book a Demo",
    },
    hero: {
      overline: "AI-Powered Enterprise Intelligence",
      h1a: "From data to action.", h1b: "Your", h1em: "step ahead.",
      p: "Gravium coverts company, market and customer data into predictive insights – with agentic AI working for your business. Turn your data into predictive insights. Gravium's agentic AI works for your business.",
      ctaPrimary: "Book a Demo", ctaSecondary: "Explore Products", scroll: "Scroll",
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
      teamLabel: "Team", teamHeadingA: "The people behind", teamHeadingEm: "Gravium",
      teamSub: "Experience meets ambition — our founding team.", teamPhotoPlaceholder: "Photo",
      team: [
        { name:"Max Mustermann",  role:"Co-Founder & CEO" },
        { name:"Anna Musterfrau", role:"Co-Founder & CTO" },
        { name:"Tom Beispiel",    role:"Head of AI" },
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
        { h:"Products", links:["AI Analytics","AI Forecasting","AI Automation","Datamotor"] },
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
  @keyframes heroNodeDrift {
    0%,100% { transform: translate(0,0); }
    33%      { transform: translate(12px,-18px); }
    66%      { transform: translate(-10px,14px); }
  }

  /* scroll-reveal */
  .reveal        { opacity: 0; }
  .reveal.visible         { animation: fadeUp      .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-left.visible    { animation: slideInLeft  .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-right.visible   { animation: slideInRight .65s cubic-bezier(.4,0,.2,1) forwards; }
  .reveal-scale.visible   { animation: scaleIn      .6s  cubic-bezier(.4,0,.2,1) forwards; }

  /* hero data-graph nodes */
  .hero-node { animation: heroNodeDrift 18s ease-in-out infinite; }
  .hero-edge { stroke-dasharray: 6 5; animation: dashFlow 2.8s linear infinite; }
  .hero-node-dot { animation: pulseNode 2.2s ease-in-out infinite; }

  /* product vis floating particles */
  .p-dot { animation: floatDot 3.2s ease-in-out infinite; }

  /* orbF + hero entry anims */
  @keyframes orbF {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(18px,-28px) scale(1.02); }
    66%      { transform: translate(-14px,18px) scale(.98); }
  }
  @keyframes fu {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bob {
    0%,100% { transform: translateY(0); }
    50%     { transform: translateY(5px); }
  }

  /* Evidence card idle float */
  @keyframes evidenceFloat0 {
    0%,100% { transform: translateY(0px) rotate(-1deg); }
    50%     { transform: translateY(-8px) rotate(-0.5deg); }
  }
  @keyframes evidenceFloat1 {
    0%,100% { transform: translateY(0px) rotate(1.5deg); }
    50%     { transform: translateY(-11px) rotate(0.8deg); }
  }
  @keyframes evidenceFloat2 {
    0%,100% { transform: translateY(0px) rotate(-2deg); }
    50%     { transform: translateY(-6px) rotate(-1.2deg); }
  }
  @keyframes evidenceFloat3 {
    0%,100% { transform: translateY(0px) rotate(0.5deg); }
    50%     { transform: translateY(-9px) rotate(1deg); }
  }
  @keyframes evidenceEntrance {
    from { opacity: 0; transform: translateY(40px) scale(0.88); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* Sparkline animation inside cards */
  @keyframes sparkDraw {
    from { stroke-dashoffset: 200; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes tickerBlink {
    0%,49% { opacity: 1; }
    50%,100% { opacity: 0; }
  }
  @keyframes riskPulse {
    0%,100% { opacity: 0.6; transform: scale(1); }
    50%     { opacity: 1; transform: scale(1.15); }
  }
  @keyframes forecastBarUp {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  @keyframes churnDotPulse {
    0%,100% { r: 3; opacity: 0.7; }
    50%     { r: 5; opacity: 1; }
  }

  .hero-over  { opacity:0; animation: fu .7s .15s forwards; }
  .hero-h1    { opacity:0; animation: fu .7s .35s forwards; }
  .hero-p     { opacity:0; animation: fu .7s .55s forwards; }
  .hero-btns  { opacity:0; animation: fu .7s .75s forwards; }
  .scroll-hint{ opacity:0; animation: fu .7s 1.1s forwards; }
  .scroll-hint svg { animation: bob 2s ease-in-out infinite; }

  .orb { position:absolute; border-radius:50%; pointer-events:none; animation: orbF 22s ease-in-out infinite; }
  .orb1 { width:520px; height:520px; top:-14%; right:-9%; border:1px solid rgba(246,112,40,.09); animation-delay:0s; }
  .orb2 { width:300px; height:300px; bottom:-9%; left:-5%; border:1px solid rgba(246,112,40,.05); animation-delay:-8s; }
  .orb3 { width:170px; height:170px; top:22%; left:18%; background:radial-gradient(circle,rgba(246,112,40,.05),transparent 70%); animation-delay:-14s; }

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
  .team-card:hover { transform:translateY(-4px); box-shadow:0 10px 36px rgba(0,0,100,.06) !important; }
  .team-card:hover .team-photo { border-color:${colors.orange} !important; border-style:solid !important; animation: glowPulse 1.5s ease-in-out infinite; }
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
    .team-grid{ grid-template-columns:1fr !important; }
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
    .evidence-card { display: none !important; }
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

// ─────────────────────────────────────────────────────────────────
// ── EVIDENCE CARDS — mini dashboard widgets that float in hero ──
// ─────────────────────────────────────────────────────────────────

// Card 1: Churn Risk sparkline
const EvidenceChurnCard = () => {
  const sparkPoints = "8,38 18,30 28,34 38,22 48,26 58,16 68,18 78,10 88,14 98,8";
  return (
    <div style={{
      width: 200, background: "rgba(0,0,60,0.82)", backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)", borderRadius: 14,
      border: "1px solid rgba(246,112,40,0.25)", padding: "16px 18px",
      boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
    }}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontSize:9,fontWeight:700,letterSpacing:".14em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)"}}>CHURN RISK</span>
        <span style={{fontSize:9,fontWeight:700,color:"rgba(100,220,120,0.9)",background:"rgba(100,220,120,0.1)",padding:"2px 7px",borderRadius:20}}>↓ 12%</span>
      </div>
      <div style={{fontFamily:fonts.serif,fontSize:28,color:colors.white,lineHeight:1,marginBottom:8}}>4.2%</div>
      <svg width="100%" height="44" viewBox="0 0 106 46" style={{overflow:"visible"}}>
        <defs>
          <linearGradient id="churnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F67028" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#F67028" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d="M8,38 18,30 28,34 38,22 48,26 58,16 68,18 78,10 88,14 98,8 98,46 8,46Z" fill="url(#churnGrad)"/>
        <polyline points={sparkPoints} fill="none" stroke="#F67028" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          style={{strokeDasharray:200,strokeDashoffset:200,animation:"sparkDraw 1.2s .4s cubic-bezier(.4,0,.2,1) forwards"}}/>
        <circle cx="98" cy="8" r="3" fill="#F67028" style={{animation:"riskPulse 2s ease-in-out infinite"}}/>
      </svg>
      <div style={{fontSize:9,color:"rgba(255,255,255,0.25)",marginTop:2}}>Last 10 days · AI forecast</div>
    </div>
  );
};

// Card 2: Revenue Forecast bars
const EvidenceForecastCard = () => {
  const bars = [
    { h: 40, label: "Q1", actual: true },
    { h: 55, label: "Q2", actual: true },
    { h: 48, label: "Q3", actual: true },
    { h: 68, label: "Q4", actual: false },
    { h: 75, label: "Q5", actual: false },
  ];
  return (
    <div style={{
      width: 190, background: "rgba(0,0,60,0.85)", backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)", borderRadius: 14,
      border: "1px solid rgba(246,112,40,0.2)", padding: "16px 18px",
      boxShadow: "0 32px 72px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)",
    }}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontSize:9,fontWeight:700,letterSpacing:".14em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)"}}>REVENUE FORECAST</span>
      </div>
      <div style={{fontFamily:fonts.serif,fontSize:26,color:colors.white,lineHeight:1,marginBottom:2}}>€3.1M</div>
      <div style={{fontSize:9,color:"rgba(246,112,40,0.8)",marginBottom:12}}>+18% vs. prior quarter</div>
      <div style={{display:"flex",alignItems:"flex-end",gap:5,height:72}}>
        {bars.map((b, i) => (
          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <div style={{
              width:"100%", height: b.h * 0.72 + "px",
              background: b.actual ? "rgba(246,112,40,0.7)" : "rgba(246,112,40,0.25)",
              borderRadius:"3px 3px 0 0",
              border: b.actual ? "none" : "1px dashed rgba(246,112,40,0.5)",
              transformOrigin:"bottom",
              animation:`forecastBarUp 0.7s ${i*0.1}s cubic-bezier(.4,0,.2,1) both`,
            }}/>
            <span style={{fontSize:8,color:"rgba(255,255,255,0.3)"}}>{b.label}</span>
          </div>
        ))}
      </div>
      <div style={{marginTop:8,fontSize:9,color:"rgba(255,255,255,0.22)",display:"flex",alignItems:"center",gap:4}}>
        <span style={{display:"inline-block",width:8,height:8,borderRadius:1,background:"rgba(246,112,40,0.25)",border:"1px dashed rgba(246,112,40,0.5)"}}/>
        AI projected
      </div>
    </div>
  );
};

// Card 3: Risk Score gauge
const EvidenceRiskCard = () => {
  const score = 78;
  const angle = -135 + (score / 100) * 270;
  const toRad = (d) => (d * Math.PI) / 180;
  const cx = 60, cy = 60, r = 44;
  const arcStart = { x: cx + r * Math.cos(toRad(-135)), y: cy + r * Math.sin(toRad(-135)) };
  const arcEnd   = { x: cx + r * Math.cos(toRad(135)),  y: cy + r * Math.sin(toRad(135)) };
  const needleX  = cx + (r - 8) * Math.cos(toRad(angle));
  const needleY  = cy + (r - 8) * Math.sin(toRad(angle));
  return (
    <div style={{
      width: 180, background: "rgba(0,0,60,0.88)", backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)", borderRadius: 14,
      border: "1px solid rgba(246,112,40,0.22)", padding: "16px 18px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
    }}>
      <div style={{fontSize:9,fontWeight:700,letterSpacing:".14em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)",marginBottom:10}}>RISK SCORE</div>
      <svg width="120" height="72" viewBox="0 0 120 80" style={{display:"block",margin:"0 auto 6px"}}>
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981"/>
            <stop offset="50%" stopColor="#F67028"/>
            <stop offset="100%" stopColor="#ef4444"/>
          </linearGradient>
        </defs>
        {/* Track arc */}
        <path
          d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 1 1 ${arcEnd.x} ${arcEnd.y}`}
          fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" strokeLinecap="round"/>
        {/* Colored arc */}
        <path
          d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 1 1 ${arcEnd.x} ${arcEnd.y}`}
          fill="none" stroke="url(#gaugeGrad)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${(270 / 360) * 2 * Math.PI * r}`}
          strokeDashoffset={`${((270 - (score / 100) * 270) / 360) * 2 * Math.PI * r}`}
          style={{
            strokeDashoffset: `${((1 - score/100) * (270/360) * 2 * Math.PI * r)}`,
            transformOrigin: `${cx}px ${cy}px`,
          }}
        />
        {/* Needle */}
        <line x1={cx} y1={cy} x2={needleX} y2={needleY}
          stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx={cx} cy={cy} r="4" fill={colors.orange}/>
        {/* Score text */}
        <text x={cx} y={cy + 20} textAnchor="middle" fill="rgba(255,255,255,0.9)"
          fontSize="16" fontWeight="bold" fontFamily="monospace">{score}</text>
        {/* Labels */}
        <text x="12" y="74" fill="rgba(100,220,120,0.7)" fontSize="7" fontFamily="monospace">LOW</text>
        <text x="96" y="74" fill="rgba(239,68,68,0.7)" fontSize="7" fontFamily="monospace">HIGH</text>
      </svg>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:9,color:"rgba(255,255,255,0.25)"}}>AI risk model</span>
        <span style={{fontSize:9,fontWeight:700,color:"rgba(246,112,40,0.9)",display:"flex",alignItems:"center",gap:3}}>
          <span style={{width:6,height:6,borderRadius:"50%",background:"rgba(246,112,40,0.9)",display:"inline-block",animation:"riskPulse 1.8s ease-in-out infinite"}}/>
          LIVE
        </span>
      </div>
    </div>
  );
};

// Card 4: Demand signal heatmap-ish ticker
const EvidenceDemandCard = () => {
  const signals = [
    { label: "Fashion", value: "+34%", up: true },
    { label: "FMCG",    value: "+12%", up: true },
    { label: "Tech",    value: "−8%",  up: false },
    { label: "Sports",  value: "+27%", up: true },
  ];
  return (
    <div style={{
      width: 172, background: "rgba(0,0,60,0.86)", backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)", borderRadius: 14,
      border: "1px solid rgba(246,112,40,0.18)", padding: "16px 18px",
      boxShadow: "0 16px 44px rgba(0,0,0,0.48), 0 0 0 1px rgba(255,255,255,0.04)",
    }}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <span style={{fontSize:9,fontWeight:700,letterSpacing:".14em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)"}}>DEMAND SIGNALS</span>
        <span style={{fontSize:8,color:colors.orange,animation:"tickerBlink 1.2s step-end infinite"}}>●</span>
      </div>
      {signals.map((s, i) => (
        <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:i < signals.length-1 ? 8 : 0}}>
          <div style={{display:"flex",alignItems:"center",gap:7}}>
            <div style={{width:26,height:4,borderRadius:2,background:`rgba(246,112,40,${0.15 + i*0.12})`,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,background:colors.orange,borderRadius:2,
                transform:`scaleX(${0.3 + i*0.18})`,transformOrigin:"left",
                animation:`forecastBarUp 0.6s ${i*0.1 + 0.3}s cubic-bezier(.4,0,.2,1) both`
              }}/>
            </div>
            <span style={{fontSize:10,color:"rgba(255,255,255,0.55)"}}>{s.label}</span>
          </div>
          <span style={{fontSize:10,fontWeight:600,fontFamily:"monospace",color:s.up?"rgba(100,220,120,0.9)":"rgba(239,68,68,0.85)"}}>{s.value}</span>
        </div>
      ))}
      <div style={{marginTop:12,paddingTop:10,borderTop:"1px solid rgba(255,255,255,0.06)",fontSize:9,color:"rgba(255,255,255,0.22)"}}>Updated 2s ago</div>
    </div>
  );
};

// ── Parallax Evidence Cards wrapper — lives inside Hero ──
function ParallaxEvidenceCards({ scrollY }) {
  // Each card has:
  //   baseX/Y  — resting position (% of section, from center-left)
  //   depth    — 0 (far/back) → 1 (close/front). Closer cards scroll faster.
  //   floatAnim — which CSS animation name for the idle float
  //   initialDelay — entrance stagger

  const cards = [
    {
      id: "churn",
      Component: EvidenceChurnCard,
      // top-left area, fairly close
      style: { top: "18%", left: "4%" },
      depth: 0.85,
      floatAnim: "evidenceFloat0",
      floatDur: "5.2s",
      delay: "0.9s",
      zIndex: 14,
    },
    {
      id: "forecast",
      Component: EvidenceForecastCard,
      // right side, mid-depth
      style: { top: "52%", right: "3%" },
      depth: 0.6,
      floatAnim: "evidenceFloat1",
      floatDur: "6.4s",
      delay: "1.1s",
      zIndex: 12,
    },
    {
      id: "risk",
      Component: EvidenceRiskCard,
      // lower-left, shallowest (furthest back)
      style: { bottom: "12%", left: "5%" },
      depth: 0.35,
      floatAnim: "evidenceFloat2",
      floatDur: "7.1s",
      delay: "1.35s",
      zIndex: 10,
    },
    {
      id: "demand",
      Component: EvidenceDemandCard,
      // top-right, close
      style: { top: "14%", right: "5%" },
      depth: 0.75,
      floatAnim: "evidenceFloat3",
      floatDur: "5.8s",
      delay: "1.55s",
      zIndex: 13,
    },
  ];

  return (
    <>
      {cards.map(({ id, Component, style, depth, floatAnim, floatDur, delay, zIndex }) => {
        // Parallax: scroll offset = scrollY * depth * multiplier
        // Closer cards (depth ~1) move more, far cards (depth ~0.3) barely move
        const parallaxY = scrollY * depth * 0.45;
        // Opacity fade: start fading after scrollY > 200, gone by 600
        const opacity = Math.max(0, 1 - (scrollY - 100) / 400);

        return (
          <div
            key={id}
            className="evidence-card"
            style={{
              position: "absolute",
              ...style,
              zIndex,
              pointerEvents: "none",
              // Entrance animation plays once; then idle float runs on inner div
              opacity,
              transform: `translateY(${parallaxY}px)`,
              transition: "opacity 0.1s linear",
              // entrance
              animation: `evidenceEntrance 0.8s ${delay} cubic-bezier(.16,1,.3,1) both`,
            }}
          >
            {/* Inner div carries the idle float, separate from the scroll transform */}
            <div style={{
              animation: `${floatAnim} ${floatDur} ease-in-out infinite`,
              animationDelay: delay,
            }}>
              <Component />
            </div>
          </div>
        );
      })}
    </>
  );
}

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

// ── Hero ──
function Hero({ lang, scrollY }) {
  const T = translations[lang].hero;
  const nodes = [
    { cx:120, cy:80,  delay:"0s",   dur:"18s"  },
    { cx:260, cy:160, delay:"-4s",  dur:"22s"  },
    { cx:400, cy:60,  delay:"-8s",  dur:"20s"  },
    { cx:520, cy:200, delay:"-2s",  dur:"16s"  },
    { cx:660, cy:110, delay:"-11s", dur:"24s"  },
    { cx:180, cy:280, delay:"-6s",  dur:"19s"  },
    { cx:380, cy:310, delay:"-14s", dur:"21s"  },
    { cx:580, cy:320, delay:"-3s",  dur:"17s"  },
  ];
  const edges = [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[3,6],[2,6]];

  // The hero content (text + buttons) gets a very subtle slow-parallax upward drift
  const contentParallax = scrollY * 0.18;

  return (
    <section id="hero" style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",background:colors.blue,paddingTop:68}}>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",backgroundImage:"linear-gradient(rgba(255,255,255,.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.016) 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 55% at 65% 40%,rgba(246,112,40,.07),transparent),radial-gradient(ellipse 50% 70% at 25% 75%,rgba(246,112,40,.04),transparent)"}}/>
      <div className="orb orb1"/><div className="orb orb2"/><div className="orb orb3"/>
      <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1}} preserveAspectRatio="xMidYMid slice" viewBox="0 0 760 400">
        {edges.map(([a,b],i) => (
          <line key={i} x1={nodes[a].cx} y1={nodes[a].cy} x2={nodes[b].cx} y2={nodes[b].cy}
            stroke="rgba(246,112,40,0.18)" strokeWidth="1" strokeDasharray="6 5"
            style={{animation:`dashFlow ${2.4+i*0.3}s linear ${-i*0.5}s infinite`}}/>
        ))}
        {nodes.map((n,i) => (
          <g key={i} style={{animation:`heroNodeDrift ${n.dur} ease-in-out ${n.delay} infinite`}}>
            <circle cx={n.cx} cy={n.cy} r="10" fill="none" stroke="rgba(246,112,40,0.15)" strokeWidth="1"
              style={{animation:`pulseNode ${2+i*0.3}s ease-in-out ${-i*0.4}s infinite`}}/>
            <circle cx={n.cx} cy={n.cy} r="3.5" fill={colors.orange} opacity="0.65"
              style={{animation:`pulseNode ${2+i*0.3}s ease-in-out ${-i*0.4}s infinite`}}/>
          </g>
        ))}
      </svg>

      {/* Floating evidence cards — parallax layer */}
      <ParallaxEvidenceCards scrollY={scrollY} />

      {/* Hero content — subtle parallax upward */}
      <div style={{
        position:"relative",zIndex:5,maxWidth:640,width:"100%",textAlign:"center",padding:"0 48px",
        transform: `translateY(${-contentParallax}px)`,
        transition: "transform 0.05s linear",
      }}>
        <div className="hero-over" style={{display:"inline-flex",alignItems:"center",gap:10,fontSize:11,fontWeight:700,letterSpacing:".18em",textTransform:"uppercase",color:colors.orange,marginBottom:28}}>
          <span style={{width:22,height:1,background:colors.orange,opacity:.4,display:"inline-block"}}/>
          {T.overline}
          <span style={{width:22,height:1,background:colors.orange,opacity:.4,display:"inline-block"}}/>
        </div>
        <h1 className="hero-h1" style={{fontFamily:fonts.serif,fontSize:"clamp(42px,5.5vw,70px)",fontWeight:400,lineHeight:1.08,color:colors.white,marginBottom:24}}>
          {T.h1a}<br/>{T.h1b} <em style={{fontStyle:"italic",color:colors.orange}}>{T.h1em}</em>
        </h1>
        <p className="hero-p" style={{fontSize:16,lineHeight:1.75,color:"rgba(255,255,255,.42)",maxWidth:480,margin:"0 auto 38px"}}>{T.p}</p>
        <div className="hero-btns" style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <BtnCta href="#contact">{T.ctaPrimary}</BtnCta>
          <a href="#products" className="btn-sec" style={{display:"inline-flex",alignItems:"center",gap:7,padding:"9px 22px",borderRadius:100,background:"transparent",color:colors.white,fontSize:12.5,fontWeight:500,textDecoration:"none",cursor:"pointer",border:"1.5px solid rgba(255,255,255,.22)",transition:"all .3s"}}>{T.ctaSecondary}</a>
        </div>
      </div>
      <a href="#stats" className="scroll-hint" style={{position:"absolute",bottom:36,left:"50%",transform:"translateX(-50%)",zIndex:6,display:"flex",flexDirection:"column",alignItems:"center",gap:8,cursor:"pointer",textDecoration:"none"}}>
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

  /* 6 — Churn: voice of customer speech bubbles */
  @keyframes bubbleIn  { 0%{opacity:0;transform:translateY(3px) scale(.96)} 12%{opacity:1;transform:translateY(0) scale(1)} 70%{opacity:1;transform:translateY(0) scale(1)} 88%{opacity:0;transform:translateY(-2px) scale(.97)} 100%{opacity:0} }
  @keyframes typingDot { 0%,80%,100%{transform:translateY(0);opacity:.4} 40%{transform:translateY(-3px);opacity:1} }
  @keyframes custGlow  { 0%,100%{opacity:.55} 50%{opacity:1} }
  @keyframes smileFloat { 0%,100%{transform:translateY(0) rotate(-4deg)} 50%{transform:translateY(-3px) rotate(4deg)} }
  @keyframes angryShake { 0%,100%{transform:translateX(0) rotate(3deg)} 25%{transform:translateX(-2px) rotate(-4deg)} 75%{transform:translateX(2px) rotate(4deg)} }
  .voc-bubble  { animation: bubbleIn 5s ease-in-out infinite; }
  .voc-bubble2 { animation: bubbleIn 5s ease-in-out 2.2s infinite; }
  .t-dot1 { animation: typingDot 1.1s ease-in-out infinite; }
  .t-dot2 { animation: typingDot 1.1s ease-in-out .2s infinite; }
  .t-dot3 { animation: typingDot 1.1s ease-in-out .4s infinite; }
  .cust-glow { animation: custGlow 2.5s ease-in-out infinite; }
  .emoji-happy { transform-origin: 178px 18px; animation: smileFloat 3s ease-in-out infinite; }
  .emoji-angry { transform-origin: 22px 122px; animation: angryShake 1.8s ease-in-out infinite; }

  /* 7 — Marketing channels */
  @keyframes chanPulse { 0%,100%{opacity:.35;transform:scale(1)} 50%{opacity:.9;transform:scale(1.25)} }
  @keyframes budgetFill{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes signalFlow{ to{stroke-dashoffset:-48} }
  .chan-node  { transform-origin:center; animation: chanPulse 2s ease-in-out infinite; }
  .chan-node2 { transform-origin:center; animation: chanPulse 2s ease-in-out .5s infinite; }
  .chan-node3 { transform-origin:center; animation: chanPulse 2s ease-in-out 1s infinite; }
  .chan-edge  { stroke-dasharray:6 4; animation: signalFlow 1.6s linear infinite; }
  .bud-bar   { transform-origin: left center; animation: budgetFill .9s cubic-bezier(.4,0,.2,1) both; }
`;

// Individual animated SVG components per card
const CardVis0 = () => (  // Market & Competitive Intelligence — radar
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
  const ease = t => t < .5 ? 2*t*t : -1+(4-2*t)*t;
  const tRef   = useRef(0);
  const rafRef = useRef(null);
  const [pos, setPos] = useState({ x: wayX[0], y: wayY[0], seg: 0, frac: 0, holding: false, resetting: false });
  useEffect(() => {
    const speed = 0.045;
    const pauseAt = 0.3;
    const endPauseFrames = 52;
    let holdFrames = 0;
    let holding = false;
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
      const displayFrac = frac < pauseAt ? 0 : ease((frac - pauseAt) / (1 - pauseAt));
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
        {[20,40,60,80].map((v,i) => (<line key={i} x1={ox} y1={axisY-v} x2={ox+W} y2={axisY-v} stroke="rgba(255,255,255,.06)" strokeWidth=".5"/>))}
        <line x1={ox} y1={oy-2} x2={ox} y2={axisY+1} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${ox-2},${oy} L${ox},${oy-5} L${ox+2},${oy}`} fill="rgba(255,255,255,.5)"/>
        <line x1={ox} y1={axisY} x2={ox+W+6} y2={axisY} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${ox+W+4},${axisY-2} L${ox+W+8},${axisY} L${ox+W+4},${axisY+2}`} fill="rgba(255,255,255,.5)"/>
        {xLabels.map((l,i) => (<text key={i} x={bx[i]} y={axisY+9} textAnchor="middle" fill="rgba(255,255,255,.35)" fontSize="5" fontFamily="monospace">{l}</text>))}
        <polyline points={wayX.map((x,i)=>`${x},${wayY[i]}`).join(" ")} fill="none" stroke="rgba(246,112,40,.12)" strokeWidth="1.2" strokeDasharray="3 2"/>
        {areaPath && (<path d={areaPath} fill="url(#areaGrad)"/>)}
        {showLine && linePoints.length >= 2 && (<polyline points={linePoints.map(([x,y])=>`${x},${y}`).join(" ")} fill="none" stroke="#F67028" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>)}
        {residualDots.map((show, i) => show && (<circle key={i} cx={bx[i]} cy={by[i]} r="2" fill="#F67028" opacity=".7"/>))}
        <circle cx={pos.x} cy={pos.y} r="6" fill="rgba(246,112,40,.18)" stroke="none"/>
        <circle cx={pos.x} cy={pos.y} r="3.2" fill="#F67028" stroke="rgba(0,0,100,.4)" strokeWidth="1"/>
      </g>
    </svg>
  );
};

const CardVis2 = () => {
  const bars = [{h:38,x:16},{h:48,x:38},{h:32,x:60},{h:56,x:82},{h:42,x:104}];
  const proj = [{h:60,x:126},{h:66,x:148}];
  const ox = 28, oy = 14;
  const axisY = 88;
  const axisXEnd = 158;
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      <g transform="translate(14, 10) scale(0.86)">
      <g transform={`translate(${ox},${oy})`}>
        {[20,40,60,80].map((y,i)=>(<line key={i} x1="0" y1={axisY-y} x2={axisXEnd} y2={axisY-y} stroke="rgba(255,255,255,.05)" strokeWidth=".5"/>))}
        <line x1="0" y1={axisY+1} x2="0" y2="4" stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d="M-2,6 L0,1 L2,6" fill="rgba(255,255,255,.5)"/>
        <line x1="0" y1={axisY} x2={axisXEnd+4} y2={axisY} stroke="rgba(255,255,255,.5)" strokeWidth=".8"/>
        <path d={`M${axisXEnd+2},${axisY-2} L${axisXEnd+6},${axisY} L${axisXEnd+2},${axisY+2}`} fill="rgba(255,255,255,.5)"/>
        {bars.map((b,i)=>(<rect key={i} className="fc-bar" x={b.x} y={axisY-b.h} width="11" height={b.h} fill="#F67028" opacity=".55" rx="1.5" style={{animationDelay:`${i*.18}s`}}/>))}
        {proj.map((b,i)=>(<rect key={i} className="fc-bar fc-proj" x={b.x} y={axisY-b.h} width="11" height={b.h} fill="#F67028" opacity=".25" rx="1.5" stroke="#F67028" strokeWidth="1" strokeDasharray="3 2" style={{animationDelay:`${(i+5)*.1}s`}}/>))}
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
        <circle cx={x+2.4}         cy={trackY} r={wr} fill="rgba(246,112,40,.95)" stroke="rgba(255,255,255,.3)" strokeWidth=".5"/>
        <circle cx={x+vanW-2.4}    cy={trackY} r={wr} fill="rgba(246,112,40,.95)" stroke="rgba(255,255,255,.3)" strokeWidth=".5"/>
      </g>
    );
  };
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      {nodeXs.slice(0,-1).map((x,i) => (<line key={i} x1={x + 9} y1={nodeY} x2={nodeXs[i+1] - 9} y2={nodeY} stroke="rgba(246,112,40,.25)" strokeWidth=".8" strokeDasharray="3 2"/>))}
      {trailWidth > 0 && (<line x1={startX} y1={trackY} x2={startX + trailWidth} y2={trackY} stroke="rgba(246,112,40,.45)" strokeWidth=".7"/>)}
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
  const stateRef = useRef({ rev:{cur:2.84,tgt:2.84,spd:0}, mar:{cur:34.2,tgt:34.2,spd:0}, cash:{cur:1.2,tgt:1.2,spd:0}, risk:{cur:0,tgt:0,spd:0} });
  const [kpi, setKpi] = useState({ rev:2.84, mar:34.2, cash:1.2, risk:0 });
  const nextRetargetRef = useRef(0);
  useEffect(() => {
    const rand = (min, max) => min + Math.random() * (max - min);
    const spring = (k, stiffness = 0.018, damping = 0.72) => { const force = (k.tgt - k.cur) * stiffness; k.spd = k.spd * damping + force; k.cur += k.spd; };
    const tick = (ts) => {
      const s = stateRef.current;
      if (ts >= nextRetargetRef.current) { s.rev.tgt=rand(2.55,3.10); s.mar.tgt=rand(28.5,37.0); s.cash.tgt=rand(0.4,1.55); s.risk.tgt=rand(0,2); nextRetargetRef.current=ts+rand(900,1800); }
      spring(s.rev,0.016,0.74); spring(s.mar,0.018,0.72); spring(s.cash,0.014,0.76); spring(s.risk,0.012,0.78);
      setKpi({ rev:s.rev.cur, mar:s.mar.cur, cash:s.cash.cur, risk:s.risk.cur });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
  const rev=kpi.rev.toFixed(2), mar=kpi.mar.toFixed(1), cash=kpi.cash.toFixed(2);
  const riskN=Math.max(0,Math.min(2,kpi.risk));
  const revSpd=stateRef.current.rev.spd, marSpd=stateRef.current.mar.spd, cashSpd=stateRef.current.cash.spd;
  const revUp=revSpd>=0, marUp=marSpd>=0, cashUp=cashSpd>=0;
  const fmtDelta=(spd,scale)=>{const pct=(Math.abs(spd)*scale).toFixed(1);return(spd>=0?"+":"−")+pct+"%";};
  const riskLabel=riskN<0.8?"LOW":riskN<1.5?"MED":"HIGH";
  const riskT=riskN<1?riskN:riskN-1;
  const lerp=(a,b,t)=>a+(b-a)*t;
  const riskR=riskN<1?lerp(100,246,riskT):lerp(246,246,riskT), riskG=riskN<1?lerp(210,200,riskT):lerp(200,112,riskT), riskB=riskN<1?lerp(120,40,riskT):lerp(40,40,riskT);
  const riskCol=`rgba(${Math.round(riskR)},${Math.round(riskG)},${Math.round(riskB)},.95)`;
  const riskFill=riskN<1?`rgba(${Math.round(lerp(100,246,riskT))},${Math.round(lerp(210,200,riskT))},${Math.round(lerp(120,40,riskT))},.07)`:`rgba(${Math.round(lerp(246,246,riskT))},${Math.round(lerp(200,112,riskT))},${Math.round(lerp(40,40,riskT))},.1)`;
  const histRef=useRef({rev:Array(24).fill(2.84),mar:Array(24).fill(34.2),cash:Array(24).fill(1.2)});
  const frameCountRef=useRef(0);
  frameCountRef.current++;
  if(frameCountRef.current%4===0){histRef.current.rev=[...histRef.current.rev.slice(1),kpi.rev];histRef.current.mar=[...histRef.current.mar.slice(1),kpi.mar];histRef.current.cash=[...histRef.current.cash.slice(1),kpi.cash];}
  const sparkPath=(vals,x0,y0,w,h)=>{const mn=Math.min(...vals),mx=Math.max(...vals);const range=mx-mn||0.001;const pts=vals.map((v,i)=>[x0+(i/(vals.length-1))*w,y0+h-((v-mn)/range)*h]);return"M"+pts.map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(" L");};
  const cashBarW=Math.max(0,Math.min(184,(kpi.cash/1.6)*184));
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      {[22,50,78,106].map((y,i)=>(<line key={i} x1="8" y1={y} x2="192" y2={y} stroke="rgba(255,255,255,.03)" strokeWidth=".5"/>))}
      <rect x="8" y="8" width="88" height="44" rx="4" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="14" y="19" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace" letterSpacing=".08em">REVENUE</text>
      <text x="52" y="36" textAnchor="middle" fill="rgba(255,255,255,.92)" fontSize="13" fontFamily="monospace" fontWeight="bold">€{rev}M</text>
      <text x="52" y="47" textAnchor="middle" fill={revUp?"rgba(100,210,120,.9)":"rgba(246,112,40,.9)"} fontSize="6" fontFamily="monospace">{fmtDelta(revSpd,120)} MoM</text>
      <path d={sparkPath(histRef.current.rev,8,8,88,20)} fill="none" stroke={revUp?"rgba(100,210,120,.4)":"rgba(246,112,40,.4)"} strokeWidth=".8"/>
      <rect x="104" y="8" width="88" height="44" rx="4" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="110" y="19" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace" letterSpacing=".08em">MARGIN</text>
      <text x="148" y="36" textAnchor="middle" fill="rgba(255,255,255,.92)" fontSize="13" fontFamily="monospace" fontWeight="bold">{mar}%</text>
      <text x="148" y="47" textAnchor="middle" fill={marUp?"rgba(100,210,120,.9)":"rgba(246,112,40,.9)"} fontSize="6" fontFamily="monospace">{fmtDelta(marSpd,800)} MoM</text>
      <path d={sparkPath(histRef.current.mar,104,8,88,20)} fill="none" stroke={marUp?"rgba(100,210,120,.4)":"rgba(246,112,40,.4)"} strokeWidth=".8"/>
      <rect x="8" y="58" width="184" height="26" rx="4" fill={riskFill} stroke={riskCol} strokeWidth=".6"/>
      <text x="14" y="74" textAnchor="start" fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="monospace">RISK</text>
      <circle cx="50" cy="71" r="3.5" fill={riskCol} className="risk-dot-static"/>
      <text x="57" y="75" textAnchor="start" fill={riskCol} fontSize="8.5" fontFamily="monospace" fontWeight="bold">{riskLabel}</text>
      <line x1="108" y1="62" x2="108" y2="80" stroke="rgba(255,255,255,.07)" strokeWidth=".5"/>
      <text x="116" y="68" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">VOLATILITY</text>
      <text x="116" y="77" fill={riskN>1?"rgba(246,112,40,.85)":"rgba(100,210,120,.85)"} fontSize="6.5" fontFamily="monospace" fontWeight="bold">{(Math.abs(stateRef.current.risk.spd)*600).toFixed(1)}%</text>
      <text x="158" y="68" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">SCORE</text>
      <text x="158" y="77" fill="rgba(255,255,255,.75)" fontSize="6.5" fontFamily="monospace" fontWeight="bold">{Math.round(100-riskN*28)}/100</text>
      <text x="8" y="100" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">CASH FLOW</text>
      <rect x="8" y="103" width="184" height="7" rx="3" fill="rgba(255,255,255,.06)"/>
      <rect x="8" y="103" width={cashBarW} height="7" rx="3" fill={cashUp?"rgba(100,210,120,.6)":"rgba(246,112,40,.55)"}/>
      <path d={sparkPath(histRef.current.cash,8,96,184,14)} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth=".6"/>
      <text x="196" y="109" textAnchor="end" fill="rgba(255,255,255,.55)" fontSize="5.5" fontFamily="monospace">€{cash}M</text>
      <rect x="0" y="118" width="200" height="22" fill="rgba(0,0,40,.55)"/>
      <circle cx="8" cy="131" r="3" fill="rgba(100,210,120,.7)" className="live-flicker"/>
      <text x="15" y="133" fill="rgba(255,255,255,.28)" fontSize="4.5" fontFamily="monospace">LIVE · GRAVIUM FINANCE MONITOR</text>
    </svg>
  );
};

const CardVis5 = () => {
  const Star = ({ cx, cy, filled }) => {
    const r = 3, ri = r * 0.4;
    const pts = Array.from({length:10}, (_,i) => { const a=(i*36-90)*Math.PI/180; const rad=i%2===0?r:ri; return `${(cx+rad*Math.cos(a)).toFixed(2)},${(cy+rad*Math.sin(a)).toFixed(2)}`; }).join(" ");
    return <polygon points={pts} fill={filled?"#F67028":"none"} stroke="#F67028" strokeWidth={filled?0:0.7} opacity={filled?0.95:0.28}/>;
  };
  const Stars = ({ x, y, filled }) => (<g>{[0,1,2,3,4].map(i => <Star key={i} cx={x+i*7.5} cy={y} filled={i<filled}/>)}</g>);
  const WavyLine = ({ x, y, w, amp=1.0, freq=32, opacity=0.22 }) => {
    const steps=Math.ceil(w); let d=`M${x},${y}`;
    for(let i=1;i<=steps;i++){const px=x+(i/steps)*w;const py=y+Math.sin((i/steps)*freq)*amp;d+=` L${px.toFixed(1)},${py.toFixed(1)}`;}
    return <path d={d} fill="none" stroke={`rgba(255,255,255,${opacity})`} strokeWidth="1.3" strokeLinecap="round"/>;
  };
  const WavyLines = ({ x, y, widths }) => (<g>{widths.map(({w,o=0.22},i)=>(<WavyLine key={i} x={x} y={y+i*5} w={w} opacity={o} freq={30+i*3} amp={1.0}/>))}</g>);
  const Bubble = ({ x, y, w, h, tailDir, cls, children }) => {
    const r=8;
    const body=tailDir==="up-right"?`M${x+r},${y} L${x+w-22},${y} C${x+w-14},${y} ${x+w-10},${y-5} ${x+w-8},${y-9} C${x+w-6},${y-5} ${x+w-2},${y} ${x+w-r},${y} Q${x+w},${y} ${x+w},${y+r} L${x+w},${y+h-r} Q${x+w},${y+h} ${x+w-r},${y+h} L${x+r},${y+h} Q${x},${y+h} ${x},${y+h-r} L${x},${y+r} Q${x},${y} ${x+r},${y} Z`:`M${x+r},${y} Q${x},${y} ${x},${y+r} L${x},${y+h-r} Q${x},${y+h} ${x+r},${y+h} L${x+8},${y+h} C${x+4},${y+h} ${x+2},${y+h+5} ${x+4},${y+h+9} C${x+8},${y+h+5} ${x+14},${y+h} ${x+22},${y+h} L${x+w-r},${y+h} Q${x+w},${y+h} ${x+w},${y+h-r} L${x+w},${y+r} Q${x+w},${y} ${x+w-r},${y} Z`;
    return (<g className={cls} style={{opacity:0}}><path d={body} fill="rgba(0,0,0,.28)" transform="translate(1,2)"/><path d={body} fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.2)" strokeWidth=".65"/>{children}</g>);
  };
  const SmileyFace = ({ cx, cy }) => (<g className="emoji-happy"><circle cx={cx} cy={cy} r="11" fill="#FFD93D" stroke="#F6A800" strokeWidth="1"/><circle cx={cx-3.5} cy={cy-2.5} r="1.5" fill="#333"/><circle cx={cx+3.5} cy={cy-2.5} r="1.5" fill="#333"/><circle cx={cx-2.8} cy={cy-3.2} r=".6" fill="rgba(255,255,255,.7)"/><circle cx={cx+4.2} cy={cy-3.2} r=".6" fill="rgba(255,255,255,.7)"/><path d={`M${cx-4.5},${cy+2} Q${cx},${cy+6.5} ${cx+4.5},${cy+2}`} fill="none" stroke="#333" strokeWidth="1.3" strokeLinecap="round"/><ellipse cx={cx-5.5} cy={cy+2} rx="2.5" ry="1.5" fill="rgba(255,100,100,.3)"/><ellipse cx={cx+5.5} cy={cy+2} rx="2.5" ry="1.5" fill="rgba(255,100,100,.3)"/></g>);
  const AngryFace = ({ cx, cy }) => (<g className="emoji-angry"><circle cx={cx} cy={cy} r="11" fill="#FF6B6B" stroke="#D93025" strokeWidth="1"/><path d={`M${cx-5.5},${cy-5} L${cx-2},${cy-3.5}`} stroke="#333" strokeWidth="1.4" strokeLinecap="round"/><path d={`M${cx+5.5},${cy-5} L${cx+2},${cy-3.5}`} stroke="#333" strokeWidth="1.4" strokeLinecap="round"/><ellipse cx={cx-3.2} cy={cy-1.8} rx="1.6" ry="1.2" fill="#333"/><ellipse cx={cx+3.2} cy={cy-1.8} rx="1.6" ry="1.2" fill="#333"/><path d={`M${cx-4},${cy+4.5} Q${cx},${cy+1.5} ${cx+4},${cy+4.5}`} fill="none" stroke="#333" strokeWidth="1.3" strokeLinecap="round"/><line x1={cx+8} y1={cy-7} x2={cx+10} y2={cy-11} stroke="#D93025" strokeWidth="1" strokeLinecap="round" opacity=".7"/><line x1={cx+11} y1={cy-5} x2={cx+14} y2={cy-8} stroke="#D93025" strokeWidth="1" strokeLinecap="round" opacity=".5"/></g>);
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <defs><radialGradient id="cv5bg" cx="30%" cy="30%" r="80%"><stop offset="0%" stopColor="#10107a"/><stop offset="100%" stopColor="#00003e"/></radialGradient></defs>
      <rect width="200" height="140" fill="url(#cv5bg)"/>
      {[0,1,2,3].map(i=>(<line key={i} x1="0" y1={35*i+20} x2="200" y2={35*i+20} stroke="rgba(255,255,255,.03)" strokeWidth=".5"/>))}
      <SmileyFace cx={178} cy={18}/>
      <Bubble x={96} y={32} w={72} h={38} tailDir="up-right" cls="voc-bubble"><Stars x={105} y={43} filled={5}/><WavyLines x={105} y={51} widths={[{w:44,o:.26},{w:34,o:.18},{w:38,o:.13}]}/></Bubble>
      <AngryFace cx={22} cy={122}/>
      <Bubble x={32} y={74} w={72} h={38} tailDir="down-left" cls="voc-bubble2"><Stars x={41} y={85} filled={3}/><WavyLines x={41} y={93} widths={[{w:44,o:.26},{w:34,o:.18},{w:38,o:.13}]}/></Bubble>
      <rect x="0" y="133" width="200" height="7" fill="rgba(0,0,20,.75)"/>
      <circle cx="8" cy="136.5" r="1.8" fill="rgba(80,220,120,.9)" className="live-flicker"/>
      <text x="14" y="138.5" fill="rgba(255,255,255,.3)" fontSize="3.8" fontFamily="monospace" letterSpacing=".08em">CHURN RISK MONITOR</text>
    </svg>
  );
};

const CardVis6 = () => {
  const hub = {cx:76, cy:56};
  const channels = [{cx:76,cy:56,label:"AI"},{cx:118,cy:30,label:"SEA"},{cx:130,cy:62,label:"SM"},{cx:114,cy:92,label:"TV"},{cx:48,cy:94,label:"PR"},{cx:34,cy:60,label:"CRM"}];
  const budgets = [{w:68,label:"SEA"},{w:50,label:"SM"},{w:36,label:"TV"},{w:26,label:"PR"},{w:46,label:"CRM"}];
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
      <rect width="200" height="140" fill="#000064"/>
      <g transform="translate(4,8)">
        {channels.slice(1).map((ch,i)=>(<line key={i} className="chan-edge" x1={hub.cx} y1={hub.cy} x2={ch.cx} y2={ch.cy} stroke="rgba(246,112,40,.35)" strokeWidth="1" style={{animationDelay:`${i*0.22}s`}}/>))}
        {channels.map((ch,i)=>(<g key={i}><circle cx={ch.cx} cy={ch.cy} r={i===0?13:9} fill={i===0?"rgba(246,112,40,.28)":"rgba(246,112,40,.1)"} stroke="rgba(246,112,40,.5)" strokeWidth=".9" className={i===0?"chan-node":i<=2?"chan-node2":"chan-node3"} style={{animationDelay:`${i*0.28}s`}}/><text x={ch.cx} y={ch.cy+3} textAnchor="middle" fill="rgba(246,112,40,.85)" fontSize="5.5" fontFamily="monospace">{ch.label}</text></g>))}
        <line x1="152" y1="8" x2="152" y2="110" stroke="rgba(246,112,40,.1)" strokeWidth=".5"/>
        {budgets.map((b,i)=>(<g key={i}><text x="153" y={18+i*20} fill="rgba(246,112,40,.35)" fontSize="5" fontFamily="monospace">{b.label}</text><rect x="153" y={22+i*20} width="36" height="8" rx="2" fill="rgba(246,112,40,.08)"/><rect className="bud-bar" x="153" y={22+i*20} width={Math.round(b.w*36/100)} height="8" rx="2" fill="rgba(246,112,40,.5)" style={{animationDelay:`${i*.12}s`,transformOrigin:`153px ${22+i*20+4}px`,animation:`budgetFill .9s cubic-bezier(.4,0,.2,1) ${i*.12}s both`}}/></g>))}
        <text x="153" y="122" fill="rgba(246,112,40,.3)" fontSize="5" fontFamily="monospace">ROI ↑</text>
      </g>
    </svg>
  );
};

const CARD_VIS = [CardVis0, CardVis1, CardVis2, CardVis3, CardVis4, CardVis5, CardVis6];

// ── Use Cases ──
function UseCases({ lang }) {
  const T = translations[lang].useCases;
  const [headRef, headVis] = useInView();
  const slidesPerView = 3;
  const total = T.cards.length;
  const clonesBefore = T.cards.slice(-slidesPerView);
  const clonesAfter  = T.cards.slice(0, slidesPerView);
  const allCards = [...clonesBefore, ...T.cards, ...clonesAfter];
  const offset = slidesPerView;
  const [pos, setPos] = useState(offset);
  const [animated, setAnimated] = useState(true);
  const dotIndex = ((pos - offset) % total + total) % total;
  const jump = (nextPos) => { setAnimated(true); setPos(nextPos); };
  useEffect(() => {
    if (!animated) return;
    const timer = setTimeout(() => {
      if (pos < offset) { setAnimated(false); setPos(pos + total); }
      else if (pos >= offset + total) { setAnimated(false); setPos(pos - total); }
    }, 620);
    return () => clearTimeout(timer);
  }, [pos, animated, offset, total]);
  const ArrowBtn = ({ onClick, children }) => (
    <button onClick={onClick} className="slider-arrow" style={{width:64,height:64,borderRadius:"50%",flexShrink:0,background:colors.white,border:`2px solid ${colors.orange}`,color:colors.orange,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",boxShadow:"0 4px 12px rgba(0,0,100,.1)"}} onMouseEnter={e=>{e.currentTarget.style.background=colors.orange;e.currentTarget.style.color=colors.white;e.currentTarget.style.transform="scale(1.08)";}} onMouseLeave={e=>{e.currentTarget.style.background=colors.white;e.currentTarget.style.color=colors.orange;e.currentTarget.style.transform="scale(1)";}}>
      {children}
    </button>
  );
  const CardSlide = ({ c, globalI }) => (
    <div style={{flex:`0 0 ${100/slidesPerView}%`,padding:"0 12px",boxSizing:"border-box",display:"flex"}}>
      <div className="car-card" style={{width:"100%",borderRadius:14,overflow:"hidden",background:colors.white,boxShadow:"0 2px 18px rgba(0,0,100,.035)",transition:"transform .4s cubic-bezier(.4,0,.2,1), box-shadow .4s",display:"flex",flexDirection:"column"}}>
        <div style={{width:"100%",paddingTop:"70%",position:"relative",overflow:"hidden",flexShrink:0}}>
          <div style={{position:"absolute",inset:0}}>{(() => { const Vis = CARD_VIS[globalI % CARD_VIS.length]; return <Vis/>; })()}</div>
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
    <section className="sec" style={{padding:"110px 48px",background:colors.cream}}>
      <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
        <div ref={headRef} className={`reveal${headVis?" visible":""}`}>
          <SectionLabel>{T.label}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:52}}>{T.sub}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <ArrowBtn onClick={() => jump(pos - 1)}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg></ArrowBtn>
          <div style={{flex:1,overflowX:"clip",overflowY:"visible",padding:"8px 0 28px"}}>
            <div style={{display:"flex",transform:`translateX(-${(pos * 100) / slidesPerView}%)`,transition:animated?"transform 0.6s cubic-bezier(.4,0,.2,1)":"none",willChange:"transform",alignItems:"stretch"}}>
              {allCards.map((c, i) => { const realI = ((i - offset) % total + total) % total; return <CardSlide key={i} c={c} globalI={realI}/>; })}
            </div>
          </div>
          <ArrowBtn onClick={() => jump(pos + 1)}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></ArrowBtn>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:8}}>
          {T.cards.map((_,i) => (<button key={i} onClick={() => jump(offset + i)} style={{width:dotIndex===i?32:10,height:10,borderRadius:5,background:dotIndex===i?colors.orange:"rgba(0,0,100,.2)",border:"none",cursor:"pointer",transition:"all .3s",padding:0}}/>))}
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
  const dots = Array.from({length:12},(_,i)=>({left:`${8+((i*73)%84)}%`,delay:`${(i*0.28)%3}s`,dur:`${2.6+(i%4)*0.4}s`,size:i%3===0?4:i%3===1?3:2,opacity:i%3===0?0.9:i%3===1?0.65:0.4}));
  const bars = [40,65,50,80,60,90,70,85,55,75];
  return (
    <div style={{position:"relative",width:"100%",height:"100%",minHeight:360,background:"linear-gradient(135deg,#000064,#0a0a6e)",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.015) 1px,transparent 1px)",backgroundSize:"40px 40px"}}/>
      {dots.map((d,i)=>(<div key={i} className="p-dot" style={{position:"absolute",bottom:"-8px",left:d.left,width:d.size,height:d.size,borderRadius:"50%",background:colors.orange,opacity:d.opacity,animationDelay:d.delay,animationDuration:d.dur}}/>))}
      <div style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"flex-end",gap:5,height:56}}>
        {bars.map((h,i)=>(<div key={i} style={{width:7,height:`${h}%`,background:colors.orange,borderRadius:"3px 3px 0 0",opacity:0.22+(i%3)*0.1,transformOrigin:"bottom",animation:`barGrow .8s ${0.05*i}s cubic-bezier(.4,0,.2,1) both`}}/>))}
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
    <button onClick={onClick} disabled={disabled} className="slider-arrow" style={{width:64,height:64,borderRadius:"50%",flexShrink:0,background:colors.white,border:`2px solid ${colors.orange}`,color:colors.orange,cursor:disabled?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",boxShadow:"0 4px 12px rgba(0,0,100,.1)",opacity:disabled?0.35:1}} onMouseEnter={e=>{if(disabled)return;e.currentTarget.style.background=colors.orange;e.currentTarget.style.color=colors.white;e.currentTarget.style.transform="scale(1.08)";}} onMouseLeave={e=>{if(disabled)return;e.currentTarget.style.background=colors.white;e.currentTarget.style.color=colors.orange;e.currentTarget.style.transform="scale(1)";}}>
      {children}
    </button>
  );
  return (
    <section id="references">
      <div style={{padding:"72px 48px",background:colors.white,borderTop:"1px solid rgba(0,0,100,.05)"}}>
        <div style={{textAlign:"center",fontSize:11,fontWeight:700,letterSpacing:".16em",textTransform:"uppercase",color:colors.textMuted,marginBottom:38}}>{T.clientsLabel}</div>
        <div style={{display:"flex",gap:48,alignItems:"center",justifyContent:"center",flexWrap:"wrap",maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          {[1,2,3,4,5,6,7,8].map(n=>(<div key={n} className="logo-slot" style={{width:112,height:44,border:"1.5px dashed rgba(0,0,100,.1)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,letterSpacing:".1em",textTransform:"uppercase",color:"rgba(0,0,100,.18)",fontWeight:600,transition:"all .3s",cursor:"default"}}>Logo {n}</div>))}
        </div>
      </div>
      <div className="sec" style={{padding:"110px 48px",background:colors.white}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.testimonialsLabel}</SectionLabel>
          <SectionHeading>{T.headingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.headingEm}</em></SectionHeading>
          <div style={{marginTop:52}}>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <ArrowBtn onClick={()=>setCurrent(p=>Math.max(p-1,0))} disabled={!canPrev}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg></ArrowBtn>
              <div style={{flex:1,overflowX:"clip",overflowY:"visible",padding:"8px 0 28px"}}>
                <div style={{display:"flex",transform:`translateX(-${(current*100)/slidesPerView}%)`,transition:"transform 0.6s cubic-bezier(.4,0,.2,1)",willChange:"transform"}}>
                  {T.testimonials.map((item,i)=>(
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
              <ArrowBtn onClick={()=>setCurrent(p=>Math.min(p+1,maxIndex))} disabled={!canNext}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></ArrowBtn>
            </div>
            <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:8}}>
              {Array.from({length:maxIndex+1}).map((_,i)=>(<button key={i} onClick={()=>setCurrent(i)} style={{width:current===i?32:10,height:10,borderRadius:5,background:current===i?colors.orange:"rgba(0,0,100,.2)",border:"none",cursor:"pointer",transition:"all .3s",padding:0}}/>))}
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
            {T.tech.map((item,i)=>(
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
      <div className="sec" style={{padding:"110px 48px",background:colors.white}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.teamLabel}</SectionLabel>
          <SectionHeading>{T.teamHeadingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.teamHeadingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:48}}>{T.teamSub}</p>
          <div className="team-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:32}}>
            {T.team.map((m,i)=>(
              <div key={i} className="team-card" style={{textAlign:"center",padding:"36px 20px",borderRadius:14,background:colors.white,boxShadow:"0 2px 18px rgba(0,0,100,.03)",transition:"all .3s"}}>
                <div className="team-photo" style={{width:130,height:130,borderRadius:"50%",border:"2px dashed rgba(0,0,100,.1)",margin:"0 auto 20px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,letterSpacing:".1em",textTransform:"uppercase",color:"rgba(0,0,100,.2)",fontWeight:600,transition:"all .3s"}}>{T.teamPhotoPlaceholder}</div>
                <div style={{fontFamily:fonts.serif,fontSize:19,fontWeight:400,color:colors.blue,marginBottom:5}}>{m.name}</div>
                <div style={{fontSize:11,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:colors.orange}}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sec" style={{padding:"110px 48px",background:colors.cream}}>
        <div style={{maxWidth:1600,width:"100%",padding:"0 48px",margin:"0 auto"}}>
          <SectionLabel>{T.milestonesLabel}</SectionLabel>
          <SectionHeading>{T.milestonesHeadingA} <em style={{fontStyle:"italic",color:colors.orange}}>{T.milestonesHeadingEm}</em></SectionHeading>
          <p style={{fontSize:15,lineHeight:1.72,color:colors.textMuted,maxWidth:520,marginBottom:0}}>{T.milestonesSub}</p>
          <div className="tl" style={{display:"flex",position:"relative",marginTop:52}}>
            <div className="tl-before" style={{position:"absolute",top:18,left:0,right:0,height:2,background:"linear-gradient(90deg,#F67028,rgba(246,112,40,.06))"}}/>
            {T.milestones.map((m,i)=>(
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
        {T.cols.map((col,i)=>(
          <div key={i}>
            <h5 style={{fontSize:9,fontWeight:800,letterSpacing:".22em",textTransform:"uppercase",color:colors.orange,marginBottom:18}}>{col.h}</h5>
            {col.links.map((l,j)=>(<a key={j} className="ft-col-link" style={{display:"block",fontSize:12.5,color:"rgba(255,255,255,.28)",textDecoration:"none",lineHeight:2.3,cursor:"pointer",transition:"color .8s ease-in-out"}}>{l}</a>))}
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
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalCSS + cardAnimCSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setScrollY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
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
      <Hero lang={lang} scrollY={scrollY} />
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
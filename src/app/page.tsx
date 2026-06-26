"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Multi-dimensional Pricing Matrix configuration
// Base pricing rates + tariff adjustments + discount multipliers
const PRICING_MATRIX = {
  currencies: {
    USD: { symbol: "$", tariff: 1.0, precision: 2, name: "USD" },
    EUR: { symbol: "€", tariff: 0.9, precision: 2, name: "EUR" },
    INR: { symbol: "₹", tariff: 80.0, precision: 0, name: "INR" }
  },
  tiers: {
    starter: {
      name: "Starter Engine",
      baseRate: 29,
      tagline: "Autonomous ingestion pipelines for small teams.",
      features: [
        "5 Active AI Ingestors",
        "Anomaly Detection Alerts",
        "Standard Schema Synthesis",
        "10GB Total Bandwidth / mo"
      ],
      icon: "/assets/cube-16-solid.svg",
      popular: false
    },
    growth: {
      name: "Growth Catalyst",
      baseRate: 79,
      tagline: "Advanced data intelligence for scaling networks.",
      features: [
        "Unlimited AI Ingestors",
        "Predictive Outlier Alerting",
        "Dynamic JSON Auto-Normalization",
        "250GB Total Bandwidth / mo",
        "Priority Slack Dev Support"
      ],
      icon: "/assets/arrow-trending-up.svg",
      popular: true
    },
    enterprise: {
      name: "Enterprise Hub",
      baseRate: 199,
      tagline: "Unconstrained automation for massive data structures.",
      features: [
        "Dedicated Server Nodes",
        "Enterprise-grade Synthesis (WAAPI)",
        "Zero-latency Ingestion Pipelines",
        "Unlimited Bandwidth & Storage",
        "24/7 Phone & Technical Support"
      ],
      icon: "/assets/cog-8-tooth.svg",
      popular: false
    }
  },
  discount: 0.2 // 20% flat discount on annual billing
};

export default function Home() {
  // Bento-to-Accordion index tracking
  // Shared React state is synchronized between layouts on window resizing
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [bannerVisible, setBannerVisible] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Bento items data mapping the core automation features
  const bentoItems = [
    {
      title: "Real-time Pipeline Automation",
      description: "Trigger automated ingestion flows instantaneously upon layout schema shifts. Built-in error retry loop safeguards system resilience.",
      details: "Monitors active JSON fields, dynamically matching database schemas, and executing zero-dependency data migration routines on the fly.",
      icon: "/assets/arrow-path.svg",
      metric: "99.98% Automation Accuracy",
      metricDesc: "Based on 4.8B telemetry data-points.",
      colSpan: "md:col-span-2"
    },
    {
      title: "Anomalous Pattern Detection",
      description: "Detect data drift, skew, or rogue entries instantly using light unsupervised machine learning algorithms.",
      details: "Flags architectural anomalies and anomalous logs prior to pipeline execution to prevent corrupt records from seeding down-stream nodes.",
      icon: "/assets/chart-pie.svg",
      metric: "15ms Detection Speed",
      metricDesc: "Edge analytics latency threshold.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Natural Language Queries",
      description: "Inspect pipeline health and run schema analytics in plain english using AetherData's semantic indexing compiler.",
      details: "Translates conversational parameters into syntactically valid relational database queries with deep semantic caching mechanisms.",
      icon: "/assets/search.svg",
      metric: "SQL Synthesis Ready",
      metricDesc: "Instant index traversal.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Autonomous Schema Synthesis",
      description: "Parse, merge, and clean unstructured nested JSON data streams into standard, normalized database tables without manual mapping.",
      details: "Our proprietary AI heuristics automatically detect nested data schemas and output structured schema blueprints to your relational warehouses.",
      icon: "/assets/cube-16-solid.svg",
      metric: "12x Mapping Efficiency",
      metricDesc: "Reduction in developer setup timelines.",
      colSpan: "md:col-span-2"
    }
  ];

  // Particle Canvas background configuration (Hero Section visual)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Initializing particle list
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    const particleCount = Math.min(60, Math.floor((width * height) / 15000));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(217, 232, 226, 0.08)"; // Muted Mystic Mint glow
      ctx.strokeStyle = "rgba(217, 232, 226, 0.03)"; // Subtle link grid lines
      ctx.lineWidth = 1;

      // Update positions
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce mechanics
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby points to form a data mesh
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Feature 1: Performance-Isolated state switching
  // We use direct DOM updates (Refs) to update the localized DOM nodes
  // holding the price strings without triggering component re-renders.
  useEffect(() => {
    let currentCurrency: "USD" | "EUR" | "INR" = "USD";
    let currentBilling: "monthly" | "annual" = "monthly";

    const updateDOMPrices = () => {
      const currencyObj = PRICING_MATRIX.currencies[currentCurrency];
      const isAnnual = currentBilling === "annual";
      const discountMultiplier = isAnnual ? (1 - PRICING_MATRIX.discount) : 1.0;

      // Update price values
      Object.keys(PRICING_MATRIX.tiers).forEach((tierKey) => {
        const tier = PRICING_MATRIX.tiers[tierKey as keyof typeof PRICING_MATRIX.tiers];
        const valEl = document.getElementById(`price-val-${tierKey}`);
        const periodEl = document.getElementById(`price-period-${tierKey}`);
        
        if (valEl) {
          const finalPrice = tier.baseRate * currencyObj.tariff * discountMultiplier;
          // Format based on precision
          const formatted = finalPrice.toLocaleString(undefined, {
            minimumFractionDigits: currencyObj.precision,
            maximumFractionDigits: currencyObj.precision
          });
          valEl.textContent = `${currencyObj.symbol}${formatted}`;
        }
        if (periodEl) {
          periodEl.textContent = isAnnual ? "/year" : "/month";
        }
      });

      // Update Select element state manually (if triggers via buttons)
      const selectDropdown = document.getElementById("currency-select") as HTMLSelectElement | null;
      if (selectDropdown && selectDropdown.value !== currentCurrency) {
        selectDropdown.value = currentCurrency;
      }

      // Update billing buttons styles
      const btnMonthly = document.getElementById("btn-billing-monthly");
      const btnAnnual = document.getElementById("btn-billing-annual");
      if (btnMonthly && btnAnnual) {
        if (isAnnual) {
          btnMonthly.className = "px-4 py-2 text-xs font-mono rounded-md text-mint/60 hover:text-arctic transition-colors duration-150";
          btnAnnual.className = "px-4 py-2 text-xs font-mono rounded-md bg-saffron text-oceanic font-semibold shadow-md transition-all duration-150 scale-105";
        } else {
          btnMonthly.className = "px-4 py-2 text-xs font-mono rounded-md bg-saffron text-oceanic font-semibold shadow-md transition-all duration-150 scale-105";
          btnAnnual.className = "px-4 py-2 text-xs font-mono rounded-md text-mint/60 hover:text-arctic transition-colors duration-150";
        }
      }
    };

    // Attach listener to currency dropdown
    const selectDropdown = document.getElementById("currency-select") as HTMLSelectElement | null;
    const handleCurrencySelect = (e: Event) => {
      currentCurrency = (e.target as HTMLSelectElement).value as "USD" | "EUR" | "INR";
      updateDOMPrices();
    };
    selectDropdown?.addEventListener("change", handleCurrencySelect);

    // Attach listener to billing buttons
    const btnMonthly = document.getElementById("btn-billing-monthly");
    const btnAnnual = document.getElementById("btn-billing-annual");

    const selectMonthly = () => {
      currentBilling = "monthly";
      updateDOMPrices();
    };
    const selectAnnual = () => {
      currentBilling = "annual";
      updateDOMPrices();
    };

    btnMonthly?.addEventListener("click", selectMonthly);
    btnAnnual?.addEventListener("click", selectAnnual);

    // Initial update
    updateDOMPrices();

    return () => {
      selectDropdown?.removeEventListener("change", handleCurrencySelect);
      btnMonthly?.removeEventListener("click", selectMonthly);
      btnAnnual?.removeEventListener("click", selectAnnual);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex-1 flex flex-col bg-oceanic text-arctic">
      {/* Premium Notification Banner */}
      {bannerVisible && (
        <div className="bg-[#114C5A] border-b border-mint/10 py-2.5 px-4 text-xs font-mono text-center relative z-50 flex items-center justify-center animate-fade-in-up">
          <span className="text-forsythia font-bold mr-1.5">[ACTIVATE LIVE]:</span> 
          AetherData Autonomous Schema Engine v4.8 is now live on the Edge Grid.
          <button 
            onClick={() => setBannerVisible(false)} 
            className="absolute right-4 hover:scale-110 transition-transform p-1 cursor-pointer"
            aria-label="Close notification"
          >
            <Image src="/assets/x-mark.svg" width={14} height={14} alt="Close Banner" className="w-3.5 h-3.5 invert" />
          </button>
        </div>
      )}

      {/* Semantic Header */}
      <header className="sticky top-0 z-40 bg-oceanic/85 backdrop-blur-md border-b border-mint/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-[#114C5A]/60 border border-mint/20 rounded-md">
            <Image src="/assets/cube-16-solid.svg" width={22} height={22} alt="AetherData Logo" className="w-5.5 h-5.5" />
          </div>
          <span className="font-mono font-bold tracking-tight text-lg bg-gradient-to-r from-arctic via-mint to-forsythia bg-clip-text text-transparent">
            AETHERDATA
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-mono text-mint/80">
          <a href="#features" className="hover:text-forsythia transition-colors duration-150">Features</a>
          <a href="#bento" className="hover:text-forsythia transition-colors duration-150">Technical Specs</a>
          <a href="#pricing" className="hover:text-forsythia transition-colors duration-150">Pricing Matrix</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-forsythia transition-colors duration-150">
            Docs
            <Image src="/assets/link.svg" width={12} height={12} alt="external" className="w-3 h-3 opacity-60" />
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a 
            href="#pricing" 
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-saffron to-forsythia text-oceanic font-mono font-bold text-xs rounded-lg hover:brightness-110 shadow-lg hover:shadow-saffron/10 transition-all duration-150 cursor-pointer"
          >
            Deploy Instance
            <Image src="/assets/link-solid.svg" width={12} height={12} alt="Deploy icon" className="w-3 h-3" />
          </a>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36 px-6 md:px-12 flex flex-col items-center text-center">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#114C5A]/40 border border-mint/20 rounded-full text-xs font-mono text-mint mb-6 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
              Ingestion Orchestrator 
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 font-mono leading-none animate-fade-in-up">
              Autonomous Ingestion <br />
              <span className="bg-gradient-to-r from-forsythia via-saffron to-mint bg-clip-text text-transparent">
                Engineered for Scale.
              </span>
            </h1>

            {/* Sub-copy */}
            <p className="max-w-2xl text-lg text-mint/80 mb-10 leading-relaxed font-sans animate-fade-in-up">
              Deploy automated pipelines that self-heal on structural schema shifts, catch data skew instantly, and write custom query models automatically. Pure zero-dependency operations right at the edge.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up">
              <a 
                href="#pricing" 
                className="px-6 py-3.5 bg-gradient-to-r from-saffron to-forsythia text-oceanic font-mono font-bold rounded-lg shadow-xl shadow-saffron/10 hover:scale-105 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2.5"
              >
                Get Started Free
                <Image src="/assets/link-solid.svg" width={14} height={14} alt="Link Solid" className="w-3.5 h-3.5" />
              </a>
              <a 
                href="#bento" 
                className="px-6 py-3.5 bg-[#114C5A]/50 border border-mint/10 text-arctic font-mono rounded-lg hover:bg-[#114C5A]/70 hover:border-mint/30 transition-all duration-150 flex items-center justify-center gap-2"
              >
                Inspect Technical Brief
                <Image src="/assets/cog-8-tooth.svg" width={16} height={16} alt="Settings Icon" className="w-4 h-4" />
              </a>
            </div>

            {/* Product Dashboard Visual Preview */}
            <div className="w-full max-w-5xl bg-[#114C5A]/30 border border-mint/10 rounded-2xl p-3 backdrop-blur-sm shadow-2xl relative animate-fade-in-up">
              <div className="absolute -top-3 left-6 px-3 py-1 bg-oceanic border border-mint/20 rounded-md text-[10px] font-mono text-[#FFC801] flex items-center gap-1.5 shadow-sm">
                <Image src="/assets/arrow-trending-up.svg" width={10} height={10} alt="Trending" className="w-2.5 h-2.5" />
                Live Ingestion Node 04_WEST
              </div>

              <div className="bg-oceanic/95 rounded-xl border border-mint/5 overflow-hidden flex flex-col md:flex-row h-72 md:h-80 text-left font-mono">
                {/* Visual sidebar */}
                <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-mint/5 p-4 flex flex-col justify-between text-xs gap-3">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-mint/5 pb-2">
                      <span className="text-mint/50">SYSTEM STATE</span>
                      <span className="text-forsythia">ACTIVE</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>CPU load:</span>
                        <span className="text-arctic">14.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Memory:</span>
                        <span className="text-arctic">1.4 GB / 8GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Latency:</span>
                        <span className="text-saffron">0.15ms</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-[#114C5A]/40 border border-mint/10 rounded-lg space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Image src="/assets/chart-pie.svg" width={14} height={14} alt="Chart Pie" className="w-3.5 h-3.5" />
                      <span className="font-bold text-[11px]">DATA DENSITY</span>
                    </div>
                    <div className="w-full bg-[#172B36] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-saffron to-forsythia h-full w-[82%]" />
                    </div>
                  </div>
                </div>

                {/* Simulated Log Terminal */}
                <div className="flex-1 p-5 overflow-y-auto text-xs space-y-3 bg-[#172B36]/80 selection:bg-mint/20">
                  <div className="text-mint/40">// Initializing telemetry stream connect...</div>
                  <div className="text-mint/70">
                    <span className="text-forsythia mr-2">[OK]</span> Connected to edge cluster grid-eu-west.aetherdata.net
                  </div>
                  <div className="text-mint/70">
                    <span className="text-forsythia mr-2">[OK]</span> Loaded parser heuristic rules (14 compiled files)
                  </div>
                  <div className="text-mint/70">
                    <span className="text-saffron mr-2">[WARN]</span> Localized drift detected in payload key path <code className="text-white">user.auth_token</code> (diff: +24B)
                  </div>
                  <div className="text-mint/70">
                    <span className="text-forsythia mr-2">[OK]</span> Self-healing trigger activated. Mutated target db columns automatically.
                  </div>
                  <div className="text-mint/70">
                    <span className="text-forsythia mr-2">[OK]</span> Flushed database transaction buffer (4,250 entries, size: 812KB)
                  </div>
                  <div className="text-mint/30 select-none">
                    $ curl -X POST https://api.aetherdata.ai/v4/pipeline/synthesize \
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;-H "Authorization: Bearer key_0918a2e"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brand / Logo Infinite Carousel Section */}
        <section className="bg-[#114C5A]/10 border-y border-mint/5 py-8 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 mb-4 text-center">
            <p className="text-xs font-mono text-mint/60 uppercase tracking-widest">
              Accelerating telemetry and processing at scale
            </p>
          </div>
          <div className="flex relative w-full overflow-hidden select-none">
            <div className="animate-scroll flex items-center gap-12 text-[#D9E8E2]/40 font-mono text-sm font-bold uppercase">
              {/* Logo block 1 */}
              <div className="flex items-center gap-2">
                <Image src="/assets/cog-8-tooth.svg" width={18} height={18} alt="Cog logo" className="opacity-45" />
                <span>INTEGRATION COGNITIVE</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/cube-16-solid.svg" width={18} height={18} alt="Cube logo" className="opacity-45" />
                <span>NEXUS TELEMETRY</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/chart-pie.svg" width={18} height={18} alt="Pie logo" className="opacity-45" />
                <span>ANALYTICA GRID</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/arrow-path.svg" width={18} height={18} alt="Path logo" className="opacity-45" />
                <span>ORBIT BUFFER</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/arrow-trending-up.svg" width={18} height={18} alt="Trending logo" className="opacity-45" />
                <span>ACCEL DATA</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/link-solid.svg" width={18} height={18} alt="Link logo" className="opacity-45" />
                <span>NODE CONNECT</span>
              </div>

              {/* Logo block 2 (Duplicated for seamless looping) */}
              <div className="flex items-center gap-2">
                <Image src="/assets/cog-8-tooth.svg" width={18} height={18} alt="Cog logo" className="opacity-45" />
                <span>INTEGRATION COGNITIVE</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/cube-16-solid.svg" width={18} height={18} alt="Cube logo" className="opacity-45" />
                <span>NEXUS TELEMETRY</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/chart-pie.svg" width={18} height={18} alt="Pie logo" className="opacity-45" />
                <span>ANALYTICA GRID</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/arrow-path.svg" width={18} height={18} alt="Path logo" className="opacity-45" />
                <span>ORBIT BUFFER</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/arrow-trending-up.svg" width={18} height={18} alt="Trending logo" className="opacity-45" />
                <span>ACCEL DATA</span>
              </div>
              <div className="flex items-center gap-2">
                <Image src="/assets/link-solid.svg" width={18} height={18} alt="Link logo" className="opacity-45" />
                <span>NODE CONNECT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Bento-Grid to Accordion Component */}
        <section id="bento" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-mono text-white mb-4">
              Autonomous Platform Blueprint
            </h2>
            <p className="text-mint/70 text-sm font-sans">
              Interact with the blocks to inspect our technical specs. If resized to a mobile breakpoint, the active index transfers context programmatically.
            </p>
          </div>

          {/* Desktop Bento Grid layout: hidden on small viewports */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
            {bentoItems.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`border rounded-xl p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between h-[300px] overflow-hidden group ${
                    isActive
                      ? "bg-[#114C5A]/45 border-[#FFC801] shadow-xl shadow-[#FFC801]/5 scale-[1.01]"
                      : "bg-[#114C5A]/15 border-mint/10 hover:border-mint/30"
                  } ${item.colSpan}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="p-2.5 bg-[#172B36] border border-mint/20 rounded-lg group-hover:scale-105 transition-transform duration-200">
                      <Image src={item.icon} width={20} height={20} alt={item.title} className="w-5 h-5" />
                    </div>
                    {isActive && (
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-[#FFC801]/10 text-forsythia border border-forsythia/20 rounded">
                        Active Node
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold font-mono text-white mb-2 group-hover:text-forsythia transition-colors duration-150">
                      {item.title}
                    </h3>
                    <p className="text-xs text-mint/80 leading-relaxed font-sans line-clamp-3">
                      {isActive ? item.details : item.description}
                    </p>
                  </div>

                  <div className="border-t border-mint/5 pt-4 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-saffron font-bold">{item.metric}</span>
                    <span className="text-mint/40">{item.metricDesc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Touch-Optimized Accordion: shown on small viewports */}
          <div className="block md:hidden border border-mint/10 rounded-xl overflow-hidden bg-[#114C5A]/10">
            {bentoItems.map((item, index) => {
              const isOpen = activeIndex === index;
              return (
                <div key={index} className="border-b border-mint/10 last:border-b-0">
                  <button
                    onClick={() => setActiveIndex(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-mono font-bold text-sm text-white hover:bg-[#114C5A]/20 transition-all duration-150 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Image src={item.icon} width={16} height={16} alt={item.title} className="w-4 h-4" />
                      <span>{item.title}</span>
                    </div>
                    <Image
                      src="/assets/chevron-up.svg"
                      width={12} height={12}
                      alt="Toggle"
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-0" : "rotate-180"}`}
                    />
                  </button>
                  <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                    <div className="accordion-inner">
                      <div className="p-5 pt-0 text-xs font-sans text-mint/80 space-y-4 bg-oceanic/40">
                        <p className="leading-relaxed">
                          {item.description}
                        </p>
                        <p className="text-[11px] font-mono text-[#D9E8E2] border-l-2 border-forsythia pl-3.5 py-1">
                          {item.details}
                        </p>
                        <div className="pt-3 border-t border-mint/5 flex justify-between font-mono text-[10px]">
                          <span className="text-saffron font-bold">{item.metric}</span>
                          <span className="text-mint/40">{item.metricDesc}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Feature 1: Pricing Tier Section with Isolated Currency switchers */}
        <section id="pricing" className="py-20 md:py-28 px-6 md:px-12 bg-[#114C5A]/10 border-y border-mint/5 relative">
          <div className="max-w-7xl mx-auto w-full">
            {/* Header copy */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold font-mono text-white mb-4">
                Scalable Pricing Infrastructure
              </h2>
              <p className="text-mint/70 text-sm font-sans">
                Computed dynamically from our regional tariff and billing matrices. Paint operations are isolated strictly to local DOM text nodes to maximize UI frame rates.
              </p>
            </div>

            {/* Select Switchers Container */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
              {/* Currency Selector (Dropdown with chevron icon) */}
              <div className="flex items-center gap-3">
                <label htmlFor="currency-select" className="text-xs font-mono text-mint/60 uppercase">Currency:</label>
                <div className="relative">
                  <select
                    id="currency-select"
                    defaultValue="USD"
                    className="appearance-none bg-[#114C5A]/60 border border-mint/20 text-arctic px-4 py-2 pr-10 rounded-lg text-xs font-mono focus:outline-none focus:border-forsythia cursor-pointer"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="INR">INR (₹)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-mint/60">
                    <Image src="/assets/chevron-down.svg" width={12} height={12} alt="chevron" className="w-3 h-3" />
                  </div>
                </div>
              </div>

              {/* Billing Toggle (Monthly vs Annual buttons) */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-mint/60 uppercase">Cycle:</span>
                <div className="flex bg-oceanic border border-mint/15 rounded-lg p-1">
                  <button
                    id="btn-billing-monthly"
                    className="px-4 py-2 text-xs font-mono rounded-md bg-saffron text-oceanic font-semibold shadow-md transition-all duration-150 scale-105 cursor-pointer"
                  >
                    Monthly
                  </button>
                  <button
                    id="btn-billing-annual"
                    className="px-4 py-2 text-xs font-mono rounded-md text-mint/60 hover:text-arctic transition-colors duration-150 cursor-pointer"
                  >
                    Annual (-20%)
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.keys(PRICING_MATRIX.tiers).map((tierKey) => {
                const tier = PRICING_MATRIX.tiers[tierKey as keyof typeof PRICING_MATRIX.tiers];
                return (
                  <div
                    key={tierKey}
                    className={`border rounded-xl p-8 flex flex-col justify-between relative bg-oceanic/85 transition-all duration-200 ${
                      tier.popular
                        ? "border-saffron shadow-lg shadow-saffron/5 scale-[1.02]"
                        : "border-mint/10 hover:border-mint/20"
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-3 right-6 bg-saffron text-oceanic text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase">
                        Most Popular
                      </span>
                    )}

                    <div>
                      {/* Tier Icon */}
                      <div className="inline-flex p-3 bg-[#114C5A]/50 border border-mint/15 rounded-lg mb-6">
                        <Image src={tier.icon} width={20} height={20} alt={tier.name} className="w-5 h-5" />
                      </div>

                      {/* Tier details */}
                      <h3 className="text-lg font-bold font-mono text-white mb-2">{tier.name}</h3>
                      <p className="text-xs text-mint/60 mb-6 font-sans leading-relaxed">{tier.tagline}</p>

                      {/* Targeted Price elements (No React state triggers updates here) */}
                      <div className="flex items-baseline gap-1.5 mb-8 border-b border-mint/5 pb-6">
                        <span
                          id={`price-val-${tierKey}`}
                          className="text-3xl md:text-4xl font-mono font-extrabold text-white tracking-tight"
                        >
                          {/* Initially populated for USD monthly */}
                          {PRICING_MATRIX.currencies.USD.symbol}
                          {tier.baseRate.toFixed(2)}
                        </span>
                        <span
                          id={`price-period-${tierKey}`}
                          className="text-xs font-mono text-mint/40"
                        >
                          /month
                        </span>
                      </div>

                      {/* Features list */}
                      <ul className="space-y-4 mb-8">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-xs text-mint/80 font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFC801]" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button className="w-full py-3 bg-[#114C5A]/40 border border-mint/15 hover:border-forsythia text-arctic hover:text-forsythia font-mono font-bold text-xs rounded-lg transition-all duration-150 hover:bg-[#114C5A]/60 flex items-center justify-center gap-2 cursor-pointer">
                      Provision Node
                      <Image src="/assets/link.svg" width={12} height={12} alt="Arrow Link" className="w-3 h-3 opacity-60" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Semantic Footer */}
      <footer className="bg-oceanic border-t border-mint/5 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1 bg-[#114C5A]/60 border border-mint/20 rounded-md">
                <Image src="/assets/cube-16-solid.svg" width={18} height={18} alt="AetherData Logo" className="w-4.5 h-4.5" />
              </div>
              <span className="font-mono font-bold tracking-tight text-sm text-arctic">
                AETHERDATA
              </span>
            </div>
            <p className="text-[11px] font-mono text-mint/40 text-center md:text-left">
              &copy; {new Date().getFullYear()} AetherData Labs Inc. All telemetry and nodes secure.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="p-3 bg-[#114C5A]/45 border border-mint/10 rounded-lg hover:border-forsythia hover:scale-105 active:scale-95 transition-all duration-150 group cursor-pointer"
              aria-label="Scroll to top"
            >
              <Image src="/assets/chevron-up-solid.svg" width={16} height={16} alt="Top" className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

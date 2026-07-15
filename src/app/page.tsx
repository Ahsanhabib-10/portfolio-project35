// src/app/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";

// Types
interface MachineModule {
  id: string;
  name: string;
  status: "nominal" | "calibrating" | "maintenance_required";
  efficiency: number;
  temp: number;
  vibration: string;
}

interface AnalyticsMetric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "stable";
}

export default function FactoryNexus() {
  const [activeModule, setActiveModule] = useState<string>("MODULE-A1");
  const [isRequestModalOpen, setIsRequestModalOpen] = useState<boolean>(false);
  const [submittedRequest, setSubmittedRequest] = useState<boolean>(false);
  const [currentBeltPosition, setCurrentBeltPosition] = useState<number>(0);
  const [systemUptime, setSystemUptime] = useState<string>("99.9982");
  
  // Custom Slider/Carousel Navigation State
  const [activeSlide, setActiveSlide] = useState<number>(0);

  // Form States
  const [facilityName, setFacilityName] = useState<string>("");
  const [securityTier, setSecurityTier] = useState<string>("Standard Node");

  // Simulated Conveyor Belt & Telemetry Loop
  useEffect(() => {
    const beltInterval = setInterval(() => {
      setCurrentBeltPosition((prev) => (prev + 1) % 100);
    }, 120);

    const telemetryInterval = setInterval(() => {
      setSystemUptime((prev) => {
        const currentVal = parseFloat(prev);
        const fluctuation = (Math.random() - 0.5) * 0.0002;
        return Math.min(100.0000, Math.max(99.9900, currentVal + fluctuation)).toFixed(4);
      });
    }, 2000);

    return () => {
      clearInterval(beltInterval);
      clearInterval(telemetryInterval);
    };
  }, []);

  const machineModules: MachineModule[] = [
    { id: "MODULE-A1", name: "AI Production Assembly Line", status: "nominal", efficiency: 99.4, temp: 42.1, vibration: "0.02 mm/s" },
    { id: "MODULE-B4", name: "Industrial Robots (KUKA Axis)", status: "nominal", efficiency: 98.9, temp: 48.5, vibration: "0.05 mm/s" },
    { id: "MODULE-C7", name: "Predictive Thermal Scanner", status: "calibrating", efficiency: 95.2, temp: 36.8, vibration: "0.01 mm/s" },
    { id: "MODULE-D2", name: "Quality Inspection Vision AI", status: "nominal", efficiency: 99.9, temp: 39.4, vibration: "0.00 mm/s" },
  ];

  const slides = [
    {
      title: "Digital Twin Dashboard Integration",
      subtitle: "REAL-TIME RENDERING",
      description: "Direct real-time simulation mirrors every torque, heat vector, and component lifecycle across your physical line.",
      stats: { primary: "1:1 Mirroring", secondary: "< 2ms Telemetry Latency" }
    },
    {
      title: "Autonomous Supply Chain Intelligence",
      subtitle: "DECISION-ENGINE",
      description: "Automated replenishment channels communicate directly with localized raw steel and composite suppliers.",
      stats: { primary: "Zero Stoppage", secondary: "94% Less Buffer Inventory" }
    },
    {
      title: "Industrial predictive Maintenance AI",
      subtitle: "PROACTIVE SHUTDOWN PREVENTION",
      description: "Acoustic and vibration modeling forecasts mechanical component failure 140 operational hours before critical wear.",
      stats: { primary: "Zero Downtime", secondary: "Predictive Failure Diagnostics" }
    }
  ];

  const analyticsMetrics: AnalyticsMetric[] = [
    { label: "Daily Global Yield", value: "248,190 Units", change: "+12.4%", trend: "up" },
    { label: "Carbon Footprint Factor", value: "0.14 kg CO2e/u", change: "-8.1%", trend: "down" },
    { label: "Thermal Delta Max", value: "1.2°C Dev", change: "Stable", trend: "stable" }
  ];

  const handleOpenRequest = () => {
    setSubmittedRequest(false);
    setIsRequestModalOpen(true);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedRequest(true);
    setTimeout(() => {
      setIsRequestModalOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#111215] text-[#D1D5DB] font-sans relative overflow-x-hidden selection:bg-[#FF6B00] selection:text-white">
      
      {/* ---------------- BACKGROUND LAYERS: CONVEYOR GRID & BLUEPRINT OVERLAY ---------------- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Fine Industrial Grid blueprint lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2126_1px,transparent_1px),linear-gradient(to_bottom,#1E2126_1px,transparent_1px)] bg-[size:40px_40px] opacity-75"></div>
        
        {/* Dynamic moving line representing a conveyor belt or physical data track */}
        <div 
          className="absolute left-0 right-0 h-[2px] bg-[#FF6B00]/20"
          style={{ 
            top: '30%', 
            transform: `translateX(${currentBeltPosition}px)`,
            backgroundImage: 'linear-gradient(to right, #FF6B00 10%, transparent 10%)',
            backgroundSize: '25px 100%'
          }}
        ></div>

        <div className="absolute top-1/4 right-5 w-72 h-72 rounded-full bg-[#00D4FF]/5 blur-[120px]"></div>
        <div className="absolute bottom-1/3 left-10 w-[500px] h-[500px] rounded-full bg-[#FF6B00]/5 blur-[150px]"></div>
      </div>

      {/* ---------------- INDUSTRIAL NAVIGATION ---------------- */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#111215]/90 border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <span className="font-mono text-xs font-black tracking-[0.5em] text-white flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#FF6B00] inline-block animate-ping"></span>
              FACTORY_NEXUS
            </span>
            <nav className="hidden lg:flex items-center gap-8 font-mono text-[10px] tracking-widest text-[#5E6A71]">
              <a href="#production" className="hover:text-white transition-colors">01 // AUTOMATED CORE</a>
              <a href="#digitaltwin" className="hover:text-[#00D4FF] transition-colors">02 // DIGITAL TWIN</a>
              <a href="#analytics" className="hover:text-[#FF6B00] transition-colors">03 // TELEMETRY</a>
            </nav>
          </div>
          <div>
            <button 
              onClick={handleOpenRequest}
              className="border border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white px-5 py-2.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300"
            >
              REQUEST INTERACTION MODE
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- HERO AREA WITH REALISTIC ROBOTIC ASSEMBLY BACKGROUND ---------------- */}
      <section className="relative pt-32 pb-24 z-10 min-h-[90vh] flex flex-col justify-between max-w-7xl mx-auto px-6">
        <div className="w-full flex justify-between border-b border-white/5 pb-4 font-mono text-[9px] tracking-[0.25em] text-[#5E6A71]">
          <span>CORE ENGINE: ACTIVE // UPTIME {systemUptime}%</span>
          <span>INTELLIGENT MANUFACTURING INDEX: HIGH</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center my-auto py-12">
          {/* Headline and Industrial CTA */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-block border-l-2 border-[#00D4FF] pl-4 font-mono text-[10px] tracking-widest text-white uppercase">
              INDUSTRY 5.0 AUTONOMOUS SYSTEM
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-none font-extrabold uppercase font-sans">
              The Factory <br />
              That Thinks, <br />
              Learns &amp; <span className="text-[#FF6B00]">Builds.</span>
            </h1>
            <p className="font-mono text-xs uppercase tracking-wider text-[#5E6A71] max-w-lg leading-relaxed">
              // Removing physical operational variance completely. Fully integrated real-time sensory machine pipelines executing continuously.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#production" 
                className="bg-[#FF6B00] text-white px-8 py-4 font-mono text-[11px] tracking-widest uppercase font-bold hover:bg-white hover:text-black transition-all"
              >
                EXPLORE FACTORY
              </a>
              <button 
                onClick={handleOpenRequest}
                className="border border-white/10 hover:border-[#00D4FF] hover:text-[#00D4FF] text-white px-8 py-4 font-mono text-[11px] tracking-widest uppercase transition-all"
              >
                WATCH AUTOMATION
              </button>
            </div>
          </div>

          {/* Blueprint & Sensory HUD overlay panel */}
          <div className="lg:col-span-6 relative">
            <div className="border border-white/10 bg-[#15171C]/95 p-6 relative overflow-hidden shadow-2xl">
              {/* Corner technical lines */}
              <div className="absolute top-0 right-0 w-16 h-[1px] bg-[#00D4FF]"></div>
              <div className="absolute bottom-0 left-0 w-16 h-[1px] bg-[#FF6B00]"></div>
              
              <div className="border-b border-white/5 pb-4 mb-6 flex justify-between items-center font-mono text-[10px]">
                <span className="text-white uppercase font-bold">// live_sensor_diagnostics.exe</span>
                <span className="text-[#00D4FF]">SYSTEM ACTIVE</span>
              </div>

              {/* Dynamic Telemetry Matrix */}
              <div className="space-y-4">
                {machineModules.map((module) => (
                  <div 
                    key={module.id} 
                    onClick={() => setActiveModule(module.id)}
                    className={`p-4 border transition-all duration-200 cursor-pointer ${
                      activeModule === module.id 
                        ? "bg-[#1E2127] border-[#00D4FF]" 
                        : "bg-[#111215]/50 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[10px] text-gray-500">{module.id}</span>
                      <span className={`h-1.5 w-1.5 rounded-full ${module.status === "nominal" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`}></span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="font-mono text-[11px] text-white uppercase font-bold">{module.name}</span>
                      <span className="font-mono text-xs text-[#00D4FF] font-black">{module.efficiency}% EFF</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex justify-between items-end border-t border-white/5 pt-6 font-mono text-[10px] text-[#5E6A71] uppercase">
          <span>STRUCTURAL SCHEMA MODEL: v5.84</span>
          <span>STEADY STATE SYSTEM FREQUENCY: 60Hz</span>
        </div>
      </section>

      {/* ---------------- SECTION 01: ALTERNATING LEFT-RIGHT STORYTELLING ---------------- */}
      <section id="production" className="py-32 bg-[#14161B] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-40">
          
          {/* Row 1: Left Tech Text, Right Dynamic Schematic Info */}
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-[10px] text-[#FF6B00] tracking-[0.4em] block uppercase font-bold">// MODULE 01 //</span>
              <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
                AI PRODUCTION LINE &amp; ROBOTICS
              </h2>
              <p className="font-mono text-xs text-[#5E6A71] leading-relaxed uppercase">
                Fully dynamic optical sorting, localized micro-welding clusters, and continuous kinematic trajectory refinement. Machine systems calculate joint pathing variables on-the-fly, reducing kinematic cycle latency to zero.
              </p>
              <div className="border-t border-white/5 pt-6 grid grid-cols-2 gap-4 font-mono text-[11px]">
                <div>
                  <span className="text-gray-600 block uppercase text-[9px]">Joint Pathing Dev</span>
                  <span className="text-white font-bold">&lt; 0.04mm</span>
                </div>
                <div>
                  <span className="text-gray-600 block uppercase text-[9px]">Acoustic Overhaul</span>
                  <span className="text-[#00D4FF] font-bold">100% Simulated</span>
                </div>
              </div>
            </div>

            {/* Right: Real Photography of Machine line */}
            <div className="lg:col-span-7">
              <div className="border border-white/15 p-2 bg-[#1A1C21]">
                <img 
                  src="https://images.stockcake.com/public/4/1/3/413bf427-7bdb-4cec-a2ca-ae7df6ae8bd7_large/automated-car-assembly-stockcake.jpg" 
                  alt="Industrial robotic production line assembling vehicles" 
                  className="w-full h-[400px] object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Right Tech Text, Left Blueprint Render (Alternating Layout) */}
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2">
              <div className="border border-white/15 p-6 bg-[#0E1012] relative overflow-hidden">
                {/* Visual Blueprint Background simulation */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2126_1px,transparent_1px),linear-gradient(to_bottom,#1E2126_1px,transparent_1px)] bg-[size:20px_20px] opacity-40"></div>
                <div className="relative z-10 space-y-4 font-mono text-xs text-gray-400">
                  <div className="border-b border-white/5 pb-2 text-[10px] text-[#00D4FF] font-bold uppercase">
                    // SPECIFICATION SCHEMATIC_074.pdf
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/5 p-4 bg-[#111215]">
                      <span className="text-[#FF6B00] block text-[9px] mb-1">OPTICAL VISION AI</span>
                      <span>Scanning spectral delta at 480 fps. 4K camera arrays record physical manufacturing micro-imperfections on chassis components.</span>
                    </div>
                    <div className="border border-white/5 p-4 bg-[#111215]">
                      <span className="text-[#00D4FF] block text-[9px] mb-1">PREDICTIVE STREAK ANALYSIS</span>
                      <span>Integrated neural compute modules map dynamic strain indicators. Reduces field inspection overhead.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-2 order-1 space-y-6">
              <span className="font-mono text-[10px] text-[#00D4FF] tracking-[0.4em] block uppercase font-bold">// MODULE 02 //</span>
              <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
                QUALITY INSPECTION &amp; VISION AI
              </h2>
              <p className="font-mono text-xs text-[#5E6A71] leading-relaxed uppercase">
                Using micro-precision optical hardware scanning elements to flag surface defects under 10 microns. Any deviation immediately triggers inline route correction.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------- SECTION 02: SLIDING DIGITAL TWIN DASHBOARD ---------------- */}
      <section id="digitaltwin" className="py-32 bg-[#111215] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-[10px] text-[#FF6B00] tracking-[0.4em] block uppercase font-bold mb-3">// 03 / SIMULATION MESH</span>
            <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
              DIGITAL TWIN &amp; INTELLIGENCE SWARM
            </h2>
          </div>

          {/* Interactive Slider Navigation */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              {slides.map((slide, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`w-full p-6 text-left border transition-all duration-300 font-mono text-xs ${
                    activeSlide === idx
                      ? "border-[#FF6B00] bg-[#1A1C21]"
                      : "border-white/5 bg-transparent hover:border-white/10"
                  }`}
                >
                  <span className="text-gray-500 block text-[9px] mb-1">{slide.subtitle}</span>
                  <span className="text-white font-bold block uppercase text-sm">{slide.title}</span>
                </button>
              ))}
            </div>

            {/* Slide Content Display area */}
            <div className="lg:col-span-8 border border-white/10 p-8 bg-[#1A1C21] relative min-h-[300px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-[2px] h-20 bg-gradient-to-b from-[#00D4FF] to-transparent"></div>
              
              <div className="space-y-6">
                <span className="font-mono text-[#00D4FF] text-[10px] tracking-widest block uppercase">// VIRTUAL CONTEXTUAL ANALYSIS</span>
                <h3 className="text-3xl font-bold uppercase tracking-wider text-white font-sans">{slides[activeSlide].title}</h3>
                <p className="font-mono text-xs text-gray-400 lowercase leading-relaxed max-w-xl">
                  {slides[activeSlide].description}
                </p>
              </div>

              <div className="border-t border-white/5 pt-8 mt-8 grid grid-cols-2 gap-4 font-mono text-[11px] text-gray-500 uppercase">
                <div>
                  <span className="block text-gray-600 text-[9px]">primary telemetry</span>
                  <span className="text-white font-bold">{slides[activeSlide].stats.primary}</span>
                </div>
                <div>
                  <span className="block text-gray-600 text-[9px]">secondary throughput</span>
                  <span className="text-[#FF6B00] font-bold">{slides[activeSlide].stats.secondary}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- DIGITAL TWIN HERO EMBED ---------------- */}
      <section className="py-20 bg-[#0E1012] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gray-500 block mb-6 uppercase font-bold text-center">
            ACTIVE WORLDWIDE SENSORY OVERVIEW
          </span>
          <div className="border border-white/5 p-2 bg-[#111215]">
            <img 
              src="https://developer-blogs.nvidia.com/wp-content/uploads/2024/11/ov-social-ignite-iot-tech-blog-1600x900-1.png" 
              alt="Industrial Digital Twin interface displaying real-time IoT graphs and machinery schematics" 
              className="w-full h-[450px] object-cover filter saturate-75 contrast-125"
            />
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 03: FACTORY ANALYTICS & TELEMETRY ---------------- */}
      <section id="analytics" className="py-32 bg-[#14161B] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-[10px] text-[#00D4FF] tracking-[0.4em] block uppercase font-bold mb-3">// 04 / ANALYTICS CORE</span>
            <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
              GLOBAL TELEMETRY &amp; YIELD
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {analyticsMetrics.map((metric, idx) => (
              <div key={idx} className="bg-[#111215] border border-white/5 p-8 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-4">
                  <div className="flex justify-between items-center font-mono text-[10px] text-[#5E6A71]">
                    <span>SYS_INDEX_M{idx}</span>
                    <span className="uppercase text-[9px] px-2 py-0.5 border border-white/10 text-gray-400">STATUS: nominal</span>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 font-mono">{metric.label}</h3>
                </div>

                <div className="pt-8 border-t border-white/5 flex justify-between items-baseline">
                  <span className="text-3xl font-extrabold text-white font-sans">{metric.value}</span>
                  <span className={`font-mono text-xs ${metric.trend === 'up' ? 'text-emerald-400' : metric.trend === 'down' ? 'text-rose-400' : 'text-gray-400'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 04: VALIDATED PARTNERS ---------------- */}
      <section className="py-24 bg-[#111215] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gray-500 block mb-12 text-center uppercase font-bold">
            COMPLIANCE AND STRUCTURAL ALLIANCE PARTNERS
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/5 border border-white/5">
            {[
              "SIEMENS DIGITAL",
              "BOSCH AUTOMATION",
              "TESLA MACHINERY",
              "ABB ROBOTICS CORE",
              "BMW MANUFACTURING"
            ].map((partner, i) => (
              <div key={i} className="bg-[#111215] py-10 px-6 flex items-center justify-center hover:bg-[#15171C] transition-colors">
                <span className="font-mono font-bold text-[10px] tracking-[0.3em] text-gray-500 uppercase text-center">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 05: CONTACT & DYNAMIC MODAL GATES ---------------- */}
      <section className="py-32 bg-[#14161B] border-t border-white/5 relative z-10">
        <div className="max-w-xl mx-auto px-6 text-center space-y-10">
          <div className="space-y-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.3em] text-[#FF6B00] block uppercase">
              // OPERATIONS HUB INTAKE
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white uppercase font-sans">CONNECT WITH AUTONOMOUS NODES.</h2>
            <p className="font-mono text-[11px] text-[#5E6A71] uppercase leading-relaxed max-w-sm mx-auto">
              // Setup custom factory templates or configure testing variables inside our simulated digital twin workspace.
            </p>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleOpenRequest}
              className="px-10 py-5 bg-[#FF6B00] text-white font-mono text-xs tracking-widest uppercase font-bold hover:bg-white hover:text-black transition-all duration-300 rounded-none shadow-lg"
            >
              INITIALIZE CONNECTION SPECIFICATIONS
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- DIGITAL FORM INTENSITY MODAL (CLICKABLE) ---------------- */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#15171C] border border-[#FF6B00] p-8 max-w-lg w-full relative">
            <button 
              onClick={() => setIsRequestModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white font-mono text-xs"
            >
              [X] CLOSE
            </button>
            
            <div className="mb-6 border-b border-white/5 pb-4">
              <span className="font-mono text-[#00D4FF] text-[10px] tracking-widest uppercase block mb-1">INTERACTIVE INTAKE SEQUENCE</span>
              <h3 className="text-2xl font-black text-white uppercase font-sans">CONFIGURE COGNITIVE NODE</h3>
            </div>

            {submittedRequest ? (
              <div className="py-12 text-center space-y-4 font-mono text-xs">
                <span className="text-[#00D4FF] block animate-pulse">TRANSMITTING CREDENTIALS...</span>
                <span className="text-gray-400 block uppercase">NODE REGISTRATION SUCCESSFUL. REDIRECTING ENGINES.</span>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-gray-400 uppercase text-[9px] mb-2 tracking-wider">FACILITY CODIFIED NAME</label>
                  <input 
                    type="text" 
                    value={facilityName}
                    onChange={(e) => setFacilityName(e.target.value)}
                    required
                    placeholder="E.G. GIGA-TOKYO-03" 
                    className="w-full bg-[#111215] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#FF6B00] text-white tracking-widest uppercase text-[11px]" 
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[9px] mb-2 tracking-wider">SECURE LEVEL SEGMENTATION</label>
                  <select 
                    value={securityTier}
                    onChange={(e) => setSecurityTier(e.target.value)}
                    className="w-full bg-[#111215] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#00D4FF] text-white tracking-widest uppercase text-[11px]"
                  >
                    <option value="Standard Node">Standard Node</option>
                    <option value="Swarm Controller">Swarm Controller</option>
                    <option value="Total Administrative Edge">Total Administrative Edge</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full py-4 bg-[#FF6B00] text-white text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
                  >
                    SUBMIT SIGNAL VECTOR &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ---------------- INDUSTRIAL FOOTER ---------------- */}
      <footer className="bg-[#111215] text-[#5E6A71] py-24 border-t border-white/5 relative z-10 font-mono text-[11px]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <span className="text-sm font-black tracking-[0.5em] uppercase text-white">
              FACTORY_NEXUS
            </span>
            <p className="font-sans text-xs text-gray-500 font-light lowercase leading-relaxed">
              constructing fully autonomous industry 5.0 systems, self-healing machine pathways, and integrated dynamic digital twins.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// ROBOTICS KINEMATICS</h5>
            <ul className="space-y-2 text-[#5E6A71] lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// joint path optimization</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// predictive maintenance algorithms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// acoustic sensor diagnostics</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// COGNITIVE SWARMS</h5>
            <ul className="space-y-2 text-[#5E6A71] lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// digital twin simulation layers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// localized routing control systems</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// edge diagnostic kernels</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// TESTING SITES</h5>
            <ul className="space-y-2 text-[#5E6A71] lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// gigafactory berlin sync</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// munich assembly node 4</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// central telemetry base</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-[#5E6A71] uppercase font-bold">
          <span>&copy; {new Date().getFullYear()} Factory Nexus Systems Corp. All machine loops locked.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FF6B00] transition-colors">Safety Code Spec</a>
            <a href="#" className="hover:text-[#00D4FF] transition-colors">Telemetry Matrix Protocols</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
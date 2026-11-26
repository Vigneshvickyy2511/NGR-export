"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import {
  Sparkles,
  ShieldCheck,
  Award,
  FlaskConical,
  BadgeCheck,
  Wheat,
  Sprout,
  Leaf,
  Ship,
  SlidersHorizontal,
  CheckCircle2,
  Download,
  ArrowRight,
  X,
  BookOpen,
} from "lucide-react";
import SilageBrochureViewer from "./SilageBrochureViewer";

interface SilageCrop {
  name: string;
  category: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  dryMatter: string;
  targetPh: string;
  proteinContent: string;
  shelfLife: string;
  packaging: string;
  description: string;
  benefits: string[];
}

export default function SilageMakingView() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  // Modal state for product / crop specifications
  const [selectedCrop, setSelectedCrop] = useState<SilageCrop | null>(null);

  // Toast feedback state
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState<"success" | "info">("success");

  // Scroll reveal with exact staggered delay ((i % 5) * 65ms)
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    items.forEach((x, i) => {
      (x as HTMLElement).style.transitionDelay = `${(i % 5) * 65}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px" }
    );

    items.forEach((x) => io.observe(x));

    return () => io.disconnect();
  }, []);

  const handleCatalogueDownload = () => {
    setToastSeverity("info");
    setToastMessage("Downloading Silage Making & Animal Nutrition Catalogue...");
    setToastOpen(true);
  };

  const strengths = [
    {
      icon: ShieldCheck,
      tag: "Lab Audited",
      title: "Unmatched Standards",
      desc: "Rigorous laboratory testing for dry matter, organic acid profiling, and global ensiling benchmarks.",
    },
    {
      icon: Award,
      tag: "Client Centric",
      title: "Committed to Excellence",
      desc: "Trusted by commercial dairy farms and livestock operations globally for guaranteed herd performance.",
    },
    {
      icon: FlaskConical,
      tag: "Bio-Tech Inoculants",
      title: "Advanced Silage Solutions",
      desc: "Microbial inoculant technology engineered for accelerated lactic fermentation and zero aerobic spoilage.",
    },
    {
      icon: BadgeCheck,
      tag: "7-Layer Film",
      title: "Consistent Quality",
      desc: "Uniform moisture, calibrated chop length, and hermetic baling that preserves fresh feed nutrition.",
    },
    {
      icon: Wheat,
      tag: "High Energy",
      title: "Nutrient Rich Feed",
      desc: "High starch and digestible crude protein formulations promoting peak milk yields and daily weight gain.",
    },
  ];

  const silageCrops: SilageCrop[] = [
    {
      name: "Corn Silage (Maize)",
      category: "High Energy Cereal Forage",
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80",
      icon: Wheat,
      dryMatter: "32% – 36%",
      targetPh: "3.7 – 4.0",
      proteinContent: "7.5% – 9.0% CP",
      shelfLife: "18 – 24 Months (Hermetic Seal)",
      packaging: "50kg vacuum bags / 500kg baled rolls",
      description:
        "The king of dairy forages with high starch content from whole-plant cracked maize kernels. Promotes peak milk yield and daily butterfat percentages in dairy cattle.",
      benefits: [
        "High grain-to-forage ratio with high ruminal starch digestibility",
        "Fast lactic fermentation preventing dry-matter loss",
        "Packed in UV-stabilized 7-layer oxygen barrier stretch film",
        "Ready-to-feed uniform chop length (12mm – 19mm)",
      ],
    },
    {
      name: "Kem LAC® HD Inoculant",
      category: "Multi-Strain Bio-Inoculant",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
      icon: FlaskConical,
      dryMatter: "Applicable for 28% – 45% DM crops",
      targetPh: "Drops pH to < 4.0 in 72 hours",
      proteinContent: "Protects true protein breakdown (Inhibits proteolysis)",
      shelfLife: "24 Months (Cool dry storage)",
      packaging: "Water-soluble powder sachets (Treats 50 to 250 MT)",
      description:
        "Advanced formulation containing three specialized lactic acid-producing bacteria (LAB) strains. Drives accelerated lactic acid synthesis and suppresses wild yeast and mould proliferation.",
      benefits: [
        "Rapid acidification prevents clostridial butyric acid fermentation",
        "Reduces dry matter losses during bunker packing and ensiling",
        "Significantly lowers aerobic heating at silo feed-out face",
        "Improves total digestible nutrients (TDN) and animal intake",
      ],
    },
    {
      name: "Alfalfa (Lucerne) Silage",
      category: "High Protein Legume Forage",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80",
      icon: Sprout,
      dryMatter: "35% – 42% (Wilted)",
      targetPh: "4.3 – 4.5",
      proteinContent: "18.0% – 22.0% CP",
      shelfLife: "18 Months",
      packaging: "High-density wrapped round bales / bulk ag-bags",
      description:
        "Premium protein forage for dairy cows and sheep. Wilted carefully to retain leafy nitrogen and treated with LAB inoculants to overcome high buffering capacity.",
      benefits: [
        "Superior natural bypass protein and essential amino acids",
        "Rich in bioavailable calcium, carotene, and magnesium",
        "Enhances reproduction rates and herd lactation persistence",
        "Eliminates reliance on costly commercial synthetic protein concentrates",
      ],
    },
    {
      name: "Sorghum & Sudan Grass Silage",
      category: "Drought-Tolerant High-Fiber",
      image: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80",
      icon: Leaf,
      dryMatter: "30% – 34%",
      targetPh: "3.8 – 4.2",
      proteinContent: "8.5% – 10.5% CP",
      shelfLife: "18 – 24 Months",
      packaging: "Baled & stretch wrapped / silage bunker bags",
      description:
        "Resilient, eco-friendly forage that thrives in arid climates with minimal water. Excellent fiber digestibility (NDFD) and palatable sweet succulent stalks.",
      benefits: [
        "High water-use efficiency ideal for sustainable animal farming",
        "Fine-stem varieties ensile evenly with sweet pleasant bouquet",
        "Ideal basal forage for beef feedlots and sheep ranches",
        "Cost-effective bulk green fodder security year-round",
      ],
    },
  ];

  const whyChooseCards = [
    {
      icon: Award,
      title: "Premium Quality",
      desc: "Procured at optimal vegetative maturity, whole-plant harvested with precision kernel processing and hermetic high-density baling.",
    },
    {
      icon: Ship,
      title: "Global Supply Chain",
      desc: "Multi-port containerized dispatch via Chennai, Tuticorin, and Nhava Sheva with specialized ocean desiccants and thermal moisture barrier lining.",
    },
    {
      icon: SlidersHorizontal,
      title: "Custom Solutions",
      desc: "Tailored packaging options including 50kg vacuum barrier bags, 450kg-550kg baled rolls, and customized microbial inoculant dosing for dairy or beef herds.",
    },
    {
      icon: Leaf,
      title: "Sustainable Forage",
      desc: "Contract farming partnerships ensuring fair agricultural wages, water-efficient sorghum cultivation, and zero-shrinkage ensiling technology.",
    },
  ];

  return (
    <div className="w-full overflow-hidden text-[#143d29] bg-white">
      {/* 1. HERO SECTION */}
      <section
        id="silage-hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[500px] sm:min-h-[560px] flex items-center justify-start text-white overflow-hidden py-16 sm:py-20"
      >
        {/* Animated Background Image with Drift */}
        <div
          className="absolute -inset-4 z-0 bg-cover bg-center animate-hero-drift pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0, 67, 39, 0.98) 0%, rgba(0, 67, 39, 0.90) 45%, rgba(0, 67, 39, 0.65) 75%, rgba(0, 67, 39, 0.35) 100%), url('https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1800&q=90')`,
          }}
        />

        {/* Dynamic Spotlight Radial Glow */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(247, 204, 52, 0.24) 0%, transparent 28%)`,
          }}
        />

        {/* Hero Content with Left Gold Border */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl pl-6 border-l-4 border-[#ffca08] hero-copy reveal left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-[#ffca08] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#ffca08]" />
              Microbial-Inoculated Dairy &amp; Livestock Forage
            </div>
            <p className="text-[#ffca08] text-sm sm:text-base font-bold tracking-wider mb-1">
              — &nbsp; The Best Quality
            </p>
            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.92] my-2"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Silage <span className="text-[#ffca08]">Making</span>
            </h1>
            <h2
              className="text-xl sm:text-2xl text-emerald-100 font-normal mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Advanced Animal Feed Solutions
            </h2>

            <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-6 max-w-xl">
              At NGR Impex, we engineer high-grade silage solutions designed to optimize anaerobic
              preservation and total digestible nutrients (TDN). Protecting feed from spoilage,
              boosting daily milk yields, and ensuring year-round green nutrition security.
            </p>

            {/* Quick Hero Stat Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7 max-w-lg">
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-xs border border-white/15">
                <span className="block text-xs font-black text-[#ffca08]">32% – 36%</span>
                <span className="text-[10px] text-gray-200 uppercase tracking-wider">Dry Matter</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-xs border border-white/15">
                <span className="block text-xs font-black text-[#ffca08]">pH &lt; 4.0</span>
                <span className="text-[10px] text-gray-200 uppercase tracking-wider">Fast Lactic</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-xs border border-white/15">
                <span className="block text-xs font-black text-[#ffca08]">7-Layer Film</span>
                <span className="text-[10px] text-gray-200 uppercase tracking-wider">Oxygen Barrier</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-xs border border-white/15">
                <span className="block text-xs font-black text-[#ffca08]">24 Months</span>
                <span className="text-[10px] text-gray-200 uppercase tracking-wider">Shelf Stability</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="contained"
                className="btn-shine"
                onClick={() => {
                  const el = document.getElementById("crops-spec");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                endIcon={<ArrowRight className="w-4 h-4 ml-1" />}
                sx={{
                  bgcolor: "#ffca08",
                  color: "#17351f",
                  fontWeight: 900,
                  fontSize: "0.78rem",
                  px: 4,
                  py: 1.4,
                  borderRadius: "999px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  boxShadow: "0 8px 24px rgba(255, 202, 8, 0.35)",
                  "&:hover": {
                    bgcolor: "#ebb500",
                    transform: "translateY(-3px)",
                    boxShadow: "0 14px 30px rgba(0, 55, 31, 0.3)",
                  },
                  transition: "all 0.35s ease",
                }}
              >
                Explore Silage Crops
              </Button>

              <Button
                variant="outlined"
                className="btn-shine"
                onClick={() => {
                  const el = document.getElementById("product-pdf-viewer");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                startIcon={<BookOpen className="w-4 h-4 mr-1 text-[#ffca08]" />}
                sx={{
                  borderColor: "rgba(255, 255, 255, 0.4)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  px: 3.5,
                  py: 1.3,
                  borderRadius: "999px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  "&:hover": {
                    borderColor: "#ffca08",
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    transform: "translateY(-3px)",
                  },
                  transition: "all 0.35s ease",
                }}
              >
                View 3D Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STRENGTHS SECTION */}
      <section className="py-16 sm:py-24 bg-white" id="strengths">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
                — Our Core Competencies
              </p>
              <h2
                className="text-3xl sm:text-5xl font-black text-[#143d29] leading-tight"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Unmatched Standards,
                <br />
                Committed to Excellence
              </h2>
              <div className="w-16 h-1 bg-[#ffca08] rounded-full mt-3 animate-pulse-dash" />
            </div>
            <p className="text-xs sm:text-sm text-[#5b6c62] max-w-md leading-relaxed">
              We uphold the highest global benchmarks in anaerobic forage conservation, microbial
              preservation, and hermetic baling to ensure peak livestock digestive performance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {strengths.map((item) => {
              const StrengthIcon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group border border-[#d8e5dc] rounded-2xl p-6 bg-white silage-card reveal flex flex-col justify-between hover:border-[#00613a] hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[#ffca08] bg-gradient-to-br from-[#00613a] to-[#004027] shadow-sm group-hover:scale-105 transition-transform duration-300">
                        <StrengthIcon className="w-6 h-6 stroke-[1.8]" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#00613a] bg-[#00613a]/10 px-2 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    </div>
                    <h3
                      className="text-base font-bold text-[#143d29] mb-2 leading-snug group-hover:text-[#00613a] transition-colors"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5b6c62] leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS SECTION */}
      <section className="py-16 sm:py-24 bg-[#f8fbf9] border-y border-[#d8e5dc]" id="solutions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="w-14 h-1 bg-[#ffca08] mx-auto mb-2" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
              Biotechnology &amp; Ensiling Science
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#143d29]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Scientific Forage Preservation
            </h2>
            <p className="text-xs sm:text-sm text-[#5b6c62] mt-2 max-w-xl mx-auto leading-relaxed">
              Combining bio-inoculation chemistry with high-density hermetic containment to stop
              aerobic degradation and conserve peak forage digestible energy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Panel 1: Our Technology */}
            <article className="lg:col-span-7 p-7 sm:p-9 border border-[#d8e5dc] rounded-2xl bg-gradient-to-br from-[#f1faef] to-white flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 reveal left">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.1em] text-[#00613a] mb-1">
                  — Microbial Biotechnology
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-black text-[#143d29] mb-3"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Advanced Silage Inoculant Solutions
                </h3>
                <p className="text-xs sm:text-sm text-[#5b6c62] leading-relaxed mb-6">
                  Our silage treatments deploy specialized bio-inoculants that accelerate natural
                  lactic acid synthesis, lowering the feed pH to safe storage levels in under 72 hours
                  while inhibiting proteolysis.
                </p>

                <div className="p-4 rounded-xl bg-white border border-[#d8e5dc] mb-6 flex items-start gap-3.5 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#00613a]/10 text-[#00613a] flex items-center justify-center shrink-0 mt-0.5">
                    <FlaskConical className="w-5 h-5 text-[#00613a]" />
                  </div>
                  <div>
                    <span className="text-sm font-extrabold text-[#00613a] block mb-1">
                      Kem LAC® HD Technology
                    </span>
                    <p className="text-xs text-[#5b6c62] leading-relaxed">
                      Three synergistic lactic acid-producing bacteria (LAB) strains engineered for
                      rapid pH suppression below 4.0, eliminating yeast, mould, and aerobic bunker face heating.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-60 w-full rounded-xl overflow-hidden border border-[#d8e5dc] shine-box">
                <Image
                  src="https://images.unsplash.com/photo-1621955964441-c173e01c135b?auto=format&fit=crop&w=800&q=86"
                  alt="High quality fermented silage feed for cattle"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-[#004027]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-white text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffca08]" />
                  High-Starch Dairy Silage Bales
                </div>
              </div>
            </article>

            {/* Panel 2: Custom Solutions for Your Farm */}
            <article className="lg:col-span-5 p-7 sm:p-9 border border-[#d8e5dc] rounded-2xl bg-gradient-to-br from-[#f1faef] to-white flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 reveal right">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.1em] text-[#00613a] mb-1">
                  — Custom Forage Programs
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-black text-[#143d29] mb-3"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Tailored Solutions for Your Herd
                </h3>
                <p className="text-xs sm:text-sm text-[#5b6c62] leading-relaxed mb-6">
                  Whether feeding high-yield commercial dairy cattle, beef fattening feedlots, or
                  desert sheep flocks, our silage formats are tailored to your feed ration targets.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {[
                    { title: "Corn Silage", desc: "High-starch, cracked-kernel dairy grade" },
                    { title: "Alfalfa Silage", desc: "18% – 22% natural bypass crude protein" },
                    { title: "Sorghum & Sudan Grass", desc: "Drought-resilient sweet roughage" },
                    { title: "Kem LAC® HD Additives", desc: "High-potency LAB bio-inoculants" },
                    { title: "7-Layer Baled Rolls", desc: "450kg – 550kg UV-resistant hermetic bales" },
                  ].map((crop) => (
                    <li
                      key={crop.title}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#143d29]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00613a] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#143d29] block leading-snug">{crop.title}</strong>
                        <span className="text-[11px] text-[#5b6c62]">{crop.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="contained"
                className="btn-shine"
                onClick={() => {
                  const el = document.getElementById("crops-spec");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                endIcon={<ArrowRight className="w-4 h-4 ml-1" />}
                sx={{
                  bgcolor: "#00613a",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: "0.78rem",
                  py: 1.4,
                  borderRadius: "999px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  boxShadow: "0 8px 20px rgba(0, 97, 58, 0.2)",
                  "&:hover": { bgcolor: "#004027", transform: "translateY(-2px)" },
                  transition: "all 0.35s ease",
                }}
              >
                Explore Silage Specifications
              </Button>
            </article>
          </div>
        </div>
      </section>

      {/* 4. SILAGE CROPS & MICROBIAL INOCULANTS SPECIFICATION GRID */}
      <section id="crops-spec" className="py-16 sm:py-24 bg-white border-b border-[#d8e5dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="w-14 h-1 bg-[#ffca08] mx-auto mb-2" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
              Forage Specifications
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#143d29]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Export Silage Grades &amp; Biologicals
            </h2>
            <p className="text-xs sm:text-sm text-[#5b6c62] max-w-xl mx-auto mt-2 leading-relaxed">
              Hermetically packed in 7-layer oxygen barrier films and treated with certified
              lactic cultures to ensure maximum nutrient preservation and ruminal digestibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {silageCrops.map((crop) => {
              const CropIcon = crop.icon;
              return (
                <article
                  key={crop.name}
                  className="group bg-[#f8fbf9] rounded-2xl border border-[#d8e5dc] overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#00613a] hover:-translate-y-2 transition-all duration-400 flex flex-col justify-between reveal"
                >
                  {/* Top Photo Header */}
                  <div className="relative h-44 w-full overflow-hidden shine-box">
                    <Image
                      src={crop.image}
                      alt={crop.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[#00613a] bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-xs inline-block">
                        {crop.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md text-[#00613a] flex items-center justify-center shadow-xs">
                      <CropIcon className="w-4 h-4 text-[#00613a]" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-xl font-bold text-[#143d29] mb-1.5 group-hover:text-[#00613a] transition-colors"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {crop.name}
                      </h3>
                      <div className="w-8 h-0.5 bg-[#ffca08] mb-3" />

                      <div className="space-y-1.5 text-xs text-[#5b6c62] mb-4">
                        <p>
                          <strong className="text-[#143d29]">Dry Matter (DM):</strong> {crop.dryMatter}
                        </p>
                        <p>
                          <strong className="text-[#143d29]">Target pH:</strong> {crop.targetPh}
                        </p>
                        <p>
                          <strong className="text-[#143d29]">Protein / Efficacy:</strong>{" "}
                          {crop.proteinContent}
                        </p>
                        <p>
                          <strong className="text-[#143d29]">Shelf Life:</strong> {crop.shelfLife}
                        </p>
                      </div>

                      <p className="text-xs text-[#5b6c62] leading-relaxed line-clamp-3">
                        {crop.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#d8e5dc] mt-5">
                      <Button
                        fullWidth
                        variant="outlined"
                        className="btn-shine"
                        onClick={() => setSelectedCrop(crop)}
                        endIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        sx={{
                          borderColor: "#00613a",
                          color: "#00613a",
                          fontSize: "0.72rem",
                          fontWeight: 800,
                          py: 0.9,
                          borderRadius: "999px",
                          textTransform: "none",
                          "&:hover": {
                            borderColor: "#004027",
                            bgcolor: "#fff",
                            transform: "translateY(-2px)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        View Technical Data
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section className="py-16 sm:py-24 bg-white" id="why">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="w-14 h-1 bg-[#ffca08] mx-auto mb-2" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
              Global Supply Security
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#143d29]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Why Choose NGR Impex
            </h2>
            <p className="text-xs sm:text-sm text-[#5b6c62] max-w-xl mx-auto mt-2 leading-relaxed">
              Decades of agricultural expertise, international port infrastructure, and strict
              fermentation safeguards make us the trusted partner for global feedlots.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseCards.map((card) => {
              const CardIcon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group p-7 rounded-2xl border border-[#d8e5dc] bg-[#f8fbf9] shadow-sm hover:shadow-xl hover:border-[#00613a] hover:-translate-y-2 transition-all duration-300 reveal flex flex-col justify-start"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-[#ffca08] mb-5 bg-gradient-to-br from-[#00613a] to-[#004027] shadow-md group-hover:scale-105 transition-transform duration-300">
                    <CardIcon className="w-7 h-7 stroke-[1.8]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#143d29] mb-2 group-hover:text-[#00613a] transition-colors"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5b6c62] leading-relaxed">{card.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUALITY & ACCREDITATIONS SECTION (BALANCED SHOWCASE) */}
      <section className="py-16 sm:py-24 bg-[#f8fbf9] border-y border-[#d8e5dc]" id="quality">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="w-14 h-1 bg-[#ffca08] mx-auto mb-2" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
              Quality Assurance &amp; Compliance
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#143d29]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Our Accreditations &amp; Quality Protocols
            </h2>
            <p className="text-xs sm:text-sm text-[#5b6c62] max-w-2xl mx-auto mt-2 leading-relaxed">
              We uphold international feed hygiene standards, accredited quality certifications, and
              rigorous laboratory analysis to guarantee pathogen-free, high-nutrient livestock forage.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Card: International Accreditations */}
            <article className="p-8 sm:p-10 rounded-2xl border border-[#d8e5dc] bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 reveal left">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00613a] to-[#004027] text-[#ffca08] flex items-center justify-center shadow-sm">
                    <ShieldCheck className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#00613a] block">
                      Certified Export Benchmarks
                    </span>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-[#143d29]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      Global Standards Compliance
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5b6c62] leading-relaxed mb-6">
                  Every batch of baled silage and bio-inoculants complies with international sanitary
                  guidelines, guaranteeing zero animal health hazards and maximum nutrient bioavailability.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { title: "ISO 9001:2015", desc: "Quality Management" },
                    { title: "ISO 22000", desc: "Feed Safety Systems" },
                    { title: "HACCP", desc: "Hazard Prevention" },
                    { title: "GMP+ Feed", desc: "Good Manufacturing" },
                    { title: "FSSAI", desc: "Export Certified" },
                    { title: "Phytosanitary", desc: "Veterinary Clearance" },
                  ].map((cert) => (
                    <div
                      key={cert.title}
                      className="p-3.5 rounded-xl bg-[#f1f8f2] border border-[#d8e5dc] hover:border-[#00613a] transition-colors"
                    >
                      <span className="text-xs font-black text-[#00613a] block mb-0.5">
                        {cert.title}
                      </span>
                      <span className="text-[10px] text-[#5b6c62] block leading-tight">
                        {cert.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#d8e5dc] flex items-center justify-between text-xs text-[#5b6c62]">
                <span className="flex items-center gap-1.5 font-bold text-[#00613a]">
                  <CheckCircle2 className="w-4 h-4 text-[#00613a]" />
                  Fully Audited &amp; Tracked Batches
                </span>
                <span className="text-[11px] font-semibold text-[#8a9890]">
                  Inspection Reports Available
                </span>
              </div>
            </article>

            {/* Right Card: Rigorous Laboratory Testing Protocol */}
            <article className="p-8 sm:p-10 rounded-2xl border border-[#d8e5dc] bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 reveal right">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00613a] to-[#004027] text-[#ffca08] flex items-center justify-center shadow-sm">
                    <FlaskConical className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#00613a] block">
                      Quality Control Protocol
                    </span>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-[#143d29]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      4-Point Silage Lab Verification
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5b6c62] leading-relaxed mb-6">
                  Pre-shipment batch testing ensures precision moisture calibration, rapid lactic acid
                  dominance, and zero mould or aflatoxin contamination.
                </p>

                <div className="space-y-3">
                  {[
                    {
                      label: "Dry Matter Calibration",
                      metric: "32% – 36% DM",
                      desc: "Prevents effluent runoff while ensuring optimal forage compaction.",
                    },
                    {
                      label: "Fermentation Acid Profile",
                      metric: "pH 3.7 – 4.0",
                      desc: "Dominant lactic acid curve with zero clostridial butyric acid.",
                    },
                    {
                      label: "Aflatoxin & Mycotoxin Assay",
                      metric: "< 5 ppb",
                      desc: "HPLC tested clean, safeguarding animal hepatic health.",
                    },
                    {
                      label: "Hermetic Oxygen Barrier Film",
                      metric: "< 2 cc/m²/day",
                      desc: "7-layer UV-stabilized stretch wrapping preventing aerobic decay.",
                    },
                  ].map((test) => (
                    <div
                      key={test.label}
                      className="p-3 rounded-xl bg-[#f8fbf9] border border-[#d8e5dc] flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[#143d29] block">
                          {test.label}
                        </span>
                        <span className="text-[11px] text-[#5b6c62] block truncate">
                          {test.desc}
                        </span>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#ffca08]/20 border border-[#ffca08]/40 text-[#143d29] font-black text-xs">
                        {test.metric}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#d8e5dc] flex items-center justify-between">
                <Button
                  onClick={handleCatalogueDownload}
                  startIcon={<Download className="w-3.5 h-3.5" />}
                  className="btn-shine"
                  sx={{
                    color: "#00613a",
                    fontWeight: 800,
                    fontSize: "0.75rem",
                    textTransform: "none",
                  }}
                >
                  Download Protocol Sheet
                </Button>
                <Button
                  variant="contained"
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  endIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  sx={{
                    bgcolor: "#ffca08",
                    color: "#183723",
                    fontWeight: 900,
                    fontSize: "0.72rem",
                    px: 3,
                    py: 0.8,
                    borderRadius: "999px",
                    textTransform: "none",
                    "&:hover": { bgcolor: "#ebb500" },
                  }}
                >
                  Request Lab Analysis
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE PRODUCT DETAILS PDF / BROCHURE VIEWER */}
      <SilageBrochureViewer onDownloadPdf={handleCatalogueDownload} />

      {/* 8. BLOG / NEWS SECTION */}
      <section className="py-16 sm:py-24 bg-[#f8fbf9] border-t border-[#d8e5dc]" id="blog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <div className="w-14 h-1 bg-[#ffca08] mx-auto mb-2" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00613a] mb-1">
              Latest Insights
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#143d29]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              From Our Agriculture Blog
            </h2>
            <p className="text-xs sm:text-sm text-[#5b6c62] max-w-lg mx-auto mt-2 leading-relaxed">
              Industry updates, feeding guidelines, and international trade developments from the
              livestock forage desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white p-6 sm:p-8 rounded-2xl border border-[#d8e5dc] shadow-sm hover:shadow-lg transition-all duration-300 blog-row reveal">
            <div className="relative md:col-span-4 h-48 w-full rounded-xl overflow-hidden border border-[#d8e5dc] shine-box">
              <Image
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=85"
                alt="Agricultural farm fields"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-8">
              <small className="text-xs text-gray-500 font-bold block mb-1">
                July 29, 2026 &nbsp; | &nbsp; Animal Nutrition Insights
              </small>
              <h3
                className="text-lg sm:text-2xl font-bold text-[#143d29] mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Why NGR Impex is Your Trusted Global Partner for High-Quality Forage Products
              </h3>
              <p className="text-xs sm:text-sm text-[#5b6c62] leading-relaxed mb-4">
                Explore how proper moisture calibration, whole-crop kernel processing, and multi-strain
                microbial bio-inoculants protect feed value, lower daily feeding costs, and optimize
                lactation curves across international dairy herds...
              </p>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-black text-[#00613a] hover:text-[#ffca08] transition-colors cursor-pointer group"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL DATA SHEET MODAL */}
      <Dialog
        open={Boolean(selectedCrop)}
        onClose={() => setSelectedCrop(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: "20px",
              p: 1,
            },
          },
        }}
      >
        {selectedCrop && (
          <>
            <DialogTitle
              sx={{
                pb: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span className="text-xs font-black uppercase text-[#00613a] tracking-wider block">
                  Feed Chemistry &amp; Packaging Specs
                </span>
                <span
                  className="text-2xl font-black text-[#143d29]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {selectedCrop.name}
                </span>
              </div>
              <IconButton onClick={() => setSelectedCrop(null)} size="small" aria-label="Close dialog">
                <X className="w-5 h-5 text-[#143d29]" />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ py: 2 }}>
              <div className="space-y-4 text-xs sm:text-sm text-[#5b6c62]">
                <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#f1f8f2] rounded-xl border border-[#d8e5dc]">
                  <div>
                    <span className="font-bold text-[#143d29] block">Dry Matter (DM):</span>
                    <span>{selectedCrop.dryMatter}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#143d29] block">Target Fermentation pH:</span>
                    <span>{selectedCrop.targetPh}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#143d29] block">Protein Profile:</span>
                    <span>{selectedCrop.proteinContent}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#143d29] block">Shelf Stability:</span>
                    <span>{selectedCrop.shelfLife}</span>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-[#143d29] block mb-1">Standard Packaging:</span>
                  <p className="leading-relaxed">{selectedCrop.packaging}</p>
                </div>

                <div>
                  <span className="font-bold text-[#143d29] block mb-1">Crop Description:</span>
                  <p className="leading-relaxed">{selectedCrop.description}</p>
                </div>

                <div>
                  <span className="font-bold text-[#143d29] block mb-2">Nutritional Advantages:</span>
                  <ul className="space-y-1 list-disc pl-5">
                    {selectedCrop.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </DialogContent>
            <DialogActions sx={{ p: 2, justifyContent: "space-between" }}>
              <Button
                onClick={() => {
                  setSelectedCrop(null);
                  handleCatalogueDownload();
                }}
                startIcon={<Download className="w-4 h-4" />}
                className="btn-shine"
                sx={{ color: "#00613a", fontWeight: 800, fontSize: "0.75rem" }}
              >
                Download Tech Sheet
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  setSelectedCrop(null);
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                endIcon={<ArrowRight className="w-4 h-4" />}
                sx={{
                  bgcolor: "#ffca08",
                  color: "#183723",
                  fontWeight: 900,
                  fontSize: "0.75rem",
                  borderRadius: "999px",
                  px: 3,
                  py: 1,
                  "&:hover": { bgcolor: "#ebb500" },
                }}
              >
                Inquire For This Feed
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* SNACKBAR NOTIFICATIONS */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={4000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity={toastSeverity}
          sx={{ bgcolor: "#004027", color: "#fff" }}
        >
          {toastMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}

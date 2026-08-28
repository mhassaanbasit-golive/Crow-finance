import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Lenis from "lenis";
import {
  Menu,
  X,
  Phone,
  MapPin,
  ArrowRight,
  Mail,
  CheckCircle,
} from "lucide-react";
import {
  SERVICES_DATA,
  ASSET_MANAGEMENT_DATA,
  PROPERTY_TYPES_DATA,
  TRANSACTIONS_DATA,
  JOURNAL_DATA,
  TESTIMONIALS_DATA,
  TEAM_DATA,
} from "./data";
import ChatWidget from "./components/ChatWidget";
import TransactionDetailPage from "./components/TransactionDetailPage";
import PropertyTypeDetailPage from "./components/PropertyTypeDetailPage";

export default function App() {
  // Page state & routing simulation synced with window.location
  const [currentPath, setCurrentPath] = useState<string>("/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Initial Loading Experience state
  const [isLoading, setIsLoading] = useState(true);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const loadingTexts = [
    "Curating capital...",
    "Structuring deals...",
    "Finalizing..."
  ];

  // Testimonial slider state
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Contact form submission state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });

  // Handle popstate for back/forward navigation support
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname || "/";
      setCurrentPath(path);
      window.scrollTo(0, 0);
    };

    // Set initial path
    setCurrentPath(window.location.pathname || "/");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Force window.scrollTo(0,0) on every single route change (strictly enforced)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Custom Navigation function with strict 0.6s full-screen black overlay transition
  const navigateTo = (path: string) => {
    if (path === currentPath) return;
    setIsTransitioning(true);

    // Midpoint of transition: update path and force scroll to top
    setTimeout(() => {
      window.history.pushState({}, "", path);
      setCurrentPath(path);
      window.scrollTo(0, 0);
      setMobileMenuOpen(false);
    }, 300);

    // Complete transition overlay fade out
    setTimeout(() => {
      setIsTransitioning(false);
    }, 600);
  };

  // 1. Lenis Smooth Scroll Configuration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Initial loading text loop (cycles through exact phrases, completes exactly at 1.2s)
  useEffect(() => {
    const textInterval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 400);

    const loadTimeout = setTimeout(() => {
      setIsLoading(false);
      clearInterval(textInterval);
    }, 1200);

    return () => {
      clearInterval(textInterval);
      clearTimeout(loadTimeout);
    };
  }, []);

  // Header scroll state tracker
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-rotating testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactFormData.name && contactFormData.email && contactFormData.phone) {
      setContactSubmitted(true);
      setContactFormData({ name: "", email: "", phone: "", details: "" });
      setTimeout(() => setContactSubmitted(false), 5000);
    }
  };

  // Determine header transparent status
  const isGlossy = scrolled || currentPath !== "/";

  // Global Scroll Reveal Variants
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  // Render deep-linked routes dynamically
  const renderRoute = () => {
    if (currentPath.startsWith("/transactions/")) {
      const slug = currentPath.substring("/transactions/".length);
      return <TransactionDetailPage slug={slug} onNavigate={navigateTo} />;
    }

    if (currentPath.startsWith("/property-types/")) {
      const id = currentPath.substring("/property-types/".length);
      return <PropertyTypeDetailPage id={id} onNavigate={navigateTo} />;
    }

    switch (currentPath) {
      case "/":
        return (
          <motion.div
            key="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <section id="hero-section" className="relative w-full h-screen overflow-hidden bg-neutral-900">
              <img
                src="https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&fit=crop"
                alt="Stunning wide modern commercial plaza with glass facades, ambient outdoor lighting, and elegant corporate landscaping at dusk"
                className="absolute inset-0 w-full h-full object-cover object-center select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent pointer-events-none" />

              {/* Centered Left-Aligned Content */}
              <div className="absolute bottom-0 left-0 w-full pl-6 pr-6 pb-16 md:pl-10 md:pb-24 max-w-4xl z-10 text-white space-y-5">
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.8 }}
                  className="font-display text-[28px] sm:text-[40px] md:text-[68px] leading-[1.15] font-medium tracking-tight"
                >
                  Financing commercial real estate.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="font-sans text-xs sm:text-sm md:text-base text-neutral-200 max-w-xl font-medium tracking-wide leading-relaxed"
                >
                  We structure custom debt and equity acquisitions for premier real estate developers.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <button
                    onClick={() => navigateTo("/services")}
                    className="bg-black text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-6 sm:px-8 py-3 rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer font-sans shadow-md"
                  >
                    Our Services
                  </button>
                  <button
                    onClick={() => navigateTo("/contact")}
                    className="bg-white/20 backdrop-blur-[12px] border border-white/45 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-6 sm:px-8 py-3 rounded-full hover:bg-white/30 transition-colors duration-300 cursor-pointer font-sans"
                  >
                    Inquire Desk
                  </button>
                </motion.div>
              </div>
            </section>

            {/* Metrics block */}
            <section className="py-16 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {[
                  { value: "60+ Years", label: "Combined Regional Expertise" },
                  { value: "$1B+ Structured", label: "Placements and Advisory" },
                  { value: "100+ Properties", label: "Transactions Closed and Managed" },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    variants={revealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="bg-white rounded-[16px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.02)] border border-gray-100/30"
                  >
                    <h3 className="font-sans text-[26px] sm:text-3xl md:text-4xl font-bold text-black mb-1.5 tracking-tight">
                      {stat.value}
                    </h3>
                    <p className="font-sans text-[9px] sm:text-xs text-neutral-400 font-semibold uppercase tracking-widest">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* About 50/50 Split Section */}
            <section className="py-16 md:py-20 bg-white border-y border-gray-100/60">
              <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                <motion.div
                  variants={revealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-4 sm:space-y-6"
                >
                  <h2 className="font-display text-[24px] sm:text-3xl md:text-5xl font-medium text-black leading-tight">
                    Underwriting the future of assets.
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed max-w-md">
                    For over four decades, our principals have structured capital configurations that support institutional development and private acquisitions. We focus purely on maximizing returns through direct sourcing and rigorous underwriting.
                  </p>
                  <div>
                    <button
                      onClick={() => navigateTo("/about")}
                      className="inline-flex items-center gap-2 bg-black text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-6 sm:px-7 py-3 rounded-full hover:bg-neutral-900 transition-colors cursor-pointer font-sans"
                    >
                      <span>Our Advisory Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  variants={revealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <img
                    src="https://images.pexels.com/photos/378268/pexels-photo-378268.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
                    alt="Bright high-key glass office skyline building"
                    className="w-full h-[380px] md:h-[450px] object-cover rounded-[16px] shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </section>

            {/* Featured Transactions (Dedicated navigation paths) */}
            <section className="py-16 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
              <div className="text-center mb-10 md:mb-12">
                <h2 className="font-display text-[24px] sm:text-3xl md:text-4xl font-medium text-black">
                  Proven commercial transactions.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {TRANSACTIONS_DATA.slice(0, 3).map((transaction) => (
                  <motion.div
                    key={transaction.id}
                    variants={revealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="bg-white rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col justify-between border border-gray-100/20"
                  >
                    <div>
                      <div className="h-[200px] md:h-[220px] bg-neutral-100 overflow-hidden relative">
                        <img
                          src={transaction.image}
                          alt={transaction.title}
                          className="w-full h-full object-cover select-none"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-5 sm:p-6 space-y-3">
                        <span className="text-[9px] sm:text-[10px] font-sans font-bold text-neutral-400 tracking-wider uppercase">
                          {transaction.category}
                        </span>
                        <h3 className="font-sans text-base sm:text-lg font-bold text-black tracking-tight leading-snug">
                          {transaction.title}
                        </h3>
                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-neutral-400 font-sans uppercase tracking-wider border-t border-gray-50 pt-3">
                          <span>{transaction.location}</span>
                          <span className="font-bold text-black">{transaction.price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                      <button
                        onClick={() => navigateTo(`/transactions/${transaction.slug}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-black hover:opacity-75 transition-opacity cursor-pointer font-sans"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mt-10 md:mt-12">
                <button
                  onClick={() => navigateTo("/transactions")}
                  className="inline-flex items-center gap-2 border border-black/10 hover:border-black text-black text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-6 sm:px-8 py-3 rounded-full transition-colors cursor-pointer font-sans"
                >
                  <span>Explore Transactions Portfolio</span>
                </button>
              </div>
            </section>

            {/* Testimonials Auto Slider */}
            <section className="py-16 md:py-20 px-6 md:px-10 max-w-5xl mx-auto text-center">
              <div className="text-center mb-6 md:mb-8">
                <span className="font-sans text-[9px] sm:text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  CLIENT TESTIMONIALS
                </span>
              </div>

              <div className="min-h-[180px] md:min-h-[220px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonialIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-[16px] p-6 sm:p-8 md:p-12 shadow-[0_12px_32px_rgba(0,0,0,0.02)] border border-gray-100/40 space-y-4 sm:space-y-6"
                  >
                    <p className="font-display text-lg sm:text-xl md:text-2xl italic font-normal text-black leading-relaxed">
                      "{TESTIMONIALS_DATA[testimonialIndex].quote}"
                    </p>
                    <p className="font-sans text-[9px] sm:text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                      – {TESTIMONIALS_DATA[testimonialIndex].author}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-2 mt-4 sm:mt-6">
                {TESTIMONIALS_DATA.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      testimonialIndex === idx ? "w-4 bg-black" : "bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>
            </section>

            {/* Contact Dock Banner */}
            <section className="bg-black text-white py-12 md:py-16 px-6 md:px-10 rounded-t-[24px] sm:rounded-t-[32px]">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
                <div className="space-y-3 md:space-y-4 text-center md:text-left">
                  <h2 className="font-display text-[22px] sm:text-3xl md:text-4xl font-medium leading-tight">
                    Coordinate on your next transaction.
                  </h2>
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 text-[11px] sm:text-xs text-neutral-300 font-sans tracking-wide">
                    <a href="tel:214-445-6003" className="flex items-center gap-2 hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                      <span>214-445-6003</span>
                    </a>
                    <div className="flex items-center gap-2 text-center">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>4925 Greenville Ave., Suite 1100, Dallas, Texas 75206</span>
                    </div>
                  </div>
                </div>
                <div className="shrink-0">
                  <button
                    onClick={() => navigateTo("/contact")}
                    className="bg-white text-black text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-6 sm:px-8 py-3.5 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer font-sans"
                  >
                    Submit Underwriting Request
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        );

      case "/about":
        return (
          <motion.div
            key="about-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                OUR LEADERSHIP
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Principals of Crow Finance.
              </h1>
            </div>

            <div className="space-y-20">
              {TEAM_DATA.map((member, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={member.name}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className={isEven ? "" : "lg:order-2"}>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-[400px] object-cover rounded-[16px] shadow-sm select-none"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className={`space-y-6 ${isEven ? "" : "lg:order-1"}`}>
                      <div className="space-y-2">
                        <h2 className="font-display text-3xl font-medium text-black">
                          {member.name}
                        </h2>
                        <p className="font-sans text-xs font-bold text-neutral-400 uppercase tracking-widest">
                          {member.role}
                        </p>
                      </div>
                      <div className="font-sans text-sm text-gray-500 space-y-4 leading-relaxed max-w-md">
                        {member.bio.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                      <div>
                        <button
                          onClick={() => navigateTo("/contact")}
                          className="inline-flex items-center gap-2 bg-black text-white text-[11px] font-bold tracking-wider uppercase px-6 py-3.5 rounded-full hover:bg-neutral-900 transition-colors cursor-pointer font-sans"
                        >
                          <span>Initiate Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        );

      case "/services":
        return (
          <motion.div
            key="services-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                WHAT WE DO
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Analytical capital strategies.
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-[16px] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.02)] flex flex-col justify-between h-full border border-gray-100/20"
                >
                  <div>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[220px] object-cover select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-2xl font-medium text-black">
                        {service.title}
                      </h3>
                      <p className="font-sans text-sm text-gray-500 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-2">
                    <button
                      onClick={() => navigateTo("/contact")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-black hover:opacity-75 transition-opacity cursor-pointer font-sans"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case "/asset-management":
        return (
          <motion.div
            key="asset-management-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                OUR TIMELINE
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Lifecycle asset management.
              </h1>
            </div>

            <div className="space-y-16">
              {ASSET_MANAGEMENT_DATA.map((section, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={section.id}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className={isEven ? "" : "lg:order-2"}>
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full h-[350px] object-cover rounded-[16px] shadow-sm select-none"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className={`space-y-6 ${isEven ? "" : "lg:order-1"}`}>
                      <h2 className="font-display text-3xl font-medium text-black">
                        {section.title}
                      </h2>
                      <p className="font-sans text-sm text-gray-500 leading-relaxed max-w-md">
                        {section.description}
                      </p>
                      <div>
                        <button
                          onClick={() => navigateTo("/contact")}
                          className="inline-flex items-center gap-2 bg-black text-white text-[11px] font-bold tracking-wider uppercase px-6 py-3.5 rounded-full hover:bg-neutral-900 transition-colors cursor-pointer font-sans"
                        >
                          <span>Inquire Further</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        );

      case "/property-types":
        return (
          <motion.div
            key="property-types-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                SECTOR ARCHITECTURE
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Our active property sectors.
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {PROPERTY_TYPES_DATA.map((type, idx) => (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04 }}
                  className="bg-white rounded-[16px] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.02)] flex flex-col justify-between h-full border border-gray-100/20"
                >
                  <div>
                    <img
                      src={type.image}
                      alt={type.title}
                      className="w-full h-[180px] object-cover select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-5 space-y-2">
                      <h3 className="font-sans text-sm font-bold text-black tracking-wide leading-tight">
                        {type.title}
                      </h3>
                      <p className="font-sans text-xs text-gray-400 leading-relaxed line-clamp-3">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => navigateTo(`/property-types/${type.id}`)}
                      className="text-[10px] font-sans font-bold uppercase tracking-wider text-black hover:opacity-75 transition-opacity cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Explore Sector</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case "/transactions":
        return (
          <motion.div
            key="transactions-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                CLOSED CAPITALS
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Closed transactions.
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TRANSACTIONS_DATA.map((transaction, idx) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col justify-between border border-gray-100/25"
                >
                  <div>
                    <img
                      src={transaction.image}
                      alt={transaction.title}
                      className="w-full h-[220px] object-cover select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-6 space-y-3">
                      <span className="text-[10px] font-sans font-bold text-neutral-400 tracking-wider uppercase">
                        {transaction.category}
                      </span>
                      <h3 className="font-sans text-lg font-bold text-black tracking-tight leading-snug">
                        {transaction.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-neutral-500 font-sans uppercase tracking-wider border-t border-gray-50 pt-3">
                        <span>{transaction.location}</span>
                        <span className="font-semibold text-black">{transaction.price}</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-0">
                    <button
                      onClick={() => navigateTo(`/transactions/${transaction.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-black hover:opacity-75 transition-opacity cursor-pointer font-sans"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case "/testimonials":
        return (
          <motion.div
            key="testimonials-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-4xl mx-auto space-y-16"
          >
            <div className="text-center space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                PARTNER STATEMENTS
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Trusted by industry leaders.
              </h1>
            </div>

            <div className="space-y-8">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-[16px] p-8 md:p-12 shadow-[0_12px_32px_rgba(0,0,0,0.02)] space-y-6 border border-gray-100/30"
                >
                  <p className="font-display text-2xl md:text-3xl italic font-normal text-black leading-relaxed">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="font-sans text-sm font-semibold text-black">
                        {item.author.split(",")[0]}
                      </p>
                      <p className="font-sans text-xs text-neutral-400">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case "/contact":
        return (
          <motion.div
            key="contact-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pt-28 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-16"
          >
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                GET IN TOUCH
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-black leading-tight">
                Submit underwriting request.
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="bg-white rounded-[16px] p-8 shadow-[0_12px_32px_rgba(0,0,0,0.02)] space-y-6 border border-gray-100/30">
                {contactSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4"
                  >
                    <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h3 className="font-display text-2xl font-medium text-black">
                      Inquiry Received
                    </h3>
                    <p className="font-sans text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                      Thank you. One of our regional capital principles will review your transaction underwriting and coordinate shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={contactFormData.name}
                        onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={contactFormData.email}
                        onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactFormData.phone}
                        onChange={(e) => setContactFormData({ ...contactFormData, phone: e.target.value })}
                        placeholder="Phone Number"
                        className="w-full bg-neutral-50 text-black border border-gray-150 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">
                        Transaction Details
                      </label>
                      <textarea
                        rows={4}
                        value={contactFormData.details}
                        onChange={(e) => setContactFormData({ ...contactFormData, details: e.target.value })}
                        placeholder="Please provide location, type of asset, and target capital configuration requirements."
                        className="w-full bg-neutral-50 text-black border border-gray-150 rounded-[12px] px-4 py-3 text-xs focus:outline-none focus:border-black transition-colors font-sans resize-none leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-black text-white py-3.5 text-xs font-semibold tracking-wider uppercase rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer font-sans"
                    >
                      SUBMIT REQUEST
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-8 lg:pt-8 lg:pl-8">
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-medium text-black">
                    Dallas Capital Advisory Desk
                  </h2>
                  <p className="font-sans text-sm text-gray-500 max-w-sm">
                    Our capital partners oversee real estate transactions globally from our administrative offices in Dallas.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm border border-gray-100">
                      <MapPin className="w-5 h-5 text-black" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                        Mailing Address
                      </p>
                      <p className="font-sans text-xs font-bold text-black leading-relaxed">
                        4925 Greenville Ave.<br />
                        Suite 1100<br />
                        Dallas, Texas 75206
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm border border-gray-100">
                      <Phone className="w-5 h-5 text-black" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-sans text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                        Telephone
                      </p>
                      <a href="tel:214-445-6003" className="font-sans text-xs font-bold text-black hover:opacity-80 transition-opacity">
                        214-445-6003
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return (
          <div className="pt-32 pb-20 text-center font-sans space-y-4">
            <h2 className="text-2xl font-bold">Page Not Found</h2>
            <button onClick={() => navigateTo("/")} className="bg-black text-white px-6 py-2 rounded-full">
              Go Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#0A0A0A] font-sans antialiased selection:bg-neutral-200 overflow-x-hidden">
      
      {/* Inline styles for scrollbars and mobile enhancements */}
      <style>{`
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.15);
          border-radius: 999px;
        }
        @media (max-width: 1024px) {
          ::-webkit-scrollbar {
            display: none !important;
          }
          * {
            -ms-overflow-style: none !important;
            scrollbar-width: none !important;
          }
        }
      `}</style>

      {/* Loading Experience Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            id="loading-screen"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-[#F7F7F5] z-[99999] flex flex-col items-center justify-center select-none pointer-events-auto"
          >
            {/* Force the Loading Bar (Critical Fix – Strictly Enforced) */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="fixed top-0 left-0 w-full h-[3px] bg-[#000000] z-[9999] origin-left"
            />
            
            {/* Center Loading Icon and text */}
            <div className="flex flex-col items-center space-y-6">
              {/* Refined Minimal Monogram Logo */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center bg-white shadow-sm"
              >
                <span className="font-sans text-sm font-semibold tracking-wider text-black">C</span>
              </motion.div>

              {/* Cycling loading message */}
              <div className="h-6 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={loadingTextIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                    className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-neutral-500"
                  >
                    {loadingTexts[loadingTextIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Seamless transition black overlay with "Loading..." text in Plus Jakarta Sans 16px white */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-black z-[9999] pointer-events-auto flex items-center justify-center select-none"
          >
            <span className="font-sans text-[16px] text-white font-medium tracking-wider">
              Loading...
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Absolute Header (Transparent on Home, glossy white otherwise) */}
      <header
        id="app-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 py-3 ${
          isGlossy
            ? "bg-white/85 backdrop-blur-[12px] border-b border-gray-100/35 h-[72px]"
            : "bg-transparent h-[72px]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-full">
          {/* Logo Brand Title */}
          <button
            onClick={() => navigateTo("/")}
            className={`font-sans text-xs font-semibold tracking-[0.25em] transition-colors duration-300 cursor-pointer ${
              isGlossy ? "text-black" : "text-white"
            }`}
          >
            CROW FINANCE AND REALTY
          </button>

          {/* Desktop Navigation Link Options */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { label: "Home", path: "/" },
              { label: "Our People", path: "/about" },
              { label: "Services", path: "/services" },
              { label: "Asset Management", path: "/asset-management" },
              { label: "Property Sectors", path: "/property-types" },
              { label: "Transactions", path: "/transactions" },
              { label: "Testimonials", path: "/testimonials" },
              { label: "Contact Us", path: "/contact" },
            ].map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => navigateTo(link.path)}
                  className={`font-sans text-[10px] font-bold tracking-widest uppercase transition-all relative py-1.5 cursor-pointer ${
                    isGlossy ? "text-black hover:opacity-70" : "text-white hover:text-neutral-200"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className={`absolute bottom-0 left-0 w-full h-[1.5px] ${
                        isGlossy ? "bg-black" : "bg-white"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button Burger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -mr-2 cursor-pointer transition-opacity hover:opacity-85"
            aria-label="Open mobile navigation"
          >
            <Menu
              className={`w-6 h-6 transition-colors duration-300 ${
                isGlossy ? "text-black" : "text-white"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ translateX: "100%" }}
              animate={{ translateX: 0 }}
              exit={{ translateX: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 h-full w-[280px] bg-white flex flex-col justify-between py-8 px-6 shadow-2xl border-l border-gray-100"
            >
              <div className="flex flex-col space-y-8">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 hover:bg-neutral-50 rounded-full transition-colors cursor-pointer text-black"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-6">
                  {[
                    { label: "Home", path: "/" },
                    { label: "Our People", path: "/about" },
                    { label: "Services", path: "/services" },
                    { label: "Asset Management", path: "/asset-management" },
                    { label: "Property Sectors", path: "/property-types" },
                    { label: "Transactions", path: "/transactions" },
                    { label: "Testimonials", path: "/testimonials" },
                    { label: "Contact Us", path: "/contact" },
                  ].map((link) => {
                    const isActive = currentPath === link.path;
                    return (
                      <button
                        key={link.path}
                        onClick={() => navigateTo(link.path)}
                        className={`text-left font-display text-2xl font-medium py-1.5 relative self-start cursor-pointer group ${
                          isActive ? "text-black font-semibold" : "text-neutral-500 hover:text-black"
                        }`}
                      >
                        {link.label}
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <p className="font-sans text-[10px] font-bold text-neutral-400 tracking-wide">
                  © 2026 Crow Finance & Realty
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main routers wrapper */}
      <main className="relative min-h-[calc(100vh-72px)]">
        {renderRoute()}
      </main>

      {/* Global AI Chat Widget with orange user bubble and white bot bubble */}
      <ChatWidget />

      {/* Footer view */}
      <footer className="bg-[#0A0A0A] text-neutral-400 py-16 px-6 md:px-10 border-t border-gray-900 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="space-y-4">
            <span className="font-sans text-xs font-semibold tracking-[0.25em] text-white">
              CROW FINANCE AND REALTY
            </span>
            <p className="font-sans text-xs text-neutral-500 leading-relaxed max-w-sm">
              Tailored capital placements, mezzanine debt configurations, and joint-venture equity structures for premier real estate developers.
            </p>
          </div>

          <div className="space-y-4 font-sans text-xs">
            <h4 className="text-white font-bold uppercase tracking-wider text-[10px]">
              Advisory Desks
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => navigateTo("/services")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Our Services</button>
              <button onClick={() => navigateTo("/about")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Our People</button>
              <button onClick={() => navigateTo("/asset-management")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Asset Management</button>
              <button onClick={() => navigateTo("/property-types")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Property Sectors</button>
              <button onClick={() => navigateTo("/transactions")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Transactions</button>
              <button onClick={() => navigateTo("/testimonials")} className="text-left hover:text-white transition-colors cursor-pointer text-xs">Testimonials</button>
            </div>
          </div>

          <div className="space-y-4 font-sans text-xs">
            <h4 className="text-white font-bold uppercase tracking-wider text-[10px]">
              Dallas Headquarters
            </h4>
            <p className="text-neutral-500 leading-relaxed text-xs">
              4925 Greenville Ave., Suite 1100<br />
              Dallas, Texas 75206
            </p>
            <p className="text-neutral-500 text-xs">
              Telephone: <a href="tel:214-445-6003" className="hover:text-white transition-colors">214-445-6003</a>
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-neutral-900 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[10px] text-neutral-600">
          <p>© 2026 Crow Finance and Realty. All rights reserved. Sourced across regional private partnerships. • Subject to Underwriting Criteria</p>
          <div className="flex items-center justify-end w-full md:w-auto">
            <a
              href="https://getgolive.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-sans"
              style={{ fontSize: "12px", color: "#888888", textAlign: "right" }}
            >
              Demo Made By getGoLive.io
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

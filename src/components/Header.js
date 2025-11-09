import React, { useState, useEffect } from "react";

const Header = ({ resumeData }) => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close menu when clicking on a link
  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  // Typing animation effect
  useEffect(() => {
    const fullText = `I'm ${resumeData.name}.`;
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [resumeData.name]);

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled
      setIsScrolled(window.scrollY > 100);

      // Update active section
      const sections = ["hero", "about", "resume", "portfolio", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "portfolio", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div>
      <header className={`s-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="row s-header__nav-wrap">
          {/* Hamburger Menu Button */}
          <button
            className={`mobile-menu-toggle ${
              isMobileMenuOpen ? "is-clicked" : ""
            }`}
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            className={`s-header__nav ${isMobileMenuOpen ? "is-visible" : ""}`}
          >
            <div className="sticky">
              <ul>
                {navItems.map((item) => (
                  <li
                    key={item.id}
                    className={activeSection === item.id ? "current" : ""}
                  >
                    <a
                      className="smoothscroll"
                      href={`#${item.id}`}
                      onClick={handleNavClick}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </header>{" "}
      {/* end s-header */}
      <section id="hero" className="s-hero target-section">
        {/* Tech-Focused Animated Background */}
        <div className="s-hero__bg rellax" data-rellax-speed={-7}>
          {/* Animated Grid Background */}
          <div className="tech-grid">
            <div className="grid-lines-horizontal"></div>
            <div className="grid-lines-vertical"></div>
            <div className="scan-line"></div>
          </div>

          {/* Matrix/Binary Rain Effect */}
          <div className="code-rain">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`code-column code-column-${i + 1}`}>
                {["0", "1", "{", "}", "<", ">", "/", "*", "=", "+"].map(
                  (char, j) => (
                    <span key={j} className="code-char">
                      {char}
                    </span>
                  )
                )}
              </div>
            ))}
          </div>

          {/* Hexagonal Tech Pattern */}
          <div className="hex-pattern">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`hexagon hex-${i + 1}`}></div>
            ))}
          </div>

          {/* Circuit Lines */}
          <svg
            className="circuit-lines"
            viewBox="0 0 1920 1080"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient
                id="lineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  style={{ stopColor: "#f06000", stopOpacity: 0.8 }}
                />
                <stop
                  offset="50%"
                  style={{ stopColor: "#11abb0", stopOpacity: 0.8 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "#6366f1", stopOpacity: 0.8 }}
                />
              </linearGradient>
            </defs>
            <path
              className="circuit-path circuit-path-1"
              d="M 0 200 Q 400 150 800 300 T 1600 200"
              stroke="url(#lineGradient)"
            />
            <path
              className="circuit-path circuit-path-2"
              d="M 200 0 Q 250 300 600 400 T 1200 800"
              stroke="url(#lineGradient)"
            />
            <path
              className="circuit-path circuit-path-3"
              d="M 1920 400 Q 1500 450 1000 600 T 0 700"
              stroke="url(#lineGradient)"
            />
            {[...Array(8)].map((_, i) => (
              <circle
                key={i}
                className={`circuit-node node-${i + 1}`}
                cx={200 + i * 220}
                cy={200 + (i % 3) * 200}
                r="4"
                fill="#f06000"
              />
            ))}
          </svg>

          {/* Floating Code Snippets */}
          <div className="code-snippets">
            <div className="code-snippet snippet-1">const dev = 'awesome';</div>
            <div className="code-snippet snippet-2">{"<React />"}</div>
            <div className="code-snippet snippet-3">function() {"{}"}</div>
            <div className="code-snippet snippet-4">=&gt; code</div>
            <div className="code-snippet snippet-5">npm run build</div>
          </div>

          {/* Terminal-style Corner Brackets */}
          <div className="terminal-brackets">
            <div className="bracket top-left"></div>
            <div className="bracket top-right"></div>
            <div className="bracket bottom-left"></div>
            <div className="bracket bottom-right"></div>
          </div>
        </div>

        <div className="row s-hero__content">
          <div className="column">
            <div className="s-hero__content-about">
              {/* Terminal-style prefix */}
              <div className="terminal-prefix">
                <span className="terminal-user">user@portfolio</span>
                <span className="terminal-separator">:</span>
                <span className="terminal-path">~$</span>
              </div>

              {/* Typing Animation for Name */}
              <h1
                className="hero-title glitch-effect"
                data-text={`I'm ${resumeData.name}.`}
              >
                {displayedText}
                {isTyping && <span className="typing-cursor">|</span>}
              </h1>

              <h3 className="hero-subtitle">
                <span className="code-bracket">{"<"}</span>I am a{" "}
                <span className="highlight-text">{resumeData.role}</span>
                <span className="code-bracket">{" />"}</span>
                <br />
                <a className="smoothscroll hero-cta" href="#about">
                  <span className="cta-text">View My Work</span>
                  <span className="cta-arrow">→</span>
                </a>
              </h3>
            </div>
          </div>
        </div>

        {/* <div className="s-hero__scroll">
          <a href="#about" className="s-hero__scroll-link smoothscroll">
            <span className="scroll-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                style={{
                  fill: "rgba(255, 255, 255, 0.8)",
                  transform: "",
                  msFilter: "",
                }}
              >
                <path d="M18.707 12.707L17.293 11.293 13 15.586 13 6 11 6 11 15.586 6.707 11.293 5.293 12.707 12 19.414z" />
              </svg>
            </span>
            <span className="scroll-text">Scroll Down</span>
          </a>
        </div> */}
      </section>
      <style>{`
         /* ========== HEADER STYLES ========== */
         .s-header {
           position: fixed !important;
           top: 0;
           left: 0;
           right: 0;
           z-index: 1000 !important;
           transition: all 0.3s ease;
           background: rgba(0, 0, 0, 0.5);
           backdrop-filter: blur(10px);
         }

         .s-header.scrolled {
           background: rgba(0, 0, 0, 0.95);
           backdrop-filter: blur(15px);
           box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
         }

         .s-header__nav ul li {
           position: relative;
         }

        .s-header__nav ul li a {
          position: relative;
          transition: all 0.3s ease;
          font-weight: 700 !important;
          font-size: 1.5rem !important;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

         .s-header__nav ul li.current a {
           color: #f06000 !important;
         }

         .s-header__nav ul li.current a::after {
           content: "";
           position: absolute;
           bottom: -8px;
           left: 0;
           width: 100%;
           height: 3px;
           background: linear-gradient(90deg, #f06000, #ff7a33);
           animation: slideIn 0.3s ease;
           border-radius: 2px;
         }

         @keyframes slideIn {
           from {
             width: 0;
             opacity: 0;
           }
           to {
             width: 100%;
             opacity: 1;
           }
         }

         .s-header__nav ul li:hover a {
           color: #f06000 !important;
           transform: translateY(-2px);
         }

         /* ========== HAMBURGER MENU ========== */
         .mobile-menu-toggle {
           display: none;
           position: fixed;
           top: 20px;
           right: 20px;
           z-index: 1002 !important;
           width: 50px;
           height: 50px;
           background: rgba(240, 96, 0, 0.95);
           border: 2px solid rgba(255, 255, 255, 0.2);
           border-radius: 8px;
           cursor: pointer;
           padding: 12px;
           flex-direction: column;
           justify-content: space-around;
           transition: all 0.3s ease;
           box-shadow: 0 4px 20px rgba(240, 96, 0, 0.5);
         }

         .mobile-menu-toggle:hover {
           background: rgba(240, 96, 0, 1);
           box-shadow: 0 6px 25px rgba(240, 96, 0, 0.7);
           transform: scale(1.05);
         }

         .mobile-menu-toggle span {
           display: block;
           width: 100%;
           height: 3px;
           background: #ffffff;
           border-radius: 2px;
           transition: all 0.3s ease;
         }

         .mobile-menu-toggle.is-clicked span:nth-child(1) {
           transform: translateY(9px) rotate(45deg);
         }

         .mobile-menu-toggle.is-clicked span:nth-child(2) {
           opacity: 0;
         }

         .mobile-menu-toggle.is-clicked span:nth-child(3) {
           transform: translateY(-9px) rotate(-45deg);
         }

         .s-hero {
           padding-top: 0 !important;
           overflow: hidden;
           background: #000000;
           position: relative;
         }

         .s-hero__bg {
           background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%) !important;
           z-index: 1 !important;
         }

         /* ========== RESPONSIVE HEADER ========== */
         @media screen and (max-width: 1024px) {
           .mobile-menu-toggle {
             display: flex;
           }

           .s-header__nav {
             position: fixed;
             top: 0;
             right: -100%;
             width: 280px;
             height: 100vh;
             background: rgba(0, 0, 0, 0.98);
             backdrop-filter: blur(20px);
             padding: 100px 30px 50px;
             transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
             overflow-y: auto;
             box-shadow: -5px 0 30px rgba(0, 0, 0, 0.5);
             z-index: 1001 !important;
           }

           .s-header__nav.is-visible {
             right: 0;
           }

           /* Add overlay backdrop when menu is open */
           .s-header__nav.is-visible::before {
             content: '';
             position: fixed;
             top: 0;
             left: 0;
             width: 100vw;
             height: 100vh;
             background: rgba(0, 0, 0, 0.7);
             z-index: -1;
           }

           .s-header__nav ul {
             display: flex;
             flex-direction: column;
             align-items: flex-start;
             gap: 0;
           }

           .s-header__nav ul li {
             width: 100%;
             margin: 0 !important;
             border-bottom: 1px solid rgba(255, 255, 255, 0.1);
           }

           .s-header__nav ul li a {
             display: block;
             padding: 20px 0 !important;
             font-size: 1.2rem !important;
             text-align: left;
           }

           .s-header__nav ul li.current a::after {
             bottom: 15px;
             left: 0;
             width: 40px;
           }
         }

         @media screen and (max-width: 768px) {
           .mobile-menu-toggle {
             width: 45px;
             height: 45px;
             top: 15px;
             right: 15px;
           }

           .s-header__nav {
             width: 260px;
             padding: 90px 25px 40px;
           }

           .s-header__nav ul li a {
             font-size: 1.1rem !important;
             padding: 18px 0 !important;
           }
         }

         @media screen and (max-width: 480px) {
           .mobile-menu-toggle {
             width: 40px;
             height: 40px;
             top: 12px;
             right: 12px;
             padding: 10px;
           }

           .mobile-menu-toggle span {
             height: 2.5px;
           }

           .s-header__nav {
             width: 240px;
           }
         }

         /* ========== TECH GRID BACKGROUND ========== */
         .tech-grid {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 1;
         }

         .grid-lines-horizontal,
         .grid-lines-vertical {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
         }

         .grid-lines-horizontal {
           background-image: repeating-linear-gradient(
             0deg,
             rgba(240, 96, 0, 0.05) 0px,
             transparent 1px,
             transparent 50px,
             rgba(240, 96, 0, 0.05) 51px
           );
           animation: grid-slide-vertical 20s linear infinite;
         }

         .grid-lines-vertical {
           background-image: repeating-linear-gradient(
             90deg,
             rgba(17, 171, 176, 0.05) 0px,
             transparent 1px,
             transparent 50px,
             rgba(17, 171, 176, 0.05) 51px
           );
           animation: grid-slide-horizontal 20s linear infinite;
         }

         @keyframes grid-slide-vertical {
           0% {
             transform: translateY(0);
           }
           100% {
             transform: translateY(50px);
           }
         }

         @keyframes grid-slide-horizontal {
           0% {
             transform: translateX(0);
           }
           100% {
             transform: translateX(50px);
           }
         }

         .scan-line {
           position: absolute;
           width: 100%;
           height: 2px;
           background: linear-gradient(
             90deg,
             transparent 0%,
             #f06000 50%,
             transparent 100%
           );
           box-shadow: 0 0 20px rgba(240, 96, 0, 0.8);
           animation: scan 4s linear infinite;
           z-index: 2;
         }

         @keyframes scan {
           0% {
             top: 0%;
             opacity: 0;
           }
           50% {
             opacity: 1;
           }
           100% {
             top: 100%;
             opacity: 0;
           }
         }

         /* ========== MATRIX/CODE RAIN EFFECT ========== */
         .code-rain {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 2;
           overflow: hidden;
         }

         .code-column {
           position: absolute;
           top: -100%;
           width: 20px;
           font-family: 'Courier New', monospace;
           font-size: 14px;
           color: #f06000;
           text-shadow: 0 0 8px rgba(240, 96, 0, 0.8);
           opacity: 0.6;
           display: flex;
           flex-direction: column;
           gap: 10px;
         }

         ${[...Array(15)]
           .map(
             (_, i) => `
           .code-column-${i + 1} {
             left: ${(i / 15) * 100}%;
             animation: code-fall-${i + 1} ${
               8 + Math.random() * 6
             }s linear infinite;
             animation-delay: ${Math.random() * 5}s;
           }

           @keyframes code-fall-${i + 1} {
             0% {
               top: -100%;
               opacity: 0;
             }
             10% {
               opacity: 0.6;
             }
             90% {
               opacity: 0.3;
             }
             100% {
               top: 110%;
               opacity: 0;
             }
           }
         `
           )
           .join("")}

         .code-char {
           display: block;
           animation: flicker 0.5s linear infinite;
         }

         @keyframes flicker {
           0%, 100% {
             opacity: 0.8;
           }
           50% {
             opacity: 0.4;
           }
         }

         /* ========== HEXAGONAL PATTERN ========== */
         .hex-pattern {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 2;
         }

         .hexagon {
           position: absolute;
           width: 80px;
           height: 46px;
           background: transparent;
           border: 1px solid rgba(17, 171, 176, 0.2);
           transform: rotate(90deg);
           opacity: 0.3;
         }

         .hexagon::before,
         .hexagon::after {
           content: '';
           position: absolute;
           width: 0;
           border-left: 40px solid transparent;
           border-right: 40px solid transparent;
         }

         .hexagon::before {
           bottom: 100%;
           border-bottom: 23px solid rgba(17, 171, 176, 0.2);
         }

         .hexagon::after {
           top: 100%;
           border-top: 23px solid rgba(17, 171, 176, 0.2);
         }

         ${[...Array(12)]
           .map(
             (_, i) => `
           .hex-${i + 1} {
             top: ${20 + (i % 4) * 25}%;
             left: ${10 + Math.floor(i / 4) * 30}%;
             animation: hex-pulse-${i + 1} ${
               4 + Math.random() * 3
             }s ease-in-out infinite;
             animation-delay: ${Math.random() * 2}s;
           }

           @keyframes hex-pulse-${i + 1} {
             0%, 100% {
               opacity: 0.1;
               transform: rotate(90deg) scale(1);
             }
             50% {
               opacity: 0.4;
               transform: rotate(90deg) scale(1.1);
             }
           }
         `
           )
           .join("")}

         /* ========== CIRCUIT LINES ========== */
         .circuit-lines {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 3;
           opacity: 0.4;
         }

         .circuit-path {
           fill: none;
           stroke-width: 1.5;
           stroke-linecap: round;
           stroke-dasharray: 10 5;
           animation: circuit-flow 20s linear infinite;
         }

         @keyframes circuit-flow {
           0% {
             stroke-dashoffset: 0;
           }
           100% {
             stroke-dashoffset: -100;
           }
         }

         .circuit-node {
           animation: node-pulse 2s ease-in-out infinite;
         }

         @keyframes node-pulse {
           0%, 100% {
             opacity: 0.6;
             r: 4;
           }
           50% {
             opacity: 1;
             r: 6;
           }
         }

         /* ========== FLOATING CODE SNIPPETS ========== */
         .code-snippets {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 4;
         }

         .code-snippet {
           position: absolute;
           font-family: 'Courier New', monospace;
           font-size: 14px;
           color: #11abb0;
           background: rgba(17, 171, 176, 0.1);
           padding: 8px 12px;
           border-radius: 4px;
           border: 1px solid rgba(17, 171, 176, 0.3);
           opacity: 0.5;
         }

         .snippet-1 {
           top: 15%;
           left: 10%;
           animation: float-snippet-1 12s ease-in-out infinite;
         }

         .snippet-2 {
           top: 40%;
           right: 15%;
           animation: float-snippet-2 14s ease-in-out infinite;
         }

         .snippet-3 {
           bottom: 30%;
           left: 20%;
           animation: float-snippet-3 16s ease-in-out infinite;
         }

         .snippet-4 {
           top: 60%;
           right: 25%;
           animation: float-snippet-4 13s ease-in-out infinite;
         }

         .snippet-5 {
           bottom: 15%;
           right: 35%;
           animation: float-snippet-5 15s ease-in-out infinite;
         }

         @keyframes float-snippet-1 {
           0%, 100% {
             transform: translateY(0) translateX(0);
           }
           50% {
             transform: translateY(-20px) translateX(10px);
           }
         }

         @keyframes float-snippet-2 {
           0%, 100% {
             transform: translateY(0) translateX(0);
           }
           50% {
             transform: translateY(15px) translateX(-15px);
           }
         }

         @keyframes float-snippet-3 {
           0%, 100% {
             transform: translateY(0) translateX(0);
           }
           50% {
             transform: translateY(-25px) translateX(15px);
           }
         }

         @keyframes float-snippet-4 {
           0%, 100% {
             transform: translateY(0) translateX(0);
           }
           50% {
             transform: translateY(20px) translateX(-10px);
           }
         }

         @keyframes float-snippet-5 {
           0%, 100% {
             transform: translateY(0) translateX(0);
           }
           50% {
             transform: translateY(-15px) translateX(20px);
           }
         }

         /* ========== TERMINAL BRACKETS ========== */
         .terminal-brackets {
           position: absolute;
           width: 100%;
           height: 100%;
           top: 0;
           left: 0;
           z-index: 5;
         }

         .bracket {
           position: absolute;
           width: 50px;
           height: 50px;
           border: 2px solid rgba(240, 96, 0, 0.5);
         }

         .bracket.top-left {
           top: 20px;
           left: 20px;
           border-right: none;
           border-bottom: none;
           animation: bracket-glow 3s ease-in-out infinite;
         }

         .bracket.top-right {
           top: 20px;
           right: 20px;
           border-left: none;
           border-bottom: none;
           animation: bracket-glow 3s ease-in-out infinite 0.75s;
         }

         .bracket.bottom-left {
           bottom: 20px;
           left: 20px;
           border-right: none;
           border-top: none;
           animation: bracket-glow 3s ease-in-out infinite 1.5s;
         }

         .bracket.bottom-right {
           bottom: 20px;
           right: 20px;
           border-left: none;
           border-top: none;
           animation: bracket-glow 3s ease-in-out infinite 2.25s;
         }

         @keyframes bracket-glow {
           0%, 100% {
             border-color: rgba(240, 96, 0, 0.3);
             box-shadow: none;
           }
           50% {
             border-color: rgba(240, 96, 0, 1);
             box-shadow: 0 0 20px rgba(240, 96, 0, 0.8);
           }
         }

         /* ========== TERMINAL PREFIX ========== */
         .terminal-prefix {
           font-family: 'Courier New', monospace;
           font-size: 1.2rem;
           color: #11abb0;
           margin-bottom: 1.5rem;
           animation: fade-in-up 0.8s ease 0.3s both;
         }

         .terminal-user {
           color: #f06000;
         }

         .terminal-separator {
           color: #ffffff;
           margin: 0 0.5rem;
         }

         .terminal-path {
           color: #11abb0;
         }

         /* ========== HERO CONTENT ENHANCEMENTS ========== */
         .s-hero__content {
           z-index: 100 !important;
           position: relative;
         }

         .s-hero__scroll {
           z-index: 100 !important;
           position: relative;
         }

         .hero-title {
           color: #ffffff;
           position: relative;
           animation: fade-in-up 1s ease 0.5s both;
         }

         /* Glitch Effect */
         .glitch-effect {
           position: relative;
         }

         .glitch-effect::before,
         .glitch-effect::after {
           content: attr(data-text);
           position: absolute;
           top: 0;
           left: 0;
           width: 100%;
           height: 100%;
           opacity: 0;
         }

         .glitch-effect::before {
           animation: glitch-1 3s infinite;
           color: #f06000;
           z-index: -1;
         }

         .glitch-effect::after {
           animation: glitch-2 3s infinite;
           color: #11abb0;
           z-index: -2;
         }

         @keyframes glitch-1 {
           0%, 90%, 100% {
             opacity: 0;
             transform: translate(0);
           }
           91%, 93% {
             opacity: 0.8;
             transform: translate(-2px, -2px);
           }
           92% {
             opacity: 0.8;
             transform: translate(2px, 2px);
           }
         }

         @keyframes glitch-2 {
           0%, 90%, 100% {
             opacity: 0;
             transform: translate(0);
           }
           91%, 93% {
             opacity: 0.6;
             transform: translate(2px, 2px);
           }
           92% {
             opacity: 0.6;
             transform: translate(-2px, -2px);
           }
         }

         .typing-cursor {
           opacity: 1;
           animation: blink 0.8s infinite;
           color: #f06000;
         }

         @keyframes blink {
           0%, 50% {
             opacity: 1;
           }
           51%, 100% {
             opacity: 0;
           }
         }

         .hero-subtitle {
           animation: fade-in-up 1s ease 0.7s both;
         }

         @keyframes fade-in-up {
           from {
             opacity: 0;
             transform: translateY(30px);
           }
           to {
             opacity: 1;
             transform: translateY(0);
           }
         }

         .code-bracket {
           color: #11abb0;
           font-family: 'Courier New', monospace;
           font-weight: 700;
           font-size: 1.3em;
           margin: 0 0.2rem;
         }

         .highlight-text {
           color: #f06000;
           font-weight: 700;
           position: relative;
           display: inline-block;
           text-shadow: 0 0 10px rgba(240, 96, 0, 0.5);
         }

         .highlight-text::after {
           content: '';
           position: absolute;
           bottom: -5px;
           left: 0;
           width: 100%;
           height: 2px;
           background: linear-gradient(90deg, #f06000, #11abb0);
           animation: expand-line 1s ease 1.2s both;
         }

         @keyframes expand-line {
           from {
             width: 0%;
           }
           to {
             width: 100%;
           }
         }

         /* ========== TECH CTA BUTTON ========== */
         .hero-cta {
           display: inline-flex;
           align-items: center;
           gap: 0.8rem;
           margin-top: 2rem;
           padding: 1.2rem 2.5rem;
           background: transparent;
           color: #f06000 !important;
           border: 2px solid #f06000;
           border-radius: 0;
           font-weight: 700;
           font-size: 1rem;
           text-transform: uppercase;
           letter-spacing: 2px;
           font-family: 'Courier New', monospace;
           transition: all 0.3s ease;
           position: relative;
           overflow: hidden;
           animation: fade-in-up 1s ease 1.2s both;
         }

         .hero-cta::before {
           content: '';
           position: absolute;
           top: 0;
           left: -100%;
           width: 100%;
           height: 100%;
           background: #f06000;
           transition: left 0.3s ease;
           z-index: -1;
         }

         .hero-cta:hover::before {
           left: 0;
         }

         .hero-cta:hover {
           color: #000000 !important;
           box-shadow: 0 0 20px rgba(240, 96, 0, 0.6), inset 0 0 20px rgba(240, 96, 0, 0.2);
           transform: translateX(5px);
         }

         .cta-text {
           position: relative;
           z-index: 1;
         }

         .cta-arrow {
           position: relative;
           z-index: 1;
           font-size: 1.5rem;
           transition: transform 0.3s ease;
         }

         .hero-cta:hover .cta-arrow {
           transform: translateX(5px);
         }

         /* ========== SCROLL DOWN ANIMATION ========== */
         .s-hero__scroll {
           animation: fade-in 1s ease 2s both;
         }

         .s-hero__scroll-link .scroll-arrow {
           animation: bounce-arrow 2s ease-in-out infinite;
           background: rgba(240, 96, 0, 0.2);
           border: 1px solid rgba(240, 96, 0, 0.5);
         }

         @keyframes bounce-arrow {
           0%, 100% {
             transform: translateY(0);
           }
           50% {
             transform: translateY(10px);
           }
         }

         @keyframes fade-in {
           from {
             opacity: 0;
           }
           to {
             opacity: 1;
           }
         }

         /* ========== DARK MODE SUPPORT ========== */
         body.dark-mode .s-hero__bg {
           background: linear-gradient(135deg, #000000 0%, #0a0a0a 100%) !important;
         }

         body.dark-mode .scan-line {
           box-shadow: 0 0 30px rgba(240, 96, 0, 1);
         }

         body.dark-mode .code-snippet {
           background: rgba(17, 171, 176, 0.15);
           border-color: rgba(17, 171, 176, 0.4);
         }

         /* ========== RESPONSIVE ========== */
         @media screen and (max-width: 1024px) {
           .s-hero__content h1 {
             font-size: 6rem !important;
           }

           .s-hero__content h3 {
             font-size: 1.8rem !important;
           }
         }

         @media screen and (max-width: 900px) {
           .code-snippet {
             font-size: 12px;
             padding: 6px 10px;
           }

           .hexagon {
             width: 60px;
             height: 35px;
           }

           .hexagon::before,
           .hexagon::after {
             border-left-width: 30px;
             border-right-width: 30px;
           }

           .bracket {
             width: 40px;
             height: 40px;
           }

           .terminal-prefix {
             font-size: 1rem;
           }

           .code-bracket {
             font-size: 1.1em;
           }

           .s-hero__content h1 {
             font-size: 5rem !important;
           }

           .s-hero__content h3 {
             font-size: 1.6rem !important;
           }

           .circuit-lines {
             opacity: 0.2;
           }
         }

         @media screen and (max-width: 768px) {
           .s-hero__content {
             padding-top: 20vh !important;
           }

           .s-hero__content h1 {
             font-size: 4rem !important;
           }

           .s-hero__content h3 {
             font-size: 1.4rem !important;
           }

           .terminal-prefix {
             font-size: 0.9rem;
             margin-bottom: 1rem;
           }

           .hero-cta {
             margin-top: 1.5rem;
           }
         }

         @media screen and (max-width: 600px) {
           .code-rain {
             display: none;
           }

           .hex-pattern {
             opacity: 0.5;
           }

           .code-snippet {
             display: none;
           }

           .hero-cta {
             padding: 1rem 2rem;
             font-size: 0.9rem;
             letter-spacing: 1px;
           }

           .terminal-prefix {
             font-size: 0.85rem;
           }

           .bracket {
             width: 30px;
             height: 30px;
           }

           .s-hero__content h1 {
             font-size: 3rem !important;
             margin-bottom: 1rem !important;
           }

           .s-hero__content h3 {
             font-size: 1.2rem !important;
           }

           .code-bracket {
             font-size: 1em;
             margin: 0 0.1rem;
           }

           .highlight-text::after {
             height: 1px;
           }
         }

         @media screen and (max-width: 480px) {
           .s-hero__content h1 {
             font-size: 2.5rem !important;
           }

           .s-hero__content h3 {
             font-size: 1.1rem !important;
           }

           .hero-cta {
             padding: 0.9rem 1.5rem;
             font-size: 0.8rem;
             gap: 0.5rem;
           }

           .cta-arrow {
             font-size: 1.2rem;
           }

           .terminal-prefix {
             font-size: 0.75rem;
           }

           .s-hero__scroll-link {
             font-size: 0.9rem;
           }
         }
       `}</style>
    </div>
  );
};

export default Header;

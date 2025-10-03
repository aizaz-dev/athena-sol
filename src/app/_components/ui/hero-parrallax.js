"use client";
import React, { useState } from "react";
import {
  motion,
  useInView,
} from "framer-motion";
import "./hero-parralax.scss";

const HeroParallax = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [ripples, setRipples] = useState([]);

  // Handle ripple effect for primary button
  const handleRippleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ripple = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now()
    };
    
    setRipples(prev => [...prev, ripple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id));
    }, 600);
  };

  // Animation variants for motion typography
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const headlineVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const subheadingVariants = {
    hidden: { 
      opacity: 0,
      y: 30
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 1.2
      }
    }
  };

  const buttonVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      scale: 0.8 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 1.8
      }
    }
  };

  return (
    <div ref={ref} className="athena-hero-section">
      {/* Floating Particles Background */}
      <div className="floating-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`}></div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Motion Typography Headline */}
        <div className="headline-container">
          <motion.h1 
            className="hero-headline"
            variants={headlineVariants}
          >
            <motion.span 
              className="headline-line"
              variants={headlineVariants}
            >
              INNOVATE.
            </motion.span>
            <motion.span 
              className="headline-line"
              variants={headlineVariants}
            >
              INTEGRATE.
            </motion.span>
            <motion.span 
              className="headline-line accent-line"
              variants={headlineVariants}
            >
              INSPIRE.
            </motion.span>
            <motion.span 
              className="headline-line"
              variants={headlineVariants}
            >
              TRANSFORMING
            </motion.span>
            <motion.span 
              className="headline-line"
              variants={headlineVariants}
            >
              YOUR DIGITAL
            </motion.span>
            <motion.span 
              className="headline-line"
              variants={headlineVariants}
            >
              FUTURE.
            </motion.span>
          </motion.h1>
        </div>

        {/* Subheading */}
        <motion.p 
          className="hero-subheading"
          variants={subheadingVariants}
        >
          We architect elite digital solutions, from intelligent web platforms to transformative AI, engineered for tomorrow&apos;s business landscape.
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div 
          className="cta-container"
          variants={buttonVariants}
        >
          <motion.button 
            className="cta-primary"
            onClick={handleRippleClick}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(139, 69, 19, 0.3)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Schedule a Consultation</span>
            {ripples.map(ripple => (
              <span
                key={ripple.id}
                className="ripple"
                style={{
                  left: ripple.x,
                  top: ripple.y,
                }}
              />
            ))}
          </motion.button>

          <motion.a 
            href="/portfolio"
            className="cta-secondary"
            whileHover={{ 
              scale: 1.05,
              borderColor: "#8B4513"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Explore Our Portfolio</span>
            <motion.svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none"
              className="arrow-icon"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <path 
                d="M5 12H19M19 12L12 5M19 12L12 19" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Glow Effects */}
      <div className="glow-effects">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>
    </div>
  );
};

export default HeroParallax;

import React, { useEffect, useRef, useState } from "react";
import "./OurServices.css";
import Footer from "../footer/Footer";
import Header from "../header/Header";

const serviceSections = [
  {
    title: "Comprehensive Interior Solutions Tailored to Your Vision",
    text: `At Raj Furnitures, we offer end-to-end interior execution services that transform spaces into functional works of art. Our expertise spans across residential, commercial, and hospitality sectors.`,
  },
  {
    title: "Custom Furniture Manufacturing",
    subsections: [
      {
        subtitle: "Residential Furniture",
        items: [
          "Modular & Traditional Kitchens",
          "Wardrobes & Walk-in Closets",
          "Bedroom Sets & Bed Designs",
          "Living Room Furniture",
          "Dining Tables & Chairs",
          "Study Tables & Storage Solutions",
          "TV Units & Entertainment Centers",
          "Pooja Units & Temple Designs",
        ],
      },
      {
        subtitle: "Commercial Furniture",
        items: [
          "Office Workstations & Cabins",
          "Reception Desks & Counters",
          "Conference Room Furniture",
          "Retail Display Units",
          "Cafeteria & Pantry Solutions",
          "Storage & Filing Systems",
        ],
      },
      {
        subtitle: "Hospitality Furniture",
        items: [
          "Hotel Room Furniture",
          "Lobby & Reception Areas",
          "Restaurant & Bar Furniture",
          "Banquet Hall Interiors",
          "Spa & Wellness Furniture",
        ],
      },
    ],
  },
  {
    title: "Complete Interior Execution",
    items: [
      "Wall Paneling – Custom treatments with wood, veneer, laminates, and decorative finishes.",
      "False Ceiling & Ceiling Work – Gypsum, wooden, POP, and modern ceiling designs.",
      "Doors & Jamb Lines – Premium quality installations in veneer, laminate, or lacquer.",
      "Flooring Solutions – Wooden, laminate, and other timber-based flooring options.",
      "Custom Cabinetry – Tailored storage solutions for all kinds of spaces.",
    ],
  },
  {
    title: "Turnkey Projects",
    items: [
      "Design coordination with architects and designers",
      "Material procurement and quality checks",
      "Project scheduling and timeline management",
      "Complete execution including carpentry and allied work",
      "Installation, finishing, and final handover with warranty",
    ],
  },
  {
    title: "Project Management Consultancy (PMC)",
    items: [
      "Technical guidance and material recommendations",
      "Vendor coordination and quality control",
      "Timeline management and progress tracking",
      "Budget optimization and supervision",
    ],
  },
  {
    title: "Specialized Carpentry Services",
    items: [
      "Custom woodwork and joinery",
      "Wood carving and decorative elements",
      "Timber frame construction",
      "Furniture repair and restoration",
      "Wood polishing and finishing",
    ],
  },
];

const ctaButtons = [
  "Get Free Quote",
  "Schedule Consultation",
  "View Our Work",
  "Download Portfolio",
  "Call Us Now",
  "Start Your Project",
  "Partner With Us",
  "Request Site Visit",
];

const seoKeywords = [
  "Custom furniture Pune",
  "Interior designers furniture manufacturer Pune",
  "Turnkey interior projects Mumbai",
  "Commercial furniture manufacturer",
  "Modular kitchen Pune",
  "Wardrobe manufacturers Pune",
  "Interior PMC services",
  "Carpentry services Pune",
  "Hotel furniture manufacturer India",
  "Residential interior execution",
  "Custom woodwork Pune",
];

const OurServices = () => {
  const sectionsRef = useRef([]);
  const ctaRef = useRef(null);
  const seoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-section");
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach((el) => el && observer.observe(el));
    if (ctaRef.current) observer.observe(ctaRef.current);
    if (seoRef.current) observer.observe(seoRef.current);

    return () => {
      sectionsRef.current.forEach((el) => el && observer.unobserve(el));
      if (ctaRef.current) observer.unobserve(ctaRef.current);
      if (seoRef.current) observer.unobserve(seoRef.current);
    };
  }, []);

  return (
    <>
      <Header />
      <div className="our-services">
        {/* Animated Background Elements */}
        <div className="animated-waves">
          <div className="wave wave-1"></div>
          <div className="wave wave-2"></div>
          <div className="wave wave-3"></div>
        </div>
        
        <div className="geometric-shapes">
          <div className="shape shape-triangle"></div>
          <div className="shape shape-circle"></div>
          <div className="shape shape-square"></div>
          <div className="shape shape-hexagon"></div>
        </div>
        
        <div className="particles-container">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        
        <div className="animated-grid"></div>
        <div className="pulse-glow"></div>

        <div className="services-head">
          <h1 className="services-title">
            SERVICES <br /> AND <br /> EXPERTISE
          </h1>
          <p className="services-subtitle">
            Transforming spaces with craftsmanship, precision, and design excellence.
          </p>
        </div>

        {/* Rest of your content remains the same */}
        {serviceSections.map((section, index) => (
          <div
            key={index}
            className="service-section"
            ref={(el) => (sectionsRef.current[index] = el)}
          >
            <h2 className="service-section-title">{section.title}</h2>
            {section.text && <p className="service-section-text">{section.text}</p>}
            {section.subsections && (
              <div className="service-subsections">
                {section.subsections.map((sub, subIndex) => (
                  <div key={subIndex} className="service-subsection">
                    <h3 className="service-subtitle">{sub.subtitle}</h3>
                    <ul>
                      {sub.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {section.items && (
              <ul className="service-list">
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div className="seo-section service-section" ref={seoRef}>
          <div className="seo-content">
            <h3 className="seo-title">Our Expertise Areas</h3>
            <p className="seo-description">
              Raj Furnitures specializes in delivering premium furniture and interior solutions across multiple domains and locations.
            </p>
            <div className="seo-keywords-grid">
              {seoKeywords.map((keyword, index) => (
                <div key={index} className="seo-keyword-tag">
                  {keyword}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cta-section service-section" ref={ctaRef}>
          <div className="cta-content">
            <h3 className="cta-title">Ready to Transform Your Space?</h3>
            <p className="cta-description">
              Let's discuss how we can bring your vision to life with our exceptional craftsmanship and comprehensive services.
            </p>
            <div className="cta-buttons-grid">
              {ctaButtons.map((cta, index) => (
                <button key={index} className="cta-button">
                  {cta}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-container">
          <div className="contact-title">
            <h1>Leave your details — our specialist will contact you</h1>
          </div>
          <div className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="tel" placeholder="Phone Number" />
            <input type="email" placeholder="Email Address" />
            <button className="submit-btn">Get a Callback</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OurServices;

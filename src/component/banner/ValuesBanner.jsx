import React from "react";
import "./ValuesBanner.css";

const features = [
  {
    title: "Generational Mastery",
    description:
      "Four to five generations of woodworking excellence bring unmatched expertise, understanding of materials, techniques, and craftsmanship to every project.",
  },
  {
    title: "End-to-End Solutions",
    description:
      "From a single piece of furniture to complete turnkey interiors, we handle it all — no need to coordinate with multiple vendors.",
  },
  {
    title: "Material Excellence",
    description:
      "We work with premium materials — veneer, laminate, PU Duco paint, glass, fabrics, metals, and stones. Your choice, our craftsmanship.",
  },
  {
    title: "State-of-the-Art Workshop",
    description:
      "Equipped with CNC machines, edge banding, and spray booths ensuring precision, consistency, and perfect finishing.",
  },
  {
    title: "Skilled Craftsmen",
    description:
      "Our team of master carpenters and artisans have honed their craft over years — every detail reflects their dedication.",
  },
  {
    title: "On-Time, Every Time",
    description:
      "Our efficient project management ensures timely completion without compromising on quality.",
  },
  {
    title: "Transparent & Realistic Pricing",
    description:
      "No hidden charges, no surprises — our pricing reflects the real value of quality workmanship.",
  },
  {
    title: "Pan India Services",
    description:
      "Based in Pune with experience across India, we deliver consistent quality wherever you are.",
  },
  {
    title: "Trusted by Professionals",
    description:
      "Architects and interior designers trust us for reliability, expertise, and flawless execution.",
  },
  {
    title: "Complete Accountability",
    description:
      "From concept to completion, we take ownership of quality, timelines, and delivery.",
  },
];

const ValuesBanner = () => {
  return (
    <section className="values-banner">
      <div className="values-header">
        <h3 className="values-subtitle">WHY CHOOSE US</h3>
        <h1 className="values-title">RAJ FURNITURES</h1>
        <p className="values-desc">
          Your trusted partner in creating exceptional spaces.
        </p>
      </div>

      <div className="values-content">
        <div className="values-right">
          {features.map((item, index) => (
            <div key={index} className="value-item">
              <div className="value-number">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <h4 className="value-heading">{item.title}</h4>
                <p className="value-text">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesBanner;
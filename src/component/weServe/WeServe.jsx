import React from "react";
import "./WeServe.css";

const clientCategories = [
  {
    category: "Architects",
    description: "We collaborate with architects to execute furniture and interior elements as per their design vision. Our technical expertise and quality execution make us the preferred choice for bringing architectural concepts to life.",
    icon: "🏛️",
    features: ["Design Execution", "Technical Expertise", "Quality Craftsmanship"]
  },
  {
    category: "Interior Designers",
    description: "Interior designers trust us for our ability to translate their creative ideas into reality. Whether it's custom furniture or complete interior work, we ensure their design integrity is maintained.",
    icon: "🎨",
    features: ["Creative Translation", "Design Integrity", "Custom Solutions"]
  },
  {
    category: "Property Owners & Developers",
    description: "Homeowners, commercial property owners, and real estate developers choose us for our professionalism, quality workmanship, and turnkey project capabilities.",
    icon: "🏠",
    features: ["Professional Service", "Quality Workmanship", "Turnkey Projects"]
  },
  {
    category: "Hospitality & Commercial Clients",
    description: "Hotels, restaurants, offices, and retail spaces benefit from our experience in creating functional, durable, and aesthetically pleasing interiors that withstand heavy use.",
    icon: "🏨",
    features: ["Durable Solutions", "Functional Design", "Heavy-Use Capability"]
  }
];

const WhoWeServe = () => {
  return (
    <section className="who-we-serve">
      <div className="serve-header">
        <h3 className="serve-subtitle">WHO WE SERVE</h3>
        <h1 className="serve-title">Our Ideal Partners & Clients</h1>
        <p className="serve-tagline">
          Building lasting relationships through exceptional craftsmanship and reliable service
        </p>
      </div>

      <div className="serve-container">
        <div className="clients-grid">
          {clientCategories.map((client, index) => (
            <div className="client-card" key={index}>
              <div className="card-header">
                <div className="client-icon">{client.icon}</div>
                <h3 className="client-category">{client.category}</h3>
              </div>
              <p className="client-description">{client.description}</p>
              <div className="client-features">
                {client.features.map((feature, featureIndex) => (
                  <span key={featureIndex} className="feature-tag">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeServe;
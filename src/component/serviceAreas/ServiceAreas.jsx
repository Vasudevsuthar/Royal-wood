import React from "react";
import "./ServiceAreas.css";

const serviceAreas = [
  {
    city: "Pune",
    type: "Primary Market",
    description: "Our home base and primary service area where we have established strong relationships and delivered numerous successful projects.",
    projects: "200+ Projects Completed",
    icon: "📍"
  },
  {
    city: "Mumbai",
    type: "Primary Market", 
    description: "Major metropolitan area where we bring our expertise to commercial and residential projects across the city.",
    projects: "150+ Projects Completed",
    icon: "🏙️"
  },
  {
    city: "Pan India",
    type: "Extended Services",
    description: "We undertake projects across India, bringing our expertise and quality standards to clients nationwide.",
    projects: "50+ Cities Served",
    icon: "🗺️"
  }
];

const ServiceAreas = () => {
  return (
    <section className="service-areas">
      <div className="areas-header">
        <h3 className="areas-subtitle">SERVICE AREAS</h3>
        <h1 className="areas-title">Pune | Mumbai | Pan India</h1>
        <p className="areas-tagline">
          Bringing exceptional craftsmanship to clients across the nation
        </p>
      </div>

      <div className="areas-container">
        <div className="areas-grid">
          {serviceAreas.map((area, index) => (
            <div className="area-card" key={index}>
              <div className="card-icon">{area.icon}</div>
              <div className="card-content">
                <div className="area-header">
                  <h3 className="area-city">{area.city}</h3>
                  <span className="area-type">{area.type}</span>
                </div>
                <p className="area-description">{area.description}</p>
                <div className="area-stats">
                  <span className="projects-count">{area.projects}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="areas-footer">
          <div className="footer-content">
            <h3>Nationwide Excellence</h3>
            <p>
              Our efficient logistics and experienced teams ensure seamless execution 
              regardless of location. We maintain the same quality standards and 
              professional service whether working locally in Pune or anywhere across India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
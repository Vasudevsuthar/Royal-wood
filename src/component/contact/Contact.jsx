import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Header Section */}
        <div className="contact-header">
          <h3 className="contact-subtitle">CONTACT US</h3>
          <h1 className="contact-title">Let's Create Something Exceptional Together</h1>
          <p className="contact-intro">
            Whether you're planning a residential makeover, a commercial interior project, 
            or need a reliable PMC partner, Raj Furnitures is here to bring your vision to 
            life with craftsmanship that has stood the test of generations.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-card">
              <h3 className="info-title">Get a Free Consultation & Quote</h3>
              
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div className="contact-text">
                    <strong>Location</strong>
                    <p>Pune, Maharashtra</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div className="contact-text">
                    <strong>Phone</strong>
                    <p>+91 XXXXX XXXXX</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <div className="contact-text">
                    <strong>Email</strong>
                    <p>info@rajfurnitures.com</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <span className="contact-icon">🌐</span>
                  <div className="contact-text">
                    <strong>Service Areas</strong>
                    <p>Pune, Mumbai & All Over India</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="business-hours">
                <h4>Business Hours</h4>
                <div className="hours-list">
                  <div className="hour-item">
                    <span>Monday - Saturday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="hour-item">
                    <span>Sunday</span>
                    <span>By Appointment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
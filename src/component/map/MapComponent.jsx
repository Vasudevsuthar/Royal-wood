import React from "react";
import "./MapComponent.css";

const MapComponent = () => {
  return (
    <div className="map-container">
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d207.63878503079334!2d72.41000880346671!3d26.994437037554654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3940e8a438aec033%3A0x774b0e772062bb9b!2sAai%20Mata%20Temple%20Jaloda%20Jodhpur!5e1!3m2!1sen!2sin!4v1754495746888!5m2!1sen!2sin"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default MapComponent;

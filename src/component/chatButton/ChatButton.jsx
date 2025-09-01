import React, { useState } from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp, FaTwitter, FaLinkedin, FaShareAlt, FaTimes } from 'react-icons/fa';
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import "./ChatButton.css"; 

const ChatButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const socialLinks = [
    { icon: <FaFacebook />, url: "https://facebook.com/yourpage", color: "#4267B2", name: "Facebook" },
    { icon: <FaInstagram />, url: "https://instagram.com/yourprofile", color: "#E1306C", name: "Instagram" },
    { icon: <FaWhatsapp />, url: "https://wa.me/yournumber", color: "#25D366", name: "WhatsApp" },
    { icon: <FaLinkedin />, url: "https://linkedin.com/yourprofile", color: "#0077B5", name: "LinkedIn" }
  ];

return (
    <div className="chats-float-container">
      <div className={`chats-icons ${isExpanded ? 'expanded' : ''}`}>
        {socialLinks.map((social, index) => (
          <a 
            key={index}
            href={social.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="chats-icon"
            style={{ backgroundColor: social.color }}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        ))}
      </div>
      <button 
        onClick={() => setIsExpanded(!isExpanded)} 
        className="chats-toggle"
        aria-label={isExpanded ? 'Close social media' : 'Open social media'}
      >
        {isExpanded ? <FaTimes /> : <IoChatbubbleEllipsesSharp />}
      </button>
    </div>
  );
};

export default ChatButton;
import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import "./ProjectCard.css";

const ProjectCard = ({ image, title, subtitle }) => {
  return (
    <div className="image-card">
      <div
        className="card-background"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="card-overlay">
          <div className="card-content">
            <h2>{title}</h2>
            <IoIosArrowForward className="arrow-icon" />
          </div>
          <div className="card-subtitle">
            <p>{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

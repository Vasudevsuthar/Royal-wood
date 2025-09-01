import React, { useEffect, useRef } from "react";
import "./AboutUs.css";
import Video from "../video/Video";
import ValuesBanner from "../banner/ValuesBanner";
import Team from "../team/Team";
import Inquiry from "../inquiry/Inquiry";

const AboutUs = () => {
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (section1Ref.current) observer.observe(section1Ref.current);
    if (section2Ref.current) observer.observe(section2Ref.current);

    return () => {
      if (section1Ref.current) observer.unobserve(section1Ref.current);
      if (section2Ref.current) observer.unobserve(section2Ref.current);
    };
  }, []);

  return (
    <div>
      <div className="about-us-wrapper">
        <div className="about-us-container-1" ref={section1Ref}>
          <div className="about-us-left">
            <h1>
              ABOUT <br /> US
            </h1>
          </div>
          <div className="about-us-right">
            <p>
              We are the furniture studio TVOY TSEKH. <br />
              We work with bureaus, agencies, architects and designers,
              assemblers and private clients in the business and premium
              segments. <br />
              We are part of the Technoform group of companies. <br />
              <br />
              We produce furniture, joinery and interior items according to
              individual turnkey projects, satisfying even the most
              sophisticated customer with high quality products.
            </p>
          </div>
        </div>

        <div className="about-us-container-2" ref={section2Ref}>
          <div className="about-us-image">
            <img
              src="https://img.freepik.com/free-photo/chic-modern-luxury-aesthetics-style-living-room-blue-tone_53876-125839.jpg"
              alt="About Us"
            />
          </div>
          <div className="about-us-text">
            <p>
              Welcome to our studio. We specialize in creating premium furniture
              and interior solutions tailored to your unique vision. <br /> Our
              team collaborates with architects, designers, and individual
              clients to deliver top-tier results through turnkey projects.
            </p>
          </div>
        </div>
      </div>
      <Video />
      <ValuesBanner />
      <Team />
      <Inquiry />
    </div>
  );
};

export default AboutUs;

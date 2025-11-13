import React, { useEffect, useRef } from "react";
import "./AboutUs.css";
import Video from "../video/Video";
import ValuesBanner from "../banner/ValuesBanner";
import Team from "../team/Team";
import Inquiry from "../inquiry/Inquiry";
import WeServe from "../weServe/WeServe";
import ServiceAreas from "../serviceAreas/ServiceAreas";

const AboutUs = () => {
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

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

    [section1Ref, section2Ref, section3Ref].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      [section1Ref, section2Ref, section3Ref].forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  return (
    <div>
      <div className="about-us-wrapper">
        {/* Section 1 */}
        <div className="about-us-container-1" ref={section1Ref}>
          <div className="about-us-left">
            <h1>
              ABOUT <br /> US
            </h1>
          </div>
          <div className="about-us-right">
            <p>
              We are the furniture studio <b>Raj Furnitures</b>. <br />
              We work with architects, designers, and private clients in the
              business and premium segments. <br />
              We produce furniture, joinery and interior items according to
              individual turnkey projects, satisfying even the most
              sophisticated customer with high-quality products.
            </p>
          </div>
        </div>

        {/* Section 2 */}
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

        {/* Section 3: Raj Furnitures Story */}
        <div className="about-us-container-3" ref={section3Ref}>
          <div className="about-us-content">
            <h2>Raj Furnitures - A Legacy of Excellence</h2>
            <p>
              For over four to five generations, Raj Furnitures has been
              synonymous with exceptional craftsmanship and impeccable interior
              solutions. What began as a traditional carpentry workshop has
              evolved into a comprehensive interior execution company, carrying
              forward the time-honored values of quality, precision, and client
              satisfaction.
            </p>

            <h3>Our Heritage, Your Advantage</h3>
            <p>
              Rooted in Pune, we bring together the best of both worlds—
              traditional woodworking expertise passed down through generations
              and modern manufacturing capabilities equipped with state-of-the-art
              machinery and tools. Our team of specialized craftsmen doesn't
              just build furniture; they create lasting impressions that define
              spaces.
            </p>

            <h3>What Sets Us Apart</h3>
            <ul>
              <li>
                <b>Generational Expertise:</b> With decades of collective
                experience spanning multiple generations, we understand wood,
                materials, and craftsmanship like few others in the industry.
              </li>
              <li>
                <b>Master Craftsmen:</b> Our skilled artisans combine traditional
                techniques with contemporary design sensibilities to deliver
                flawless finishing and attention to detail.
              </li>
              <li>
                <b>Material Versatility:</b> From premium veneers and laminates
                to PU Duco paint finishes, glass, fabrics, metals, and stones—we
                work with every material to bring your vision to life.
              </li>
              <li>
                <b>Advanced Infrastructure:</b> Our workshop is equipped with
                precision machinery and modern tools that ensure consistency,
                quality, and efficiency in every project.
              </li>
              <li>
                <b>Professional Project Management:</b> Whether it's a turnkey
                project or PMC services, we handle everything from design
                coordination to final installation with seamless execution.
              </li>
              <li>
                <b>Transparent Pricing:</b> Our realistic and transparent pricing
                structure ensures you get the best value without hidden costs or
                surprises.
              </li>
              <li>
                <b>Timely Delivery:</b> We pride ourselves on completing projects
                before deadlines, ensuring your spaces are ready when you need
                them.
              </li>
            </ul>

            <h3>Our Service Reach</h3>
            <p>
              While we are based in Pune, our services extend across Mumbai and
              all over India. We've successfully executed projects of varying
              scales, earning the trust of architects, interior designers, and
              discerning property owners nationwide.
            </p>
          </div>
        </div>
      </div>
      <Video />
      <ValuesBanner />
      <Team />
      <WeServe />
      <ServiceAreas />
      <Inquiry />
    </div>
  );
};

export default AboutUs;

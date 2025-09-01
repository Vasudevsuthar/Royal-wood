import React from "react";
import Header from "../header/Header"; 
import Footer from "../footer/Footer"; 
import "./Projects.css"; 
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const cards = [
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Modern Sofa",
      subtitle: "Luxury 3-seater sofa with soft velvet fabric",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Dining Table",
      subtitle: "Elegant 6-seater wooden dining table with glass top",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
      title: "Office Chair",
      subtitle: "Ergonomic chair with adjustable height and lumbar support",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Wardrobe",
      subtitle: "Spacious 3-door wardrobe with sleek mirror finish",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Bed Frame",
      subtitle: "Queen-size bed with cushioned headboard and storage",
    },
    {
      image:
        "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800",
      title: "Bookshelf",
      subtitle: "5-tier open bookshelf made of solid oak wood",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Coffee Table",
      subtitle: "Round marble-top coffee table with golden base",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "TV Unit",
      subtitle: "Modern wooden TV cabinet with side storage",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      title: "Recliner Chair",
      subtitle: "Premium leather recliner for ultimate comfort",
    },
  ];

  return (
    <>
      <Header />
      <div className="projects-container">
        <div className="projects-section">
          <h2 className="projects-title">PROJECTS</h2>
          <div className="projects-content">
            <p>
              We strive to make high-quality not only the final product, but
              also the work process
            </p>
          </div>
        </div>
        <div className="card-grid">
          {cards.map((card, index) => (
            <ProjectCard
              key={index}
              image={card.image}
              title={card.title}
              subtitle={card.subtitle}
            />
          ))}
        </div>
        <div className="partners">
          <div className="partners-heading">
            <h1>Our</h1>
            <h1>Partners</h1>
          </div>
          <div className="partners-img">
            <img src="https://optim.tildacdn.com/tild6534-3864-4138-a235-326563343666/-/resize/320x/-/format/webp/6260035.png.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild3662-6132-4361-b238-613737646235/-/resize/320x/-/format/webp/peredelka_tv.jpg.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild3664-3932-4739-a230-626439303064/-/resize/320x/-/format/webp/073b140b4564a9126f54.png.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild3736-6538-4562-b235-663637376434/-/resize/320x/-/format/webp/512x512bb.jpg.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild3239-6333-4831-b866-333266653339/-/resize/320x/-/format/webp/2024-12-20_16_46_01-.png.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild3832-3332-4334-b530-643762623830/-/resize/320x/-/format/webp/16738594502012784688.jpg.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild6365-3865-4533-a637-623133653238/-/resize/320x/-/format/webp/2024-12-20_17_02_50-.png.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild6464-3535-4338-b536-353864346236/-/resize/320x/-/format/webp/expo-torg.jpg.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild6464-3535-4338-b536-353864346236/-/resize/320x/-/format/webp/expo-torg.jpg.webp" alt="" />
            <img src="https://optim.tildacdn.com/tild6464-3535-4338-b536-353864346236/-/resize/320x/-/format/webp/expo-torg.jpg.webp" alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Projects;

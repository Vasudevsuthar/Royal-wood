import React from "react";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import Inquiry from "../inquiry/Inquiry";
import "./Reviews.css";

const Reviews = () => {
  const videos = [
    {
      id: 1,
      name: "Anabei Modular Sofa Review",
      embedUrl: "https://www.youtube.com/embed/v0NZK_A9BNY",
    },
    {
      id: 2,
      name: "Article Furniture Home Series",
      embedUrl: "https://www.youtube.com/embed/idJgzkfXjck",
    },
    {
      id: 3,
      name: "TEMU Furniture Review — Multiple Items",
      embedUrl: "https://www.youtube.com/embed/XNUQiEq5Yb8",
    },
  ];

  return (
    <>
      <Header />
      <div className="reviews-component">
        <div className="reviews-heading">
          <h1>REVIEWS</h1>
          <p>
            Your furniture will be exactly the way you want it, and we will help
            you
          </p>
        </div>
        <div className="reviews-grid">
          {videos.map((video) => (
            <div key={video.id} className="review-video-card">
              <iframe
                src={video.embedUrl}
                title={video.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <p>{video.name}</p>
            </div>
          ))}
        </div>
      </div>
      <Inquiry />
      <Footer />
    </>
  );
};

export default Reviews;

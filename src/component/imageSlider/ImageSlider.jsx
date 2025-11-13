import { useState, useEffect } from 'react';
import './ImageSlider.css';

const ImageSlider = () => {
  const slides = [
    {
      image: 'https://www.lakdi.com/cdn/shop/articles/modern-interior-design.jpg?v=1710158076&width=900',
      title: 'Crafting Timeless Interiors with Generational Excellence',
      subTitle: 'Premium Custom Furniture & Complete Interior Solutions for Residential, Commercial & Hospitality Projects across Pune, Mumbai & Pan India'
    },
    {
      image: 'https://media.designcafe.com/wp-content/uploads/2022/07/15170350/luxury-home-design-on-budget.jpg',
      title: 'Crafting Timeless Interiors with Generational Excellence',
      subTitle: 'Premium Custom Furniture & Complete Interior Solutions for Residential, Commercial & Hospitality Projects across Pune, Mumbai & Pan India'
    },
    {
      image: 'https://www.rennovate.co.in/wp-content/uploads/2024/09/Renovate008-1.png',
      title: 'Crafting Timeless Interiors with Generational Excellence',
      subTitle: 'Premium Custom Furniture & Complete Interior Solutions for Residential, Commercial & Hospitality Projects across Pune, Mumbai & Pan India'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="slider-container">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
        >
          <div className="image-overlay" />
          <img 
            src={slide.image} 
            alt={`Slide ${index + 1}`} 
            className="slide-image"
          />
          <div className="slide-content">
            <h1>{slide.title}</h1>
            <p className="slide-subtitle">{slide.subTitle}</p>
            <button className="consultation-btn">Get Quote | View Portfolio</button>
          </div>
        </div>
      ))}
      
      <button className="slider-arrow prev" onClick={prevSlide}>
        &lt;
      </button>
      <button className="slider-arrow next" onClick={nextSlide}>
        &gt;
      </button>
      
      <div className="slider-dots">
        {slides.map((_, index) => (
          <span 
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;

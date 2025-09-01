import React, { useEffect, useRef } from "react";
import "./OurServices.css";
import Footer from "../footer/Footer";
import Header from "../header/Header";

const steps = [
  "SELECTION OF MATERIAL",
  "SELECTION OF FINISHING",
  "SELECTION OF FITTINGS",
  "DEVELOPMENT OF SKETCHES",
  "VISUALIZATION",
  "DESIGN DRAWINGS",
  "WORKING DOCUMENTATION",
  "PROJECT URGENCY",
];

const feature = [
  { id: 1, text: "APPLICATION FORM", side: "left" },
  { id: 2, text: "CONSULTATION", side: "right" },
  { id: 3, text: "SIGNING THE CONTRACT", side: "left" },
  { id: 4, text: "SPACE OPTIMIZATION", side: "right" },
  { id: 5, text: "COLOR CONSULTATION", side: "left" },
  { id: 6, text: "3D VISUALIZATION", side: "right" },
];

const OurServices = () => {
  const itemsRef = useRef([]);
  const titleRef = useRef(null);
  const contactTitleRef = useRef(null);
  const contactInputsRef = useRef([]);
  const contactButtonRef = useRef(null);

  const setItemRef = (el, index) => {
    if (el) itemsRef.current[index] = el;
  };

  const setContactInputRef = (el, index) => {
    if (el) contactInputsRef.current[index] = el;
  };

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px",
    };

    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = itemsRef.current.indexOf(entry.target);
          entry.target.style.setProperty("--item-index", index);
          entry.target.classList.add("animate-item");
          itemObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const titleObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-title");
          titleObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === contactTitleRef.current) {
            entry.target.classList.add("animate-contact-title");
          } else if (contactInputsRef.current.includes(entry.target)) {
            const index = contactInputsRef.current.indexOf(entry.target);
            entry.target.style.setProperty("--input-index", index);
            entry.target.classList.add("animate-contact-input");
          } else if (entry.target === contactButtonRef.current) {
            entry.target.classList.add("animate-contact-button");
          }
          contactObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    itemsRef.current.forEach((item) => {
      if (item) itemObserver.observe(item);
    });

    if (titleRef.current) {
      titleObserver.observe(titleRef.current);
    }

    if (contactTitleRef.current) {
      contactObserver.observe(contactTitleRef.current);
    }

    contactInputsRef.current.forEach((input) => {
      if (input) contactObserver.observe(input);
    });

    if (contactButtonRef.current) {
      contactObserver.observe(contactButtonRef.current);
    }

    return () => {
      itemsRef.current.forEach((item) => {
        if (item) itemObserver.unobserve(item);
      });

      if (titleRef.current) {
        titleObserver.unobserve(titleRef.current);
      }

      if (contactTitleRef.current) {
        contactObserver.unobserve(contactTitleRef.current);
      }

      contactInputsRef.current.forEach((input) => {
        if (input) contactObserver.unobserve(input);
      });

      if (contactButtonRef.current) {
        contactObserver.unobserve(contactButtonRef.current);
      }
    };
  }, []);

  return (
    <>
    <Header />
    <div className="our-services">
      <div className="services-component">
        <div className="services-head">
          <h1 className="services-title">
            SERVICES <br />
            AND <br />
            PRICES
          </h1>
          <p className="services-subtitle">
            The cost is formed depending on the project, and is influenced by
            the following factors:
          </p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-box">
              <span className="step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="step-text">{step}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <section className="timeline-section">
          <div className="pymt-title" ref={titleRef}>
            <h1>
              {"STAGES OF WORK".split(" ").map((word, wordIndex) => (
                <React.Fragment key={wordIndex}>
                  <span className="title-word">
                    {word.split("").map((char, charIndex) => (
                      <span
                        key={charIndex}
                        style={{ "--char-index": charIndex }}
                        className="title-char"
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  {wordIndex < "STAGES OF WORK".split(" ").length - 1 && " "}
                </React.Fragment>
              ))}
            </h1>
          </div>
          <div className="timeline-container">
            {feature.map((featureItem, index) => (
              <div
                key={index}
                className={`timeline-item ${featureItem.side}`}
                ref={(el) => setItemRef(el, index)}
              >
                <div className="timeline-content">
                  {featureItem.text.split(" ").map((word, wordIndex) => (
                    <React.Fragment key={wordIndex}>
                      <span className="word">
                        {word.split("").map((char, charIndex) => (
                          <span
                            key={charIndex}
                            style={{ "--char-index": charIndex }}
                            className="char"
                          >
                            {char}
                          </span>
                        ))}
                      </span>
                      {wordIndex < featureItem.text.split(" ").length - 1 &&
                        " "}
                    </React.Fragment>
                  ))}
                </div>
                <div className="timeline-circle">{featureItem.id}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="contact-container">
        <div className="contact-title" ref={contactTitleRef}>
          <h1 className="contact-title-text">
            {"Leave your details, our specialist will contact you"
              .split(" ")
              .map((word, wordIndex, wordsArray) => (
                <React.Fragment key={wordIndex}>
                  <span className="contact-word">
                    {word.split("").map((char, charIndex) => (
                      <span
                        key={charIndex}
                        style={{ "--char-index": charIndex }}
                        className="contact-char"
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  {wordIndex < wordsArray.length - 1 && (
                    <span className="contact-space"> </span>
                  )}
                </React.Fragment>
              ))}
          </h1>
        </div>
        <div className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            className="contact-input"
            ref={(el) => setContactInputRef(el, 0)}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="contact-input"
            ref={(el) => setContactInputRef(el, 1)}
          />
          <input
            type="email"
            placeholder="Email Address"
            className="contact-input"
            ref={(el) => setContactInputRef(el, 2)}
          />
          <button className="submit-btn" ref={contactButtonRef}>
            Get a Callback
          </button>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default OurServices;

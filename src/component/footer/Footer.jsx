import React from "react";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-left">
        <p>© 2025 Your Workshop</p>
        <p className="privacy">PRIVACY POLICY</p>
        <p>
          LLC "PKT", OGRN 1085050005424, INN 5050072497, KPP 505001001, OKPO 86708091
        </p>
        <p>
          Legal address: 141140, Moscow region, Shchyolkovsky district, Sverdlovsky settlement,
          Centralnaya street, building 1, building 9
        </p>
        <p>
          current account 4070281040140001632 in the Central Branch of V I B BANK (PJSC), Moscow
        </p>
        <p>
          account 30101810145250000411 BIC 044525411
        </p>
      </div>

      <div className="footer-right">
        <button className="scroll-top-btn" onClick={scrollToTop}>
          To the top ↑
        </button>
      </div>
    </footer>
  );
};

export default Footer;

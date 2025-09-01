import React, { useState } from "react";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import "./Design.css";
import DesignCard from "./DesignCard";
import Inquiry from "../inquiry/Inquiry";

const Design = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (category, index) => {
    setCurrentCategory(category);
    setCurrentIndex(index);
    setModalOpen(true);
    document.body.style.overflow = "hidden"; 
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = "auto"; 
  };

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % currentCategory.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + currentCategory.length) % currentCategory.length
    );
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalOpen) return;

      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, currentCategory, currentIndex]);

  const profiles = [
    {
      id: "01",
      title: "Universal",
      subtitle:
        "Universal design for any interior style: from classic and art deco to pop art and minimalism",
    },
    {
      id: "02",
      title: "Aesthetic",
      subtitle:
        "The configuration and size of the aluminum profiles provide a balance between structural strength and visual lightness",
    },
    {
      id: "03",
      title: "Ergonomic",
      subtitle:
        "Ergonomic profile handle: vertical or horizontal, for swing doors or drawers",
    },
  ];

  const basicAnodizing = [
    {
      img: "https://optim.tildacdn.com/tild6232-3332-4631-b230-356431663133/-/format/webp/IDS-M-AN.jpg.webp",
      title: "IDS-M-AN",
    },
  ];

  const uniformPainting = [
    {
      img: "https://optim.tildacdn.com/tild3865-6261-4864-b933-343739336638/-/format/webp/IDS-M-PC01.jpg.webp",
      title: "IDS-M-PC01",
    },
    {
      img: "https://static.tildacdn.com/tild6439-6566-4435-b832-626562386530/IDS-M-PC02.jpg",
      title: "IDS-M-PC02",
    },
    {
      img: "https://optim.tildacdn.com/tild3630-3763-4730-b865-333539373361/-/format/webp/IDS-M-PC03.jpg.webp",
      title: "IDS-M-PC03",
    },
    {
      img: "https://optim.tildacdn.com/tild6635-6665-4564-b861-396562336161/-/format/webp/IDS-M-PC04.jpg.webp",
      title: "IDS-M-PC04",
    },
    {
      img: "https://static.tildacdn.com/tild6337-6133-4336-a136-656235353566/IDS-M-PC05.jpg",
      title: "IDS-M-PC05",
    },
    {
      img: "https://optim.tildacdn.com/tild3361-6532-4030-b839-643865626433/-/format/webp/IDS-M-PC06.jpg.webp",
      title: "IDS-M-PC06",
    },
    {
      img: "https://optim.tildacdn.com/tild3331-3161-4438-b961-326463616438/-/format/webp/IDS-M-PC07.jpg.webp",
      title: "IDS-M-PC07",
    },
  ];

  const complexPainting = [
    {
      img: "https://optim.tildacdn.com/tild6338-6666-4434-b939-346162363835/-/format/webp/IDS-M-EC01.jpg.webp",
      title: "IDS-M-EC01",
    },
    {
      img: "https://optim.tildacdn.com/tild3038-6137-4536-b464-363533653361/-/format/webp/IDS-M-EC02.jpg.webp",
      title: "IDS-M-EC02",
    },
    {
      img: "https://optim.tildacdn.com/tild3933-6639-4566-a365-316164306139/-/format/webp/IDS-M-EC03.jpg.webp",
      title: "IDS-M-EC03",
    },
  ];

  const metal = [
    {
      img: "https://static.tildacdn.com/tild3136-3265-4631-a561-353661663766/IDS-M-MT01.jpg",
      title: "IDS-M-MT01",
    },
    {
      img: "https://optim.tildacdn.com/tild3763-3131-4630-b930-613035316531/-/format/webp/IDS-M-MT02.jpg.webp",
      title: "IDS-M-MT02",
    },
    {
      img: "https://optim.tildacdn.com/tild6137-3234-4462-b764-343334323831/-/format/webp/IDS-M-MT03.jpg.webp",
      title: "IDS-M-MT03",
    },
  ];

  const stopsolGlass = [
    {
      img: "https://static.tildacdn.com/tild3136-6563-4464-b765-346166663032/111.png",
      title: "WITHOUT COLOUR",
    },
    {
      img: "https://optim.tildacdn.com/tild6263-6339-4961-b034-356664313437/-/format/webp/photo.png.webp",
      title: "BRONZE",
    },
    {
      img: "https://optim.tildacdn.com/tild3338-6262-4636-a539-653731626264/-/resize/774x/-/format/webp/photo.png.webp",
      title: "GREPHITE",
    },
  ];

  const satinateGlass = [
    {
      img: "https://optim.tildacdn.com/tild3234-3930-4632-b031-663039323461/-/format/webp/photo.png.webp",
      title: "WITHOUT COLOUR",
    },
    {
      img: "https://optim.tildacdn.com/tild6461-3136-4532-b332-393065656132/-/format/webp/photo.png.webp",
      title: "BRONZE",
    },
    {
      img: "https://optim.tildacdn.com/tild3662-6639-4965-b161-623634303938/-/resize/774x/-/format/webp/photo.png.webp",
      title: "GREPHITE",
    },
  ];

  const roughedGlass = [
    {
      img: "https://optim.tildacdn.com/tild6238-3734-4165-b139-353835396462/-/resize/774x/-/format/webp/_.png.webp",
      title: "COLOURLESS/GLOSSY",
    },
    {
      img: "https://optim.tildacdn.com/tild3130-3538-4364-b464-376662393263/-/resize/774x/-/format/webp/photo.png.webp",
      title: "NON-COLOUR/GLOSSY",
    },
    {
      img: "https://optim.tildacdn.com/tild6364-3166-4134-b831-363561646234/-/resize/774x/-/format/webp/photo.png.webp",
      title: "BRONZE",
    },
    {
      img: "https://optim.tildacdn.com/tild3866-3538-4065-b366-333361396236/-/resize/774x/-/format/webp/photo.png.webp",
      title: "GREPHITE",
    },
  ];

  const reflectorGlass = [
    {
      img: "https://optim.tildacdn.com/tild3434-3837-4133-a334-333637323363/-/resize/774x/-/format/webp/photo.png.webp",
      title: "bRONZE",
    },
    {
      img: "https://optim.tildacdn.com/tild6234-3161-4364-b630-306462363437/-/resize/774x/-/format/webp/photo.png.webp",
      title: "GREPHITE",
    },
  ];

  const leatherPotal = [
    {
      img: "https://optim.tildacdn.com/tild3733-6334-4935-a439-613832393332/-/resize/580x/-/format/webp/IDS-D-L01.jpg.webp",
      title: "IDS-D-L01",
    },
    {
      img: "https://optim.tildacdn.com/tild6364-3265-4031-b634-633834633039/-/resize/580x/-/format/webp/-23.jpg.webp",
      title: "IDS-D-L02",
    },
  ];

  const veneer = [
    {
      img: "https://optim.tildacdn.com/tild3138-6337-4339-a139-363938326632/-/format/webp/IDS-D-DV01.jpg.webp",
      title: "IDS-D-DV01",
    },
    {
      img: "https://optim.tildacdn.com/tild3132-6664-4766-b530-666237623532/-/format/webp/IDS-D-DV02.jpg.webp",
      title: "IDS-D-DV02",
    },
    {
      img: "https://optim.tildacdn.com/tild6166-3539-4134-a163-633437643964/-/format/webp/IDS-D-DV03.jpg.webp",
      title: "IDS-D-DV03",
    },
    {
      img: "https://optim.tildacdn.com/tild6638-3261-4934-a665-386433323635/-/format/webp/IDS-D-DV04.jpg.webp",
      title: "IDS-D-DV04",
    },
    {
      img: "https://optim.tildacdn.com/tild3133-3362-4635-a465-613564393835/-/format/webp/IDS-D-DV05.jpg.webp",
      title: "IDS-D-DV05",
    },
    {
      img: "https://optim.tildacdn.com/tild6134-3638-4666-b163-643839616565/-/format/webp/IDS-D-DV06.jpg.webp",
      title: "IDS-D-DV06",
    },
  ];

  const porcelainGranite = [
    {
      img: "https://optim.tildacdn.com/tild3839-6361-4931-b039-636661356265/-/format/webp/IDS-D-C04.jpg.webp",
      title: "IDS-D-C04",
    },
    {
      img: "https://optim.tildacdn.com/tild6639-3661-4463-b839-613333613862/-/format/webp/IDS-D-C06.jpg.webp",
      title: "IDS-D-C06",
    },
    {
      img: "https://optim.tildacdn.com/tild3735-6634-4763-b539-633139623533/-/format/webp/IDS-D-C02.jpg.webp",
      title: "IDS-D-C02",
    },
    {
      img: "https://static.tildacdn.com/tild3335-3236-4830-b139-303464323734/IDS-D-C03.jpg",
      title: "IDS-D-C03",
    },
    {
      img: "https://optim.tildacdn.com/tild3335-3236-4830-b139-303464323734/-/resize/580x/-/format/webp/IDS-D-C03.jpg.webp",
      title: "IDS-D-C05",
    },
    {
      img: "https://optim.tildacdn.com/tild3562-3965-4664-a166-363534616131/-/format/webp/IDS-D-C13.jpg.webp",
      title: "IDS-D-C13",
    },
  ];

  return (
    <>
      <Header />
      <div className="design-component">
        <div className="part-1">
          <h1 className="p1-heading">
            INSIDE <br /> DESIGN <br /> SYSTEM
          </h1>
          <p className="p1-prg">
            A unique system of facades made of metal profiles, created by
            architects for architects and designers
          </p>
        </div>
        <div className="part-2">
          <div className="p2-img">
            <div>
              <img
                src="https://sc04.alicdn.com/kf/Hcadfbd98252e42269def0394508083e6o.jpg"
                alt=""
              />
            </div>
            <div className="p2-txt">
              <h2 className="p2-heading">Base</h2>
              <p className="p2-prg">
                The BASE profile is used to create facade frames
              </p>
            </div>
          </div>
          <div className="p2-img">
            <div>
              <img
                src="https://5.imimg.com/data5/SELLER/Default/2024/12/477257405/IH/WT/CX/236288953/black-aluminum-45mm-kitchen-profile-for-frame-500x500.jpeg"
                alt=""
              />
            </div>
            <div className="p2-txt">
              <h2 className="p2-heading">Metal</h2>
              <p className="p2-prg">
                The METAL profile is used to create handles. The profile has no
                decorative filling. This is a minimalist alternative to the
                DECOR profile.
              </p>
            </div>
          </div>
          <div className="p2-img">
            <div>
              <img
                src="https://clexa.in/upload/productimages/87/CLAP-12%20Black%20Ceramic.jpg"
                alt=""
              />
            </div>
            <div className="p2-txt">
              <h2 className="p2-heading">Decor</h2>
              <p className="p2-prg">
                The DECOR profile allows you to integrate various decors into
                the handle: MDF in veneer and enamel, porcelain stoneware,
                leather, gold leaf, stone veneer and many other materials that
                are used in the interior. You can learn more about the
                collection on our website
              </p>
            </div>
          </div>
        </div>
        <div className="part-3">
          <div className="p3-headig">
            <h1>INSIDE DESIGN SYSTEM PROFILES</h1>
          </div>

          <div className="p3-profile">
            {profiles.map((item) => (
              <div key={item.id} className="p3-card">
                <span className="p3-number">{item.id}</span>
                <h2 className="p3-title">{item.title}</h2>
                <p className="p3-subtitle">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="part-4">
          <div>
            <h1 className="p4-headig">PROFILE COATINGS</h1>
          </div>
          <div className="coatings">
            <div className="basic-anodizing">
              <h2 className="coat-heading">BASIC ANODIZING</h2>
              <div className="coating-grid">
                {basicAnodizing.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(basicAnodizing, index)}
                  />
                ))}
              </div>
            </div>
            <div className="uniform-painting">
              <h2 className="coat-heading">UNIFORM PAINTING</h2>
              <div className="coating-grid">
                {uniformPainting.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(uniformPainting, index)}
                  />
                ))}
              </div>
            </div>
            <div className="complex-painting">
              <h2 className="coat-heading">COMPLEX PAINTING</h2>
              <div className="coating-grid">
                {complexPainting.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(complexPainting, index)}
                  />
                ))}
              </div>
            </div>
            <div className="metal">
              <h2 className="coat-heading">METAL</h2>
              <div className="coating-grid">
                {metal.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(metal, index)}
                  />
                ))}
              </div>
            </div>
            <div>
              <h1 className="p4-headig">GLASS FOR FACADES</h1>
            </div>
            <div className="stopsol-glass">
              <h2 className="coat-heading">STOPSOL GLASS</h2>
              <div className="coating-grid">
                {stopsolGlass.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(stopsolGlass, index)}
                  />
                ))}
              </div>
            </div>
            <div className="satinate-glass">
              <h2 className="coat-heading">SATINATE GLASS (satin side out) </h2>
              <div className="coating-grid">
                {satinateGlass.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(satinateGlass, index)}
                  />
                ))}
              </div>
            </div>
            <div className="roughed-glass">
              <h2 className="coat-heading">ROUGHED GLASS</h2>
              <div className="coating-grid">
                {roughedGlass.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(roughedGlass, index)}
                  />
                ))}
              </div>
            </div>
            <div className="reflector-glass">
              <h2 className="coat-heading">REFLECTOR GLASS</h2>
              <div className="coating-grid">
                {reflectorGlass.map((item, index) => (
                  <DesignCard
                    key={item.title}
                    img={item.img}
                    title={item.title}
                    onClick={() => openModal(reflectorGlass, index)}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="part-4">
            <div>
              <h1 className="p4-headig">DECOR PROFILE FILLINGS</h1>
              <div className="leather-potal">
                <h2 className="coat-heading">LEATHER AND POTAL</h2>
                <div className="coating-grid">
                  {leatherPotal.map((item, index) => (
                    <DesignCard
                      key={item.title}
                      img={item.img}
                      title={item.title}
                      onClick={() => openModal(leatherPotal, index)}
                    />
                  ))}
                </div>
              </div>
              <div className="veneer">
                <h2 className="coat-heading">VENEER</h2>
                <div className="coating-grid">
                  {veneer.map((item, index) => (
                    <DesignCard
                      key={item.title}
                      img={item.img}
                      title={item.title}
                      onClick={() => openModal(veneer, index)}
                    />
                  ))}
                </div>
              </div>
              <div className="porcelain-granite">
                <h2 className="coat-heading">PORCELAIN GRANITE</h2>
                <div className="coating-grid">
                  {porcelainGranite.map((item, index) => (
                    <DesignCard
                      key={item.title}
                      img={item.img}
                      title={item.title}
                      onClick={() => openModal(porcelainGranite, index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && currentCategory && (
        <div className="modal-backdrop" onClick={handleBackdropClick}>
          <div className="modal-content">
            <button className="modal-close" onClick={closeModal}>
              &times;
            </button>
            <div className="modal-image-container">
              <img
                src={currentCategory[currentIndex].img}
                alt={currentCategory[currentIndex].title}
                className="modal-image"
              />
            </div>
            <div className="modal-title">
              {currentCategory[currentIndex].title}
            </div>
            <div className="modal-navigation">
              <button
                className="nav-button prev-button"
                onClick={prevImage}
                aria-label="Previous image"
              >
                &#8249;
              </button>
              <span className="image-counter">
                {currentIndex + 1} / {currentCategory.length}
              </span>
              <button
                className="nav-button next-button"
                onClick={nextImage}
                aria-label="Next image"
              >
                &#8250;
              </button>
            </div>
          </div>
        </div>
      )}
      <Inquiry />
      <Footer />
    </>
  );
};

export default Design;

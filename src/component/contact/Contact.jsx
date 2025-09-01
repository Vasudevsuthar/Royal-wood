import React from "react";
import { FaTwitter } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";

import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h1 className="contact-heading">CONTACTS</h1>
        <p className="contact-phone">+7 964 596-78-61</p>

        <p className="contact-info">
          To calculate the order — <a href="mailto:zakaz@tvoytseh.ru">zakaz@tvoytseh.ru</a><br />
          For questions about cooperation and advertising — <a href="mailto:info@tvoytseh.ru">info@tvoytseh.ru</a><br />
          Office address: Moscow, Spartakovskaya st., 25/28, building 1<br />
          Production address: Moscow region, Losino-Petrovsky town, Sverdlovsky settlement, Tsentralnaya st., building 1, building 9
        </p>

        <div className="contact-icons">
          <a href="#"><span className="icon-bg"><FaTwitter /></span></a>
          <a href="#"><span className="icon-bg"><IoLogoWhatsapp /></span></a>
          <a href="#"><span className="icon-bg"><FaTelegram /></span></a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

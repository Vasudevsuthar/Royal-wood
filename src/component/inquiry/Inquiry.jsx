import React from 'react';
import "../about/AboutUs.css";

const Inquiry = () => {
  return (
    <div>
      <div className="contact-container1">
        <h2 className="contact-title">
          Any questions? <br />
          Leave your details, our specialist will contact you
        </h2>

        <form className="contact-form">
          <input type="text" placeholder="your name" />
          <input type="tel" placeholder="+91 (9999) 999-999" />
          <input type="email" placeholder="Your email" />
          <button type="submit">SEND</button>
        </form>
      </div>
    </div>
  )
}

export default Inquiry;

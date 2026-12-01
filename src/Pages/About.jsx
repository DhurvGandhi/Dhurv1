import React from 'react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About Us</h2>
        <p className="about-text">
          We are a team of passionate developers and designers dedicated to
          delivering high-quality products. Our mission is to create
          exceptional digital experiences that help our clients grow.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>To deliver value through innovation and quality.</p>
          </div>
          <div className="about-card">
            <h3>Our Vision</h3>
            <p>To become a leader in digital solutions worldwide.</p>
          </div>
          <div className="about-card">
            <h3>Our Values</h3>
            <p>Integrity, creativity, and customer satisfaction.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

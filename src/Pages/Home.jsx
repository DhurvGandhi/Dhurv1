import React from 'react';
import './Home.css'; // optional if you want separate styles

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-container">
        <h1 className="home-title">Welcome to Our Website</h1>
        <p className="home-subtitle">
          We build modern, fast, and reliable solutions for your business.
        </p>
        <button className="home-btn" onClick={() => alert('Get Started!')}>
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Home;

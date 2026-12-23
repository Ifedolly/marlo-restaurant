import React from 'react';
import { restaurantInfo } from '../../data/restaurantInfo';
import '../../styles/hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label={`Welcome to ${restaurantInfo.name}`}>
      <div
        className="hero-bg"
        aria-hidden="true"
        data-aos="fade-in"
        data-aos-duration="1300"
        data-aos-anchor="#home"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-container">
        <div className="hero-content">
          <h1
            className="hero-headline"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="100"
            data-aos-anchor="#home"
          >
            For the dinners that turn into{' '}
            <em className="hero-headline-italic">longer evenings.</em>
          </h1>

          <p
            className="hero-supporting"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="250"
            data-aos-anchor="#home"
          >
            Come for a meal. Make an evening of it.
          </p>

          <div
            className="hero-actions"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="400"
            data-aos-anchor="#home"
          >
            <a href="#reservation" className="hero-btn-primary">
              <span>RESERVE A TABLE</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

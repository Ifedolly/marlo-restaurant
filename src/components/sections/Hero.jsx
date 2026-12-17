import React from 'react';
import { restaurantInfo } from '../../data/restaurantInfo';
import '../../styles/hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label={`Welcome to ${restaurantInfo.name}`}>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-headline">
            For the dinners that turn into{' '}
            <em className="hero-headline-italic">longer evenings.</em>
          </h1>

          <p className="hero-supporting">
            Come for a meal. Make an evening of it.
          </p>

          <div className="hero-actions">
            <a href="#reservation" className="hero-btn-primary">
              <span>RESERVE A TABLE</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

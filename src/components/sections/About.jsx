import React from 'react';
import '../../styles/about.css';

export default function About() {
  return (
    <section id="about" className="about-section" aria-label="About Tony's">
      <div className="about-container">
        <div className="about-grid">
          {/* Narrative Column */}
          <div className="about-content">
            <p className="about-lead-text" data-aos="fade-up" data-aos-duration="1150">
              Some things never go out of style: a beautifully prepared meal, a welcoming table and the pleasure of good company. At Marlo's, we draw inspiration from these enduring traditions, bringing a thoughtful approach to food and hospitality into a setting that feels both familiar and refreshingly contemporary.
            </p>
          </div>

          {/* Ambiance Photography Column */}
          <div className="about-media" data-aos="fade-in" data-aos-duration="1250" data-aos-delay="150">
            <img
              src="/images/ab1.jpg"
              alt="Tony's dining ambiance and interior seating"
              className="about-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import '../../styles/meet-the-chef.css';

export default function MeetTheChef() {
  return (
    <section id="chef" className="chef-section" aria-label="Meet the Chef">
      <div className="chef-container">
        <div className="chef-grid">
          {/* Editorial / Narrative Column */}
          <div className="chef-content">
            <span
              className="chef-eyebrow"
              data-aos="fade-up"
              data-aos-duration="1050"
            >
              Culinary Vision
            </span>
            <h2
              className="chef-title"
              data-aos="fade-up"
              data-aos-duration="1150"
              data-aos-delay="100"
            >
              Meet the Chef
            </h2>
            
            {/* Chef Narrative Area (Ready for user copy) */}
            <div
              className="chef-bio"
              data-aos="fade-up"
              data-aos-duration="1150"
              data-aos-delay="200"
            >
              <p className="chef-lead">
                Guided by seasonal intuition, precision technique, and an uncompromising respect for local provenance.
              </p>
              <p className="chef-description">
                Our kitchen approaches every plate as an invitation to slow down and savor. From sourcing wild coastal catch to hand-selecting morning harvest ingredients, each menu reflects a devotion to craft, understated elegance, and memorable dining.
              </p>
            </div>

            {/* Chef Philosophy Highlight */}
            <blockquote
              className="chef-quote"
              data-aos="fade-up"
              data-aos-duration="1150"
              data-aos-delay="300"
            >
              <span className="chef-quote-mark">&ldquo;</span>
              <p>Great cooking isn&rsquo;t about complexity; it&rsquo;s about honoring the ingredient and the moment shared around the table.</p>
              <cite className="chef-signature">&mdash; Executive Chef</cite>
            </blockquote>
          </div>

          {/* Photography Column */}
          <div
            className="chef-media"
            data-aos="fade-in"
            data-aos-duration="1250"
            data-aos-delay="150"
          >
            <img
              src="/images/ch3.jpg"
              alt="Culinary craftsmanship and dining atmosphere"
              className="chef-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

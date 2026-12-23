import React from 'react';
import { menuItems } from '../../data/menuData';
import '../../styles/signature-dishes.css';

// Selection of exactly three curated standout dishes
const signatureIds = [
  'salmon',
  'prime-ribeye',
  'truffle-tagliolini',
];

export default function SignatureDishes() {
  const featuredDishes = menuItems.filter((item) =>
    signatureIds.includes(item.id)
  );

  return (
    <section id="menu" className="signature-section" aria-label="Signature Dishes">
      <div className="signature-container">
        {/* Section Header */}
        <div className="signature-header">
          <span
            className="signature-eyebrow"
            data-aos="fade-up"
            data-aos-duration="1050"
          >
            Curated Selections
          </span>
          <h2
            className="signature-title"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="100"
          >
            Signature Dishes
          </h2>
          <p
            className="signature-subtitle"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="200"
          >
            A showcase of time-honored preparations, homegrown ingredients, and seasonal inspiration.
          </p>
        </div>

        {/* Dishes Grid — 3 Standout Dishes */}
        <div className="signature-grid">
          {featuredDishes.map((dish, index) => (
            <article
              key={dish.id}
              className="signature-card"
              data-aos="fade-up"
              data-aos-duration="1150"
              data-aos-delay={index * 150}
            >
              <div className="signature-card-header">
                <h3 className="signature-dish-name">{dish.name}</h3>
                <span className="signature-dish-price">{dish.price}</span>
              </div>
              <p className="signature-dish-desc">{dish.description}</p>
              {dish.dietary && dish.dietary.length > 0 && (
                <div className="signature-dish-tags">
                  {dish.dietary.map((tag) => (
                    <span key={tag} className="signature-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom CTA linking to Full Menu PDF */}
        <div
          className="signature-footer"
          data-aos="fade-up"
          data-aos-duration="1150"
          data-aos-delay="200"
        >
          <a
            href="/menu/marlos-full-menu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="signature-cta-btn"
          >
            Explore the Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}

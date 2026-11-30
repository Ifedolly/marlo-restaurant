import React from 'react';
import '../../styles/guest-stories.css';

// Sample guest story structure ready for the user's authentic testimonials
const initialStories = [
  {
    id: 1,
    quote:
      'From the coastal sunset views to the exquisite handmade pasta, dining at Marlo’s feels like discovering an intimate sanctuary.',
    guest: 'Elena R.',
    occasion: 'Anniversary Dinner',
  },
  {
    id: 2,
    quote:
      'The balance of understated luxury, remarkable wine pairings, and warm hospitality made our evening truly unforgettable.',
    guest: 'Marcus V.',
    occasion: 'Private Celebration',
  },
  {
    id: 3,
    quote:
      'Every course showed genuine artistry. The dry-aged ribeye and chocolate lava cake were perfection in every sense.',
    guest: 'Sophia & David',
    occasion: 'Weekend Dining',
  },
];

export default function GuestStories() {
  return (
    <section id="stories" className="stories-section" aria-label="Guest Stories">
      <div className="stories-container">
        {/* Header */}
        <div className="stories-header">
          <span className="stories-eyebrow">Shared Moments</span>
          <h2 className="stories-title">Guest Stories</h2>
          <p className="stories-subtitle">
            Reflections and memorable evenings experienced around our table.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="stories-grid">
          {initialStories.map((story) => (
            <article key={story.id} className="story-card">
              <span className="story-quote-symbol">&ldquo;</span>
              <p className="story-quote-text">{story.quote}</p>
              <footer className="story-meta">
                <cite className="story-guest">{story.guest}</cite>
                <span className="story-occasion">{story.occasion}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

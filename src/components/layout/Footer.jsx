import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Calendar, Clock, Users } from 'lucide-react';
import { restaurantInfo } from '../../data/restaurantInfo';
import '../../styles/footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2 Guests',
    requests: '',
  });

  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (formError) setFormError('');
  };

  const handleReservationSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.date || !formData.time) {
      setFormError('Please provide your name, phone number, preferred date, and time.');
      return;
    }

    const message = [
      `Hello ${restaurantInfo.name}, I would like to reserve a table:`,
      '',
      `• Name: ${formData.name.trim()}`,
      `• Guests: ${formData.guests}`,
      `• Date: ${formData.date}`,
      `• Time: ${formData.time}`,
      `• Phone: ${formData.phone.trim()}`,
      `• Email: ${formData.email.trim() || 'Not provided'}`,
      `• Additional Requests: ${formData.requests.trim() || 'None'}`,
    ].join('\n');

    const whatsAppUrl = `https://wa.me/${restaurantInfo.contact.whatsAppNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Signature Dishes', href: '#menu' },
    { label: 'Meet the Chef', href: '#chef' },
    { label: 'Guest Stories', href: '#stories' },
    { label: 'Reserve', href: '#reservation' },
  ];

  const defaultWhatsAppUrl = `https://wa.me/${restaurantInfo.contact.whatsAppNumber}?text=${encodeURIComponent(
    restaurantInfo.reservation.defaultWhatsAppMessage
  )}`;

  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        {/* ==================================================================
            1. Reserve a Table Section
            ================================================================== */}
        <section id="reservation" className="footer-reservation-section" aria-label="Reserve a Table">
          <div className="footer-reservation-header">
            <span className="footer-reservation-eyebrow">Table Inquiries</span>
            <h3 className="footer-reservation-title">Reserve a Table</h3>
            <p className="footer-reservation-subtitle">
              Plan your dining experience with us. Submit your details to open a pre-formatted reservation request directly with our concierge team via WhatsApp.
            </p>
          </div>

          <form className="footer-reservation-form" onSubmit={handleReservationSubmit} noValidate>
            {formError && <div className="reservation-error">{formError}</div>}

            <div className="reservation-form-grid">
              {/* Guest Name */}
              <div className="reservation-field">
                <label htmlFor="res-name">Your Name *</label>
                <input
                  type="text"
                  id="res-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Christopher Smith"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="reservation-field">
                <label htmlFor="res-email">Email Address</label>
                <input
                  type="email"
                  id="res-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. c.smith@example.com"
                />
              </div>

              {/* Phone Number */}
              <div className="reservation-field">
                <label htmlFor="res-phone">Phone Number *</label>
                <input
                  type="tel"
                  id="res-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +1 (310) 555-0192"
                  required
                />
              </div>

              {/* Preferred Date */}
              <div className="reservation-field">
                <label htmlFor="res-date">Preferred Date *</label>
                <input
                  type="date"
                  id="res-date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Preferred Time */}
              <div className="reservation-field">
                <label htmlFor="res-time">Preferred Time *</label>
                <input
                  type="time"
                  id="res-time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Number of Guests */}
              <div className="reservation-field">
                <label htmlFor="res-guests">Number of Guests</label>
                <select
                  id="res-guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5 Guests">5 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                  <option value="7–8 Guests">7–8 Guests</option>
                  <option value="9+ Guests (Private Dining)">9+ Guests (Private Dining)</option>
                </select>
              </div>

              {/* Additional Requests */}
              <div className="reservation-field reservation-field-full">
                <label htmlFor="res-requests">Special Occasion or Dietary Requests (Optional)</label>
                <input
                  type="text"
                  id="res-requests"
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="e.g. Window seating preferred, celebrating an anniversary"
                />
              </div>
            </div>

            <div className="reservation-submit-wrapper">
              <button type="submit" className="reservation-submit-btn">
                <MessageCircle size={18} />
                <span>Request via WhatsApp</span>
              </button>
              <p className="reservation-notice">
                No prepayment required &bull; Direct confirmation with our host
              </p>
            </div>
          </form>
        </section>

        {/* ==================================================================
            2. Main Footer Directory & Details
            ================================================================== */}
        <div className="footer-grid">
          {/* Column 1: Brand & Heritage */}
          <div className="footer-brand">
            <span className="footer-brand-title">{restaurantInfo.name}</span>
            <span className="footer-brand-tagline">{restaurantInfo.tagline}</span>
            <p className="footer-brand-description">
              Fine dining inspired by enduring traditions, bringing a thoughtful approach to food and hospitality.
            </p>
            <div className="footer-social-list">
              {restaurantInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="footer-social-link"
                  aria-label={social.name}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Location */}
          <div>
            <h4 className="footer-heading">Location & Contact</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{restaurantInfo.address.full}</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                <a
                  href={`tel:${restaurantInfo.contact.phone}`}
                  className="footer-contact-link"
                >
                  {restaurantInfo.contact.phoneDisplay}
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                <a
                  href={`mailto:${restaurantInfo.contact.email}`}
                  className="footer-contact-link"
                >
                  {restaurantInfo.contact.email}
                </a>
              </li>
              <li className="footer-contact-item" style={{ marginTop: 'var(--space-2xs)' }}>
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold-light)' }}
                >
                  <MessageCircle size={14} />
                  <span>Direct WhatsApp Chat</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Operating Hours */}
          <div>
            <h4 className="footer-heading">Hours</h4>
            <ul className="footer-hours-list">
              {restaurantInfo.hours.map((schedule, idx) => (
                <li key={idx} className="footer-hours-item">
                  <strong>{schedule.days}</strong>
                  <span>{schedule.lunch} &bull; {schedule.dinner}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Disclaimer */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {restaurantInfo.name}. All rights reserved.
          </p>
          <p className="footer-disclaimer">
            Malibu, California &bull; Pacific Coast Highway
          </p>
        </div>
      </div>
    </footer>
  );
}

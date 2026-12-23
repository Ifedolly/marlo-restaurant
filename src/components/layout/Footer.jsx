import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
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
      setFormError('Please provide your name, phone, date, and time.');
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
      `• Requests: ${formData.requests.trim() || 'None'}`,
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
        <div className="footer-grid">
          {/* ==============================================================
              Column 1: Integrated Reservation Form (Replaces Brand Column)
              ============================================================== */}
          <div
            id="reservation"
            className="footer-reservation-col"
            data-aos="fade-up"
            data-aos-duration="1150"
          >
            <h4 className="footer-heading">Reserve a Table</h4>
            <p className="footer-res-note">
              Inquire directly with our host via WhatsApp.
            </p>

            <form
              className="footer-res-form"
              onSubmit={handleReservationSubmit}
              noValidate
            >
              {formError && <div className="footer-res-error">{formError}</div>}

              <div className="footer-res-grid">
                {/* Name */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-name">Name *</label>
                  <input
                    type="text"
                    id="foot-res-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-phone">Phone *</label>
                  <input
                    type="tel"
                    id="foot-res-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    required
                  />
                </div>

                {/* Email */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-email">Email</label>
                  <input
                    type="email"
                    id="foot-res-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                  />
                </div>

                {/* Number of Guests */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-guests">Guests</label>
                  <select
                    id="foot-res-guests"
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
                    <option value="9+ Guests (Private)">9+ Guests (Private)</option>
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-date">Date *</label>
                  <input
                    type="date"
                    id="foot-res-date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Preferred Time */}
                <div className="footer-res-field">
                  <label htmlFor="foot-res-time">Time *</label>
                  <input
                    type="time"
                    id="foot-res-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Requests */}
                <div className="footer-res-field footer-res-field-full">
                  <label htmlFor="foot-res-requests">Requests (Optional)</label>
                  <input
                    type="text"
                    id="foot-res-requests"
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    placeholder="e.g. Window table, anniversary"
                  />
                </div>
              </div>

              <div className="footer-res-actions">
                <button type="submit" className="footer-res-btn">
                  <MessageCircle size={15} />
                  <span>Request via WhatsApp</span>
                </button>
                <span className="footer-res-caption">
                  Direct confirmation with our host
                </span>
              </div>
            </form>
          </div>

          {/* ==============================================================
              Column 2: Navigation Links
              ============================================================== */}
          <div
            className="footer-nav-col"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="100"
          >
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

          {/* ==============================================================
              Column 3: Location & Contact
              ============================================================== */}
          <div
            className="footer-contact-col"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="200"
          >
            <h4 className="footer-heading">Location & Contact</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={15} style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{restaurantInfo.address.full}</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={15} style={{ flexShrink: 0, marginTop: '3px' }} />
                <a
                  href={`tel:${restaurantInfo.contact.phone}`}
                  className="footer-contact-link"
                >
                  {restaurantInfo.contact.phoneDisplay}
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={15} style={{ flexShrink: 0, marginTop: '3px' }} />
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

          {/* ==============================================================
              Column 4: Operating Hours
              ============================================================== */}
          <div
            className="footer-hours-col"
            data-aos="fade-up"
            data-aos-duration="1150"
            data-aos-delay="300"
          >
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
        <div
          className="footer-bottom"
          data-aos="fade-up"
          data-aos-duration="1100"
          data-aos-offset="0"
        >
          <p>
            &copy; {currentYear} {restaurantInfo.name}. All rights reserved.
          </p>
          <p className="footer-disclaimer">
            Malibu, California &bull; Pacific Coast Highway
          </p>
        </div>

        <p
          className="footer-portfolio-disclaimer"
          data-aos="fade-in"
          data-aos-duration="1100"
          data-aos-delay="150"
          data-aos-offset="0"
        >
          All images and content in this project are used for educational and portfolio demonstration purposes. All respective rights belong to their original owners.
        </p>
      </div>
    </footer>
  );
}

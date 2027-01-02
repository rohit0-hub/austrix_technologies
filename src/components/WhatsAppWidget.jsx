import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X, Calculator, Mail, ArrowUpRight } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919970070314?text=Hi%20Austrix%20Innovations%2C%20I%20would%20like%20to%20discuss%20a%20software%20project.';

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="wa-widget">
      {open && (
        <div className="wa-popover" role="dialog" aria-label="Quick contact options">
          <div className="wa-popover-head">
            <div>
              <div className="wa-popover-title">Talk to Austrix Engineering</div>
              <div className="wa-popover-sub">
                <span className="wa-online-dot" /> Replies within 24h · India &amp; Global
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact"
              className="wa-close-btn"
            >
              <X size={16} />
            </button>
          </div>

          <div className="wa-options">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-option wa-option-primary"
              onClick={() => setOpen(false)}
            >
              <MessageCircle size={18} />
              <div style={{ flex: 1 }}>
                <strong>Chat on WhatsApp</strong>
                <span>+91 9970070314 · Quick Q&amp;A</span>
              </div>
              <ArrowUpRight size={15} />
            </a>

            <Link
              to="/contact"
              className="wa-option"
              onClick={() => setOpen(false)}
            >
              <Calculator size={18} />
              <div style={{ flex: 1 }}>
                <strong>Request Project Quote</strong>
                <span>Scope, NDA &amp; milestone estimate</span>
              </div>
              <ArrowUpRight size={15} />
            </Link>

            <a
              href="mailto:info@austrixinnovations.com"
              className="wa-option"
              onClick={() => setOpen(false)}
            >
              <Mail size={18} />
              <div style={{ flex: 1 }}>
                <strong>Email Direct</strong>
                <span>info@austrixinnovations.com</span>
              </div>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="wa-fab"
        aria-label={open ? 'Close quick contact menu' : 'Open WhatsApp and quick contact menu'}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span className="wa-fab-label">{open ? 'Close' : 'Start a Chat'}</span>
      </button>
    </div>
  );
};

export default WhatsAppWidget;

// Switch2Kart — Footer

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cols">
          <div className="footer-brand">
            <div className="logo-mark">switch<span className="amp" style={{ color: "var(--gold)" }}>2</span>kart</div>
            <p>A curated multi-category marketplace built on quality, trust, and craft. Premium products, vetted partners, no compromises.</p>
            <div className="newsletter">
              <input type="email" placeholder="Your email address" />
              <button>Subscribe</button>
            </div>
            <div className="row gap-4 mt-4" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--paper-3)" }}>
              <span>Instagram</span>
              <span>·</span>
              <span>YouTube</span>
              <span>·</span>
              <span>Pinterest</span>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a>Men's Wear</a></li>
              <li><a>Kids' Wear</a></li>
              <li><a>Fragrance</a></li>
              <li><a>New Arrivals</a></li>
              <li><a>The Sale</a></li>
              <li><a>Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h4>Service</h4>
            <ul>
              <li><a>Track Order</a></li>
              <li><a>Shipping</a></li>
              <li><a>Returns & Refunds</a></li>
              <li><a>Size Guide</a></li>
              <li><a>Care Guide</a></li>
              <li><a>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>About</h4>
            <ul>
              <li><a>Our Story</a></li>
              <li><a>Sustainability</a></li>
              <li><a>The Journal</a></li>
              <li><a>Press</a></li>
              <li><a>Careers</a></li>
            </ul>
          </div>
          <div>
            <h4>Sell With Us</h4>
            <ul>
              <li><a>Become a Partner</a></li>
              <li><a>Seller Login</a></li>
              <li><a>Partner Standards</a></li>
              <li><a>Logistics</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Switch2Kart Global LLP · Bangalore, India</span>
          <span>Privacy · Terms · Cookies · GST 29AAACS0000A1Z5</span>
        </div>
      </div>
    </footer>
  );
};

window.Footer = Footer;

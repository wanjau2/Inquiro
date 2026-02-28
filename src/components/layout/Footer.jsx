import { Link } from 'react-router-dom';
import { 
  Twitter, 
  Facebook, 
  Linkedin, 
  Instagram, 
  Youtube,
  Mail
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-text">Inquiro</span>
              <span className="footer-logo-tagline">Africa's Investigative Lens</span>
            </Link>
            <p className="footer-description">
              Delivering rigorous, fact-checked investigative journalism 
              that holds power accountable across the African continent.
            </p>
            <div className="footer-social">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/category/politics">Politics</Link></li>
              <li><Link to="/category/business-economy">Business & Economy</Link></li>
              <li><Link to="/category/education-youth">Education & Youth</Link></li>
              <li><Link to="/category/health">Health</Link></li>
              <li><Link to="/category/technology">Technology</Link></li>
              <li><Link to="/category/environment">Environment</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/advertise">Advertise</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-column">
            <h4 className="footer-heading">Legal</h4>
            <ul className="footer-links">
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/ethics">Ethics Policy</Link></li>
              <li><Link to="/corrections">Corrections</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-column footer-newsletter">
            <h4 className="footer-heading">Stay Informed</h4>
            <p className="footer-newsletter-text">
              Get our weekly digest of Africa's most important stories.
            </p>
            <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <div className="footer-input-wrapper">
                <Mail size={18} className="footer-input-icon" />
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="footer-input"
                />
              </div>
              <button type="submit" className="btn btn-secondary">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Inquiro. All rights reserved.
          </p>
          <p className="footer-tagline">
            Journalism that matters. Truth that endures.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

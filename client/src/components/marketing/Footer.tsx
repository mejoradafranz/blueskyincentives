import { Link } from "react-router-dom";
import logoIcon from "../../assets/logo-icon.png";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logoIcon} alt="" className="footer__logo" />
          <div>
            <div className="footer__name">Blue Sky Incentives</div>
            <div className="footer__tagline">
              Generate more leads, close more sales, and bring customers back.
            </div>
          </div>
        </div>

        <nav className="footer__links">
          <Link to="/about">About</Link>
          <Link to="/programs">Programs</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </nav>

        <div className="footer__copy">
          © {new Date().getFullYear()} Blue Sky Incentives. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';

interface FooterProps {
  full?: boolean;
}

function Footer({ full = false }: FooterProps) {
  if (!full) {
    return (
      <footer>
        <div className="footer-bottom">
          <p>&copy; 2026 AI Recruitment System.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <div className="footer-container">
        <div>
          <h2>AI Recruiter</h2>
          <p>Revolutionizing the hiring process with cutting-edge artificial intelligence.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Legal</h3>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 AI Recruitment System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

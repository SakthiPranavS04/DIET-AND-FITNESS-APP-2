import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>💪 Fitness and Wellness Portal</h3>
          <p>Your centralized fitness management solution</p>
        </div>
        <div className="footer-info">
          <p>&copy; {currentYear} Fitness and Wellness Portal. All rights reserved.</p>
          <p>Built with React.js | MERN Stack</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

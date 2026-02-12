import "./footer.css";

function Footer() {
  return (
    <footer className="footer-minimal">
      <div className="footer-content">
        <p>
          © {new Date().getFullYear()} <span>Sufiyan Waseem</span>. All rights reserved.
        </p>

        <p className="tech">
          Built with React.js & Node.js
        </p>

        <a href="#hero" className="back-to-top">
          ↑ Back to Top
        </a>
      </div>
    </footer>
  );
}

export default Footer;

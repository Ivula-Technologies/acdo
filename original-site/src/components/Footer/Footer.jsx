import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h3 className="footer-title">ACDO West Kenya</h3>
            <p className="footer-text">
              Building resilience of grassroot communities through participatory approaches on sustainable livelihoods
              and climate resilience.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" aria-label="Facebook" className="footer-social-link">
                {/* Facebook Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://twitter.com" aria-label="Twitter" className="footer-social-link">
                {/* Twitter Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="footer-social-link">
                {/* Instagram Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">Focus Areas</h3>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Climate Adaptation</a></li>
              <li><a href="#" className="footer-link">Health Promotion</a></li>
              <li><a href="#" className="footer-link">Economic Empowerment</a></li>
              <li><a href="#" className="footer-link">Smart Agriculture</a></li>
              <li><a href="#" className="footer-link">Education</a></li>
              <li><a href="#" className="footer-link">Mental Health</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-list">
              <li><a href="#about" className="footer-link">About Us</a></li>
              <li><a href="#team" className="footer-link">Our Team</a></li>
              <li><a href="#focus-areas" className="footer-link">Focus Areas</a></li>
              <li><a href="#donate" className="footer-link">Donate</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3 className="footer-title">Contact</h3>
            <address className="footer-address">
              <p>P. O. Box 19281 - 40100</p>
              <p>Kisumu, Kenya</p>
              <p>Tel: +254 740 413 218</p>
              <p>Email: acdowestkenya@gmail.com</p>
              <p>Website: www.acdo-ke.org</p>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-powered">Powered by Ivula Technologies</p>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Adventist Community Development Organization - West Kenya. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;

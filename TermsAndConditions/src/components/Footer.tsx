import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="frt-footer py-5 mt-auto">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-5">
            <div className="frt-brand d-flex align-items-center gap-2 mb-3">
              <span className="frt-brand-icon">⚡</span>
              <span className="frt-brand-name">Formula Reaction Time</span>
            </div>
            <p className="frt-footer-tagline mb-0">
              Train like a champion. React like a driver.
            </p>
          </div>

          <div className="col-6 col-md-3 offset-md-1">
            <h6 className="frt-footer-heading mb-3">App</h6>
            <ul className="list-unstyled frt-footer-links">
              <li><Link to="/" className="frt-footer-link">Home</Link></li>
              <li>
                <a
                  href="https://apps.apple.com"
                  className="frt-footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  App Store
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com"
                  className="frt-footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Play
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h6 className="frt-footer-heading mb-3">Legal</h6>
            <ul className="list-unstyled frt-footer-links">
              <li><Link to="/terms" className="frt-footer-link">Terms &amp; Conditions</Link></li>
              <li>
                <a href="mailto:oronlabs@gmail.com" className="frt-footer-link">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="frt-footer-divider my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <p className="mb-0 frt-footer-copy">
            &copy; {year} Oron Labs. All rights reserved.
          </p>
          <p className="mb-0 frt-footer-copy">
            <a href="mailto:oronlabs@gmail.com" className="frt-footer-link">
              oronlabs@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

const FEATURES = [
  {
    icon: 'bi-lightning-charge-fill',
    title: 'Reaction Training',
    desc: 'Sharpen your reflexes with precision timing challenges inspired by F1 race starts. Every millisecond counts.',
    color: '#E10600',
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Track Your Progress',
    desc: 'Visualise your reaction time history with detailed charts. See how you improve race by race.',
    color: '#00A651',
  },
  {
    icon: 'bi-trophy-fill',
    title: 'Compete & Improve',
    desc: 'Challenge yourself to beat your personal best. Compare your times and climb to podium-worthy reflexes.',
    color: '#FFD700',
  },
]

const PREMIUM_FEATURES = [
  { icon: 'bi-check-circle-fill', text: 'Unlimited daily races' },
  { icon: 'bi-check-circle-fill', text: 'Ad-free experience' },
  { icon: 'bi-check-circle-fill', text: 'Full race history & charts' },
  { icon: 'bi-check-circle-fill', text: '7-day free trial' },
  { icon: 'bi-check-circle-fill', text: 'Cancel anytime' },
]

const FREE_FEATURES = [
  { icon: 'bi-check-circle', text: 'Daily races (limited)' },
  { icon: 'bi-check-circle', text: 'Basic reaction tracking' },
  { icon: 'bi-check-circle', text: 'Personal best record' },
  { icon: 'bi-x-circle', text: 'Extended history', disabled: true },
  { icon: 'bi-x-circle', text: 'Ad-free', disabled: true },
]

// Placeholder screenshot cards — replace src with real images
const SCREENSHOTS = [
  { label: 'Race Screen', bg: '#1a1a2e' },
  { label: 'Results', bg: '#16213e' },
  { label: 'Profile & Stats', bg: '#0f3460' },
  { label: 'Leaderboard', bg: '#1a1a2e' },
]

export default function LandingPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="frt-hero d-flex align-items-center">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6 text-center text-lg-start">
              <div className="frt-hero-badge mb-3">
                <i className="bi bi-flag-fill me-2" />
                Formula Reaction Time
              </div>
              <h1 className="frt-hero-title mb-4">
                Test Your Reflexes<br />
                <span className="frt-accent">Like an F1 Driver</span>
              </h1>
              <p className="frt-hero-subtitle mb-5">
                The ultimate reaction time trainer built for speed enthusiasts.
                Measure, train, and push your limits — one race start at a time.
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                {/* Replace href with real App Store link */}
                <a
                  href="https://apps.apple.com"
                  className="frt-store-badge"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download on the App Store"
                >
                  <i className="bi bi-apple me-2" />
                  <div>
                    <div className="frt-store-badge-small">Download on the</div>
                    <div className="frt-store-badge-large">App Store</div>
                  </div>
                </a>
                {/* Replace href with real Google Play link */}
                <a
                  href="https://play.google.com"
                  className="frt-store-badge"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get it on Google Play"
                >
                  <i className="bi bi-google-play me-2" />
                  <div>
                    <div className="frt-store-badge-small">Get it on</div>
                    <div className="frt-store-badge-large">Google Play</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="col-12 col-lg-6 d-flex justify-content-center">
              <div className="frt-phone-mockup-group">
                {/* Replace with real app screenshot */}
                <div className="frt-phone-mockup frt-phone-main">
                  <div className="frt-phone-screen frt-screenshot-placeholder">
                    <i className="bi bi-phone frt-phone-placeholder-icon" />
                    <span className="frt-phone-placeholder-text">App Screenshot</span>
                    <span className="frt-phone-placeholder-hint">Replace with real image</span>
                  </div>
                </div>
                <div className="frt-phone-mockup frt-phone-secondary">
                  <div className="frt-phone-screen frt-screenshot-placeholder">
                    <i className="bi bi-bar-chart-fill frt-phone-placeholder-icon" />
                    <span className="frt-phone-placeholder-text">Stats Screen</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <section className="frt-stats-bar py-4">
        <div className="container">
          <div className="row g-3 justify-content-center text-center">
            {[
              { value: '< 200ms', label: 'Average F1 Reaction Time' },
              { value: '∞', label: 'Races Available' },
              { value: 'Free', label: 'To Download' },
            ].map((stat) => (
              <div key={stat.label} className="col-6 col-md-4">
                <div className="frt-stat-value">{stat.value}</div>
                <div className="frt-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section className="frt-section py-6" id="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="frt-section-title">Built for Speed</h2>
            <p className="frt-section-subtitle">Everything you need to train like a champion</p>
          </div>
          <div className="row g-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="col-12 col-md-4">
                <div className="frt-feature-card h-100">
                  <div
                    className="frt-feature-icon-wrap mb-4"
                    style={{ '--frt-feature-color': f.color } as React.CSSProperties}
                  >
                    <i className={`bi ${f.icon}`} />
                  </div>
                  <h5 className="frt-feature-title mb-3">{f.title}</h5>
                  <p className="frt-feature-desc mb-0">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCREENSHOTS ──────────────────────────────────────── */}
      <section className="frt-screenshots-section py-6" id="screenshots">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="frt-section-title">See It in Action</h2>
            <p className="frt-section-subtitle">Designed for performance, built for racers</p>
          </div>
          <div className="frt-screenshots-scroll">
            {SCREENSHOTS.map((s) => (
              <div key={s.label} className="frt-screenshot-frame">
                {/* Replace the inner div with an <img> tag when you have real screenshots */}
                <div
                  className="frt-screenshot-inner"
                  style={{ background: s.bg }}
                >
                  <i className="bi bi-image frt-screenshot-placeholder-icon" />
                  <span className="frt-screenshot-frame-label">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center frt-placeholder-notice mt-3">
            <i className="bi bi-info-circle me-1" />
            Screenshots coming soon — replace placeholders in <code>LandingPage.tsx</code>
          </p>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────── */}
      <section className="frt-section py-6" id="pricing">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="frt-section-title">Choose Your Plan</h2>
            <p className="frt-section-subtitle">Start free. Upgrade when you're ready to go full throttle.</p>
          </div>
          <div className="row g-4 justify-content-center">
            {/* Free */}
            <div className="col-12 col-sm-8 col-md-5">
              <div className="frt-pricing-card h-100">
                <div className="frt-pricing-header">
                  <h4 className="frt-pricing-plan">Free</h4>
                  <div className="frt-pricing-price">$0</div>
                  <div className="frt-pricing-period">forever</div>
                </div>
                <ul className="list-unstyled frt-pricing-features mt-4">
                  {FREE_FEATURES.map((item) => (
                    <li key={item.text} className={`frt-pricing-item ${item.disabled ? 'frt-pricing-item--disabled' : ''}`}>
                      <i className={`bi ${item.icon} me-2`} />
                      {item.text}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  <a
                    href="https://apps.apple.com"
                    className="btn frt-btn-outline w-100"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download Free
                  </a>
                </div>
              </div>
            </div>

            {/* Premium */}
            <div className="col-12 col-sm-8 col-md-5">
              <div className="frt-pricing-card frt-pricing-card--premium h-100">
                <div className="frt-pricing-badge">BEST VALUE</div>
                <div className="frt-pricing-header">
                  <h4 className="frt-pricing-plan">Premium</h4>
                  <div className="frt-pricing-price">
                    ~$1.99
                  </div>
                  <div className="frt-pricing-period">per month</div>
                </div>
                <ul className="list-unstyled frt-pricing-features mt-4">
                  {PREMIUM_FEATURES.map((item) => (
                    <li key={item.text} className="frt-pricing-item frt-pricing-item--premium">
                      <i className={`bi ${item.icon} me-2`} />
                      {item.text}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  <a
                    href="https://apps.apple.com"
                    className="btn frt-btn-primary w-100"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Free Trial
                  </a>
                  <p className="frt-trial-note mt-2 text-center mb-0">
                    7-day free trial · Cancel anytime
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="frt-cta-section py-6">
        <div className="container text-center">
          <h2 className="frt-cta-title mb-3">Ready to Hit the Lights?</h2>
          <p className="frt-cta-subtitle mb-5">
            Download Formula Reaction Time and start training today. Free on iOS and Android.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <a
              href="https://apps.apple.com"
              className="frt-store-badge frt-store-badge--large"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-apple me-2" />
              <div>
                <div className="frt-store-badge-small">Download on the</div>
                <div className="frt-store-badge-large">App Store</div>
              </div>
            </a>
            <a
              href="https://play.google.com"
              className="frt-store-badge frt-store-badge--large"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-google-play me-2" />
              <div>
                <div className="frt-store-badge-small">Get it on</div>
                <div className="frt-store-badge-large">Google Play</div>
              </div>
            </a>
          </div>
          <p className="mt-4 frt-legal-note">
            By using the app you agree to our{' '}
            <Link to="/terms" className="frt-link">Terms &amp; Conditions</Link>.
          </p>
        </div>
      </section>
    </>
  )
}

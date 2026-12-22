import "./Stats.css"

const Stats = () => {
  return (
    <section className="stats section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Impact</h2>
          <p className="section-subtitle">
            Since our establishment, we have made significant progress in building resilient communities across West
            Kenya.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-container" style={{ backgroundColor: "rgba(13, 102, 53, 0.1)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stat-icon"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3 className="stat-number" style={{ color: "var(--primary-green)" }}>
              15,000+
            </h3>
            <p className="stat-label">People Impacted</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon-container" style={{ backgroundColor: "rgba(110, 181, 69, 0.1)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stat-icon"
                style={{ color: "var(--secondary-green)" }}
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
              </svg>
            </div>
            <h3 className="stat-number" style={{ color: "var(--secondary-green)" }}>
              25,000+
            </h3>
            <p className="stat-label">Trees Planted</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon-container" style={{ backgroundColor: "rgba(242, 100, 48, 0.1)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stat-icon"
                style={{ color: "var(--accent-orange)" }}
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </div>
            <h3 className="stat-number" style={{ color: "var(--accent-orange)" }}>
              5
            </h3>
            <p className="stat-label">Counties Served</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon-container" style={{ backgroundColor: "rgba(13, 102, 53, 0.1)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stat-icon"
              >
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <h3 className="stat-number" style={{ color: "var(--primary-green)" }}>
              3+
            </h3>
            <p className="stat-label">Years of Service</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats

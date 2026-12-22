import "./Mission.css"

const Mission = () => {
  return (
    <section id="about" className="mission section">
      <div className="container">
        <div className="mission-grid">
          <div className="mission-content">
            <div className="mission-header">
              <div className="mission-line"></div>
              <h2 className="mission-label">About Us</h2>
            </div>
            <h3 className="mission-title">Empowering West Kenya Communities</h3>
            <p className="mission-description">
              Adventist Community Development Organization – West Kenya is a registered NGO with its head office in
              Kisumu, working in Kisumu, Homa Bay, Nyamira, Vihiga and Migori counties.
            </p>
            <div className="mission-box">
              <h4 className="mission-box-title">Our Mission</h4>
              <p className="mission-box-text">
                To build resilient grassroots communities through participatory, human-centered approaches that foster sustainable development.
              </p>
            </div>
            <div className="vision-box">
              <h4 className="mission-box-title">Our Vision</h4>
              <p className="mission-box-text">Resilient individuals and communities enjoying fullness of life.</p>
            </div>
          </div>
          <div className="mission-image-container">
            <div className="mission-circle-1"></div>
            <div className="mission-circle-2"></div>
            <img
              src="images/mission.jpeg"
              alt="Community members in Kenya"
              className="mission-image"
            />
          </div>
        </div>

        <div className="objectives-grid">
          {/* <div className="objective-box">
            <h3 className="objective-title">Main Objective</h3>
            <p className="objective-text">
              To improve access to quality health services, to promote smart agriculture, to alleviate poverty and
              promote climate adaptation and mitigation.
            </p>
            <div className="objective-line"></div>
          </div> */}

          {/* <div className="objective-box">
            <h3 className="objective-title">Specific Objectives</h3>
            <ul className="objective-list">
              <li className="objective-list-item">
                <span className="objective-bullet">•</span>
                <span>
                  To increase and improve agricultural productivity and profitability through innovation and technology
                </span>
              </li>
              <li className="objective-list-item">
                <span className="objective-bullet">•</span>
                <span>To alleviate poverty through support and promotion of financial literacy</span>
              </li>
              <li className="objective-list-item">
                <span className="objective-bullet">•</span>
                <span>
                  To mitigate the effects of climate change by improving ecosystems and promoting nature-based solutions
                </span>
              </li>
              <li className="objective-list-item">
                <span className="objective-bullet">•</span>
                <span>To strengthen community health systems to scale up access to health services</span>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </section>
  )
}

export default Mission

import "./Hero.css"

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <img
        src="images/Hero.jpg"
        alt="Community development in Kenya"
        className="hero-image"
      />

      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <h1 className="hero-title animate-fade-in">Building Resilient Communities</h1>
            <p className="hero-subtitle animate-slide-up">Adventist Community Development Organization - West Kenya</p>
            <div className="hero-buttons animate-slide-up">
              <a href="#donate" className="btn btn-accent">
                Support Our Work
              </a>
              <a href="#focus-areas" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120">
          <path
            fill="#ffffff"
            d="M0,64L80,69.3C160,75,320,85,480,90.7C640,96,800,96,960,80C1120,64,1280,32,1360,16L1440,0L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero

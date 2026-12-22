import React from 'react'; // React is implicitly used, but good practice to import explicitly if using JSX
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Gallery.css";

const Gallery = () => {
  const images = Array.from({ length: 10 }, (_, i) => `/gallery/${i + 1}.jpg`);

  // Slick slider settings
  const settings = {
    dots: true,            // Show dot indicators at the bottom
    infinite: true,        // Loop the slides
    speed: 500,            // Transition speed in milliseconds
    slidesToShow: 3,       // Number of slides to show at once
    slidesToScroll: 1,     // Number of slides to scroll at once
    autoplay: true,        // Auto-play slides
    autoplaySpeed: 3000,   // Delay between slide transitions (3 seconds)
    cssEase: "linear",     // Type of easing for the animation
    responsive: [          // Responsive settings for different screen sizes
      {
        breakpoint: 1024,  // For screens smaller than 1024px
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,   // For screens smaller than 600px
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1 // Start at the second slide when this breakpoint is hit
        }
      }
    ]
  };

  return (
    <section className="gallery-section">
      <div className="container">
        <h2 className="gallery-title">Our Gallery</h2>
        <p className="gallery-subtitle">Featured Events</p>

        {/* Wrap your gallery items with the Slider component */}
        <div className="slider-container"> {/* Add a container for better control over slider width */}
          <Slider {...settings}>
            {images.map((src, index) => (
              <div className="gallery-item" key={index}>
                <img src={src} alt={`Gallery ${index + 1}`} className="gallery-image" />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
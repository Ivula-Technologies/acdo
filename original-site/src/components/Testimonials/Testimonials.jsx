"use client"

import { useState } from "react"
import "./Testimonials.css"

const Testimonials = () => {
  const testimonials = [
    {
    quote:
      "ACDO's climate adaptation program has transformed our community. The tree planting initiative has not only beautified our area but also improved our local climate.",
    author: "Jane Akinyi",
    role: "Community Member, Kisumu County",
    image: "/images/jane.jpg",
  },
  {
    quote:
      "The economic empowerment program has helped me start my own small business. The financial literacy training was particularly helpful in managing my finances.",
    author: "John Omondi",
    role: "Entrepreneur, Homa Bay County",
    image: "/images/john.jpg",
  },
  {
    quote:
      "The mental health awareness campaigns by ACDO have helped reduce stigma in our community. More people are now seeking help for mental health issues.",
    author: "Mary Atieno",
    role: "Health Worker, Migori County",
    image: "/images/mary.jpg",
  },

  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What People Say</h2>
          <p className="section-subtitle">
            Hear from the communities and individuals who have benefited from our programs.
          </p>
        </div>

        <div className="testimonial-container">
          <div className="testimonial-card">
            <div className="testimonial-quote-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
              </svg>
            </div>

            <div className="testimonial-content">
              <div className="testimonial-image-container">
                <img
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].author}
                  className="testimonial-image"
                />
              </div>
              <div className="testimonial-text">
                <p className="testimonial-quote">{testimonials[currentIndex].quote}</p>
                <div className="testimonial-author">
                  <h4 className="testimonial-name">{testimonials[currentIndex].author}</h4>
                  <p className="testimonial-role">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>

            <div className="testimonial-controls">
              <button onClick={prevTestimonial} className="testimonial-control-btn" aria-label="Previous testimonial">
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
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`testimonial-dot ${index === currentIndex ? "active" : ""}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
              <button onClick={nextTestimonial} className="testimonial-control-btn" aria-label="Next testimonial">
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
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

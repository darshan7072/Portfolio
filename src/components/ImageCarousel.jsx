import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../styles/ImageCarousel.css";

export default function ImageCarousel({ images }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="carousel">
      <button className="carousel-btn left" onClick={prevSlide}>
        <FaChevronLeft />
      </button>

      <div className="carousel-image-wrapper">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt="achievement"
            className="carousel-image"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.45 }}
          />
        </AnimatePresence>
      </div>

      <button className="carousel-btn right" onClick={nextSlide}>
        <FaChevronRight />
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
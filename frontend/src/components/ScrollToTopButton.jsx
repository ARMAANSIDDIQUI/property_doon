import React, { useState, useEffect } from 'react';
import { HiOutlineArrowNarrowUp } from 'react-icons/hi';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled up to given distance
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set the top cordinate to 0
  // make scrolling smooth
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="bg-primary hover:bg-emerald-600 text-white p-4 rounded-2xl shadow-[0_15px_40px_rgba(4,120,87,0.3)] transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center border border-white/20 backdrop-blur-sm"
          aria-label="Scroll to top"
        >
          <HiOutlineArrowNarrowUp className="w-6 h-6 stroke-2" />
        </button>
      )}
    </div>
  );
};

export default ScrollToTopButton;

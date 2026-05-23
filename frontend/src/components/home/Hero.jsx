import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentTranslate, setCurrentTranslate] = useState(0);
  const sliderRef = useRef(null);

  // Memoize slides to prevent unnecessary re-renders
  const slides = useMemo(() => [
    {
      id: 1,
      image: '/faizan1.jpg',
      title: 'Featured Products',
      subtitle: 'Discover Amazing Deals'
    },
    {
      id: 2,
      image: '/faizan2.jpg',
      title: 'Latest Technology',
      subtitle: 'Innovation at Your Fingertips'
    },
    {
      id: 3,
      image: '/faizan3.jpg',
      title: 'Best Prices',
      subtitle: 'Unbeatable Offers Just for You'
    },
    {
      id: 4,
      image: '/faizan4.jpg',
      title: 'Premium Quality',
      subtitle: 'Excellence in Every Product'
    },
    {
      id: 5,
      image: '/faizan5.jpg',
      title: 'New Arrivals',
      subtitle: 'Fresh and Exciting Products'
    }
  ], []);

  // Optimize slide change with useCallback
  const changeSlide = useCallback((newIndex) => {
    setCurrentSlide((prev) => {
      // Ensure smooth wrapping around
      if (newIndex < 0) return slides.length - 1;
      if (newIndex >= slides.length) return 0;
      return newIndex;
    });
    // Reset translate when programmatically changing slides
    setCurrentTranslate(0);
  }, [slides.length]);

  // Auto-slide with improved interval management
  useEffect(() => {
    const timer = setInterval(() => {
      changeSlide(currentSlide + 1);
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide, changeSlide]);

  // Mouse/Touch Drag Handlers
  const handleDragStart = useCallback((e) => {
    // Prevent default to stop text selection etc.
    e.preventDefault();
    
    // Get the initial X position (works for both mouse and touch events)
    const clientX = e.type.includes('mouse') 
      ? e.clientX 
      : e.touches[0].clientX;
    
    setStartX(clientX);
    setIsDragging(true);
  }, []);

  const handleDragMove = useCallback((e) => {
    if (!isDragging) return;

    // Get current X position
    const clientX = e.type.includes('mouse') 
      ? e.clientX 
      : e.touches[0].clientX;
    
    // Calculate the drag distance
    const dragDistance = clientX - startX;
    
    // Update the translate based on drag
    // Use slider width for more precise calculations
    const sliderWidth = sliderRef.current 
      ? sliderRef.current.offsetWidth 
      : window.innerWidth;
    
    // Calculate percentage of slide to move
    const translatePercent = (dragDistance / sliderWidth) * 100;
    
    setCurrentTranslate(translatePercent);
  }, [isDragging, startX]);

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;

    // Determine if we should change slides based on drag distance
    const threshold = 15; // Percentage of width to trigger slide change
    
    if (currentTranslate < -threshold) {
      // Drag left, go to next slide
      changeSlide(currentSlide + 1);
    } else if (currentTranslate > threshold) {
      // Drag right, go to previous slide
      changeSlide(currentSlide - 1);
    }

    // Reset dragging state and translate
    setIsDragging(false);
    setCurrentTranslate(0);
  }, [isDragging, currentTranslate, currentSlide, changeSlide]);

  // Effect to add and remove event listeners
  useEffect(() => {
    const slider = sliderRef.current;
    
    // Mouse events
    const addMouseEvents = () => {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
    };
    
    const removeMouseEvents = () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
    };

    // Touch events
    const addTouchEvents = () => {
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);
    };
    
    const removeTouchEvents = () => {
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };

    if (isDragging) {
      addMouseEvents();
      addTouchEvents();
    }

    // Cleanup
    return () => {
      removeMouseEvents();
      removeTouchEvents();
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  // Memoized navigation functions to prevent re-creation
  const goToSlide = useCallback((index) => {
    changeSlide(index);
  }, [changeSlide]);

  const goToPrevious = useCallback(() => {
    changeSlide(currentSlide - 1);
  }, [currentSlide, changeSlide]);

  const goToNext = useCallback(() => {
    changeSlide(currentSlide + 1);
  }, [currentSlide, changeSlide]);

  return (
    <section 
      className="hero-section relative w-full h-[750px] mb-16 select-none"
      // Prevent text selection during drag
      onMouseDown={handleDragStart}
      onTouchStart={handleDragStart}
    >
      <div className="relative w-full h-full overflow-hidden">
        {/* Slider Images with drag support */}
        <div 
          ref={sliderRef}
          className="flex transition-transform duration-700 ease-in-out h-full" 
          style={{ 
            transform: `translateX(calc(-${currentSlide * 100}% + ${currentTranslate}%))`,
            willChange: 'transform' // Hint to browser for performance
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="min-w-full h-full relative bg-gray-200 flex-shrink-0"
            >
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    pointerEvents: 'none' // Prevent image from interfering with drag
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide Preview Thumbnails */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-20">
        <div className="flex space-x-4">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative overflow-hidden rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-20 h-20 ring-4 ring-cyan-500 ring-opacity-90'
                  : 'w-16 h-16 ring-2 ring-white ring-opacity-60 hover:ring-opacity-90'
              }`}
            >
              <img
                src={slide.image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover object-center"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center'
                }}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

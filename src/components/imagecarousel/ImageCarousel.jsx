"use client"
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ImageCarousel = ({ images, alt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const containerRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Touch handlers
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    
    const currentX = e.touches[0].clientX;
    const diffX = currentX - startX;
    setTranslateX(diffX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    
    const threshold = 50;
    if (translateX > threshold) {
      prevSlide();
    } else if (translateX < -threshold) {
      nextSlide();
    }
    
    setTranslateX(0);
  };

  // Mouse handlers for desktop
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const currentX = e.clientX;
    const diffX = currentX - startX;
    setTranslateX(diffX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    
    const threshold = 50;
    if (translateX > threshold) {
      prevSlide();
    } else if (translateX < -threshold) {
      nextSlide();
    }
    
    setTranslateX(0);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDragging) {
        nextSlide();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isDragging]);

  // Get visible images (previous, current, next)
  const getVisibleImages = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    const nextIndex = (currentIndex + 1) % images.length;
    
    return {
      prev: images[prevIndex],
      current: images[currentIndex],
      next: images[nextIndex]
    };
  };

  const visibleImages = getVisibleImages();

  return (
    <div className="h-full w-[100%] mx-auto bg-white rounded-3xl overflow-hidden p-6 my-20 ">
      {/* Carousel Container */}
      <div className="relative h-[85%] overflow-hidden">
        <div 
          ref={containerRef}
          className="flex items-center justify-center h-full transition-transform duration-500 ease-out cursor-grab active:cursor-grabbing relative"
          style={{
            transform: `translateX(${isDragging ? translateX : 0}px)`
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Previous Image (Left Side) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[25%] h-[70%] z-10 transition-all duration-900 opacity-60 hover:opacity-80">
            <div className="relative h-full rounded-2xl overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-900">
              <img
                src={visibleImages.prev?.node?.sourceUrl || visibleImages.prev?.src}
                alt={alt}
                className="w-full h-full object-contain select-none pointer-events-none"
                draggable={false}
              />
              {/* <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div> */}
            </div>
          </div>

          {/* Current Image (Center) */}
          <div className="w-[50%] h-full z-20 transition-all duration-900">
            <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={visibleImages.current?.node?.sourceUrl || visibleImages.current?.src}
                alt={alt}
                className="w-full h-full object-contain select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </div>

          {/* Next Image (Right Side) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[25%] h-[70%] z-10 transition-all duration-900 opacity-60 hover:opacity-80">
            <div className="relative h-full rounded-2xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-900">
              <img
                src={visibleImages.next?.node?.sourceUrl || visibleImages.next?.src}
                alt={alt}
                className="w-full h-full object-contain select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20"></div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-md hover:bg-pink-500 transition-all duration-300 rounded-full p-3 text-white shadow-lg hover:scale-110 z-30"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-md hover:bg-pink-500 transition-all duration-300 rounded-full p-3 text-white shadow-lg hover:scale-110 z-30"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Dot Indicators */}
      {/* <div className="flex justify-center items-center space-x-2 p-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-2 bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg'
                : 'w-2 h-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div> */}

      {/* Image Counter */}
      {/* <div className="px-4 pb-2">
        <div className="flex justify-between items-center text-white/70 text-sm">
          <span className="font-medium">
            {currentIndex + 1} of {images.length}
          </span>
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
            <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-100" />
            <div className="w-1 h-1 bg-pink-400 rounded-full animate-pulse delay-200" />
          </div>
        </div>
      </div> */}
    </div>
  );
};



export default ImageCarousel
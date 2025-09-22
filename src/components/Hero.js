'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Air Jordan 1",
      subtitle: "Classic Never Dies",
      description: "The iconic silhouette that started it all. Premium leather construction meets timeless design.",
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop",
      cta: "Shop Now",
      price: "$170",
      link: "/product/air-jordan-1-retro-high"
    },
    {
      id: 2,
      title: "Jordan Caps",
      subtitle: "Street Style Essential",
      description: "Complete your look with our premium collection of Jordan caps. Quality meets style.",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&h=600&fit=crop",
      cta: "Explore Caps",
      price: "$45",
      link: "/product/jordan-cap-classic"
    },
    {
      id: 3,
      title: "Jordan T-Shirts",
      subtitle: "Urban Fashion",
      description: "Comfortable, stylish, and built to last. Express your Jordan passion with our premium tees.",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop",
      cta: "View Collection",
      price: "$35",
      link: "/product/jordan-tee-essential"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white animate-fadeInLeft">
              <div className="space-y-6">
                <div>
                  <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                    {slides[currentSlide].title}
                  </h1>
                  <p className="text-2xl md:text-3xl text-red-400 font-semibold mt-2">
                    {slides[currentSlide].subtitle}
                  </p>
                </div>
                
                <p className="text-lg md:text-xl text-gray-200 max-w-lg leading-relaxed">
                  {slides[currentSlide].description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={slides[currentSlide].link}
                    className="btn-primary text-lg px-8 py-4 animate-pulse-custom inline-block text-center"
                  >
                    {slides[currentSlide].cta}
                  </a>
                  <div className="text-3xl font-bold text-yellow-400 flex items-center">
                    {slides[currentSlide].price}
                  </div>
                </div>
              </div>
            </div>

            {/* Image Content */}
            <div className="hidden lg:block animate-fadeInRight">
              <div className="relative">
                <div className="w-96 h-96 mx-auto rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center animate-float">
                  <div className="w-80 h-80 rounded-full overflow-hidden relative">
                    <Image
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-red-600 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-200"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-200"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-bounce">
        <div className="text-white text-sm flex flex-col items-center space-y-2">
          <span>Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

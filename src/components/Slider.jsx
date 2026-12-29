
import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export default function Slider({ slides }) {
  const [currentSlider, setCurrentSlider] = useState(0);
  const [progress, setProgress] = useState(0);

  const INTERVAL = 5000;

  const nextSlide = () => {
    setCurrentSlider((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlider((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const goToSlide = (index) => {
    setCurrentSlider(index);
    setProgress(0);
  };

  useEffect(() => {
    if (!slides.length) return;

    const startTime = Date.now();

    const progressTimer = setInterval(() => {
      setProgress(
        Math.min(((Date.now() - startTime) / INTERVAL) * 100, 100)
      );
    }, 50);

    const slideTimer = setTimeout(() => {
      setCurrentSlider((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, INTERVAL);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(slideTimer);
    };
  }, [currentSlider, slides.length]);

  if (!slides.length) return null;

  return (
    <>
      <div className="relative h-[400px] overflow-hidden bg-black shadow-lg sm:h-[420px] sm:rounded-2xl md:h-[480px] lg:h-[520px]">

        {slides.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              currentSlider === index
                ? "z-10 opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <picture>
              <source media="(max-width: 639px)" srcSet={item.mobile} />
              <img
                src={item.desktop}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            </picture>

            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

            <div className="absolute inset-0 z-10 px-4 pt-6 text-white sm:px-8 sm:pt-8 md:px-12 lg:px-16">
              <div className="max-w-2xl">
                <h2 className="mb-3 text-xl font-bold sm:text-3xl md:text-5xl">
                  {/* {item.title} */}
                </h2>

                <p className="max-w-lg text-sm sm:text-lg">
                  {item.description}
                </p>

                {item.link && item.button && (
                  <a
                    href={item.link}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-white"
                  >
                    {item.button}
                    <ArrowRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/20">
          <div
            className="h-full bg-red-600"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-2 shadow sm:left-8"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-2 shadow sm:right-8"
        >
          <ChevronRight />
        </button>

        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentSlider === index
                  ? "w-7 bg-white"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
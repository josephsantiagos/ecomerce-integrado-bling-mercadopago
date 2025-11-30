import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

const Carousel = ({ banners = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play: muda de slide a cada 5 segundos
  useEffect(() => {
    if (!isAutoPlaying || !banners || banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, banners.length]);

  // Se não houver banners, não exibe o carrossel
  if (!banners || banners.length === 0) {
    return null;
  }

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Retoma auto-play após 10 segundos
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      {/* Slides com efeito fade */}
      <div className="relative w-full h-full">
        {banners.map((banner, index) => (
          <div
            key={banner.id || index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {banner.link ? (
              <a
                href={banner.link}
                target={banner.link.startsWith('http') ? '_blank' : '_self'}
                rel={banner.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="block w-full h-full"
              >
                <img
                  src={banner.image}
                  alt={banner.title || `Banner ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {/* Gradiente de desvanecimento no rodapé (fade out) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 via-black/20 to-transparent">
                  {banner.title && (
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16">
                      <div className="max-w-7xl mx-auto">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 text-white drop-shadow-2xl">
                          {banner.title}
                        </h2>
                        {banner.subtitle && (
                          <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/95 drop-shadow-lg">
                            {banner.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </a>
            ) : (
              <div className="relative w-full h-full">
                <img
                  src={banner.image}
                  alt={banner.title || `Banner ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {/* Gradiente de desvanecimento no rodapé (fade out) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 via-black/20 to-transparent">
                  {banner.title && (
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16">
                      <div className="max-w-7xl mx-auto">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 text-white drop-shadow-2xl">
                          {banner.title}
                        </h2>
                        {banner.subtitle && (
                          <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/95 drop-shadow-lg">
                            {banner.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Botões de Navegação (apenas se houver mais de 1 banner) */}
      {banners.length > 1 && (
        <>
          {/* Botão Anterior */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-xl transition-all z-20 hover:scale-110"
            aria-label="Banner anterior"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          {/* Botão Próximo */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-xl transition-all z-20 hover:scale-110"
            aria-label="Próximo banner"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>

          {/* Indicadores */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-white w-10 shadow-lg'
                    : 'bg-white/60 w-2.5 hover:bg-white/80'
                }`}
                aria-label={`Ir para banner ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;


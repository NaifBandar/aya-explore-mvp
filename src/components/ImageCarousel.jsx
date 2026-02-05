import { useState, useRef, useEffect, useCallback } from 'react';

export function ImageCarousel({ images, sku }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  const containerRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDragging = useRef(false);

  // Filter out heic images as they may not load in browsers
  const validImages = images.filter(img => !img.toLowerCase().endsWith('.heic'));

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const scrollLeft = containerRef.current.scrollLeft;
    const width = containerRef.current.clientWidth;
    const newIndex = Math.round(scrollLeft / width);
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < validImages.length) {
      setCurrentIndex(newIndex);
    }
  }, [currentIndex, validImages.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    isDragging.current = true;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex < validImages.length - 1) {
        scrollToIndex(currentIndex + 1);
      } else if (diff < 0 && currentIndex > 0) {
        scrollToIndex(currentIndex - 1);
      }
    }
  };

  const scrollToIndex = (index) => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    containerRef.current.scrollTo({
      left: width * index,
      behavior: 'smooth'
    });
  };

  const handleImageLoad = (index) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  const handleImageError = (index) => {
    setLoadedImages(prev => ({ ...prev, [index]: 'error' }));
  };

  return (
    <div className="relative w-full h-full">
      {/* Image container */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-x-auto carousel-container hide-scrollbar flex"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {validImages.map((image, index) => (
          <div
            key={index}
            className="carousel-item w-full h-full flex-shrink-0 relative"
          >
            {/* Skeleton loader */}
            {!loadedImages[index] && loadedImages[index] !== 'error' && (
              <div className="absolute inset-0 skeleton" />
            )}

            {/* Image */}
            <img
              src={image}
              alt={`${sku} - Image ${index + 1}`}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                loadedImages[index] === true ? 'opacity-100' : 'opacity-0'
              }`}
              loading={index < 2 ? 'eager' : 'lazy'}
              onLoad={() => handleImageLoad(index)}
              onError={() => handleImageError(index)}
              draggable={false}
            />

            {/* Error state */}
            {loadedImages[index] === 'error' && (
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <span className="text-zinc-500 text-sm">Failed to load</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Indicator dots - positioned above View Product button */}
      <div className="absolute bottom-[110px] left-0 right-0 flex justify-center gap-1.5 z-10">
        {validImages.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentIndex
                ? 'bg-white w-4'
                : 'bg-white/50'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

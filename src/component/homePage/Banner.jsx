import { useState, useEffect } from "react";

const Banner = () => {
  const images = [
    "https://api.spicezgold.com/download/file_1734524930884_NewProject(6).jpg",
    "https://api.spicezgold.com/download/file_1734525014348_NewProject(7).jpg",
    "https://api.spicezgold.com/download/file_1734524878924_1721277298204_banner.jpg",
    "https://rukminim2.flixcart.com/fk-p-flap/2020/980/image/3b91944763069b2c.png?q=60",
  ];

  const extendedImages = [images[images.length - 1], ...images, images[0]];

  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => prev - 1);
  };

  const goToSlide = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index + 1);
  };

  const handleTransitionEnd = () => {
    setIsAnimating(false);

    if (current === extendedImages.length - 1) {
      setTransition(false);
      setCurrent(1);
    }

    if (current === 0) {
      setTransition(false);
      setCurrent(images.length);
    }
  };

  useEffect(() => {
    if (!transition) {
      const timer = setTimeout(() => {
        setTransition(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [transition]);

  const activeIndex =
    current === 0
      ? images.length - 1
      : current === extendedImages.length - 1
        ? 0
        : current - 1;

  return (
    <div className="relative w-full overflow-hidden rounded  mt-1">
      <div
        onTransitionEnd={handleTransitionEnd}
        className="flex"
        style={{
          transform: `translateX(-${current * 100}%)`,
          transition: transition ? "transform 0.7s ease-in-out" : "none",
        }}
      >
        {extendedImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="banner images"
            className="w-full h-60 md:h-96 object-fill shrink-0"
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white p-2 opacity-70 dark:bg-[#1f1f23] dark:hover:bg-[#1f1f23]/80"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white p-2 opacity-70 dark:bg-[#1f1f23] dark:hover:bg-[#1f1f23]/80"
      >
        ❯
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              activeIndex === index ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;

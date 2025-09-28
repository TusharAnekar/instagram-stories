import { useEffect, useState } from "react";

import { stories } from "./data/stories.json";

function App() {
  const [count, setCount] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      if (count + 1 >= stories.length) {
        setCount(0);
      } else {
        setCount((prev) => prev + 1);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      if (count <= 0) {
        setCount(stories.length - 1);
      } else {
        setCount((prev) => prev - 1);
      }
      setIsTransitioning(false);
    }, 300);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCount((prev) => {
          if (prev + 1 >= stories.length) {
            return 0;
          }
          return prev + 1;
        });
        setIsTransitioning(false);
      }, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [count]);

  return (
    <>
      <div className="relative overflow-hidden">
        <img
          src={stories[count].imageUrl}
          alt="title"
          className={`h-full w-full transition-all duration-600 ease-in-out ${
            isTransitioning ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        />
        <p
          className={`absolute bottom-0 opacity-80 bg-amber-100 p-2 w-full text-center transition-all duration-600 ${
            isTransitioning
              ? "opacity-0 translate-y-4"
              : "opacity-80 translate-y-0"
          }`}
        >
          {stories[count].title}
        </p>

        <button
          onClick={handleNext}
          className="absolute h-full top-0 right-0 w-1/2 z-10 hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
        ></button>
        <button
          onClick={handlePrev}
          className="absolute h-full top-0 w-1/2 z-10 hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
        ></button>
      </div>
    </>
  );
}

export default App;

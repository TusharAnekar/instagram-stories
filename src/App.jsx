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
    <div className="">
      <div className="relative overflow-hidden md:hidden">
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
      <div className="md:flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 md:block hidden">
        <div className="text-center p-8 bg-white rounded-2xl shadow-2xl max-w-md mx-4">
          <div className="text-6xl mb-4">📱</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Mobile View Required
          </h2>
          <p className="text-gray-600 mb-4">
            Switch to mobile version to see the Instagram stories experience
          </p>
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

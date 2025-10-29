
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white text-center" style={{ backgroundImage: `url(https://picsum.photos/1920/1080?grayscale&blur=2)` }}>
      <div className="absolute inset-0 bg-primary opacity-60"></div>
      <div className="relative z-10 p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 drop-shadow-lg">
          Your Key to Security
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
          Fast, Reliable, & Professional Locksmith Services. Available 24/7 for all your residential, commercial, and automotive needs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="tel:123-456-7890" className="w-full sm:w-auto bg-red-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg">
            Emergency Service
          </a>
          <a href="#contact" className="w-full sm:w-auto bg-accent text-dark font-bold py-4 px-8 rounded-lg text-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg">
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

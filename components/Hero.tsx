import React from 'react';

const StatBubble: React.FC<{ value: string; label: string; position: string; className?: string }> = ({ value, label, position, className }) => (
    <div className={`absolute ${position} bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-lg text-center ${className || ''}`}>
        <p className="font-bold text-brand-text text-sm sm:text-base">{value}</p>
        <p className="text-brand-gray text-xs sm:text-sm whitespace-nowrap">{label}</p>
    </div>
);

const Hero: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-text leading-tight opacity-0 animate-scale-in">
            Welcome to ProctorIQ. <br/> Prepare with confidence.
          </h1>
          <p className="mt-6 text-lg text-brand-gray max-w-xl mx-auto lg:mx-0 opacity-0 animate-fade-in-up animation-delay-200">
            Excel every exam with our high yield <span className="font-bold text-brand-blue">MCQ's.</span>
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto lg:mx-0 opacity-0 animate-fade-in-up animation-delay-400">
            <input 
              type="text" 
              placeholder="Find course" 
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:outline-none transition"
            />
            <button className="bg-brand-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-sm hover:shadow-lg transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
              Search
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
            <div className="flex -space-x-2 opacity-0 animate-fade-in-up animation-delay-600">
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://picsum.photos/id/1005/50/50" alt="User"/>
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://picsum.photos/id/1011/50/50" alt="User"/>
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://picsum.photos/id/1027/50/50" alt="User"/>
            </div>
            <p className="text-brand-gray opacity-0 animate-fade-in-up animation-delay-800"><span className="font-bold text-brand-text">50+</span> Creative Team. <a href="#" className="font-semibold text-brand-blue hover:underline">View Price</a></p>
          </div>
        </div>
        <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-brand-blue-light rounded-full transform scale-90 blur-3xl"></div>
            <div className="relative w-full max-w-sm sm:max-w-md opacity-0 animate-scale-in">
                <img src="https://i.imgur.com/k2LV2pW.png" alt="Student studying" className="rounded-lg object-cover w-full h-auto" />
                <StatBubble value="500+" label="Free Course" position="top-8 -left-8" className="opacity-0 animate-fade-in-up animation-delay-200" />
                <StatBubble value="100K" label="Online Students" position="top-1/3 -right-8" className="opacity-0 animate-fade-in-up animation-delay-400" />
                <StatBubble value="100+" label="Satisfied Students Globally" position="bottom-8 -left-8" className="opacity-0 animate-fade-in-up animation-delay-600" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
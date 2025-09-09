import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import LiveTest from './components/LiveTest';
import ExamCategories from './components/ExamCategories';
import Testimonials from './components/Testimonials';
import PricingAndSupport from './components/PricingAndSupport';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative font-sans overflow-x-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/2">
        <div className="w-[800px] h-[800px] rounded-full border border-gray-200/50"></div>
      </div>
       <div className="absolute top-[1200px] right-0 translate-x-1/2 -translate-y-1/2">
        <div className="w-[1000px] h-[1000px] rounded-full border border-gray-200/50"></div>
      </div>
      <div className="absolute top-[3400px] left-0 -translate-x-1/2 -translate-y-1/2">
        <div className="w-[1000px] h-[1000px] rounded-full border border-gray-200/50"></div>
      </div>


      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <LiveTest />
          <ExamCategories />
          <Testimonials />
          <PricingAndSupport />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
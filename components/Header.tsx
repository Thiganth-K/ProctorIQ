import React from 'react';
import { Logo } from './icons/Logo';

const Header: React.FC = () => {
  return (
    <header className="py-6 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#" aria-label="ProctorIQ Home">
          <Logo className="h-8" />
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Home</a>
          <a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Test</a>
          <a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Courses</a>
          <a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">About Us</a>
          <a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Contact Us</a>
        </nav>
        <div className="flex items-center space-x-4">
          <a href="#" className="bg-brand-blue text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 shadow-sm transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
            Sign Up
          </a>
          <a href="#" className="hidden sm:block bg-white text-brand-blue px-5 py-2 rounded-lg font-medium border border-brand-blue hover:bg-brand-blue-light transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
            Sign In
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
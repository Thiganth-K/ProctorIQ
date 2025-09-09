import React from 'react';
import { Logo } from './icons/Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 sm:pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Logo className="h-8" />
            <p className="mt-4 text-brand-gray max-w-xs">We don't like to brag, but we don't mind letting our students do it for us.</p>
          </div>
          <div>
            <h3 className="font-bold text-brand-text mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Test</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Courses</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">About Us</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-brand-text mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Blogs</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">News and Updates</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-blue transition-colors">Career</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-bold text-brand-text mb-4">Stay up to date</h3>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="flex-grow px-3 py-2 text-sm border border-r-0 border-gray-300 rounded-l-lg focus:ring-1 focus:ring-brand-blue focus:outline-none"
              />
              <button type="submit" className="bg-brand-blue text-white px-4 py-2 text-sm rounded-r-lg font-semibold hover:bg-blue-700 transform transition hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
                Submit
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 py-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-sm text-brand-gray">
          <p>&copy; {new Date().getFullYear()} ProctorIQ. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Term & Condition</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
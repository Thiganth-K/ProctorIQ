import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center space-x-2.5 ${className}`}>
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto"
      aria-hidden="true"
    >
      <path d="M5.33301 8.66667V18.8C5.33301 24.1333 8.53301 26.6667 11.9997 26.6667H19.9997C23.4663 26.6667 26.6663 24.1333 26.6663 18.8V8.66667L15.9997 4L5.33301 8.66667Z" fill="#EFF6FF"/>
      <path d="M19.3337 13.3333V9.33333L16.0003 7.33333L12.667 9.33333V13.3333L16.0003 15.3333L19.3337 13.3333Z" fill="#2563EB"/>
      <path d="M12 16.5333L8 14.1333V17.0667L12 19.4667V16.5333Z" fill="#60A5FA"/>
      <path d="M24 14.1333L20 16.5333V19.4667L24 17.0667V14.1333Z" fill="#60A5FA"/>
      <path d="M20 20.2667L16 22.6667L12 20.2667V17.3333L16 19.7333L20 17.3333V20.2667Z" fill="#2563EB"/>
    </svg>
    <span className="text-2xl font-bold text-brand-text">ProctorIQ</span>
  </div>
);

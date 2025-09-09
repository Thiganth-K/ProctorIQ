import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const CountdownUnit: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-white rounded-lg shadow-md">
            <span className="text-3xl sm:text-4xl font-bold text-brand-blue">{value}</span>
        </div>
        <span className="mt-2 text-sm text-brand-gray uppercase tracking-wider">{label}</span>
    </div>
);

const LiveTest: React.FC = () => {
    const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>();

    return (
        <section
            ref={sectionRef}
            className={`py-16 sm:py-24 bg-white ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left scroll-animate">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mb-4">Join Our Next Live Test</h2>
                        <p className="text-lg text-brand-gray mb-8 max-w-lg mx-auto lg:mx-0">
                            Sharpen your skills and compete with peers in a real-time exam environment. The next test is starting soon!
                        </p>
                        <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-6 mb-8">
                            <CountdownUnit value="02" label="Days" />
                            <CountdownUnit value="10" label="Hours" />
                            <CountdownUnit value="45" label="Mins" />
                            <CountdownUnit value="33" label="Secs" />
                        </div>
                        <div className="flex justify-center lg:justify-start">
                            <button className="bg-brand-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-sm hover:shadow-lg transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out text-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
                                Join Now
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-center scroll-animate [transition-delay:200ms]">
                        <img 
                            src="https://i.imgur.com/0i15g86.png" 
                            alt="Live Test Illustration" 
                            className="max-w-md w-full"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveTest;
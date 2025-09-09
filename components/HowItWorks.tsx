import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { SignUpIcon, TakeTestIcon, GetResultsIcon } from './icons/HowItWorksIcons';

interface StepCardProps {
  icon: React.ReactNode;
  step: number;
  title: string;
  description: string;
  className?: string;
}

const StepCard: React.FC<StepCardProps> = ({ icon, step, title, description, className }) => (
    <div className={`relative scroll-animate ${className}`}>
        <div className="absolute -top-4 -left-4 w-14 h-14 bg-brand-blue-light rounded-full flex items-center justify-center ring-4 ring-white">
            <span className="text-2xl font-bold text-brand-blue">{step}</span>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 h-full border border-gray-200/80">
            <div className="inline-block bg-brand-blue-light p-4 rounded-xl mb-6 ml-12">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-brand-text mb-3">{title}</h3>
            <p className="text-brand-gray leading-relaxed">{description}</p>
        </div>
    </div>
);


const HowItWorks: React.FC = () => {
    const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

    const steps = [
        {
            icon: <SignUpIcon />,
            title: 'Create an Account',
            description: 'Start by creating your free account. It only takes a minute to get set up and ready to learn.',
        },
        {
            icon: <TakeTestIcon />,
            title: 'Take a Live Test',
            description: 'Choose from a wide range of exam categories and join a live test to challenge yourself in real-time.',
        },
        {
            icon: <GetResultsIcon />,
            title: 'Analyze Your Results',
            description: 'Get instant, detailed feedback. Our analytics help you understand your strengths and weaknesses.',
        },
    ];

    return (
        <section
            ref={sectionRef}
            className={`py-16 sm:py-24 bg-white ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 scroll-animate">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text">How It Works</h2>
                    <p className="mt-4 text-lg text-brand-gray max-w-2xl mx-auto">
                        Getting started with ProctorIQ is simple. Follow these three easy steps.
                    </p>
                </div>
                <div className="relative grid md:grid-cols-3 gap-y-12 md:gap-x-8">
                    {/* Dashed line connector */}
                    <div className="absolute top-10 left-0 w-full h-px hidden md:block" aria-hidden="true">
                        <svg width="100%" height="2" className="overflow-visible">
                            <line x1="0" y1="1" x2="100%" y2="1" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="8 8" />
                        </svg>
                    </div>

                    {steps.map((step, index) => (
                         <StepCard
                            key={step.title}
                            icon={step.icon}
                            step={index + 1}
                            title={step.title}
                            description={step.description}
                            className={`[transition-delay:${index * 200}ms]`}
                         />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
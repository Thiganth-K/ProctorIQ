import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { LiveTestIcon, QuestionIcon, AnalyticsIcon } from './icons/FeatureIcons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, children }) => {
  return (
    <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="inline-block bg-brand-blue-light p-4 rounded-xl mb-6 self-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-brand-text mb-3">{title}</h3>
      <p className="text-brand-gray leading-relaxed flex-grow">{description}</p>
      {children && <div className="mt-auto pt-6">{children}</div>}
    </div>
  );
};


const Features: React.FC = () => {
  const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>();

  return (
    <section 
      ref={sectionRef} 
      className={`py-16 sm:py-24 bg-brand-blue-light/50 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 scroll-animate">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text">Everything You Need to Succeed</h2>
          <p className="mt-4 text-lg text-brand-gray max-w-3xl mx-auto">
            Our platform is packed with features designed to help you master your subjects and ace your exams.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="scroll-animate [transition-delay:200ms]">
            <FeatureCard 
              icon={<LiveTestIcon />}
              title="Realistic Live Tests"
              description="Experience real exam conditions. Register with a single click and take timed tests to sharpen your skills under pressure."
            />
          </div>
          <div className="scroll-animate [transition-delay:400ms]">
            <FeatureCard 
              icon={<QuestionIcon />}
              title="High-Yield Q-Bank"
              description="Focus on what matters most. Our curated question bank is filled with high-yield topics, ensuring you're studying smarter, not harder."
            />
          </div>
          <div className="scroll-animate [transition-delay:600ms]">
            <FeatureCard 
              icon={<AnalyticsIcon />}
              title="Insightful Analytics"
              description="Track your progress with a personalized dashboard. Analyze your performance, identify weak spots, and see your preparation improve over time."
            >
              <div className="w-full bg-slate-50 p-4 rounded-lg">
                <svg className="w-full" viewBox="0 0 100 50" aria-hidden="true">
                  <path d="M 0 48 H 100" fill="none" stroke="#E5E7EB" strokeWidth="2" />
                  <polyline
                    className="chart-line"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="5,40 20,25 35,35 50,15 65,22 80,10 95,18"
                  />
                  <g>
                    <circle className="chart-point" cx="5" cy="40" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="20" cy="25" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="35" cy="35" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="50" cy="15" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="65" cy="22" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="80" cy="10" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                    <circle className="chart-point" cx="95" cy="18" r="2.5" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                  </g>
                </svg>
              </div>
            </FeatureCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
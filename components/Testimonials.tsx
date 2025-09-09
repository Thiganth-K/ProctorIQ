import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface TestimonialCardProps {
    quote: string;
    author: string;
    title: string;
    avatarUrl: string;
    className?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, title, avatarUrl, className }) => (
    <div className={`bg-brand-blue-light/50 p-8 rounded-2xl relative scroll-animate ${className}`}>
        <span className="absolute top-4 left-6 text-7xl text-brand-blue/10 font-serif">“</span>
        <p className="relative z-10 text-brand-gray mb-6 leading-relaxed">{quote}</p>
        <div className="flex items-center gap-4">
            <img src={avatarUrl} alt={author} className="w-12 h-12 rounded-full object-cover" />
            <div>
                <p className="font-bold text-brand-text">{author}</p>
                <p className="text-sm text-brand-gray">{title}</p>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>();

    return (
        <section 
            ref={sectionRef} 
            className={`py-16 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 scroll-animate">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text">Our Students are our biggest fans.</h2>
                    <p className="mt-4 text-lg text-brand-gray max-w-2xl mx-auto">
                        We don't like to brag, but we don't mind letting our students do it for us. Here are a few nice things folks have said about our services over the years.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <TestimonialCard 
                        quote="This was an amazing course! I can't say enough good things about this course. Angela is an amazing instructor, and did an extremly great job teaching all that was promised in the course description."
                        author="Matt Haris"
                        title="Studio H"
                        avatarUrl="https://picsum.photos/id/1025/100/100"
                        className="[transition-delay:200ms]"
                    />
                     <TestimonialCard 
                        quote="This was an amazing course! I can't say enough good things about this course. Angela is an amazing instructor, and did an extremly great job teaching all that was promised in the course description."
                        author="Natalia Jones"
                        title="Studio H"
                        avatarUrl="https://picsum.photos/id/1028/100/100"
                        className="[transition-delay:400ms]"
                    />
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { LoksewaIcon, NMCLEIcon, MDMSIcon, NursingIcon } from './icons/CategoryIcons';

interface Category {
    icon: React.ReactNode;
    name: string;
    description: string;
}

const categories: Category[] = [
    {
        icon: <LoksewaIcon />,
        name: 'Loksewa',
        description: 'Comprehensive preparation for various civil service examinations.',
    },
    {
        icon: <NMCLEIcon />,
        name: 'NMCLE',
        description: 'Ace the Nepal Medical Council Licensing Exam with our targeted materials.',
    },
    {
        icon: <MDMSIcon />,
        name: 'MD/MS',
        description: 'Specialized resources for post-graduate medical entrance exams.',
    },
    {
        icon: <NursingIcon />,
        name: 'Nursing',
        description: 'Extensive question banks for nursing licensing and entrance tests.',
    },
];

const CategoryCard: React.FC<Category> = ({ icon, name, description }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 hover:shadow-lg transition-shadow flex flex-col h-full">
        <div className="inline-block bg-brand-blue-light p-3 rounded-xl mb-5 self-start">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-text mb-2">{name}</h3>
        <p className="text-brand-gray leading-relaxed flex-grow mb-4">{description}</p>
        <a href="#" className="mt-auto text-sm font-semibold text-brand-blue hover:underline">
            View Details &rarr;
        </a>
    </div>
);


const ExamCategories: React.FC = () => {
    const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>();

    return (
        <section
            ref={sectionRef}
            className={`py-16 sm:py-24 bg-brand-blue-light/50 ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 scroll-animate">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text">Explore Our Exam Categories</h2>
                    <p className="mt-4 text-lg text-brand-gray max-w-2xl mx-auto">
                        Find the right course for you. We offer a wide range of materials tailored for specific exams.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category, index) => (
                        <div key={category.name} className={`scroll-animate [transition-delay:${index * 150 + 200}ms]`}>
                            <CategoryCard {...category} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExamCategories;
import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const PricingCard: React.FC<{ price: number; title: string; subtitle: string; billingCycle: 'monthly' | 'annually' }> = ({ price, title, subtitle, billingCycle }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="mb-4 h-10 overflow-hidden">
            <div key={billingCycle} className="animate-fade-in-up-short">
                <span className="text-3xl font-bold text-brand-text">Rs. {price}</span>
                <span className="text-brand-gray">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
            </div>
        </div>
        <h3 className="text-xl font-bold text-brand-text">{title}</h3>
        <div className="mb-4 h-6 overflow-hidden">
            <div key={billingCycle} className="animate-fade-in-up-short">
                <p className="text-brand-blue font-semibold">{subtitle}</p>
            </div>
        </div>
        <p className="text-brand-gray text-sm mb-6 flex-grow">We don't like to brag, but we don't mind letting our students do it for us. Here are a few nice things folks have said about our services over the years.</p>
        <button className="w-full py-2 px-4 border border-brand-blue text-brand-blue rounded-lg font-semibold hover:bg-brand-blue-light transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue mt-auto">
            Buy Now
        </button>
    </div>
);

const SupportSection: React.FC = () => (
    <div className="space-y-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 scroll-animate [transition-delay:400ms]">
            <div className="flex items-start gap-6">
                <div className="relative w-24 h-24 flex-shrink-0">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path className="text-gray-200"
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3" />
                        <path className="text-brand-blue satisfaction-circle"
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                             />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-brand-text satisfaction-text">100%</div>
                </div>
                <div>
                    <h4 className="font-bold text-xl text-brand-text mb-2">Unwavering Commitment to Quality</h4>
                    <p className="text-brand-gray">
                       We stand behind our platform. Our <span className="font-semibold text-brand-blue">high-yield question banks</span> and <span className="font-semibold text-brand-blue">realistic test simulations</span> are meticulously crafted to ensure you're fully prepared. We believe that <span className="font-semibold text-brand-text">consistent practice is the key to success,</span> and our platform provides the perfect environment to help you pass your exams with confidence. Your success is our top priority, guaranteed.
                    </p>
                    <img src="https://i.imgur.com/3Z4y6Yg.png" alt="Certificate of Achievement" className="mt-4 rounded-lg shadow-sm w-full h-auto object-cover" />
                </div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 scroll-animate [transition-delay:600ms]">
            <h4 className="font-bold text-brand-text mb-4">24/7 Support</h4>
            <div className="space-y-3">
                {['Kadin Schleifer', 'Jaxson Siphron', 'Allison Vetrovs', 'Jaxson Siphron'].map((name, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <img src={`https://picsum.photos/id/2${i + 1}/40/40`} alt={name} className="w-8 h-8 rounded-full" />
                        <div>
                            <p className="font-medium text-sm text-brand-text">{name}</p>
                            <p className="text-xs text-brand-gray">M.tech IT & Tech CS</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 scroll-animate [transition-delay:800ms]">
             <h3 className="text-xl font-bold text-brand-text mb-2">Let us handle the best.</h3>
             <p className="text-brand-gray text-sm mb-4">We don't like to brag, but we don't mind letting our students do it for us. Here are a few nice things folks have said about our services over the years.</p>
             <button className="py-2 px-6 bg-brand-blue text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm hover:shadow-lg transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
                Explore More
            </button>
        </div>
    </div>
);

const pricingPlans = [
    {
        title: "Physiology Test",
        monthly: { price: 100, subtitle: "Loksewa" },
        annually: { price: 1000, subtitle: "Loksewa - Billed Annually" }
    },
    {
        title: "Pathology Test",
        monthly: { price: 100, subtitle: "NMCLE" },
        annually: { price: 1000, subtitle: "NMCLE - Billed Annually" }
    },
    {
        title: "Cardiology Test",
        monthly: { price: 100, subtitle: "MD/MS" },
        annually: { price: 1000, subtitle: "MD/MS - Billed Annually" }
    }
];

const PricingAndSupport: React.FC = () => {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');
    const [sectionRef, isVisible] = useIntersectionObserver<HTMLElement>();

    return (
        <section 
            ref={sectionRef}
            className={`py-16 sm:py-24 bg-brand-blue-light/50 ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2">
                        <div className="text-center lg:text-left mb-8 scroll-animate">
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text">Fair & Simple Pricing For All</h2>
                            <p className="mt-4 text-lg text-brand-gray">We don't like to brag, but we don't mind letting our students do it for us</p>
                        </div>

                        <div className="flex justify-center lg:justify-start mb-8 scroll-animate [transition-delay:200ms]">
                            <div className="bg-white/60 backdrop-blur-sm p-1 rounded-lg flex space-x-1 border border-gray-200/80">
                                <button
                                    onClick={() => setBillingCycle('monthly')}
                                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                                        billingCycle === 'monthly' ? 'bg-brand-blue text-white shadow-sm' : 'text-brand-gray hover:bg-white/50'
                                    }`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setBillingCycle('annually')}
                                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors relative ${
                                        billingCycle === 'annually' ? 'bg-brand-blue text-white shadow-sm' : 'text-brand-gray hover:bg-white/50'
                                    }`}
                                >
                                    Annually
                                    <span className="absolute -top-2.5 -right-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-badge-pulse">
                                        Save 15%
                                    </span>
                                </button>
                            </div>
                        </div>
                        
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                             {pricingPlans.map((plan, index) => (
                                <div key={plan.title} className={`scroll-animate [transition-delay:${(index * 200) + 400}ms]`}>
                                    <PricingCard
                                        price={plan[billingCycle].price}
                                        title={plan.title}
                                        subtitle={plan[billingCycle].subtitle}
                                        billingCycle={billingCycle}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-12 scroll-animate [transition-delay:800ms]">
                            <button className="bg-brand-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-sm hover:shadow-lg transform transition hover:-translate-y-px hover:scale-105 duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
                                View All Packages
                            </button>
                        </div>
                    </div>
                    <div className="lg:mt-12">
                        <SupportSection />
                    </div>
                </div>
            </div>
        </section>
    )
};

export default PricingAndSupport;
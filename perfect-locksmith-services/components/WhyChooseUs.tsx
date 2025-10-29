import React from 'react';
import { ClockIcon, ShieldCheckIcon, LightningBoltIcon, CreditCardIcon } from './Icons';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: <ClockIcon className="h-8 w-8 text-accent" />,
      title: "24/7 Availability",
      text: "We're here for you day or night, weekends and holidays. Your emergency is our priority."
    },
    {
      icon: <ShieldCheckIcon className="h-8 w-8 text-accent" />,
      title: "Licensed & Insured",
      text: "Our technicians are fully licensed, bonded, and insured for your protection and peace of mind."
    },
    {
      icon: <LightningBoltIcon className="h-8 w-8 text-accent" />,
      title: "Fast Response Time",
      text: "We pride ourselves on our rapid response, ensuring we get to you quickly when you need us most."
    },
    {
      icon: <CreditCardIcon className="h-8 w-8 text-accent" />,
      title: "Upfront & Fair Pricing",
      text: "No hidden fees. We provide clear, competitive pricing before any work begins."
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-extrabold text-primary mb-6">Why Choose Perfect Locksmith?</h2>
            <p className="text-lg text-gray-600 mb-8">
              When you're in a jam, you need a locksmith you can trust. We combine expertise with a commitment to customer satisfaction.
            </p>
            <div className="space-y-6">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark">{item.title}</h3>
                    <p className="text-gray-600 mt-1">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://picsum.photos/id/106/800/900" 
              alt="Professional locksmith working" 
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
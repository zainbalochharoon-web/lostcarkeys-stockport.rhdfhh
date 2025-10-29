import React from 'react';
import type { Service } from '../types';
import { HomeIcon, CarIcon, BuildingIcon, ClockIcon } from './Icons';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out border-t-4 border-accent">
    <div className="mb-6 text-primary">
      {/* Fix: The type for service.icon in types.ts was made more specific to allow passing className. */}
      {React.cloneElement(service.icon, { className: 'h-16 w-16' })}
    </div>
    <h3 className="text-2xl font-bold text-dark mb-3">{service.title}</h3>
    <p className="text-gray-600 leading-relaxed">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <HomeIcon />,
      title: 'Residential Locksmith',
      description: 'From lockouts to re-keying and new lock installations, we secure your home and give you peace of mind.',
    },
    {
      icon: <BuildingIcon />,
      title: 'Commercial Locksmith',
      description: 'Protect your business with high-security locks, master key systems, and access control solutions.',
    },
    {
      icon: <CarIcon />,
      title: 'Automotive Locksmith',
      description: 'Lost your car keys? We can create new ones, including transponder keys, and get you back on the road.',
    },
    {
      icon: <ClockIcon />,
      title: '24/7 Emergency Service',
      description: 'Locked out at 3 AM? Our emergency team is on standby around the clock to help you in any situation.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-primary">Our Services</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of locksmith services to meet all your security needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

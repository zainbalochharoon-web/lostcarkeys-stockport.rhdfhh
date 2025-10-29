
import React from 'react';
import type { Testimonial } from '../types';
import { StarIcon } from './Icons';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col h-full border-t-4 border-primary">
    <div className="flex mb-4" role="img" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-accent' : 'text-gray-300'}`} aria-hidden="true" />
      ))}
    </div>
    <blockquote className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</blockquote>
    <div>
      <p className="font-bold text-dark">{testimonial.name}</p>
      <p className="text-sm text-gray-600">{testimonial.location}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      quote: "Locked myself out of my house at midnight. Perfect Locksmith was there in 20 minutes and got me back inside without any damage. Lifesavers!",
      name: "Sarah J.",
      location: "San Francisco, CA",
      rating: 5,
    },
    {
      quote: "Needed to re-key all the locks at our new office. The technician was professional, efficient, and gave us a great price. Highly recommended.",
      name: "Mark T.",
      location: "Oakland, CA",
      rating: 5,
    },
    {
      quote: "Lost my car keys and the dealership quoted me a fortune. These guys came to my location and made a new key for half the price. Amazing service!",
      name: "Emily R.",
      location: "Berkeley, CA",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-primary">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We're proud of our work, but don't just take our word for it.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
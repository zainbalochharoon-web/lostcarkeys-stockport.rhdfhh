import React from 'react';

export interface Service {
  // Fix: Changed type from React.ReactElement to a more specific type that accepts a className prop, resolving the cloneElement error.
  icon: React.ReactElement<{ className?: string }>;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  rating: number;
}

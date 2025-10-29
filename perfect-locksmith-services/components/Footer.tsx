
import React from 'react';
import { KeyIcon } from './Icons';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-dark text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 lg:col-span-2">
            <a href="#" aria-label="Perfect Locksmith Homepage" className="flex items-center space-x-2 text-white mb-4">
              <KeyIcon className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold">Perfect Locksmith</span>
            </a>
            <p className="max-w-md">
              Your trusted partner for all locksmith and security needs. Providing fast, reliable, and professional services 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-accent transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <a href="tel:123-456-7890" className="hover:text-accent transition-colors">Emergency: (123) 456-7890</a>
              </li>
              <li className="flex items-center">
                <a href="mailto:contact@perfectlocksmith.com" className="hover:text-accent transition-colors">contact@perfectlocksmith.com</a>
              </li>
              <li>
                <p>123 Security Lane, Safe City, 12345</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Perfect Locksmith. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
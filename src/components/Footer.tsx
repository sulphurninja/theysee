'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Mail, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Heart,
  Palette,
  Award,
  Users,
  Sparkles
} from 'lucide-react';

const footerLinks = {
  collections: [
    { name: 'Luxury Wallpapers', href: '/collections/luxury-wallpapers' },
    { name: 'Modern Murals', href: '/collections/modern-murals' },
    { name: 'Artistic Décor', href: '/collections/artistic-decor' },
    { name: 'Custom Designs', href: '/collections/custom-design' },
    { name: 'New Arrivals', href: '/collections/new-arrivals' },
    { name: 'Sale Items', href: '/collections/sale' }
  ],
  shopping: [
    { name: 'Minimalist Calm', href: '/mood/minimalist-calm' },
    { name: 'Bold Statement', href: '/mood/bold-statement' },
    { name: 'Bedroom Retreat', href: '/mood/bedroom-retreat' },
    { name: 'Office Edge', href: '/mood/office-edge' },
    { name: 'Gift Cards', href: '/gift-cards' },
    { name: 'Lookbook', href: '/lookbook' }
  ],
  support: [
    { name: 'Installation Guide', href: '/help/installation-guide' },
    { name: 'Care Instructions', href: '/help/care-instructions' },
    { name: 'Returns & Exchanges', href: '/help/returns' },
    { name: 'Shipping Info', href: '/help/shipping' },
    { name: 'Size Guide', href: '/help/size-guide' },
    { name: 'Contact Us', href: '/contact' }
  ],
  company: [
    { name: 'Our Story', href: '/about' },
    { name: 'The Studio', href: '/studio' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press Kit', href: '/press' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Partnerships', href: '/partnerships' }
  ]
};

const socialLinks = [
  { 
    name: 'Instagram', 
    href: 'https://instagram.com/designbeyondwalls', 
    icon: Instagram,
    followers: '125K',
    color: 'from-pink-500 to-orange-500'
  },
  { 
    name: 'Twitter', 
    href: 'https://twitter.com/designbeyond', 
    icon: Twitter,
    followers: '48K',
    color: 'from-blue-400 to-blue-600'
  },
  { 
    name: 'Facebook', 
    href: 'https://facebook.com/designbeyondwalls', 
    icon: Facebook,
    followers: '85K',
    color: 'from-blue-600 to-indigo-600'
  }
];

const stats = [
  { label: 'Happy Customers', value: '50,000+', icon: Users },
  { label: 'Design Awards', value: '25+', icon: Award },
  { label: 'Art Pieces', value: '2,500+', icon: Palette },
  { label: 'Countries Served', value: '45+', icon: MapPin }
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer 
      ref={footerRef}
      className="relative bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden"
    >
      {/* Atmospheric Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-orange-600/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-indigo-600/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className={`border-b border-white/10 py-16 md:py-20 transition-all duration-1000 ${
          isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
        }`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 mb-6">
                <Sparkles className="text-orange-500" size={28} />
                <span className="text-orange-400 uppercase tracking-widest font-medium text-sm">
                  Join Our Creative Community
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
                  Design Inspiration
                </span>
                <br />
                <span className="text-white">Delivered Weekly</span>
              </h2>
              
              <p className="text-lg md:text-xl font-light text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                Get exclusive access to new collections, behind-the-scenes content, 
                and design tips from our studio artists.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-6 py-4 bg-white/5 border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/10 transition-all duration-300"
                      required
                    />
                    <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  </div>
                  <button 
                    type="submit"
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/25 flex items-center justify-center space-x-2"
                  >
                    <span>{isSubscribed ? 'Subscribed!' : 'Subscribe'}</span>
                    {!isSubscribed && <ArrowRight size={18} />}
                    {isSubscribed && <Heart size={18} />}
                  </button>
                </div>
              </form>

              {/* Social Proof */}
              <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm text-gray-400">
                <span>Join 25,000+ design enthusiasts</span>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 bg-gray-600 rounded-full border-2 border-gray-900" />
                    ))}
                  </div>
                  <span>Rated 4.9/5 ⭐</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            
            {/* Stats Section */}
            <div className={`mb-16 transition-all duration-1000 delay-300 ${
              isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
            }`}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center group">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500/20 to-indigo-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <stat.icon size={24} className="text-orange-400" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Links Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16 transition-all duration-1000 delay-500 ${
              isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
            }`}>
              
              {/* Brand Column */}
              <div className="lg:col-span-2">
                <Link href="/" className="inline-block mb-6 group">
                  <div className="font-serif text-2xl font-bold tracking-wide">
                                <img src='/logo.png' className='h-10' />

                  </div>
                </Link>
                
                <p className="text-gray-300 leading-relaxed mb-6 max-w-sm">
                  Transform your space with premium wallpapers, modern murals, and artful décor. 
                  Where artistic vision meets interior design excellence.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3 text-sm text-gray-400 mb-6">
                  <div className="flex items-center space-x-3">
                    <MapPin size={16} className="text-orange-400" />
                    <span>123 Design District, Creative City, NY 10001</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone size={16} className="text-orange-400" />
                    <span>+1 (555) 123-WALL</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail size={16} className="text-orange-400" />
                    <span>hello@designbeyondwalls.com</span>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="group relative"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${social.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300 relative overflow-hidden`}>
                        <social.icon size={20} className="text-white relative z-10" />
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                        <div className="bg-black/90 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap">
                          {social.followers} followers
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black/90 rotate-45" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Collections */}
              <div>
                <h3 className="text-white font-serif text-lg font-semibold mb-6 relative">
                  Collections
                  <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-orange-400 rounded-full" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.collections.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                        <ArrowRight size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shopping */}
              <div>
                <h3 className="text-white font-serif text-lg font-semibold mb-6 relative">
                  Shop by Mood
                  <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-orange-400 rounded-full" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.shopping.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                        <ArrowRight size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="text-white font-serif text-lg font-semibold mb-6 relative">
                  Customer Care
                  <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-orange-400 rounded-full" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.support.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                        <ArrowRight size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-white font-serif text-lg font-semibold mb-6 relative">
                  Our Story
                  <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-orange-400 rounded-full" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                        <ArrowRight size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className={`flex flex-wrap justify-center items-center gap-8 mb-12 py-8 border-y border-white/10 transition-all duration-1000 delay-700 ${
              isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
            }`}>
              <div className="flex items-center space-x-2 text-gray-400">
                <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <span className="text-sm">Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                </div>
                <span className="text-sm">Free Shipping $150+</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                </div>
                <span className="text-sm">30-Day Returns</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full" />
                </div>
                <span className="text-sm">Expert Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t border-white/10 py-8 transition-all duration-1000 delay-900 ${
          isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
        }`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              
              {/* Copyright */}
              <div className="text-center lg:text-left">
                <p className="text-gray-400 text-sm">
                  © 2025 Theysee Studio. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Crafted with <Heart size={12} className="inline text-red-400" /> in our design studio
                </p>
              </div>
              
              {/* Legal Links */}
              <div className="flex flex-wrap justify-center lg:justify-end items-center space-x-6 text-sm">
                <Link href="/privacy" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Terms of Service
                </Link>
                <Link href="/accessibility" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Accessibility
                </Link>
                <Link href="/sitemap" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
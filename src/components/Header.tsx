'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShoppingBag, Heart, Search, Menu, X, User, Globe, Palette, Sparkles } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef<HTMLElement>(null);

  // Enhanced scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
      
      // Active section detection
      const sections = ['collections', 'bestsellers', 'mood', 'process', 'blog'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(current || '');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileMenuOpen && headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const navItems = [
    { label: 'Collections', href: '/collections', icon: Palette, description: 'Curated artistic wallpapers' },
    { label: 'Murals', href: '/murals', icon: Sparkles, description: 'Large-scale wall art' },
    { label: 'Décor', href: '/decor', icon: Globe, description: 'Complementary art objects' },
    { label: 'Custom Design', href: '/custom', icon: User, description: 'Bespoke creations' },
    { label: 'The Studio', href: '/studio', icon: Heart, description: 'Our creative process' }
  ];

  return (
    <header 
      ref={headerRef}
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-xl py-3 md:py-4 border-b border-white/10' 
          : 'bg-transparent py-4 md:py-6'
      } ${className}`}
    >
      <nav className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="group relative">
          <div className="font-serif text-lg md:text-2xl font-bold tracking-wide">
            {/* <span className="bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
              Theysee
            </span> */}
            <img src='/logo.png' className='h-10' />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navItems.map((item) => (
            <Link 
              key={item.label}
              href={item.href} 
              className={`flex items-center space-x-2 transition-all duration-300 hover:text-orange-400 ${
                activeSection === item.label.toLowerCase() ? 'text-orange-400' : 'text-white'
              }`}
            >
              <item.icon size={16} className="opacity-70 group-hover:opacity-100 transition-opacity" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          
          {/* Search Toggle */}
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`p-2 rounded-full transition-all duration-300 hover:bg-white/10 ${
              isSearchOpen ? 'text-orange-400 bg-orange-400/10' : 'text-white hover:text-orange-400'
            }`}
            aria-label="Toggle search"
          >
            <Search size={18} className="md:w-5 md:h-5" />
          </button>

          {/* Favorites */}
          <button 
            className="relative p-2 rounded-full hover:bg-white/10 hover:text-orange-400 transition-all duration-300"
            aria-label="View favorites"
          >
            <Heart size={18} className="md:w-5 md:h-5" />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center font-semibold">
                {favoriteCount}
              </span>
            )}
          </button>

          {/* Shopping Cart */}
          <button 
            className="relative p-2 rounded-full hover:bg-white/10 hover:text-orange-400 transition-all duration-300"
            aria-label="View cart"
          >
            <ShoppingBag size={18} className="md:w-5 md:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 rounded-full hover:bg-white/10 hover:text-orange-400 transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      <div className={`overflow-hidden transition-all duration-500 ${
        isSearchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="container mx-auto px-4 md:px-6 py-4 border-t border-white/10">
          <div className="relative max-w-xl md:max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search collections, moods, designs..."
              className="w-full bg-white/5 border border-white/20 rounded-full px-4 md:px-6 py-3 md:py-4 text-sm md:text-base text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/10 transition-all duration-300"
              autoFocus={isSearchOpen}
            />
            <Search size={18} className="absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        <div className={`absolute top-0 right-0 w-full max-w-xs h-full bg-black/95 backdrop-blur-xl border-l border-white/10 transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="font-serif text-lg font-bold">Menu</div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-4 mb-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-xs text-gray-400">{item.description}</div>
                  </div>
                </Link>
              ))}
            </nav>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 rounded-full transition-all hover:from-orange-600 hover:to-orange-700">
                Start Shopping
              </button>
              <button className="w-full border border-white/20 text-white font-medium py-3 rounded-full transition-all hover:bg-white/5">
                Custom Design
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
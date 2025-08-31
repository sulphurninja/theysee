'use client';

import { useEffect, useRef, useState } from 'react';
import Hero from '@/components/Hero';
import Collections from '@/components/Collections';
import BestSellers from '@/components/BestSellers';
import ShopByMood from '@/components/ShopByMood';
import StudioProcess from '@/components/StudioProcess';
import InspirationBlog from '@/components/InspirationBlog';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ShoppingBag, X, Plus, Minus, ArrowRight } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Loading sequence
    const timer = setTimeout(() => setIsLoading(false), 1500);

    // Enhanced scroll handling with progress tracking
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / maxScroll) * 100;

      setScrollProgress(progress);

      // Simple parallax for floating elements (reduced for mobile performance)
      if (window.innerWidth > 768) {
        const floatingElements = document.querySelectorAll('.floating-atmospheric');
        floatingElements.forEach((element, index) => {
          const rate = scrolled * (-0.1 + index * 0.05);
          (element as HTMLElement).style.transform = `translateY(${rate}px)`;
        });
      }
    };

    // Intersection Observer for reveal animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          // Stagger animations for children
          if (entry.target.classList.contains('stagger-children')) {
            const children = entry.target.querySelectorAll('.stagger-item');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('revealed');
              }, index * 100);
            });
          }
        }
      });
    }, observerOptions);

    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial call
    handleScroll();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Cart management
  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Loading screen
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center px-4">
          <img src='/logo.png' className='h-10' />

          <div className="text-2xl md:text-4xl font-serif font-bold mb-8 animate-pulse bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
            Design Beyond Walls
          </div>
          <div className="w-48 md:w-64 h-1 bg-gray-800 rounded-full mx-auto">
            <div className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen relative">
      <Header />

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 z-40 h-0.5 md:h-1 bg-black/20">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main>
        <Hero />
        <Collections />
        <BestSellers />
        <ShopByMood />
        <StudioProcess />
        <InspirationBlog />
      </main>
      <Footer />

      {/* Floating Cart */}
      <div className={`floating-cart ${isCartOpen ? 'open' : ''}`}>
        <div className="h-full flex flex-col">
          {/* Cart Header */}
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <ShoppingBag size={20} className="text-orange-400" />
              <div>
                <h3 className="font-semibold text-lg">Your Collection</h3>
                <p className="text-sm text-gray-400">{cartCount} items</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-8 md:py-12">
                <ShoppingBag size={40} className="mx-auto mb-4 text-gray-600" />
                <p className="text-gray-400 mb-4">Your cart is empty</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="btn-cinematic px-4 py-2 text-sm"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white/5 rounded-xl p-3 md:p-4 border border-white/10">
                    <div className="flex items-start space-x-3 md:space-x-4">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                        {item.variant && (
                          <p className="text-xs text-gray-400">{item.variant}</p>
                        )}
                        <p className="text-orange-400 font-bold text-sm">${item.price}</p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <X size={14} />
                        </button>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-6 text-center text-xs">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-white/10 p-4 md:p-6 space-y-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span className="text-orange-400">${cartTotal.toFixed(2)}</span>
              </div>
              <button className="w-full btn-primary-art py-3 md:py-4 flex items-center justify-center space-x-2 text-sm md:text-base">
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full btn-cinematic py-2 md:py-3 text-sm"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cart Toggle Button (when closed) */}
      {!isCartOpen && cartCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-12 h-12 md:w-16 md:h-16 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 z-40"
        >
          <ShoppingBag size={20} className="text-white" />
          <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-red-500 text-white text-xs w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center font-bold">
            {cartCount}
          </span>
        </button>
      )}

      {/* Enhanced Floating Atmospheric Elements (Desktop Only) */}
      <div className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="floating-atmospheric absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-orange-600/10 to-transparent rounded-full blur-xl opacity-70" />
        <div className="floating-atmospheric absolute top-1/3 right-20 w-48 h-48 bg-gradient-to-br from-indigo-600/10 to-transparent rounded-full blur-xl opacity-50" />
        <div className="floating-atmospheric absolute bottom-1/3 left-1/4 w-24 h-24 bg-gradient-to-br from-emerald-600/10 to-transparent rounded-full blur-xl opacity-60" />
        <div className="floating-atmospheric absolute top-3/4 right-1/3 w-36 h-36 bg-gradient-to-br from-violet-600/10 to-transparent rounded-full blur-xl opacity-40" />
      </div>
    </div>
  );
}
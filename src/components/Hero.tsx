'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Volume2, VolumeX, Play, ArrowRight, Sparkles } from 'lucide-react';

const heroImages = [
  {
    src: "/1.webp",
    alt: "Ethereal abstract wallpaper in living room",
    mood: "serene"
  },
  {
    src: "/2.webp", 
    alt: "Bold geometric mural in modern office",
    mood: "energetic"
  },
  {
    src: "/3.webp",
    alt: "Botanical luxury wallpaper in bedroom",
    mood: "organic"
  },
  {
    src: "/4.webp",
    alt: "Minimalist textural design in gallery",
    mood: "refined"
  }
];

const testimonials = [
  {
    text: "Transformed our space into an art gallery",
    author: "Sarah Chen, Interior Designer"
  },
  {
    text: "Every wall tells a story now",
    author: "Marcus Rodriguez, Architect"
  },
  {
    text: "Pure artistic excellence",
    author: "Elena Vasquez, Art Collector"
  }
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setMounted(true);
    setIsVisible(true);
    
    // Auto-rotate images
    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    // Auto-rotate testimonials
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => {
      clearInterval(imageInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  // Generative canvas background
  useEffect(() => {
    if (!mounted || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    let animationFrame: number;
    let time = 0;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Create flowing organic shapes
      for (let i = 0; i < 3; i++) {
        const offsetX = Math.sin(time * 0.008 + i) * 150;
        const offsetY = Math.cos(time * 0.012 + i) * 100;
        const radius = 300 + Math.sin(time * 0.01 + i) * 100;
        
        const gradient = ctx.createRadialGradient(
          centerX + offsetX, centerY + offsetY, 0,
          centerX + offsetX, centerY + offsetY, radius
        );
        
        const colors = ['#d4704a', '#4338ca', '#059669'];
        gradient.addColorStop(0, `${colors[i]}10`);
        gradient.addColorStop(0.5, `${colors[i]}05`);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX + offsetX, centerY + offsetY, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      time++;
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [mounted]);

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (audioRef.current) {
      if (soundEnabled) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-black to-gray-900">
      
      {/* Generative Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      />
      
      {/* Main Content Container */}
      <div className="container mx-auto mt-12 px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-20">
          
          {/* Left Content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6">
              <Sparkles size={16} className="text-orange-400" />
              <span className="text-sm text-gray-300">Premium Art Collection</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
                Transform Space
              </span>
              <br />
              <span className="text-white">Into Art</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl lg:text-2xl font-light text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Where premium wallpapers meet gallery curation. Where walls become canvases for inspired living.
            </p>

            {/* Testimonial Rotator */}
            <div className={`mb-8 transition-all duration-500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              <div className="italic text-gray-400 mb-2">
                "{testimonials[currentTestimonial].text}"
              </div>
              <div className="text-sm text-orange-400">
                — {testimonials[currentTestimonial].author}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Link 
                href="/collections" 
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/25"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Explore Collections</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link 
                href="/custom" 
                className="border-2 border-white/20 hover:border-white/40 text-white font-medium px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-105"
              >
                Custom Commission
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-orange-400">500+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Designs</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-orange-400">50k+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Happy Homes</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-orange-400">98%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image Gallery */}
          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            
            {/* Main Featured Image */}
            <div className="relative group">
              <div className="aspect-[3/4] md:aspect-[4/5] relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={heroImages[currentImageIndex].src}
                  alt={heroImages[currentImageIndex].alt}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                
                {/* Image Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-white">
                    <div className="text-sm font-medium mb-1">{heroImages[currentImageIndex].mood}</div>
                    <div className="text-xs text-gray-300">{heroImages[currentImageIndex].alt}</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-transparent rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}} />
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex justify-center mt-6 space-x-3">
              {heroImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'ring-2 ring-orange-400 opacity-100' 
                      : 'opacity-50 hover:opacity-75'
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={`Thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Mood Indicators */}
            <div className="flex justify-center mt-4 space-x-2">
              {heroImages.map((image, index) => (
                <div
                  key={index}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'w-8 bg-orange-400' 
                      : 'w-2 bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sound Control */}
      <button 
        onClick={toggleSound}
        className="fixed bottom-6 right-6 w-12 h-12 md:w-14 md:h-14 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-colors z-20 border border-white/10"
        aria-label="Toggle ambient sound"
      >
        {soundEnabled ? (
          <Volume2 size={20} className="text-orange-400" />
        ) : (
          <VolumeX size={20} className="text-gray-400" />
        )}
      </button>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-orange-500 to-transparent rounded-full mt-2" />
        </div>
      </div>
      
      {/* Hidden audio element */}
      <audio ref={audioRef} loop preload="none">
        <source src="/serene.mp3" type="audio/mpeg" />
      </audio>
    </section>
  );
}
'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Heart, ShoppingCart, Eye, Star, Zap, Award, TrendingUp } from 'lucide-react';

const bestSellers = [
    {
        id: 1,
        name: "Liquid Gold Abstractions",
        price: 289,
        originalPrice: 349,
        image: "/cover.webp",
        category: "Digital Art Wallpaper",
        rating: 4.9,
        reviews: 247,
        badge: "Best Seller",
        badgeIcon: Award,
        mood: "luxurious",
        colors: ["#d97706", "#f59e0b", "#fbbf24"],
        inStock: true,
        featured: true
    },
    {
        id: 2,
        name: "Geometric Zen Gardens",
        price: 459,
        originalPrice: null,
            image: "/cover2.webp",
        category: "Modern Mural Collection",
        rating: 4.8,
        reviews: 156,
        badge: "New Release",
        badgeIcon: Zap,
        mood: "minimalist",
        colors: ["#1f2937", "#4b5563", "#9ca3af"],
        inStock: true,
        featured: false
    },
    {
        id: 3,
        name: "Botanical Noir Series",
        price: 329,
        originalPrice: 399,
          image: "/cover3.webp",
        category: "Luxury Wallpaper",
        rating: 4.9,
        reviews: 203,
        badge: "Trending",
        badgeIcon: TrendingUp,
        mood: "dramatic",
        colors: ["#059669", "#065f46", "#064e3b"],
        inStock: true,
        featured: false
    },
    {
        id: 4,
        name: "Marble Dreamscapes",
        price: 399,
        originalPrice: null,
          image: "/cover4.webp",
        category: "Textural Collection",
        rating: 4.7,
        reviews: 178,
        badge: "Limited Edition",
        badgeIcon: Star,
        mood: "elegant",
        colors: ["#78716c", "#a3a3a3", "#d6d3d1"],
        inStock: true,
        featured: false
    },
    {
        id: 5,
        name: "Cosmic Ink Flows",
        price: 449,
        originalPrice: 529,
        image: "/api/placeholder/500/600",
        category: "Abstract Mural",
        rating: 4.8,
        reviews: 134,
        badge: "Gallery Pick",
        badgeIcon: Eye,
        mood: "cosmic",
        colors: ["#4338ca", "#6366f1", "#8b5cf6"],
        inStock: false,
        featured: false
    },
    {
        id: 6,
        name: "Scandinavian Textures",
        price: 259,
        originalPrice: 319,
        image: "/api/placeholder/500/600",
        category: "Nordic Collection",
        rating: 4.6,
        reviews: 289,
        badge: "Customer Favorite",
        badgeIcon: Heart,
        mood: "cozy",
        colors: ["#f3f4f6", "#e5e7eb", "#d1d5db"],
        inStock: true,
        featured: false
    }
];

export default function BestSellers() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
    const [favorites, setFavorites] = useState<number[]>([]);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const toggleFavorite = (productId: number) => {
        setFavorites(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    };

    const addToCart = (product: typeof bestSellers[0]) => {
        // Cart logic here
        console.log('Adding to cart:', product.name);
    };

    const visibleProducts = bestSellers.slice(currentSlide, currentSlide + 4);

    return (
        <section
            ref={sectionRef}
            className="exhibition-section py-32 px-6 bg-gradient-to-b from-gray-900/30 to-black/50"
        >
            <div className="container mx-auto">
                {/* Section Header */}
                <div className={`flex justify-between items-end mb-20 transition-all duration-1000 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div>
                        <div className="inline-flex items-center gap-4 mb-6">
                            <Award className="text-orange-500" size={32} />
                            <span className="text-orange-400 uppercase tracking-widest font-medium">
                                Gallery Favorites
                            </span>
                        </div>
                        <h2 className="manifesto-title mb-6">
                            Most Coveted
                            <br />
                            Creations
                        </h2>
                        <p className="text-xl font-light leading-relaxed max-w-2xl opacity-90">
                            These are the pieces that transform spaces and capture hearts.
                            <br />
                            Discover what inspires our community.
                        </p>
                    </div>

                    {/* Navigation Controls */}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="text-sm text-gray-400">
                            {currentSlide + 1}-{Math.min(currentSlide + 4, bestSellers.length)} of {bestSellers.length}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentSlide(Math.max(0, currentSlide - 4))}
                                disabled={currentSlide === 0}
                                className="w-12 h-12 rounded-full border border-white/20 hover:border-orange-400 hover:bg-orange-400/10 transition-all flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                ←
                            </button>
                            <button
                                onClick={() => setCurrentSlide(Math.min(bestSellers.length - 4, currentSlide + 4))}
                                disabled={currentSlide >= bestSellers.length - 4}
                                className="w-12 h-12 rounded-full border border-white/20 hover:border-orange-400 hover:bg-orange-400/10 transition-all flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                →
                            </button>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div
                    ref={scrollContainerRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {visibleProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className={`group cursor-pointer transition-all duration-700 hover:scale-105 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                                }`}
                            style={{ animationDelay: `${index * 150}ms` }}
                            onMouseEnter={() => setHoveredProduct(product.id)}
                            onMouseLeave={() => setHoveredProduct(null)}
                        >
                            {/* Product Image Container */}
                            <div className="product-spotlight relative overflow-hidden rounded-2xl mb-6 group-hover:shadow-2xl transition-all duration-700">
                                <div className="aspect-[4/5] relative">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000 will-change-transform"
                                    />

                                    {/* Color Palette */}
                                    <div className="absolute top-4 left-4 flex gap-1">
                                        {product.colors.map((color, colorIndex) => (
                                            <div
                                                key={colorIndex}
                                                className="w-3 h-3 rounded-full border border-white/30 shadow-sm"
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>

                                    {/* Badge */}
                                    <div className="absolute top-4 right-4">
                                        <div className="bg-black/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                                            <product.badgeIcon size={12} />
                                            {product.badge}
                                        </div>
                                    </div>

                                    {/* Stock Status */}
                                    {!product.inStock && (
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                            <span className="bg-red-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
                                                Sold Out
                                            </span>
                                        </div>
                                    )}

                                    {/* Hover Actions */}
                                    <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                                        }`}>
                                        <div className="flex gap-4">
                                            <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                                                <Eye size={20} />
                                            </button>
                                            <button
                                                onClick={() => toggleFavorite(product.id)}
                                                className={`w-12 h-12 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors ${favorites.includes(product.id)
                                                        ? 'bg-red-500 text-white hover:bg-red-600'
                                                        : 'bg-white/20 hover:bg-white/30'
                                                    }`}
                                            >
                                                <Heart size={20} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
                                            </button>
                                            <button
                                                onClick={() => addToCart(product)}
                                                disabled={!product.inStock}
                                                className="w-12 h-12 bg-orange-500 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <ShoppingCart size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Product Details */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-400 uppercase tracking-wider">
                                        {product.category}
                                    </p>
                                    <div className="flex items-center gap-1">
                                        <Star size={12} className="text-yellow-400 fill-current" />
                                        <span className="text-sm text-gray-300">{product.rating}</span>
                                        <span className="text-xs text-gray-500">({product.reviews})</span>
                                    </div>
                                </div>

                                <h3 className="font-semibold text-xl group-hover:text-orange-400 transition-colors leading-tight">
                                    {product.name}
                                </h3>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-2xl">${product.price}</span>
                                        {product.originalPrice && (
                                            <>
                                                <span className="text-gray-400 line-through text-lg">${product.originalPrice}</span>
                                                <span className="text-green-400 text-sm font-medium">
                                                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {product.inStock ? (
                                        <span className="text-green-400 text-sm">In Stock</span>
                                    ) : (
                                        <span className="text-red-400 text-sm">Sold Out</span>
                                    )}
                                </div>

                                {/* Quick Add Button */}
                                <button
                                    onClick={() => addToCart(product)}
                                    disabled={!product.inStock}
                                    className="w-full btn-cinematic py-3 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {product.inStock ? 'Add to Collection' : 'Notify When Available'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden flex justify-center items-center gap-4 mt-12">
                    <button
                        onClick={() => setCurrentSlide(Math.max(0, currentSlide - 4))}
                        disabled={currentSlide === 0}
                        className="btn-cinematic px-6 py-3 disabled:opacity-30"
                    >
                        Previous
                    </button>
                    <span className="text-sm text-gray-400">
                        {Math.floor(currentSlide / 4) + 1} / {Math.ceil(bestSellers.length / 4)}
                    </span>
                    <button
                        onClick={() => setCurrentSlide(Math.min(bestSellers.length - 4, currentSlide + 4))}
                        disabled={currentSlide >= bestSellers.length - 4}
                        className="btn-cinematic px-6 py-3 disabled:opacity-30"
                    >
                        Next
                    </button>
                </div>
            </div>
        </section>
    );
}
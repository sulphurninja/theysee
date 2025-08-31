'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Eye, Palette, Sparkles } from 'lucide-react';

const collections = [
    {
        title: "Ethereal Abstracts",
        subtitle: "Digital Paint Symphonies",
        description: "Where algorithms meet artistry in flowing, organic compositions",
        image: "/cover.webp",
        href: "/collections/ethereal-abstracts",
        mood: "transcendent",
        colors: ["#d4704a", "#4338ca", "#059669"],
        featured: true
    },
    {
        title: "Architectural Geometries",
        subtitle: "Precision & Poetry",
        description: "Clean lines that sing, bold forms that whisper sophistication",
        image: "/cover2.webp",
        href: "/collections/architectural-geometries",
        mood: "structured",
        colors: ["#1f2937", "#f59e0b", "#ef4444"],
        featured: false
    },
    {
        title: "Botanical Luxe",
        subtitle: "Nature Reimagined",
        description: "Photorealistic flora elevated to fine art status",
        image: "/cover3.webp",
        href: "/collections/botanical-luxe",
        mood: "organic",
        colors: ["#059669", "#84cc16", "#eab308"],
        featured: false
    },
    {
        title: "Textural Narratives",
        subtitle: "Touch Made Visual",
        description: "Surfaces that tell stories through depth and dimension",
        image: "/cover4.webp",
        href: "/collections/textural-narratives",
        mood: "tactile",
        colors: ["#78716c", "#a3a3a3", "#d6d3d1"],
        featured: false
    }
];

export default function Collections() {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeCollection, setActiveCollection] = useState(0);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        const handleMouseMove = (e: MouseEvent) => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                setMousePosition({
                    x: (e.clientX - rect.left) / rect.width,
                    y: (e.clientY - rect.top) / rect.height
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            observer.disconnect();
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="exhibition-section py-32 px-6 relative"
            style={{
                background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
          rgba(212, 112, 74, 0.1) 0%, 
          transparent 50%)`
            }}
        >
            <div className="container mx-auto relative z-10">
                {/* Exhibition Title */}
                <header className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="inline-flex items-center gap-4 mb-8">
                        <Palette className="text-orange-500" size={32} />
                        <span className="text-orange-400 uppercase tracking-widest font-medium">
                            Curated Exhibitions
                        </span>
                    </div>
                    <h2 className="manifesto-title mb-8">
                        Collections That
                        <br />
                        Redefine Spaces
                    </h2>
                    <p className="text-xl font-light leading-relaxed max-w-3xl mx-auto opacity-90">
                        Each collection is an immersive journey through color, texture, and form.
                        <br />
                        Choose your aesthetic adventure.
                    </p>
                </header>

                {/* Interactive Collection Grid */}
                <div className="relative">
                    {/* Featured Large Display */}
                    <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                        }`}>
                        <Link href={collections[activeCollection].href} className="group block">
                            <div className="gallery-installation relative h-[70vh] overflow-hidden">
                                <Image
                                    src={collections[activeCollection].image}
                                    alt={collections[activeCollection].title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-1000 will-change-transform"
                                />

                                {/* Color Palette Overlay */}
                                <div className="absolute top-6 right-6 flex gap-2">
                                    {collections[activeCollection].colors.map((color, index) => (
                                        <div
                                            key={index}
                                            className="w-4 h-4 rounded-full border border-white/30"
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-12">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-orange-400 uppercase tracking-wider font-medium mb-2">
                                                {collections[activeCollection].subtitle}
                                            </p>
                                            <h3 className="text-5xl font-bold mb-4 group-hover:text-orange-300 transition-colors">
                                                {collections[activeCollection].title}
                                            </h3>
                                            <p className="text-xl font-light leading-relaxed max-w-2xl opacity-90">
                                                {collections[activeCollection].description}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center text-sm opacity-70">
                                                <Eye size={16} className="mr-2" />
                                                <span>Preview Collection</span>
                                            </div>
                                            <ArrowUpRight size={32} className="text-orange-400 group-hover:scale-110 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Collection Thumbnails */}
                    <div className="grid grid-cols-4 gap-6">
                        {collections.map((collection, index) => (
                            <div
                                key={index}
                                className={`relative cursor-pointer transition-all duration-500 hover:scale-105 ${index === activeCollection ? 'ring-2 ring-orange-500' : ''
                                    } ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'}`}
                                style={{ animationDelay: `${index * 100}ms` }}
                                onMouseEnter={() => setActiveCollection(index)}
                            >
                                <div className="aspect-[3/4] relative overflow-hidden rounded-xl">
                                    <Image
                                        src={collection.image}
                                        alt={collection.title}
                                        fill
                                        className="object-cover transition-transform duration-700 hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                    {/* Mood Indicator */}
                                    <div className="absolute top-3 left-3">
                                        <div className="flex gap-1">
                                            {collection.colors.map((color, colorIndex) => (
                                                <div
                                                    key={colorIndex}
                                                    className="w-2 h-2 rounded-full"
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Collection Info */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <h4 className="font-semibold text-sm mb-1">{collection.title}</h4>
                                        <p className="text-xs opacity-70">{collection.subtitle}</p>
                                    </div>

                                    {/* Selection Indicator */}
                                    {index === activeCollection && (
                                        <div className="absolute inset-0 border-2 border-orange-500 rounded-xl animate-pulse" />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive Mood Selector */}
                <div className={`mt-20 text-center transition-all duration-1000 delay-500 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="inline-flex items-center gap-4 mb-8">
                        <Sparkles className="text-orange-500" size={24} />
                        <span className="text-orange-400 uppercase tracking-widest font-medium">
                            Shop by Aesthetic
                        </span>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {['Transcendent', 'Structured', 'Organic', 'Tactile'].map((mood, index) => (
                            <button
                                key={mood}
                                className={`btn-cinematic px-6 py-3 text-sm ${collections[activeCollection].mood === mood.toLowerCase()
                                    ? 'border-orange-500 text-orange-400'
                                    : ''
                                    }`}
                                onClick={() => setActiveCollection(index)}
                            >
                                {mood}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
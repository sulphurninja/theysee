'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Palette, Sparkles, ArrowRight, Play, Volume2 } from 'lucide-react';

const moods = [
    {
        title: "Zen Minimalism",
        description: "Clean lines, breathing space, mindful simplicity",
        fullDescription: "For souls who find beauty in restraint. These designs speak in whispers, not shouts. Every element serves a purpose, every space invites contemplation.",
        image: "/cover.webp",
        href: "/mood/zen-minimalism",
        gradient: "from-slate-600/90 to-slate-800/90",
        accent: "#64748b",
        soundscape: "zen-ambient.mp3",
        keywords: ["minimalist wallpaper", "zen design", "clean aesthetic"],
        products: 47,
        mood: "calm"
    },
    {
        title: "Maximalist Drama",
        description: "Bold patterns, rich textures, unapologetic luxury",
        fullDescription: "For the fearless who view walls as stages for self-expression. These designs command attention and reward the bold with spaces that pulse with personality.",
     image: "/cover2.webp",
        href: "/mood/maximalist-drama",
        gradient: "from-purple-600/90 to-fuchsia-800/90",
        accent: "#c026d3",
        soundscape: "dramatic-ambient.mp3",
        keywords: ["bold wallpaper", "maximalist design", "dramatic interiors"],
        products: 73,
        mood: "energetic"
    },
    {
        title: "Organic Sanctuary",
        description: "Earth tones, natural forms, biophilic harmony",
        fullDescription: "Bringing the outside in with designs that honor nature's infinite creativity. These patterns breathe life into spaces, connecting you to the organic world.",
      image: "/cover3.webp",
        href: "/mood/organic-sanctuary",
        gradient: "from-emerald-600/90 to-teal-800/90",
        accent: "#059669",
        soundscape: "forest-ambient.mp3",
        keywords: ["nature wallpaper", "organic patterns", "biophilic design"],
        products: 89,
        mood: "grounded"
    },
    {
        title: "Urban Industrial",
        description: "Raw textures, metallic accents, city energy",
        fullDescription: "For those who find poetry in concrete and beauty in the built environment. These designs celebrate the urban landscape with sophisticated edge.",
           image: "/cover4.webp",
        href: "/mood/urban-industrial",
        gradient: "from-gray-600/90 to-zinc-800/90",
        accent: "#71717a",
        soundscape: "urban-ambient.mp3",
        keywords: ["industrial wallpaper", "urban design", "modern textures"],
        products: 56,
        mood: "edgy"
    },
    {
        title: "Cosmic Transcendence",
        description: "Ethereal gradients, infinite depth, otherworldly beauty",
        fullDescription: "Designs that transport you beyond the physical realm. These cosmic compositions invite contemplation of the infinite and transform rooms into portals.",
        image: "/api/placeholder/600/800",
        href: "/mood/cosmic-transcendence",
        gradient: "from-indigo-600/90 to-violet-800/90",
        accent: "#4f46e5",
        soundscape: "cosmic-ambient.mp3",
        keywords: ["cosmic wallpaper", "space design", "ethereal patterns"],
        products: 34,
        mood: "transcendent"
    },
    {
        title: "Vintage Reimagined",
        description: "Classic motifs, contemporary execution, timeless appeal",
        fullDescription: "Where heritage meets innovation. These designs honor the past while speaking to contemporary sensibilities, creating spaces with soul and story.",
        image: "/api/placeholder/600/800",
        href: "/mood/vintage-reimagined",
        gradient: "from-amber-600/90 to-orange-800/90",
        accent: "#d97706",
        soundscape: "vintage-ambient.mp3",
        keywords: ["vintage wallpaper", "classic design", "retro patterns"],
        products: 62,
        mood: "nostalgic"
    }
];

export default function ShopByMood() {
    const [selectedMood, setSelectedMood] = useState<number | null>(null);
    const [hoveredMood, setHoveredMood] = useState<number | null>(null);
    const [playingSound, setPlayingSound] = useState<number | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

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

    const playMoodSound = (index: number) => {
        // Stop all other sounds
        audioRefs.current.forEach((audio, i) => {
            if (audio && i !== index) {
                audio.pause();
                audio.currentTime = 0;
            }
        });

        if (playingSound === index) {
            setPlayingSound(null);
            audioRefs.current[index]?.pause();
        } else {
            setPlayingSound(index);
            audioRefs.current[index]?.play();
        }
    };

    return (
        <section
            ref={sectionRef}
            className="exhibition-section py-32 px-6 relative overflow-hidden"
        >
            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="inline-flex items-center gap-4 mb-8">
                        <Palette className="text-orange-500" size={32} />
                        <span className="text-orange-400 uppercase tracking-widest font-medium">
                            Aesthetic Journeys
                        </span>
                    </div>
                    <h2 className="manifesto-title mb-8">
                        Shop by
                        <br />
                        Inner Mood
                    </h2>
                    <p className="text-xl font-light leading-relaxed max-w-3xl mx-auto opacity-90">
                        Every space has a personality waiting to emerge. Let your intuition guide you
                        <br />
                        to designs that resonate with your soul's aesthetic language.
                    </p>
                </div>

                {/* Mood Selection Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {moods.map((mood, index) => (
                        <div key={index} className="relative group">
                            {/* Hidden audio element */}
                            <audio
                                ref={el => audioRefs.current[index] = el}
                                loop
                                preload="none"
                            >
                                <source src={`/soundscapes/${mood.soundscape}`} type="audio/mpeg" />
                            </audio>

                            <div
                                className={`mood-card relative cursor-pointer transition-all duration-700 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                                    } ${selectedMood === index ? 'scale-105 z-10' : ''}`}
                                style={{ animationDelay: `${index * 150}ms` }}
                                onMouseEnter={() => setHoveredMood(index)}
                                onMouseLeave={() => setHoveredMood(null)}
                                onClick={() => setSelectedMood(selectedMood === index ? null : index)}
                            >
                                <div className="aspect-[4/5] relative overflow-hidden rounded-3xl">
                                    <Image
                                        src={mood.image}
                                        alt={`${mood.title} - ${mood.keywords.join(', ')}`}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-t ${mood.gradient} transition-opacity duration-500 ${hoveredMood === index ? 'opacity-70' : 'opacity-90'
                                        }`} />

                                    {/* Sound Control */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            playMoodSound(index);
                                        }}
                                        className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-colors"
                                    >
                                        {playingSound === index ? (
                                            <Volume2 size={16} className="text-orange-400" />
                                        ) : (
                                            <Play size={16} className="text-white" />
                                        )}
                                    </button>

                                    {/* Product Count Badge */}
                                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
                                        {mood.products} pieces
                                    </div>
                                </div>

                                {/* Mood Info */}
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-orange-300 transition-colors">
                                                {mood.title}
                                            </h3>
                                            <p className="text-gray-200 text-sm leading-relaxed opacity-90">
                                                {mood.description}
                                            </p>
                                        </div>
                                        <div className="ml-4">
                                            <div
                                                className="w-4 h-4 rounded-full border border-white/30"
                                                style={{ backgroundColor: mood.accent }}
                                            />
                                        </div>
                                    </div>

                                    {/* Expanded Description */}
                                    <div className={`overflow-hidden transition-all duration-500 ${selectedMood === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                                        }`}>
                                        <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">
                                            {mood.fullDescription}
                                        </p>
                                        <Link
                                            href={mood.href}
                                            className="inline-flex items-center text-orange-400 hover:text-orange-300 font-medium transition-colors"
                                        >
                                            Explore {mood.title} Collection
                                            <ArrowRight className="ml-2" size={16} />
                                        </Link>
                                    </div>

                                    {/* Quick Preview Button */}
                                    <div className={`transition-all duration-300 ${selectedMood !== index ? 'opacity-100' : 'opacity-0'
                                        }`}>
                                        <div className="inline-flex items-center text-orange-400 hover:text-orange-300 font-medium transition-colors text-sm">
                                            <Sparkles className="mr-2" size={16} />
                                            Tap to explore
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mood Quiz CTA */}
                <div className={`text-center transition-all duration-1000 delay-800 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="bg-gradient-to-r from-orange-600/20 to-indigo-600/20 rounded-3xl p-12 backdrop-blur-sm border border-white/10">
                        <h3 className="font-serif text-3xl font-bold mb-4">
                            Not sure which mood speaks to you?
                        </h3>
                        <p className="font-light text-gray-300 mb-8 max-w-2xl mx-auto">
                            Take our aesthetic personality quiz and discover your perfect design direction
                        </p>
                        <button className="btn-primary-art hover:scale-105 transition-transform">
                            Discover My Aesthetic
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
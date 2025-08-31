'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, RotateCcw, Brush, Sparkles, Award, Package, Heart } from 'lucide-react';

const steps = [
    {
        number: "01",
        title: "Divine Inspiration",
        subtitle: "Where Art Begins",
        description: "We traverse galleries, nature's galleries, and cultural epicenters worldwide",
        detailedDescription: "Our creative pilgrimage takes us from Milanese design studios to Moroccan medinas, from Japanese zen gardens to Brazilian street art. Each journey adds layers to our creative DNA, building a vast library of textures, patterns, and emotional resonances.",
        image: "/cover.webp",
        video: "/videos/inspiration-process.mp4",
        icon: Sparkles,
        mood: "exploratory",
        duration: "2-4 weeks",
        keyActivities: ["Global trend research", "Cultural immersion", "Texture collection", "Color story development"],
        tools: ["Pantone forecasting", "Cultural archives", "Digital mood boards", "Analog sketching"]
    },
    {
        number: "02",
        title: "Conceptual Alchemy",
        subtitle: "Ideas Take Form",
        description: "Raw inspiration transforms through iterative design thinking and collaborative refinement",
        detailedDescription: "This is where magic happens. Our multidisciplinary team of artists, designers, and technologists engage in creative dialogue. Sketches evolve into digital explorations, color studies become emotional journeys, and patterns develop their own personalities through careful cultivation.",
        image: "/cover2.webp",
        video: "/videos/concept-process.mp4",
        icon: Brush,
        mood: "creative",
        duration: "3-6 weeks",
        keyActivities: ["Collaborative ideation", "Digital prototyping", "Pattern development", "Color calibration"],
        tools: ["Adobe Creative Suite", "Procreate", "3D modeling", "Color matching systems"]
    },
    {
        number: "03",
        title: "Artisanal Craft",
        subtitle: "Matter Meets Vision",
        description: "Master craftspeople bring digital dreams into tactile reality using premium materials",
        detailedDescription: "Our atelier partners represent generations of expertise in textile arts, printing techniques, and material sciences. Every piece is crafted with obsessive attention to detail, using sustainable materials and processes that honor both tradition and innovation.",
        image: "/cover3.webp",
        video: "/videos/craft-process.mp4",
        icon: Award,
        mood: "meticulous",
        duration: "4-8 weeks",
        keyActivities: ["Material selection", "Print optimization", "Quality testing", "Texture validation"],
        tools: ["High-resolution printing", "Eco-friendly inks", "Premium substrates", "Quality sensors"]
    },
    {
        number: "04",
        title: "Perfectionist Refinement",
        subtitle: "Excellence Assured",
        description: "Multiple quality gates ensure every piece meets our gallery-level standards",
        detailedDescription: "Our quality assurance process is uncompromising. Each piece undergoes multiple inspections for color accuracy, texture consistency, durability, and overall aesthetic integrity. We reject anything that doesn't meet our exacting standards.",
        image: "/cover4.webp",
        video: "/videos/quality-process.mp4",
        icon: RotateCcw,
        mood: "precise",
        duration: "1-2 weeks",
        keyActivities: ["Color matching", "Texture verification", "Durability testing", "Final approval"],
        tools: ["Spectrophotometers", "Durability chambers", "Microscopic analysis", "Light testing"]
    },
    {
        number: "05",
        title: "Curated Delivery",
        subtitle: "Art Arrives Home",
        description: "White-glove service ensures your investment arrives in perfect condition",
        detailedDescription: "The final step in our process treats each shipment like a gallery installation. Custom packaging protects your investment, while our delivery partners understand they're handling art, not just products. Your space's transformation begins the moment our creation arrives.",
        image: "/cover.webp",
        video: "/videos/delivery-process.mp4",
        icon: Package,
        mood: "caring",
        duration: "3-7 days",
        keyActivities: ["Custom packaging", "Careful handling", "Installation guidance", "Follow-up care"],
        tools: ["Archival packaging", "Climate control", "GPS tracking", "Installation guides"]
    }
];

export default function StudioProcess() {
    const [activeStep, setActiveStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playProgress, setPlayProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const intervalRef = useRef<NodeJS.Timeout>();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        // Auto-start the process visualization
                        setTimeout(() => setIsPlaying(true), 1000);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    // Auto-advance steps when playing
    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setPlayProgress(prev => {
                    if (prev >= 100) {
                        setActiveStep(current => {
                            if (current >= steps.length - 1) {
                                setIsPlaying(false);
                                return 0;
                            }
                            return current + 1;
                        });
                        return 0;
                    }
                    return prev + 2; // 2% per interval = 50 intervals for 100%
                });
            }, 100);
        } else {
            clearInterval(intervalRef.current);
        }

        return () => clearInterval(intervalRef.current);
    }, [isPlaying]);

    const togglePlayback = () => {
        setIsPlaying(!isPlaying);
        if (!isPlaying) {
            setPlayProgress(0);
        }
    };

    const selectStep = (index: number) => {
        setActiveStep(index);
        setPlayProgress(0);
        setIsPlaying(false);
    };

    return (
        <section
            ref={sectionRef}
            className="exhibition-section py-32 px-6 bg-gradient-to-b from-gray-900/30 to-black/50 relative overflow-hidden"
        >
            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <header className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="inline-flex items-center gap-4 mb-8">
                        <Heart className="text-orange-500" size={32} />
                        <span className="text-orange-400 uppercase tracking-widest font-medium">
                            Behind the Artistry
                        </span>
                    </div>
                    <h2 className="manifesto-title mb-8">
                        The Studio
                        <br />
                        Process
                    </h2>
                    <p className="text-xl font-light leading-relaxed max-w-4xl mx-auto opacity-90">
                        Every piece in our collection follows a sacred creative journey—from initial spark
                        <br />
                        to final installation. This is how we transform inspiration into living art.
                    </p>
                </header>

                {/* Interactive Timeline Controller */}
                <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

                            {/* Playback Controls */}
                            <div className="flex items-center gap-6">
                                <button
                                    onClick={togglePlayback}
                                    className="w-16 h-16 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors group"
                                >
                                    {isPlaying ? (
                                        <Pause size={24} className="text-white group-hover:scale-110 transition-transform" />
                                    ) : (
                                        <Play size={24} className="text-white ml-1 group-hover:scale-110 transition-transform" />
                                    )}
                                </button>

                                <div className="text-center">
                                    <div className="text-2xl font-bold">{String(activeStep + 1).padStart(2, '0')}</div>
                                    <div className="text-sm text-gray-400 uppercase tracking-wider">of {steps.length}</div>
                                </div>

                                <div className="text-left">
                                    <div className="text-lg font-semibold">{steps[activeStep].title}</div>
                                    <div className="text-sm text-gray-400">{steps[activeStep].duration}</div>
                                </div>
                            </div>

                            {/* Progress Visualization */}
                            <div className="flex-1 max-w-2xl">
                                <div className="flex items-center gap-4 mb-4">
                                    {steps.map((step, index) => (
                                        <button
                                            key={index}
                                            onClick={() => selectStep(index)}
                                            className={`flex-1 h-2 rounded-full transition-all duration-500 ${index === activeStep
                                                ? 'bg-orange-500 scale-y-150'
                                                : index < activeStep
                                                    ? 'bg-orange-300'
                                                    : 'bg-gray-600'
                                                }`}
                                        />
                                    ))}
                                </div>

                                {/* Active Step Progress */}
                                <div className="w-full bg-gray-700 rounded-full h-1">
                                    <div
                                        className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full transition-all duration-100"
                                        style={{ width: `${playProgress}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Display */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

                    {/* Visual Content */}
                    <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                        }`}>
                        <div className="product-spotlight relative rounded-3xl overflow-hidden">
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src={steps[activeStep].image}
                                    alt={steps[activeStep].title}
                                    fill
                                    className="object-cover transition-all duration-700"
                                />

                                {/* Step Icon Overlay */}
                                {/* <div className="absolute top-6 left-6 w-16 h-16 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                  <steps[activeStep].icon size={24} className="text-orange-400" />
                </div> */}

                                {/* Progress Ring */}
                                <div className="absolute top-6 left-6 w-16 h-16">
                                    <svg className="w-full h-full -rotate-90">
                                        <circle
                                            cx="32"
                                            cy="32"
                                            r="28"
                                            stroke="rgba(255,255,255,0.2)"
                                            strokeWidth="2"
                                            fill="none"
                                        />
                                        <circle
                                            cx="32"
                                            cy="32"
                                            r="28"
                                            stroke="#d4704a"
                                            strokeWidth="2"
                                            fill="none"
                                            strokeDasharray={`${2 * Math.PI * 28}`}
                                            strokeDashoffset={`${2 * Math.PI * 28 * (1 - playProgress / 100)}`}
                                            className="transition-all duration-100"
                                        />
                                    </svg>
                                </div>

                                {/* Step Number */}
                                <div className="absolute bottom-6 right-6 text-6xl font-bold text-white/20">
                                    {steps[activeStep].number}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Details */}
                    <div className={`space-y-8 transition-all duration-1000 delay-700 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                        }`}>
                        <div>
                            <div className="text-orange-400 uppercase tracking-wider font-medium mb-3">
                                {steps[activeStep].subtitle}
                            </div>
                            <h3 className="text-4xl font-bold font-serif mb-6">
                                {steps[activeStep].title}
                            </h3>
                            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-8" />
                        </div>

                        <p className="text-xl font-light leading-relaxed text-gray-300">
                            {steps[activeStep].detailedDescription}
                        </p>

                        {/* Key Activities */}
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold mb-4 text-orange-400">Key Activities</h4>
                                <ul className="space-y-2">
                                    {steps[activeStep].keyActivities.map((activity, index) => (
                                        <li key={index} className="text-sm text-gray-400 flex items-center">
                                            <div className="w-1 h-1 bg-orange-500 rounded-full mr-3" />
                                            {activity}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-4 text-orange-400">Tools & Methods</h4>
                                <ul className="space-y-2">
                                    {steps[activeStep].tools.map((tool, index) => (
                                        <li key={index} className="text-sm text-gray-400 flex items-center">
                                            <div className="w-1 h-1 bg-indigo-500 rounded-full mr-3" />
                                            {tool}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <div className="text-sm text-gray-400 mb-2">Duration</div>
                            <div className="text-lg font-semibold text-orange-400">{steps[activeStep].duration}</div>
                        </div>
                    </div>
                </div>

                {/* Step Navigation Thumbnails */}
                <div className={`grid grid-cols-5 gap-4 mb-16 transition-all duration-1000 delay-900 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    {steps.map((step, index) => (
                        <button
                            key={index}
                            onClick={() => selectStep(index)}
                            className={`group relative overflow-hidden rounded-xl transition-all duration-500 hover:scale-105 ${index === activeStep ? 'ring-2 ring-orange-500 shadow-lg' : ''
                                }`}
                        >
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src={step.image}
                                    alt={step.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className={`absolute inset-0 transition-colors duration-300 ${index === activeStep
                                    ? 'bg-orange-500/30'
                                    : 'bg-black/40 group-hover:bg-black/20'
                                    }`} />

                                {/* Step Info */}
                                <div className="absolute inset-0 flex flex-col justify-end p-3">
                                    <div className="text-xs text-white/80 mb-1">{step.number}</div>
                                    <div className="text-sm font-semibold text-white leading-tight">
                                        {step.title}
                                    </div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* CTA Section */}
                <div className={`text-center transition-all duration-1000 delay-1100 ${isVisible ? 'reveal-on-scroll revealed' : 'reveal-on-scroll'
                    }`}>
                    <div className="bg-gradient-to-r from-orange-600/20 to-indigo-600/20 rounded-3xl p-12 backdrop-blur-sm border border-white/10">
                        <h3 className="font-serif text-3xl font-bold mb-4">
                            Ready to Commission Your Custom Piece?
                        </h3>
                        <p className="font-light text-gray-300 mb-8 max-w-2xl mx-auto">
                            Experience our complete studio process firsthand. From your vision to final installation,
                            we'll craft something exclusively yours.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="btn-primary-art hover:scale-105 transition-transform">
                                Start Custom Commission
                            </button>
                            <button className="btn-cinematic hover:scale-105 transition-transform">
                                Schedule Studio Visit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
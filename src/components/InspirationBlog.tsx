import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts = [
    {
        title: "Top Wallpaper Trends 2025: What's Defining Modern Interiors",
        excerpt: "From sustainable materials to digital art integration, discover the trends shaping the future of interior design.",
        image: "/cover4.webp",
        category: "Trends",
        author: "Sarah Chen",
        date: "Dec 15, 2024",
        readTime: "5 min read",
        href: "/blog/wallpaper-trends-2025",
        featured: true
    },
    {
        title: "Design Secrets for Small Spaces: Maximizing Impact",
        excerpt: "Expert tips on using wallpaper and murals to create the illusion of space and add personality to compact rooms.",
        image: "/cover3.webp",
        category: "Tips",
        author: "Marcus Rodriguez",
        date: "Dec 12, 2024",
        readTime: "3 min read",
        href: "/blog/small-space-design-secrets"
    },
    {
        title: "The Art of Mixing Patterns: A Designer's Guide",
        excerpt: "Learn the principles behind successful pattern mixing and create visually stunning, cohesive spaces.",
        image: "/cover2.webp",
        category: "Guide",
        author: "Elena Vasquez",
        date: "Dec 10, 2024",
        readTime: "7 min read",
        href: "/blog/mixing-patterns-guide"
    },
    {
        title: "Sustainable Design: Eco-Friendly Wallpaper Options",
        excerpt: "Discover environmentally conscious wallpaper choices that don't compromise on style or quality.",
        image: "/cover.webp",
        category: "Sustainability",
        author: "David Kim",
        date: "Dec 8, 2024",
        readTime: "4 min read",
        href: "/blog/sustainable-wallpaper-options"
    }
];

export default function InspirationBlog() {
    const featuredPost = blogPosts[0];
    const regularPosts = blogPosts.slice(1);

    return (
        <section className="py-24 px-6 bg-gray-800/30">
            <div className="container mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6">
                            Inspirations & Ideas
                        </h2>
                        <p className="font-sans text-xl text-gray-300 max-w-2xl">
                            Design insights, trends, and creative inspiration from our studio
                        </p>
                    </div>
                    <Link href="/blog" className="hidden md:inline-flex items-center text-orange-400 hover:text-orange-300 font-medium transition-colors">
                        View All Articles <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {/* Featured Post */}
                    <div className="lg:col-span-2">
                        <Link href={featuredPost.href} className="group">
                            <div className="relative overflow-hidden rounded-3xl hover-lift">
                                <div className="aspect-[16/10] relative">
                                    <Image
                                        src={featuredPost.image}
                                        alt={featuredPost.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <div className="flex items-center space-x-4 mb-4">
                                        <span className="bg-orange-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                                            {featuredPost.category}
                                        </span>
                                        <span className="bg-white/20 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
                                            Featured
                                        </span>
                                    </div>

                                    <h3 className="font-serif text-3xl font-bold mb-4 group-hover:text-orange-300 transition-colors">
                                        {featuredPost.title}
                                    </h3>

                                    <p className="font-sans text-gray-200 text-lg leading-relaxed mb-6">
                                        {featuredPost.excerpt}
                                    </p>

                                    <div className="flex items-center space-x-6 text-sm text-gray-300">
                                        <div className="flex items-center space-x-2">
                                            <User size={16} />
                                            <span>{featuredPost.author}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Calendar size={16} />
                                            <span>{featuredPost.date}</span>
                                        </div>
                                        <span>{featuredPost.readTime}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Regular Posts */}
                    <div className="space-y-8">
                        {regularPosts.map((post, index) => (
                            <Link key={index} href={post.href} className="group block">
                                <article className="bg-gray-800/50 rounded-2xl overflow-hidden hover-lift border border-white/5">
                                    <div className="aspect-[16/10] relative">
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-orange-300 transition-colors">
                                            {post.title}
                                        </h3>

                                        <p className="font-sans text-gray-300 text-sm leading-relaxed mb-4">
                                            {post.excerpt}
                                        </p>

                                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                                            <span>{post.author}</span>
                                            <span>•</span>
                                            <span>{post.date}</span>
                                            <span>•</span>
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Mobile View All Link */}
                <div className="text-center md:hidden">
                    <Link href="/blog" className="inline-flex items-center text-orange-400 hover:text-orange-300 font-medium transition-colors">
                        View All Articles <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
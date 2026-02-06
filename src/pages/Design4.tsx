import { useState, useEffect, useRef } from 'react';

// Design 4: Editorial Magazine Style with Bold Typography and Grid Layout
export default function Design4() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsLoaded(true);
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const categories = [
        { name: 'Royal', count: 24 },
        { name: 'Renaissance', count: 18 },
        { name: 'Pop Art', count: 32 },
        { name: 'Impressionist', count: 15 },
        { name: 'Modern', count: 28 },
    ];

    const featuredArticles = [
        { title: 'The Art of Pet Portraiture', category: 'Insights', read: '5 min' },
        { title: 'Why Pet Portraits Make Perfect Gifts', category: 'Guide', read: '3 min' },
        { title: 'Behind the Canvas: Our Creative Process', category: 'Process', read: '7 min' },
    ];

    return (
        <div className="min-h-screen bg-white text-black overflow-hidden font-space">
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 mix-blend-difference transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                <div className="mx-auto px-8 py-6">
                    <div className="flex items-center justify-between">
                        <a href="/" className="text-2xl font-bold tracking-tighter text-white">PAWTRAITS</a>
                        <div className="hidden md:flex items-center gap-8">
                            {['Gallery', 'About', 'Journal', 'Contact'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-sm text-white/80 hover:text-white transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                        <button className="text-sm text-white border border-white/50 px-6 py-2 hover:bg-white hover:text-black transition-all duration-300">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero - Full Viewport Magazine Cover */}
            <section
                ref={heroRef}
                className="h-screen relative flex items-end justify-center pb-16 overflow-hidden"
            >
                {/* Background */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-rose-500 via-orange-500 to-amber-400"
                    style={{ transform: `translateY(${scrollY * 0.3}px)` }}
                />

                {/* Noise overlay */}
                <div className="absolute inset-0 opacity-10 noise-overlay" />

                {/* Large Typography */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center text-white transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <p className="text-sm tracking-[0.5em] uppercase mb-4 opacity-80">Issue 001 — Pet Art Revolution</p>
                    <h1 className="text-[15vw] font-black leading-[0.85] tracking-[-0.03em] text-center">
                        PAW
                        <br />
                        TRAITS
                    </h1>
                </div>

                {/* Featured image overlay */}
                <div
                    className={`absolute right-10 bottom-20 w-80 h-[500px] transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                    style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
                >
                    <div className="w-full h-full bg-gradient-to-t from-black/50 to-transparent rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center">
                            <span className="text-[150px]">🐕</span>
                        </div>
                    </div>
                </div>

                {/* Left sidebar info */}
                <div className={`absolute left-10 top-1/2 -translate-y-1/2 text-white transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="[writing-mode:vertical-rl] rotate-180 text-sm tracking-[0.3em] uppercase opacity-60">
                        Pet Portrait Studio
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className={`relative z-10 text-center text-white transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <p className="text-lg mb-4 opacity-80">Transform your pet into a masterpiece</p>
                    <button className="group flex items-center gap-3 mx-auto text-sm tracking-[0.2em] uppercase border-b border-white/50 pb-2 hover:border-white transition-colors">
                        Explore Now
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Introduction Grid */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* Large intro text */}
                        <div className="lg:col-span-7">
                            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">About Pawtraits</p>
                            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                                We believe every pet deserves to be
                                <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent"> immortalized </span>
                                in art.
                            </h2>
                        </div>

                        {/* Stats sidebar */}
                        <div className="lg:col-span-5 lg:pl-16 border-l border-gray-200">
                            <div className="space-y-8">
                                {[
                                    { value: '10K+', label: 'Portraits delivered worldwide' },
                                    { value: '100+', label: 'Unique artistic styles' },
                                    { value: '48hr', label: 'Average turnaround time' },
                                ].map((stat) => (
                                    <div key={stat.label} className="flex gap-6 items-baseline">
                                        <span className="text-4xl font-bold">{stat.value}</span>
                                        <span className="text-gray-500">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Grid - Editorial Style */}
            <section className="py-24 bg-black text-white">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex items-end justify-between mb-16">
                        <div>
                            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Categories</p>
                            <h2 className="text-4xl lg:text-5xl font-bold">Browse by Style</h2>
                        </div>
                        <a href="#" className="text-sm tracking-[0.2em] uppercase text-gray-400 hover:text-white transition-colors">
                            View All →
                        </a>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-1">
                        {categories.map((cat, index) => (
                            <div
                                key={cat.name}
                                className={`group relative overflow-hidden cursor-pointer ${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                                    }`}
                            >
                                <div className={`aspect-square ${index === 0 ? 'lg:aspect-auto lg:h-full' : ''} bg-gradient-to-br ${index % 5 === 0 ? 'from-rose-600 to-orange-600' :
                                    index % 5 === 1 ? 'from-blue-600 to-cyan-600' :
                                        index % 5 === 2 ? 'from-purple-600 to-pink-600' :
                                            index % 5 === 3 ? 'from-emerald-600 to-teal-600' :
                                                'from-amber-600 to-yellow-600'
                                    } flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}>
                                    <span className={`${index === 0 ? 'text-[120px]' : 'text-7xl'} opacity-50`}>
                                        {index % 2 === 0 ? '🐕' : '🐈'}
                                    </span>
                                </div>

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <div>
                                        <h3 className="text-2xl font-bold">{cat.name}</h3>
                                        <p className="text-gray-400">{cat.count} styles</p>
                                    </div>
                                </div>

                                {/* Default label */}
                                <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity duration-300">
                                    <h3 className="text-lg font-bold">{cat.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Portrait - Full Bleed */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-orange-100 opacity-50" />

                <div className="max-w-7xl mx-auto px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="inline-block px-4 py-2 bg-black text-white text-xs tracking-[0.2em] uppercase mb-6">
                                Featured Portrait
                            </span>
                            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                                Meet <span className="font-playfair italic">Winston</span>
                            </h2>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                A distinguished English Bulldog transformed into royalty. This Renaissance-inspired portrait captures Winston's regal presence and gentle soul.
                            </p>
                            <div className="flex items-center gap-6 text-sm">
                                <span className="text-gray-500">Style: Renaissance</span>
                                <span className="text-gray-500">•</span>
                                <span className="text-gray-500">Size: 24" × 36"</span>
                                <span className="text-gray-500">•</span>
                                <span className="text-gray-500">$299</span>
                            </div>
                            <button className="mt-8 px-10 py-5 bg-black text-white font-semibold hover:bg-gray-900 transition-colors duration-300">
                                Create Similar →
                            </button>
                        </div>

                        <div className="relative">
                            <div className="aspect-[3/4] bg-gradient-to-br from-amber-200 to-rose-200 rounded-lg shadow-2xl flex items-center justify-center">
                                <span className="text-[200px]">🐶</span>
                            </div>
                            {/* Decorative frame */}
                            <div className="absolute -top-4 -right-4 -bottom-4 -left-4 border-2 border-black rounded-lg -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Process - Horizontal Strip */}
            <section className="py-24 bg-black text-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-8 mb-16">
                    <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">How It Works</p>
                    <h2 className="text-4xl lg:text-5xl font-bold">From Photo to Art</h2>
                </div>

                <div className="flex gap-0 border-y border-gray-800">
                    {[
                        { num: '01', title: 'Upload', desc: 'Share your favorite pet photo', icon: '📤' },
                        { num: '02', title: 'Select', desc: 'Choose from 100+ artistic styles', icon: '🎨' },
                        { num: '03', title: 'Create', desc: 'AI generates your masterpiece', icon: '✨' },
                        { num: '04', title: 'Receive', desc: 'Download or get it printed', icon: '🖼️' },
                    ].map((step) => (
                        <div
                            key={step.num}
                            className="flex-1 p-12 border-l border-gray-800 first:border-l-0 group hover:bg-white hover:text-black transition-all duration-500 cursor-pointer"
                        >
                            <span className="text-sm text-gray-600 group-hover:text-gray-400 transition-colors">{step.num}</span>
                            <div className="text-5xl my-8">{step.icon}</div>
                            <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                            <p className="text-gray-500 group-hover:text-gray-600 transition-colors">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Journal / Blog Section */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex items-end justify-between mb-16">
                        <div>
                            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">The Journal</p>
                            <h2 className="text-4xl lg:text-5xl font-bold">Latest Stories</h2>
                        </div>
                        <a href="#" className="text-sm tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors border-b border-gray-300 pb-1">
                            Read All Articles
                        </a>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {featuredArticles.map((article, index) => (
                            <article key={index} className="group cursor-pointer">
                                <div className="aspect-[4/3] mb-6 overflow-hidden">
                                    <div className={`w-full h-full bg-gradient-to-br ${index === 0 ? 'from-rose-200 to-orange-200' :
                                        index === 1 ? 'from-blue-200 to-purple-200' :
                                            'from-amber-200 to-yellow-200'
                                        } flex items-center justify-center group-hover:scale-105 transition-transform duration-700`}>
                                        <span className="text-8xl opacity-50">📰</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                    <span className="uppercase tracking-[0.15em]">{article.category}</span>
                                    <span>•</span>
                                    <span>{article.read} read</span>
                                </div>
                                <h3 className="text-xl font-bold group-hover:text-rose-500 transition-colors">
                                    {article.title}
                                </h3>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA - Bold Typography */}
            <section className="py-32 bg-gradient-to-br from-rose-500 via-orange-500 to-amber-500 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 noise-overlay" />

                <div className="max-w-7xl mx-auto px-8 text-center relative z-10">
                    <h2 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8">
                        START YOUR
                        <br />
                        MASTERPIECE
                    </h2>
                    <p className="text-xl opacity-80 mb-12 max-w-xl mx-auto">
                        Join thousands of pet parents who've transformed their beloved companions into timeless art.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-12 py-5 bg-white text-black font-bold hover:bg-gray-100 transition-colors duration-300">
                            Get Started — $19
                        </button>
                        <button className="px-12 py-5 border-2 border-white font-semibold hover:bg-white hover:text-black transition-all duration-300">
                            View Gallery
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer - Editorial Style */}
            <footer className="py-20 bg-black text-white">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-2">
                            <h3 className="text-3xl font-bold tracking-tighter mb-4">PAWTRAITS</h3>
                            <p className="text-gray-400 max-w-md">
                                The premier destination for AI-powered pet portraits. Transforming beloved companions into stunning works of art since 2023.
                            </p>
                        </div>
                        <div>
                            <p className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-4">Quick Links</p>
                            {['Create Portrait', 'Gallery', 'Pricing', 'About', 'FAQ'].map((item) => (
                                <a key={item} href="#" className="block text-gray-400 hover:text-white transition-colors py-1">
                                    {item}
                                </a>
                            ))}
                        </div>
                        <div>
                            <p className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-4">Follow Us</p>
                            {['Instagram', 'Twitter', 'Pinterest', 'TikTok'].map((item) => (
                                <a key={item} href="#" className="block text-gray-400 hover:text-white transition-colors py-1">
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500">© 2024 Pawtraits. All rights reserved.</p>
                        <div className="flex gap-8 text-sm text-gray-500">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

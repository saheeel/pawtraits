import { useState, useEffect, useRef } from 'react';

// Design 5: Futuristic 3D-Inspired with Glassmorphism and Neon Gradients
export default function Design5() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [activeCard, setActiveCard] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsLoaded(true);
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePosition({
                    x: ((e.clientX - rect.left) / rect.width) * 100,
                    y: ((e.clientY - rect.top) / rect.height) * 100,
                });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const pricingPlans = [
        { name: 'Starter', price: 19, features: ['1 Digital Portrait', 'Standard Resolution', 'Email Delivery', '48h Turnaround'] },
        { name: 'Pro', price: 49, features: ['3 Digital Portraits', 'HD Resolution', 'Revisions Included', '24h Turnaround', 'Priority Support'], popular: true },
        { name: 'Studio', price: 99, features: ['Unlimited Portraits', '4K Resolution', 'Unlimited Revisions', '12h Turnaround', 'Dedicated Artist', 'Print-Ready Files'] },
    ];

    const showcaseItems = [
        { style: 'Cyberpunk', gradient: 'from-cyan-400 via-blue-500 to-purple-600' },
        { style: 'Synthwave', gradient: 'from-pink-500 via-purple-500 to-indigo-600' },
        { style: 'Neon Noir', gradient: 'from-rose-500 via-red-500 to-orange-500' },
        { style: 'Holographic', gradient: 'from-green-400 via-emerald-500 to-teal-600' },
    ];

    return (
        <div
            ref={containerRef}
            className="min-h-screen bg-[#0B0B0F] text-white overflow-hidden relative"
        >
            {/* Dynamic gradient background that follows mouse */}
            <div
                className="fixed inset-0 pointer-events-none transition-all duration-1000 ease-out"
                style={{
                    background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)`
                }}
            />

            {/* Grid overlay */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Floating orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-[100px] animate-float" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-[100px] animate-float-delayed" />
                <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-full blur-[120px] animate-morph" />
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                <div className="mx-auto max-w-7xl px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center relative overflow-hidden group">
                                <span className="text-xl relative z-10">🐾</span>
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">Pawtraits</span>
                        </div>

                        <div className="hidden md:flex items-center gap-1 p-1 rounded-full glass">
                            {['Home', 'Gallery', 'Pricing', 'About'].map((item, i) => (
                                <a
                                    key={item}
                                    href="#"
                                    className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        <button className="group relative px-6 py-3 rounded-full overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <span className="relative z-10 font-semibold">Launch App</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center pt-24 relative">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left content */}
                        <div className={`transition-all duration-1000 delay-300 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-sm text-gray-300">AI-Powered • Instant Results</span>
                            </div>

                            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-8">
                                <span className="block">Next-Gen</span>
                                <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    Pet Portraits
                                </span>
                                <span className="block">For The Future</span>
                            </h1>

                            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
                                Experience the fusion of AI technology and artistic vision. Create stunning, futuristic portraits of your beloved pets in seconds.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="group relative px-8 py-4 rounded-2xl overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute inset-[2px] bg-[#0B0B0F] rounded-[14px] group-hover:bg-transparent transition-colors duration-500" />
                                    <span className="relative z-10 font-semibold flex items-center gap-2">
                                        Start Creating
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </button>
                                <button className="px-8 py-4 rounded-2xl glass hover:bg-white/10 transition-colors duration-300 font-semibold">
                                    Watch Demo
                                </button>
                            </div>

                            {/* Stats row */}
                            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
                                {[
                                    { value: '50K+', label: 'Portraits' },
                                    { value: '4.9', label: 'Rating', suffix: '★' },
                                    { value: '<30s', label: 'Generation' },
                                ].map((stat) => (
                                    <div key={stat.label}>
                                        <div className="text-2xl font-bold">{stat.value}{stat.suffix}</div>
                                        <div className="text-sm text-gray-500">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - 3D Card Display */}
                        <div className={`relative h-[600px] transition-all duration-1000 delay-500 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
                            {/* Main card */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-96 rounded-3xl overflow-hidden z-20"
                                style={{
                                    transform: `translate(-50%, -50%) perspective(1000px) rotateY(${(mousePosition.x - 50) * 0.1}deg) rotateX(${(50 - mousePosition.y) * 0.1}deg)`,
                                    transition: 'transform 0.1s ease-out'
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-[100px] drop-shadow-2xl">🐕</span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <div className="text-lg font-bold mb-1">Cyber Pupper</div>
                                    <div className="text-sm text-gray-300">Cyberpunk Style</div>
                                </div>
                                {/* Glowing border */}
                                <div className="absolute inset-0 rounded-3xl border border-white/20" />
                            </div>

                            {/* Floating side cards */}
                            <div className="absolute top-20 left-0 w-48 h-60 rounded-2xl overflow-hidden z-10 animate-float glass rotate-[-15deg]">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/50 to-blue-600/50" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-6xl">🐱</span>
                                </div>
                            </div>

                            <div className="absolute bottom-20 right-0 w-48 h-60 rounded-2xl overflow-hidden z-10 animate-float-delayed glass rotate-[15deg]">
                                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/50 to-rose-600/50" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-6xl">🦊</span>
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full border border-purple-500/30 animate-rotate-slow" />
                            <div className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full border border-indigo-500/20 animate-rotate-slow" style={{ animationDirection: 'reverse' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Showcase Grid */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="text-center mb-16">
                        <p className="text-sm tracking-[0.3em] uppercase text-indigo-400 mb-4">Style Library</p>
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                            Explore <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Infinite</span> Styles
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            From cyberpunk to synthwave, choose from our curated collection of futuristic art styles
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {showcaseItems.map((item, index) => (
                            <div
                                key={item.style}
                                className="group relative rounded-3xl overflow-hidden cursor-pointer"
                                onMouseEnter={() => setActiveCard(index)}
                                onMouseLeave={() => setActiveCard(null)}
                            >
                                <div className="aspect-[3/4] relative">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className={`text-8xl transition-transform duration-500 ${activeCard === index ? 'scale-110' : 'scale-100'}`}>
                                            {index % 2 === 0 ? '🐕' : '🐈'}
                                        </span>
                                    </div>

                                    {/* Hover overlay */}
                                    <div className={`absolute inset-0 bg-black/50 flex items-end p-6 transition-opacity duration-300 ${activeCard === index ? 'opacity-100' : 'opacity-0'}`}>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">{item.style}</h3>
                                            <button className="px-4 py-2 rounded-full glass text-sm hover:bg-white/20 transition-colors">
                                                Try Style →
                                            </button>
                                        </div>
                                    </div>

                                    {/* Scanning line effect */}
                                    <div className={`absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                                        style={{
                                            top: activeCard === index ? '100%' : '0%',
                                            transition: 'top 2s ease-in-out'
                                        }}
                                    />
                                </div>

                                {/* Glow effect */}
                                <div className={`absolute inset-0 rounded-3xl transition-shadow duration-500 pointer-events-none ${activeCard === index ? 'shadow-[0_0_60px_rgba(99,102,241,0.3)]' : ''
                                    }`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features - Glass Cards */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {[
                            { icon: '⚡', title: 'Instant Generation', desc: 'Get your portrait in under 30 seconds using cutting-edge AI technology', color: 'from-yellow-400 to-orange-500' },
                            { icon: '🎨', title: '100+ Art Styles', desc: 'From cyberpunk to Renaissance, find the perfect style for your pet', color: 'from-purple-400 to-pink-500' },
                            { icon: '✨', title: 'Ultra HD Quality', desc: 'Crystal-clear 4K resolution perfect for printing and display', color: 'from-cyan-400 to-blue-500' },
                        ].map((feature) => (
                            <div
                                key={feature.title}
                                className="group relative p-8 rounded-3xl glass hover:bg-white/10 transition-all duration-500 cursor-pointer"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                    <span className="text-3xl">{feature.icon}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>

                                {/* Corner accent */}
                                <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-[3rem] bg-gradient-to-bl ${feature.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="text-center mb-16">
                        <p className="text-sm tracking-[0.3em] uppercase text-indigo-400 mb-4">Pricing</p>
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                            Choose Your <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Plan</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {pricingPlans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative p-8 rounded-3xl transition-all duration-500 ${plan.popular
                                    ? 'bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/50 scale-105'
                                    : 'glass hover:bg-white/5'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-sm font-semibold">
                                        Most Popular
                                    </div>
                                )}

                                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-5xl font-bold">${plan.price}</span>
                                    <span className="text-gray-500">/one-time</span>
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-gray-400">
                                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full py-4 rounded-2xl font-semibold transition-all duration-300 ${plan.popular
                                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90'
                                    : 'glass hover:bg-white/10'
                                    }`}>
                                    Get Started
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 relative">
                <div className="max-w-5xl mx-auto px-8">
                    <div className="relative p-16 rounded-[3rem] overflow-hidden">
                        {/* Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600" />
                        <div className="absolute inset-0 opacity-30 noise-overlay" />

                        {/* Animated orbs */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float" />
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float-delayed" />

                        {/* Grid */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                                backgroundSize: '30px 30px'
                            }}
                        />

                        <div className="relative z-10 text-center">
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Ready to Transform Your Pet?
                            </h2>
                            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                                Join the future of pet portraits. Create your first masterpiece in under a minute.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="px-10 py-5 bg-white text-gray-900 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300">
                                    Launch App →
                                </button>
                                <button className="px-10 py-5 rounded-2xl font-semibold text-lg border-2 border-white/30 hover:bg-white/10 transition-colors duration-300">
                                    View Examples
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 border-t border-white/10">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                <span className="text-xl">🐾</span>
                            </div>
                            <span className="text-xl font-bold">Pawtraits</span>
                        </div>
                        <div className="flex gap-8 text-gray-500">
                            {['Privacy', 'Terms', 'Contact', 'FAQ'].map((item) => (
                                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
                            ))}
                        </div>
                        <div className="flex gap-4">
                            {['𝕏', 'in', '📸'].map((icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
                                    <span className="text-sm">{icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-600">
                        © 2024 Pawtraits. Built for the future. 🚀
                    </div>
                </div>
            </footer>
        </div>
    );
}

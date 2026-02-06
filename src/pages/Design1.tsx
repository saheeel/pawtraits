import { useState, useEffect } from 'react';

// Design 1: Luxury Dark Theme with Neon Accents & Floating Elements
export default function Design1() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const galleryItems = [
        { id: 1, breed: 'Golden Retriever', style: 'Royal Portrait' },
        { id: 2, breed: 'Persian Cat', style: 'Renaissance' },
        { id: 3, breed: 'German Shepherd', style: 'Military Hero' },
        { id: 4, breed: 'Maine Coon', style: 'Victorian Noble' },
        { id: 5, breed: 'Husky', style: 'Arctic Explorer' },
        { id: 6, breed: 'Bengal Cat', style: 'Jungle King' },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden relative">
            {/* Animated cursor glow */}
            <div
                className="fixed w-96 h-96 rounded-full pointer-events-none z-0 transition-all duration-300 ease-out"
                style={{
                    background: 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)',
                    left: mousePosition.x - 192,
                    top: mousePosition.y - 192,
                }}
            />

            {/* Floating orbs background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl animate-float-delayed" />
                <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                <div className="mx-auto max-w-7xl px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center animate-pulse-glow">
                                <span className="text-2xl">🐾</span>
                            </div>
                            <span className="text-2xl font-bold font-space tracking-tight">Pawtraits</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            {['Gallery', 'Styles', 'Pricing', 'About'].map((item) => (
                                <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors relative group">
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 group-hover:w-full transition-all duration-300" />
                                </a>
                            ))}
                        </div>
                        <button className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full font-semibold hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300 hover:scale-105">
                            Create Yours
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center relative pt-24">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div className={`space-y-8 transition-all duration-1000 delay-300 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10">
                            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                            <span className="text-sm text-violet-300">Trusted by 10,000+ Pet Parents</span>
                        </div>

                        <h1 className="text-6xl lg:text-7xl font-bold leading-tight font-space">
                            Transform Your Pet Into
                            <span className="block text-gradient bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
                                Living Art
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                            Stunning AI-powered portraits that capture your pet's unique personality in breathtaking artistic styles.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                                Start Creating
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                            <button className="px-8 py-4 rounded-2xl font-semibold text-lg border border-gray-700 hover:border-violet-500 hover:bg-violet-500/10 transition-all duration-300">
                                View Gallery
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-12 pt-8">
                            {[
                                { value: '50K+', label: 'Portraits Created' },
                                { value: '100+', label: 'Art Styles' },
                                { value: '4.9★', label: 'Rating' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-3xl font-bold text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">{stat.value}</div>
                                    <div className="text-sm text-gray-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Content - Floating Gallery */}
                    <div className={`relative h-[600px] transition-all duration-1000 delay-500 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
                        {/* Main featured card */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-96 rounded-3xl overflow-hidden shadow-2xl shadow-violet-500/20 z-20 animate-float">
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-8xl">🐕</span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="text-lg font-semibold">Royal Portrait</div>
                                <div className="text-sm text-gray-300">Golden Retriever</div>
                            </div>
                        </div>

                        {/* Floating smaller cards */}
                        <div className="absolute top-10 left-0 w-48 h-56 rounded-2xl overflow-hidden shadow-xl z-10 animate-float-delayed rotate-[-8deg]">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-6xl">🐱</span>
                            </div>
                        </div>

                        <div className="absolute bottom-10 right-0 w-48 h-56 rounded-2xl overflow-hidden shadow-xl z-10 animate-float rotate-[8deg]" style={{ animationDelay: '1s' }}>
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-6xl">🦊</span>
                            </div>
                        </div>

                        <div className="absolute top-20 right-10 w-36 h-44 rounded-2xl overflow-hidden shadow-xl z-0 animate-float-delayed rotate-[12deg]">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-5xl">🐰</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold font-space mb-4">
                            Featured <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Masterpieces</span>
                        </h2>
                        <p className="text-xl text-gray-400">Discover the magic of AI-powered pet portraits</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {galleryItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:z-10"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="aspect-[3/4] bg-gradient-to-br from-gray-800 to-gray-900 relative">
                                    {/* Placeholder gradient background */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${index % 6 === 0 ? 'from-violet-600/50 to-fuchsia-600/50' :
                                            index % 6 === 1 ? 'from-cyan-600/50 to-blue-600/50' :
                                                index % 6 === 2 ? 'from-amber-600/50 to-orange-600/50' :
                                                    index % 6 === 3 ? 'from-emerald-600/50 to-teal-600/50' :
                                                        index % 6 === 4 ? 'from-rose-600/50 to-pink-600/50' :
                                                            'from-indigo-600/50 to-purple-600/50'
                                        }`} />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-8xl opacity-80">{index % 2 === 0 ? '🐕' : '🐈'}</span>
                                    </div>

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                    {/* Content overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="text-xl font-semibold mb-1">{item.breed}</div>
                                        <div className="text-gray-300">{item.style}</div>
                                        <button className="mt-4 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm hover:bg-white/30 transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>

                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[0_0_60px_rgba(167,139,250,0.3)]" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl font-bold font-space mb-4">
                            How It <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Works</span>
                        </h2>
                        <p className="text-xl text-gray-400">Three simple steps to your masterpiece</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Upload Photo', desc: 'Share your favorite photo of your pet. Any angle, any pose works perfectly.', icon: '📸' },
                            { step: '02', title: 'Choose Style', desc: 'Browse 100+ artistic styles from Renaissance to Pop Art and everything in between.', icon: '🎨' },
                            { step: '03', title: 'Receive Art', desc: 'Our AI creates your masterpiece in minutes. Download and share instantly.', icon: '✨' },
                        ].map((item, index) => (
                            <div
                                key={item.step}
                                className="group relative p-8 rounded-3xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-800 hover:border-violet-500/50 transition-all duration-500 hover:-translate-y-2"
                            >
                                {/* Step number background */}
                                <div className="absolute top-6 right-6 text-8xl font-bold text-gray-800/50 font-space">{item.step}</div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <span className="text-3xl">{item.icon}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                                </div>

                                {/* Connector line */}
                                {index < 2 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-violet-500 to-transparent" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="relative p-16 rounded-[3rem] overflow-hidden">
                        {/* Background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 opacity-90" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                        {/* Animated shapes */}
                        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 blur-2xl animate-float" />
                        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl animate-float-delayed" />

                        <div className="relative z-10">
                            <h2 className="text-5xl lg:text-6xl font-bold font-space mb-6">
                                Ready to Create Magic?
                            </h2>
                            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                                Join thousands of happy pet parents who have transformed their furry friends into stunning works of art.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="px-10 py-5 bg-white text-gray-900 rounded-2xl font-bold text-lg hover:bg-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                                    Get Started Free
                                </button>
                                <button className="px-10 py-5 bg-white/10 backdrop-blur-sm rounded-2xl font-semibold text-lg border border-white/30 hover:bg-white/20 transition-all duration-300">
                                    View Pricing
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                                <span className="text-xl">🐾</span>
                            </div>
                            <span className="text-xl font-bold font-space">Pawtraits</span>
                        </div>
                        <div className="flex gap-8 text-gray-400">
                            {['Privacy', 'Terms', 'Contact', 'FAQ'].map((item) => (
                                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
                            ))}
                        </div>
                        <div className="text-gray-500">© 2024 Pawtraits. All rights reserved.</div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

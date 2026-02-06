import { useState, useEffect } from 'react';

// Design 3: Minimalist Elegance with Split Layout and Typography Focus
export default function Design3() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredWork, setHoveredWork] = useState<number | null>(null);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const works = [
        { id: 1, title: 'Leo', breed: 'Maine Coon', style: 'Oil Painting' },
        { id: 2, title: 'Bella', breed: 'French Bulldog', style: 'Charcoal' },
        { id: 3, title: 'Oscar', breed: 'Tabby Cat', style: 'Watercolor' },
        { id: 4, title: 'Zeus', breed: 'German Shepherd', style: 'Pencil' },
    ];

    const features = [
        { title: 'Hand-Crafted Quality', desc: 'Each portrait is refined by artists for perfection' },
        { title: 'Premium Materials', desc: 'Museum-grade paper and archival inks' },
        { title: 'Timeless Design', desc: 'Classical techniques meet modern aesthetics' },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAF9] text-[#1C1C1C] overflow-hidden">
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#FAFAF9]/90 backdrop-blur-sm transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                <div className="mx-auto max-w-7xl px-8 py-6">
                    <div className="flex items-center justify-between">
                        <a href="/" className="text-2xl tracking-[0.3em] uppercase font-light">Pawtraits</a>
                        <div className="hidden md:flex items-center gap-12">
                            {['Work', 'Process', 'Pricing', 'About'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-sm tracking-[0.2em] uppercase text-gray-600 hover:text-black transition-colors duration-300 relative group"
                                >
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300" />
                                </a>
                            ))}
                        </div>
                        <button className="text-sm tracking-[0.2em] uppercase border-b border-black pb-1 hover:pb-2 transition-all duration-300">
                            Commission
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section - Split Layout */}
            <section className="min-h-screen grid lg:grid-cols-2">
                {/* Left - Text */}
                <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-24 pt-32 lg:pt-0">
                    <div className={`transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-8">Fine Art Pet Portraits</p>
                    </div>

                    <h1 className={`text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] mb-8 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <span className="block">Elevate Your</span>
                        <span className="block font-playfair italic">Beloved Companion</span>
                        <span className="block">Into Art</span>
                    </h1>

                    <p className={`text-lg text-gray-600 max-w-md leading-relaxed mb-12 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        Bespoke portraits crafted with precision and soul. We transform your cherished photographs into timeless masterpieces.
                    </p>

                    <div className={`flex items-center gap-8 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <button className="group flex items-center gap-4 text-sm tracking-[0.2em] uppercase">
                            <span className="w-16 h-16 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                            <span>View Collection</span>
                        </button>
                    </div>

                    {/* Stats */}
                    <div className={`flex gap-16 mt-20 pt-8 border-t border-gray-200 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                        {[
                            { value: '5000+', label: 'Portraits Created' },
                            { value: '50+', label: 'Art Styles' },
                            { value: '99%', label: 'Satisfaction' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div className="text-3xl font-playfair mb-1">{stat.value}</div>
                                <div className="text-xs tracking-[0.2em] uppercase text-gray-500">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right - Image */}
                <div className={`relative bg-[#E8E4DF] flex items-center justify-center transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute inset-8 lg:inset-16">
                        <div className="w-full h-full relative">
                            {/* Main portrait frame */}
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg shadow-2xl flex items-center justify-center">
                                <span className="text-[200px] opacity-80">🐕</span>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-black/20" />
                            <div className="absolute -top-4 -left-4 w-24 h-24 border border-black/10" />
                        </div>
                    </div>

                    {/* Scroll indicator */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                        <span className="text-xs tracking-[0.3em] uppercase text-gray-500">Scroll</span>
                        <div className="w-px h-12 bg-gray-400" />
                    </div>
                </div>
            </section>

            {/* Featured Works - Horizontal Scroll */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex items-end justify-between mb-16">
                        <div>
                            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Selected Works</p>
                            <h2 className="text-4xl lg:text-5xl font-light">
                                Recent <span className="font-playfair italic">Commissions</span>
                            </h2>
                        </div>
                        <a href="#" className="text-sm tracking-[0.2em] uppercase border-b border-black pb-1 hover:pb-2 transition-all duration-300">
                            View All
                        </a>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {works.map((work, index) => (
                            <div
                                key={work.id}
                                className="group cursor-pointer"
                                onMouseEnter={() => setHoveredWork(work.id)}
                                onMouseLeave={() => setHoveredWork(null)}
                            >
                                <div className="aspect-[3/4] relative overflow-hidden mb-6">
                                    <div className={`absolute inset-0 transition-transform duration-700 ${hoveredWork === work.id ? 'scale-105' : 'scale-100'
                                        }`}>
                                        <div className={`w-full h-full bg-gradient-to-br ${index % 4 === 0 ? 'from-amber-100 to-amber-200' :
                                                index % 4 === 1 ? 'from-stone-100 to-stone-200' :
                                                    index % 4 === 2 ? 'from-blue-50 to-blue-100' :
                                                        'from-gray-100 to-gray-200'
                                            } flex items-center justify-center`}>
                                            <span className="text-8xl opacity-70">{index % 2 === 0 ? '🐱' : '🐶'}</span>
                                        </div>
                                    </div>

                                    {/* Overlay */}
                                    <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-500 ${hoveredWork === work.id ? 'opacity-100' : 'opacity-0'
                                        }`}>
                                        <span className="text-white text-sm tracking-[0.3em] uppercase">View</span>
                                    </div>
                                </div>

                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-lg mb-1">{work.title}</h3>
                                        <p className="text-sm text-gray-500">{work.breed}</p>
                                    </div>
                                    <span className="text-xs tracking-[0.15em] uppercase text-gray-400 pt-1">{work.style}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-32 bg-[#1C1C1C] text-white">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-2 gap-20">
                        <div>
                            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Our Process</p>
                            <h2 className="text-4xl lg:text-5xl font-light mb-8">
                                Crafted With <span className="font-playfair italic">Care</span>
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-12 max-w-lg">
                                Every portrait begins with your photograph and ends with a work of art. Our meticulous process ensures every detail of your pet's unique character is captured.
                            </p>

                            <div className="space-y-8">
                                {[
                                    { num: '01', title: 'Consultation', desc: 'Discuss your vision and select the perfect style' },
                                    { num: '02', title: 'Creation', desc: 'AI-assisted artistry refined by human expertise' },
                                    { num: '03', title: 'Refinement', desc: 'Revisions until you\'re completely satisfied' },
                                    { num: '04', title: 'Delivery', desc: 'Premium printing and worldwide shipping' },
                                ].map((step) => (
                                    <div key={step.num} className="flex gap-8 group cursor-pointer">
                                        <span className="text-sm text-gray-600 pt-1">{step.num}</span>
                                        <div className="flex-1 pb-8 border-b border-gray-800 group-hover:border-white transition-colors duration-500">
                                            <h3 className="text-xl mb-2 group-hover:translate-x-2 transition-transform duration-300">{step.title}</h3>
                                            <p className="text-gray-500">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="sticky top-32">
                                <div className="aspect-square bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-[180px] opacity-60">🎨</span>
                                </div>
                                <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-white/20" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-3 gap-1 bg-gray-200">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="bg-[#FAFAF9] p-12 lg:p-16 group hover:bg-black hover:text-white transition-all duration-500 cursor-pointer"
                            >
                                <span className="text-sm text-gray-400 group-hover:text-gray-500 transition-colors">0{index + 1}</span>
                                <h3 className="text-2xl mt-8 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 group-hover:text-gray-400 transition-colors leading-relaxed">{feature.desc}</p>
                                <div className="mt-8">
                                    <svg className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial */}
            <section className="py-32 bg-[#E8E4DF]">
                <div className="max-w-4xl mx-auto px-8 text-center">
                    <svg className="w-12 h-12 mx-auto mb-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <blockquote className="text-3xl lg:text-4xl font-light leading-relaxed mb-8">
                        The portrait of our beloved Max exceeded all expectations. It now hangs proudly in our home, a timeless tribute to his gentle spirit.
                    </blockquote>
                    <div>
                        <p className="font-medium">Katherine M.</p>
                        <p className="text-sm text-gray-500 tracking-[0.2em] uppercase mt-1">New York, NY</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-light mb-6">
                                Begin Your <span className="font-playfair italic">Commission</span>
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-8 max-w-lg">
                                Transform your cherished photographs into lasting works of art. Each portrait is a celebration of the bond you share.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-10 py-5 bg-black text-white text-sm tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors duration-300">
                                    Start Commission
                                </button>
                                <button className="px-10 py-5 border border-black text-sm tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300">
                                    View Pricing
                                </button>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-2">Starting From</p>
                            <p className="text-6xl lg:text-7xl font-playfair">$149</p>
                            <p className="text-gray-500 mt-2">Digital delivery in 48 hours</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid md:grid-cols-4 gap-12">
                        <div className="md:col-span-2">
                            <p className="text-2xl tracking-[0.3em] uppercase font-light mb-4">Pawtraits</p>
                            <p className="text-gray-500 max-w-sm">
                                Fine art pet portraits. Elevating the bond between humans and their beloved companions through timeless artistry.
                            </p>
                        </div>
                        <div>
                            <p className="text-sm tracking-[0.2em] uppercase text-gray-400 mb-4">Navigate</p>
                            {['Work', 'Process', 'Pricing', 'About', 'Contact'].map((item) => (
                                <a key={item} href="#" className="block text-gray-600 hover:text-black transition-colors py-1">{item}</a>
                            ))}
                        </div>
                        <div>
                            <p className="text-sm tracking-[0.2em] uppercase text-gray-400 mb-4">Connect</p>
                            {['Instagram', 'Pinterest', 'Twitter'].map((item) => (
                                <a key={item} href="#" className="block text-gray-600 hover:text-black transition-colors py-1">{item}</a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500">© 2024 Pawtraits. All rights reserved.</p>
                        <div className="flex gap-8 text-sm text-gray-500">
                            <a href="#" className="hover:text-black transition-colors">Privacy</a>
                            <a href="#" className="hover:text-black transition-colors">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

/**
 * Design 4: Art Deco/Geometric
 * 
 * Aesthetic: Vintage glamour, 1920s inspired, ornate geometric patterns
 * Typography: Playfair Display (headers) + Cormorant Garamond (body)
 * Colors: Deep navy, champagne gold, cream, touches of burgundy
 * Key Features: Geometric borders, sunburst patterns, symmetry, ornate details
 */

import { useState, useEffect } from 'react'

const Design4 = () => {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const services = [
        { title: 'Studio Portraits', desc: 'Classic elegance in controlled lighting', icon: '◆' },
        { title: 'Location Sessions', desc: 'Natural beauty in scenic settings', icon: '◇' },
        { title: 'Family Collections', desc: 'The complete ensemble, beautifully composed', icon: '◆' },
        { title: 'Legacy Albums', desc: 'Heirloom-quality keepsakes', icon: '◇' },
    ]

    return (
        <div className="min-h-screen bg-[#0B1426] text-[#F5F0E6] overflow-x-hidden selection:bg-amber-400/30">
            {/* Geometric pattern overlay */}
            <div
                className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `
            linear-gradient(30deg, #C9A962 12%, transparent 12.5%, transparent 87%, #C9A962 87.5%, #C9A962),
            linear-gradient(150deg, #C9A962 12%, transparent 12.5%, transparent 87%, #C9A962 87.5%, #C9A962),
            linear-gradient(30deg, #C9A962 12%, transparent 12.5%, transparent 87%, #C9A962 87.5%, #C9A962),
            linear-gradient(150deg, #C9A962 12%, transparent 12.5%, transparent 87%, #C9A962 87.5%, #C9A962),
            linear-gradient(60deg, #C9A96277 25%, transparent 25.5%, transparent 75%, #C9A96277 75%, #C9A96277),
            linear-gradient(60deg, #C9A96277 25%, transparent 25.5%, transparent 75%, #C9A96277 75%, #C9A96277)
          `,
                    backgroundSize: '80px 140px',
                    backgroundPosition: '0 0, 0 0, 40px 70px, 40px 70px, 0 0, 40px 70px'
                }}
            />

            {/* Navigation */}
            <nav className="relative z-20 px-8 py-6">
                <div className="max-w-7xl mx-auto">
                    {/* Top decorative line */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                        <div className="text-amber-500 text-xs tracking-[0.5em]">EST. MMXVII</div>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                    </div>

                    <div className="flex justify-between items-center">
                        {/* Logo with decorative frame */}
                        <div className="relative">
                            <div className="absolute -inset-4 border border-amber-500/20" />
                            <div className="absolute -inset-2 border border-amber-500/30" />
                            <span className="font-display text-3xl tracking-[0.3em] uppercase">Pawtraits</span>
                        </div>

                        {/* Nav links with decorators */}
                        <div className="hidden md:flex items-center gap-12 font-accent text-sm tracking-widest uppercase">
                            {['Gallery', 'Services', 'Atelier', 'Reserve'].map((item, i) => (
                                <a
                                    key={i}
                                    href={`#${item.toLowerCase()}`}
                                    className="group flex items-center gap-2 hover:text-amber-400 transition-colors"
                                >
                                    <span className="w-1 h-1 bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {item}
                                    <span className="w-1 h-1 bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-8">
                {/* Sunburst background */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div
                        className="w-[150vmax] h-[150vmax] opacity-5"
                        style={{
                            background: `repeating-conic-gradient(from 0deg, #C9A962 0deg 2deg, transparent 2deg 10deg)`
                        }}
                    />
                </div>

                {/* Geometric corner decorations */}
                <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-amber-500/40" />
                <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-amber-500/40" />
                <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-amber-500/40" />
                <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-amber-500/40" />

                <div className="relative z-10 text-center max-w-5xl mx-auto">
                    {/* Decorative header element */}
                    <div className={`flex items-center justify-center gap-6 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="w-16 h-px bg-amber-500" />
                        <div className="w-4 h-4 rotate-45 border border-amber-500" />
                        <span className="font-accent text-xs tracking-[0.5em] uppercase text-amber-400">Fine Pet Portraiture</span>
                        <div className="w-4 h-4 rotate-45 border border-amber-500" />
                        <div className="w-16 h-px bg-amber-500" />
                    </div>

                    {/* Main headline */}
                    <h1 className={`font-display text-6xl md:text-8xl lg:text-9xl tracking-wider mb-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <span className="block">TIMELESS</span>
                        <span className="block italic text-amber-400">Elegance</span>
                    </h1>

                    {/* Decorative divider */}
                    <div className={`flex items-center justify-center gap-4 mb-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="w-32 h-px bg-gradient-to-r from-transparent to-amber-500/60" />
                        <div className="relative w-8 h-8">
                            <div className="absolute inset-0 rotate-45 border border-amber-500" />
                            <div className="absolute inset-2 rotate-45 bg-amber-500/20" />
                        </div>
                        <div className="w-32 h-px bg-gradient-to-l from-transparent to-amber-500/60" />
                    </div>

                    {/* Tagline */}
                    <p className={`font-accent text-xl md:text-2xl text-[#B8A88A] max-w-2xl mx-auto mb-12 leading-relaxed italic transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                        "Where the nobility of your beloved companions is immortalized through the art of fine portraiture"
                    </p>

                    {/* CTA with Art Deco styling */}
                    <div className={`flex flex-col sm:flex-row items-center justify-center gap-6 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                        <a
                            href="#reserve"
                            className="group relative px-12 py-4"
                        >
                            <div className="absolute inset-0 border-2 border-amber-500" />
                            <div className="absolute inset-1 border border-amber-500/50" />
                            <span className="relative font-accent text-sm tracking-[0.3em] uppercase group-hover:text-amber-400 transition-colors">
                                Reserve Your Session
                            </span>
                        </a>
                        <a
                            href="#gallery"
                            className="font-accent text-sm tracking-[0.3em] uppercase text-[#B8A88A] hover:text-amber-400 transition-colors underline underline-offset-4 decoration-amber-500/40"
                        >
                            View Portfolio
                        </a>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                    <div className="w-px h-16 bg-gradient-to-b from-amber-500/60 to-transparent" />
                    <span className="font-accent text-xs tracking-[0.3em] uppercase text-amber-500/60 -rotate-90 origin-center translate-y-4">Scroll</span>
                </div>
            </section>

            {/* Featured Image Section */}
            <section id="gallery" className="py-24 px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Section header with Art Deco styling */}
                    <div className="text-center mb-20">
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-px bg-amber-500" />
                                <div className="w-2 h-2 rotate-45 bg-amber-500" />
                            </div>
                            <span className="font-accent text-sm tracking-[0.4em] uppercase text-amber-400">The Gallery</span>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rotate-45 bg-amber-500" />
                                <div className="w-8 h-px bg-amber-500" />
                            </div>
                        </div>
                        <h2 className="font-display text-5xl md:text-6xl tracking-wider">
                            Portraits of <span className="italic text-amber-400">Distinction</span>
                        </h2>
                    </div>

                    {/* Gallery grid with ornate frames */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Regal Repose', subtitle: 'Golden Retriever • Studio', span: 'md:col-span-2 md:row-span-2' },
                            { title: 'Feline Grace', subtitle: 'Persian Cat • Portrait', span: '' },
                            { title: 'Noble Spirit', subtitle: 'German Shepherd • Outdoors', span: '' },
                            { title: 'Gentle Soul', subtitle: 'Labrador • Family', span: '' },
                            { title: 'Majestic Gaze', subtitle: 'Maine Coon • Close-up', span: 'md:col-span-2' },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className={`group relative cursor-pointer ${item.span}`}
                            >
                                {/* Ornate frame */}
                                <div className="absolute -inset-2 border border-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute -inset-4 border border-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                                {/* Corner decorations */}
                                <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute -top-3 -right-3 w-6 h-6 border-r-2 border-t-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute -bottom-3 -left-3 w-6 h-6 border-l-2 border-b-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-2 border-b-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                                <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[4/3]' : 'aspect-square'}`}>
                                    {/* Image placeholder with gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a2436] via-[#132030] to-[#0d1822]">
                                        <div
                                            className="absolute inset-0"
                                            style={{
                                                backgroundImage: `radial-gradient(circle at 30% 40%, rgba(201, 169, 98, 0.15) 0%, transparent 50%)`
                                            }}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-amber-500/20 text-6xl">◆</div>
                                        </div>
                                    </div>

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426] via-transparent to-transparent opacity-80" />

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                                        <h3 className="font-display text-xl md:text-2xl tracking-wider mb-1">{item.title}</h3>
                                        <p className="font-accent text-sm text-amber-400/80 tracking-wide">{item.subtitle}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 px-8 bg-gradient-to-b from-[#0B1426] via-[#0d1822] to-[#0B1426]">
                <div className="max-w-6xl mx-auto">
                    {/* Ornate section header */}
                    <div className="text-center mb-20">
                        <div className="inline-block relative">
                            {/* Decorative top */}
                            <div className="flex items-center justify-center gap-4 mb-8">
                                <svg className="w-16 h-8 text-amber-500" viewBox="0 0 60 30">
                                    <path d="M30 0 L60 30 L45 30 L30 15 L15 30 L0 30 Z" fill="currentColor" opacity="0.3" />
                                    <path d="M30 5 L50 25 L45 25 L30 10 L15 25 L10 25 Z" fill="currentColor" opacity="0.5" />
                                </svg>
                            </div>
                            <h2 className="font-display text-5xl md:text-6xl tracking-wider">
                                The <span className="italic text-amber-400">Experience</span>
                            </h2>
                            {/* Decorative bottom */}
                            <div className="flex items-center justify-center gap-4 mt-8">
                                <svg className="w-16 h-8 text-amber-500 rotate-180" viewBox="0 0 60 30">
                                    <path d="M30 0 L60 30 L45 30 L30 15 L15 30 L0 30 Z" fill="currentColor" opacity="0.3" />
                                    <path d="M30 5 L50 25 L45 25 L30 10 L15 25 L10 25 Z" fill="currentColor" opacity="0.5" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Services grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, i) => (
                            <div
                                key={i}
                                className="group relative p-10 border border-amber-500/20 hover:border-amber-500/50 transition-colors"
                            >
                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-amber-500" />
                                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-amber-500" />
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-amber-500" />
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-amber-500" />

                                <div className="text-center">
                                    <div className="text-amber-500 text-3xl mb-4">{service.icon}</div>
                                    <h3 className="font-display text-2xl tracking-wider mb-3">{service.title}</h3>
                                    <p className="font-accent text-[#B8A88A] italic">{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="atelier" className="py-24 px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="w-16 h-px bg-gradient-to-r from-transparent to-amber-500" />
                            <div className="w-3 h-3 rotate-45 border border-amber-500" />
                            <div className="w-16 h-px bg-gradient-to-l from-transparent to-amber-500" />
                        </div>
                        <h2 className="font-display text-5xl md:text-6xl tracking-wider">
                            Investment
                        </h2>
                    </div>

                    {/* Art Deco pricing cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Classique', price: '350', features: ['One hour session', 'Fifteen retouched portraits', 'Digital gallery', 'High-resolution files'] },
                            { name: 'Prestige', price: '550', features: ['Two hour session', 'Thirty retouched portraits', 'Digital gallery', 'High-resolution files', 'Two archival prints'], featured: true },
                            { name: 'Héritage', price: '850', features: ['Half-day session', 'Fifty retouched portraits', 'Digital gallery', 'High-resolution files', 'Custom album', 'Wall canvas art'] },
                        ].map((pkg, i) => (
                            <div
                                key={i}
                                className={`relative ${pkg.featured ? 'md:-mt-8 md:mb-8' : ''}`}
                            >
                                {/* Decorative top element */}
                                {pkg.featured && (
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                                        <div className="flex items-center gap-2 bg-amber-500 text-[#0B1426] px-6 py-2 font-accent text-xs tracking-[0.3em] uppercase">
                                            <span>◆</span> Recommended <span>◆</span>
                                        </div>
                                    </div>
                                )}

                                <div className={`h-full border ${pkg.featured ? 'border-amber-500' : 'border-amber-500/30'} bg-gradient-to-b ${pkg.featured ? 'from-amber-500/10 to-transparent' : 'from-transparent to-transparent'} p-10`}>
                                    {/* Corner decorations */}
                                    <div className="absolute top-0 left-0 w-6 h-6 border-l border-t border-amber-500" />
                                    <div className="absolute top-0 right-0 w-6 h-6 border-r border-t border-amber-500" />
                                    <div className="absolute bottom-0 left-0 w-6 h-6 border-l border-b border-amber-500" />
                                    <div className="absolute bottom-0 right-0 w-6 h-6 border-r border-b border-amber-500" />

                                    <div className="text-center mb-8">
                                        <h3 className="font-display text-2xl tracking-[0.2em] uppercase mb-6">{pkg.name}</h3>
                                        <div className="flex items-baseline justify-center gap-1">
                                            <span className="font-accent text-lg text-amber-400">$</span>
                                            <span className="font-display text-6xl text-amber-400">{pkg.price}</span>
                                        </div>
                                    </div>

                                    <div className="w-16 h-px bg-amber-500/40 mx-auto mb-8" />

                                    <ul className="space-y-4 mb-10">
                                        {pkg.features.map((feature, j) => (
                                            <li key={j} className="flex items-center gap-4 font-accent text-sm text-[#B8A88A]">
                                                <span className="text-amber-500">◆</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <button className={`w-full py-4 font-accent text-sm tracking-[0.3em] uppercase transition-all ${pkg.featured
                                            ? 'bg-amber-500 text-[#0B1426] hover:bg-amber-400'
                                            : 'border border-amber-500/50 hover:border-amber-500 hover:bg-amber-500/10'
                                        }`}>
                                        Reserve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="reserve" className="py-24 px-8 bg-gradient-to-b from-[#0B1426] to-[#081020]">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Ornate header */}
                    <div className="mb-16">
                        <div className="flex items-center justify-center gap-4 mb-8">
                            <div className="w-20 h-px bg-amber-500/60" />
                            <svg className="w-12 h-12 text-amber-500" viewBox="0 0 100 100">
                                <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
                                <polygon points="50,15 85,50 50,85 15,50" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
                                <polygon points="50,25 75,50 50,75 25,50" fill="currentColor" opacity="0.3" />
                            </svg>
                            <div className="w-20 h-px bg-amber-500/60" />
                        </div>
                        <h2 className="font-display text-5xl md:text-7xl tracking-wider mb-6">
                            Begin Your <span className="italic text-amber-400">Legacy</span>
                        </h2>
                        <p className="font-accent text-xl text-[#B8A88A] italic max-w-2xl mx-auto">
                            "The finest portraits are not merely photographs, but windows into the soul"
                        </p>
                    </div>

                    {/* Contact card with Art Deco styling */}
                    <div className="relative p-12 border border-amber-500/30 max-w-xl mx-auto">
                        {/* Elaborate corner decorations */}
                        <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-amber-500" />
                        <div className="absolute -top-2 -left-2 w-4 h-4 border-l border-t border-amber-500/50" />
                        <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-amber-500" />
                        <div className="absolute -top-2 -right-2 w-4 h-4 border-r border-t border-amber-500/50" />
                        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-amber-500" />
                        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l border-b border-amber-500/50" />
                        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-amber-500" />
                        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r border-b border-amber-500/50" />

                        <div className="space-y-8">
                            <a
                                href="mailto:atelier@pawtraits.co"
                                className="block font-display text-2xl tracking-wide hover:text-amber-400 transition-colors"
                            >
                                atelier@pawtraits.co
                            </a>
                            <div className="flex items-center justify-center gap-4">
                                <div className="w-16 h-px bg-amber-500/40" />
                                <span className="font-accent text-sm text-amber-400/60 italic">or</span>
                                <div className="w-16 h-px bg-amber-500/40" />
                            </div>
                            <a
                                href="#"
                                className="inline-flex items-center gap-4 px-10 py-4 bg-amber-500 text-[#0B1426] font-accent text-sm tracking-[0.2em] uppercase hover:bg-amber-400 transition-colors"
                            >
                                <span>Schedule a Consultation</span>
                                <span>→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-8 border-t border-amber-500/20">
                <div className="max-w-7xl mx-auto">
                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-4 mb-12">
                        <div className="w-24 h-px bg-gradient-to-r from-transparent to-amber-500/40" />
                        <div className="w-2 h-2 rotate-45 bg-amber-500" />
                        <div className="w-24 h-px bg-gradient-to-l from-transparent to-amber-500/40" />
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="font-display text-2xl tracking-[0.3em] uppercase">Pawtraits</div>
                        <div className="flex gap-8 font-accent text-sm text-[#B8A88A] tracking-wide">
                            <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
                            <a href="#" className="hover:text-amber-400 transition-colors">Pinterest</a>
                            <a href="#" className="hover:text-amber-400 transition-colors">Facebook</a>
                        </div>
                        <div className="font-accent text-xs text-[#B8A88A]/60 tracking-wider">
                            © MMXXIV Pawtraits Atelier
                        </div>
                    </div>
                </div>
            </footer>

            {/* Design navigation */}
            <div className="fixed bottom-6 right-6 z-50 flex gap-2">
                {[1, 2, 3, 4, 5].map(n => (
                    <a
                        key={n}
                        href={`/${n}`}
                        className={`w-10 h-10 flex items-center justify-center font-accent text-sm border transition-all duration-300 ${n === 4
                                ? 'border-amber-500 bg-amber-500 text-[#0B1426]'
                                : 'border-amber-500/40 hover:border-amber-500 text-[#B8A88A] hover:text-amber-400'
                            }`}
                    >
                        {n}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Design4

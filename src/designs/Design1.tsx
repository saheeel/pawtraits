/**
 * Design 1: Editorial Luxury Magazine
 * 
 * Aesthetic: Dark, sophisticated, high-end editorial feel
 * Typography: Bodoni Moda (display) + DM Sans (body)
 * Colors: Deep charcoal, cream, and warm gold accents
 * Key Features: Layered typography, asymmetric layouts, film grain texture
 */

import { useState, useEffect } from 'react'

const Design1 = () => {
    const [scrollY, setScrollY] = useState(0)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY)
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY })
        }

        window.addEventListener('scroll', handleScroll)
        window.addEventListener('mousemove', handleMouseMove)
        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    const testimonials = [
        { name: 'Sarah M.', quote: 'The most precious photos of my golden retriever. Pure magic.', pet: 'Luna' },
        { name: 'David K.', quote: 'Finally, portraits that capture my cat\'s personality perfectly.', pet: 'Whiskers' },
        { name: 'Emily R.', quote: 'These photos made me cry happy tears. Absolutely stunning work.', pet: 'Max & Bella' },
    ]

    return (
        <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0e8] overflow-x-hidden selection:bg-amber-500/30">
            {/* Cursor follower */}
            <div
                className="fixed w-4 h-4 rounded-full bg-amber-400/50 pointer-events-none z-50 mix-blend-difference transition-transform duration-100"
                style={{
                    left: mousePos.x - 8,
                    top: mousePos.y - 8,
                    transform: `scale(${scrollY > 100 ? 1.5 : 1})`
                }}
            />

            {/* Grain overlay */}
            <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-30 px-8 py-6 flex justify-between items-center mix-blend-difference">
                <div className="font-editorial text-2xl tracking-[0.2em] uppercase">
                    Pawtraits
                </div>
                <div className="flex gap-12 font-body text-sm tracking-widest uppercase">
                    <a href="#work" className="underline-hover opacity-70 hover:opacity-100 transition-opacity">Work</a>
                    <a href="#about" className="underline-hover opacity-70 hover:opacity-100 transition-opacity">About</a>
                    <a href="#contact" className="underline-hover opacity-70 hover:opacity-100 transition-opacity">Book</a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background text */}
                <div
                    className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none"
                    style={{ transform: `translateY(${scrollY * 0.3}px)` }}
                >
                    <span className="font-editorial text-[40vw] font-bold tracking-tighter">P</span>
                </div>

                {/* Decorative lines */}
                <div className="absolute top-1/4 left-0 w-px h-1/2 bg-gradient-to-b from-transparent via-amber-400/20 to-transparent" />
                <div className="absolute top-1/4 right-0 w-px h-1/2 bg-gradient-to-b from-transparent via-amber-400/20 to-transparent" />

                <div className="relative z-10 text-center px-8 max-w-6xl">
                    {/* Overline */}
                    <div className="flex items-center justify-center gap-4 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                        <div className="w-12 h-px bg-amber-400/60" />
                        <span className="font-body text-xs tracking-[0.4em] uppercase text-amber-400/80">Pet Photography</span>
                        <div className="w-12 h-px bg-amber-400/60" />
                    </div>

                    {/* Main headline */}
                    <h1 className="font-editorial text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-[-0.02em] mb-8">
                        <span className="block opacity-0 animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                            Capturing
                        </span>
                        <span className="block italic text-amber-400/90 opacity-0 animate-slide-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
                            Moments
                        </span>
                        <span className="block opacity-0 animate-slide-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
                            Forever
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="font-body text-lg md:text-xl text-[#a09a90] max-w-xl mx-auto mb-12 opacity-0 animate-fade-in" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
                        Timeless portraits of your beloved companions, crafted with patience, passion, and an eye for the extraordinary.
                    </p>

                    {/* CTA */}
                    <div className="opacity-0 animate-fade-in" style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}>
                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-4 px-8 py-4 border border-amber-400/40 hover:border-amber-400 hover:bg-amber-400/10 transition-all duration-500"
                        >
                            <span className="font-body text-sm tracking-[0.2em] uppercase">Book a Session</span>
                            <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s', animationFillMode: 'forwards' }}>
                    <span className="font-body text-xs tracking-[0.3em] uppercase text-[#a09a90]">Scroll</span>
                    <div className="w-px h-12 bg-gradient-to-b from-amber-400/60 to-transparent animate-pulse-slow" />
                </div>
            </section>

            {/* Featured Work Section */}
            <section id="work" className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Section header */}
                    <div className="flex items-end justify-between mb-20">
                        <div>
                            <span className="font-body text-xs tracking-[0.3em] uppercase text-amber-400/70 block mb-4">Selected Work</span>
                            <h2 className="font-editorial text-5xl md:text-7xl">The Gallery</h2>
                        </div>
                        <span className="font-editorial text-8xl md:text-9xl text-amber-400/10">01</span>
                    </div>

                    {/* Asymmetric grid */}
                    <div className="grid grid-cols-12 gap-8">
                        {/* Large featured image */}
                        <div className="col-span-12 md:col-span-7 group relative overflow-hidden bg-[#1a1917]">
                            <div className="aspect-[4/5] relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-amber-700/10" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    {/* Placeholder for pet image - displaying artistic pattern */}
                                    <div className="w-full h-full relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#2a2520] via-[#1f1c18] to-[#15130f]" />
                                        <div
                                            className="absolute inset-0 opacity-40"
                                            style={{
                                                backgroundImage: `radial-gradient(circle at 30% 40%, rgba(217, 119, 6, 0.3) 0%, transparent 50%),
                                         radial-gradient(circle at 70% 60%, rgba(217, 119, 6, 0.2) 0%, transparent 40%)`
                                            }}
                                        />
                                        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 text-amber-400/20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z" />
                                            <path d="M8.5 11.5c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5-1.5.7-1.5 1.5.7 1.5 1.5 1.5zm7 0c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5-1.5.7-1.5 1.5.7 1.5 1.5 1.5zm-3.5 6c2.3 0 4.3-1.6 4.9-3.8h-9.8c.6 2.2 2.6 3.8 4.9 3.8z" />
                                        </svg>
                                        <div className="absolute bottom-8 left-8 right-8">
                                            <span className="font-body text-xs tracking-[0.2em] uppercase text-amber-400/60 block mb-2">Featured</span>
                                            <span className="font-editorial text-2xl">Golden Hour with Luna</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-amber-400/0 group-hover:bg-amber-400/5 transition-colors duration-700" />
                            </div>
                        </div>

                        {/* Stacked smaller images */}
                        <div className="col-span-12 md:col-span-5 flex flex-col gap-8">
                            <div className="group relative overflow-hidden bg-[#1a1917] flex-1">
                                <div className="aspect-[3/2] relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#252220] via-[#1a1816] to-[#0f0e0c]" />
                                    <div
                                        className="absolute inset-0 opacity-30"
                                        style={{
                                            backgroundImage: `radial-gradient(circle at 60% 30%, rgba(217, 119, 6, 0.25) 0%, transparent 60%)`
                                        }}
                                    />
                                    <div className="absolute bottom-6 left-6">
                                        <span className="font-editorial text-lg">Whiskers in Serenity</span>
                                    </div>
                                </div>
                            </div>
                            <div className="group relative overflow-hidden bg-[#1a1917] flex-1">
                                <div className="aspect-[3/2] relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#201e1c] via-[#18160f] to-[#100e08]" />
                                    <div
                                        className="absolute inset-0 opacity-30"
                                        style={{
                                            backgroundImage: `radial-gradient(circle at 40% 70%, rgba(217, 119, 6, 0.25) 0%, transparent 60%)`
                                        }}
                                    />
                                    <div className="absolute bottom-6 left-6">
                                        <span className="font-editorial text-lg">The Curious Duo</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About/Process Section */}
            <section id="about" className="py-32 px-8 bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-12 gap-16 items-center">
                        {/* Left content */}
                        <div className="col-span-12 md:col-span-5">
                            <span className="font-body text-xs tracking-[0.3em] uppercase text-amber-400/70 block mb-6">The Approach</span>
                            <h2 className="font-editorial text-4xl md:text-6xl mb-8 leading-tight">
                                Where Art <br />
                                <span className="italic text-amber-400/90">Meets Soul</span>
                            </h2>
                            <p className="font-body text-[#a09a90] leading-relaxed mb-8">
                                Every pet has a story written in their eyes, their movements, their quiet moments of contemplation.
                                My role is simply to listen and translate those stories into timeless visual poetry.
                            </p>
                            <div className="space-y-6">
                                {['Patience over perfection', 'Natural light, natural moments', 'Your space or ours'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 group">
                                        <div className="w-2 h-2 bg-amber-400/60 group-hover:bg-amber-400 transition-colors" />
                                        <span className="font-body text-sm tracking-wide">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Large number */}
                        <div className="col-span-12 md:col-span-7 relative">
                            <div className="absolute -top-20 -right-20 font-editorial text-[20rem] text-amber-400/5 select-none">
                                02
                            </div>
                            <div className="relative grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <div className="font-editorial text-6xl text-amber-400">7+</div>
                                    <div className="font-body text-xs tracking-[0.2em] uppercase text-[#a09a90]">Years of Experience</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="font-editorial text-6xl text-amber-400">500+</div>
                                    <div className="font-body text-xs tracking-[0.2em] uppercase text-[#a09a90]">Happy Companions</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="font-editorial text-6xl text-amber-400">∞</div>
                                    <div className="font-body text-xs tracking-[0.2em] uppercase text-[#a09a90]">Moments Preserved</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="font-editorial text-6xl text-amber-400">100%</div>
                                    <div className="font-body text-xs tracking-[0.2em] uppercase text-[#a09a90]">Pure Love</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Marquee */}
            <section className="py-16 border-y border-amber-400/10 overflow-hidden">
                <div className="marquee-container">
                    <div className="flex animate-marquee-slow">
                        {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                            <div key={i} className="flex-shrink-0 px-16 flex items-center gap-8">
                                <span className="font-editorial text-4xl italic text-amber-400/60">"</span>
                                <div>
                                    <p className="font-editorial text-xl italic mb-2">{t.quote}</p>
                                    <span className="font-body text-xs tracking-[0.2em] uppercase text-[#a09a90]">{t.name} — {t.pet}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services/Packages Section */}
            <section className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="font-body text-xs tracking-[0.3em] uppercase text-amber-400/70 block mb-6">Packages</span>
                        <h2 className="font-editorial text-5xl md:text-7xl">
                            Choose Your <span className="italic text-amber-400/90">Experience</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Essence', price: '350', features: ['1-hour session', '15 edited photos', 'Online gallery', 'Print-ready files'], highlight: false },
                            { name: 'Portrait', price: '550', features: ['2-hour session', '30 edited photos', 'Online gallery', 'Print-ready files', '2 fine art prints'], highlight: true },
                            { name: 'Legacy', price: '850', features: ['Half-day session', '50 edited photos', 'Online gallery', 'Print-ready files', 'Custom photo album', 'Canvas wall art'], highlight: false },
                        ].map((pkg, i) => (
                            <div
                                key={i}
                                className={`relative p-10 transition-all duration-500 hover:-translate-y-2 ${pkg.highlight
                                        ? 'bg-gradient-to-b from-amber-400/10 to-transparent border border-amber-400/30'
                                        : 'bg-[#111] border border-[#222]'
                                    }`}
                            >
                                {pkg.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="font-body text-xs tracking-[0.2em] uppercase bg-amber-400 text-[#0d0d0d] px-4 py-1">Popular</span>
                                    </div>
                                )}
                                <div className="text-center mb-8">
                                    <h3 className="font-editorial text-2xl mb-4">{pkg.name}</h3>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="font-editorial text-5xl text-amber-400">${pkg.price}</span>
                                    </div>
                                </div>
                                <ul className="space-y-4 mb-10">
                                    {pkg.features.map((feature, j) => (
                                        <li key={j} className="flex items-center gap-3 font-body text-sm text-[#a09a90]">
                                            <div className="w-1.5 h-1.5 bg-amber-400/60" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-4 font-body text-sm tracking-[0.15em] uppercase transition-all duration-300 ${pkg.highlight
                                        ? 'bg-amber-400 text-[#0d0d0d] hover:bg-amber-300'
                                        : 'border border-[#333] hover:border-amber-400/50 hover:bg-amber-400/5'
                                    }`}>
                                    Select Package
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-32 px-8 bg-gradient-to-b from-[#0d0d0d] to-[#080605]">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="font-editorial text-[15rem] md:text-[20rem] text-amber-400/5 absolute left-1/2 -translate-x-1/2 pointer-events-none select-none">03</span>
                    <div className="relative">
                        <span className="font-body text-xs tracking-[0.3em] uppercase text-amber-400/70 block mb-6">Let's Create</span>
                        <h2 className="font-editorial text-5xl md:text-7xl mb-8">
                            Ready to Immortalize <br />
                            <span className="italic text-amber-400/90">Your Love Story?</span>
                        </h2>
                        <p className="font-body text-lg text-[#a09a90] max-w-xl mx-auto mb-12">
                            Every portrait session begins with a conversation. Tell me about your furry companion, and let's create something extraordinary together.
                        </p>
                        <a
                            href="mailto:hello@pawtraits.co"
                            className="group inline-flex items-center gap-6 px-12 py-5 bg-amber-400 text-[#0d0d0d] hover:bg-amber-300 transition-colors duration-300"
                        >
                            <span className="font-body text-sm tracking-[0.15em] uppercase font-medium">Start the Conversation</span>
                            <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 border-t border-[#1a1a1a]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="font-editorial text-3xl tracking-[0.15em]">Pawtraits</div>
                        <div className="flex gap-8 font-body text-sm text-[#a09a90]">
                            <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
                            <a href="#" className="hover:text-amber-400 transition-colors">Pinterest</a>
                            <a href="#" className="hover:text-amber-400 transition-colors">Facebook</a>
                        </div>
                        <div className="font-body text-xs text-[#666] tracking-wide">
                            © 2024 Pawtraits. All moments preserved.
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
                        className={`w-10 h-10 flex items-center justify-center font-body text-sm transition-all duration-300 ${n === 1
                                ? 'bg-amber-400 text-[#0d0d0d]'
                                : 'bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#666]'
                            }`}
                    >
                        {n}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Design1

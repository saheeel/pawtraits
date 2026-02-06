/**
 * Design 5: Maximalist/Chaos
 * 
 * Aesthetic: Dynamic, colorful, experimental, controlled chaos
 * Typography: Libre Baskerville (editorial) + Outfit (modern sans)
 * Colors: Vibrant gradients, neon accents, deep purples, electric blues, hot pinks
 * Key Features: Overlapping elements, parallax, bold gradients, asymmetry, movement
 */

import { useState, useEffect, useRef } from 'react'

const Design5 = () => {
    const [scrollY, setScrollY] = useState(0)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const heroRef = useRef<HTMLDivElement>(null)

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

    const galleryItems = [
        { title: 'Cosmic Paws', gradient: 'from-violet-600 via-fuchsia-500 to-pink-500' },
        { title: 'Neon Dreams', gradient: 'from-cyan-500 via-blue-500 to-indigo-600' },
        { title: 'Sunset Vibes', gradient: 'from-orange-500 via-red-500 to-pink-600' },
        { title: 'Electric Soul', gradient: 'from-emerald-500 via-teal-500 to-cyan-500' },
        { title: 'Purple Reign', gradient: 'from-purple-600 via-violet-600 to-indigo-600' },
        { title: 'Golden Hour', gradient: 'from-yellow-400 via-orange-500 to-red-500' },
    ]

    return (
        <div className="min-h-screen bg-[#0a0a12] text-white overflow-x-hidden">
            {/* Gradient mesh background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute w-[800px] h-[800px] rounded-full blur-[150px] opacity-30"
                    style={{
                        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, transparent 70%)',
                        left: mousePos.x - 400,
                        top: mousePos.y - 400,
                        transition: 'all 0.3s ease-out'
                    }}
                />
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-fuchsia-600/20 to-transparent blur-[100px]" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/20 to-transparent blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 blur-[80px] animate-pulse-slow" />
                </div>
            </div>

            {/* Noise texture */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.03] z-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center">
                        {/* Logo with gradient */}
                        <div className="relative group">
                            <span className="font-elegant text-3xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                                Pawtraits
                            </span>
                            <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                        </div>

                        {/* Nav with glassmorphism */}
                        <div className="hidden md:flex items-center gap-2 px-2 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
                            {['Gallery', 'About', 'Pricing', 'Contact'].map((item, i) => (
                                <a
                                    key={i}
                                    href={`#${item.toLowerCase()}`}
                                    className="px-5 py-2 rounded-full font-modern text-sm hover:bg-white/10 transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        {/* CTA button with glow */}
                        <button className="relative group px-6 py-3 rounded-full font-modern text-sm font-medium overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600" />
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                            <span className="relative">Book Now</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section ref={heroRef} className="relative min-h-screen flex items-center py-32 px-8 overflow-hidden">
                {/* Floating decorative elements */}
                <div
                    className="absolute top-20 right-[10%] w-32 h-32 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-500 blur-sm opacity-60"
                    style={{ transform: `translateY(${scrollY * 0.2}px) rotate(${scrollY * 0.1}deg)` }}
                />
                <div
                    className="absolute bottom-40 left-[5%] w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 blur-sm opacity-60"
                    style={{ transform: `translateY(${scrollY * -0.15}px)` }}
                />
                <div
                    className="absolute top-1/3 left-[15%] w-16 h-16"
                    style={{ transform: `translateY(${scrollY * 0.3}px) rotate(${45 + scrollY * 0.05}deg)` }}
                >
                    <div className="w-full h-full border-2 border-violet-500/40" />
                </div>

                {/* Main content */}
                <div className="relative z-10 max-w-7xl mx-auto w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left - Text content */}
                        <div>
                            {/* Eyebrow with pill */}
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 mb-8">
                                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 animate-pulse" />
                                <span className="font-modern text-sm text-violet-300">Now booking for Spring 2024</span>
                            </div>

                            {/* Main headline with overlap effects */}
                            <h1 className="relative mb-8">
                                <span
                                    className="block font-elegant text-7xl md:text-8xl lg:text-9xl leading-[0.9]"
                                    style={{ transform: `translateY(${scrollY * 0.05}px)` }}
                                >
                                    Pet
                                </span>
                                <span
                                    className="block font-elegant text-7xl md:text-8xl lg:text-9xl leading-[0.9] bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent"
                                    style={{ transform: `translateY(${scrollY * 0.08}px)` }}
                                >
                                    Photography
                                </span>
                                <span
                                    className="block font-elegant text-7xl md:text-8xl lg:text-9xl leading-[0.9]"
                                    style={{ transform: `translateY(${scrollY * 0.11}px)` }}
                                >
                                    <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Re</span>imagined
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <p className="font-modern text-lg md:text-xl text-gray-400 max-w-lg mb-12 leading-relaxed">
                                We don't just take photos. We create explosive, colorful memories that capture your pet's wildest, most authentic self.
                            </p>

                            {/* CTA buttons */}
                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="#contact"
                                    className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="relative font-modern font-medium">Start Your Journey</span>
                                    <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                                <a
                                    href="#gallery"
                                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all font-modern"
                                >
                                    <span>View Gallery</span>
                                    <span className="text-lg">↗</span>
                                </a>
                            </div>

                            {/* Stats row */}
                            <div className="flex gap-12 mt-16 pt-8 border-t border-white/10">
                                {[
                                    { value: '500+', label: 'Happy Pets' },
                                    { value: '7', label: 'Years Experience' },
                                    { value: '100%', label: 'Love' },
                                ].map((stat, i) => (
                                    <div key={i}>
                                        <div className="font-elegant text-4xl bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                            {stat.value}
                                        </div>
                                        <div className="font-modern text-sm text-gray-500">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Hero image composition */}
                        <div className="relative lg:h-[600px]">
                            {/* Main image container with overlap */}
                            <div
                                className="relative w-full max-w-md mx-auto"
                                style={{ transform: `translateY(${scrollY * 0.1}px)` }}
                            >
                                {/* Gradient background blob */}
                                <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 rounded-3xl blur-3xl opacity-50 scale-110" />

                                {/* Main image frame */}
                                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/10">
                                    <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-fuchsia-900/80 to-pink-900/80" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-9xl opacity-30 animate-float">🐕</div>
                                            <div className="font-modern text-sm text-white/50 mt-4">Your awesome pet here</div>
                                        </div>
                                    </div>
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-transparent" />
                                </div>

                                {/* Floating accent cards */}
                                <div
                                    className="absolute -bottom-8 -left-8 p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-2xl shadow-cyan-500/30"
                                    style={{ transform: `translateY(${scrollY * -0.05}px) rotate(-6deg)` }}
                                >
                                    <div className="text-3xl mb-1">📸</div>
                                    <div className="font-modern text-sm font-medium">250+ Photos</div>
                                </div>

                                <div
                                    className="absolute -top-4 -right-8 p-4 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-2xl shadow-orange-500/30"
                                    style={{ transform: `translateY(${scrollY * 0.08}px) rotate(6deg)` }}
                                >
                                    <div className="text-3xl mb-1">⭐</div>
                                    <div className="font-modern text-sm font-medium">5.0 Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Marquee Section */}
            <section className="py-8 overflow-hidden border-y border-white/10">
                <div className="flex animate-marquee whitespace-nowrap">
                    {Array(8).fill('CREATIVE • BOLD • AUTHENTIC • MEMORABLE • VIBRANT • UNIQUE • ').map((text, i) => (
                        <span key={i} className="font-elegant text-4xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent mx-4">
                            {text}
                        </span>
                    ))}
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Section header */}
                    <div className="text-center mb-20">
                        <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 font-modern text-sm text-violet-300 mb-6">
                            Our Work
                        </div>
                        <h2 className="font-elegant text-5xl md:text-6xl lg:text-7xl mb-6">
                            <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
                                A Gallery of Joy
                            </span>
                        </h2>
                        <p className="font-modern text-gray-400 max-w-xl mx-auto">
                            Every session is a new adventure. Here's a glimpse into the colorful world we create.
                        </p>
                    </div>

                    {/* Masonry-ish grid with gradient cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {galleryItems.map((item, i) => (
                            <div
                                key={i}
                                className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 ${i === 0 ? 'md:row-span-2 aspect-[3/4]' : 'aspect-square'
                                    }`}
                            >
                                {/* Gradient background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />

                                {/* Overlay pattern */}
                                <div
                                    className="absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 40%)`
                                    }}
                                />

                                {/* Pet placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all">
                                    <span className="text-8xl">🐾</span>
                                </div>

                                {/* Content overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                {/* Text content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3 className="font-elegant text-2xl mb-2">{item.title}</h3>
                                    <div className="flex items-center gap-2 font-modern text-sm text-white/70">
                                        <span>View Session</span>
                                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                                    </div>
                                </div>

                                {/* Hover glow effect */}
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity blur-xl bg-gradient-to-br ${item.gradient}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-32 px-8 relative overflow-hidden">
                {/* Large background text */}
                <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
                    style={{ transform: `translateY(${scrollY * 0.1}px)` }}
                >
                    <span className="font-elegant text-[30vw] text-white/[0.02] leading-none whitespace-nowrap">
                        PAWTRAITS
                    </span>
                </div>

                <div className="max-w-7xl mx-auto relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left - Image composition */}
                        <div className="relative">
                            <div className="relative max-w-md mx-auto">
                                {/* Stacked cards effect */}
                                <div className="absolute inset-4 bg-gradient-to-br from-fuchsia-600 to-pink-600 rounded-3xl rotate-6 opacity-50" />
                                <div className="absolute inset-4 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-3xl -rotate-6 opacity-50" />
                                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-violet-900 to-fuchsia-900 border border-white/10">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-8xl mb-4 animate-bounce-subtle">📷</div>
                                            <div className="font-modern text-white/50">The Artist</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right - Content */}
                        <div>
                            <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 font-modern text-sm text-cyan-300 mb-6">
                                About Me
                            </div>
                            <h2 className="font-elegant text-4xl md:text-5xl lg:text-6xl mb-8">
                                More Than{' '}
                                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                    Photography
                                </span>
                            </h2>
                            <p className="font-modern text-lg text-gray-400 leading-relaxed mb-8">
                                Hi! I'm a pet lover turned photographer who believes every animal has a personality worth celebrating.
                                My mission? To create vibrant, joyful portraits that make you smile every time you look at them.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { icon: '🎨', text: 'Bold, creative approach to every session' },
                                    { icon: '💝', text: 'Patient and understanding with all pets' },
                                    { icon: '✨', text: 'Professional editing that makes photos pop' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                        <span className="text-2xl">{item.icon}</span>
                                        <span className="font-modern text-gray-300">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-32 px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 font-modern text-sm text-orange-300 mb-6">
                            Pricing
                        </div>
                        <h2 className="font-elegant text-5xl md:text-6xl mb-6">
                            <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                                Simple & Transparent
                            </span>
                        </h2>
                    </div>

                    {/* Pricing cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Starter',
                                price: '350',
                                gradient: 'from-violet-600 to-fuchsia-600',
                                features: ['1-hour session', '15 edited photos', 'Digital gallery', 'Print-ready files'],
                                popular: false
                            },
                            {
                                name: 'Popular',
                                price: '550',
                                gradient: 'from-fuchsia-600 to-pink-600',
                                features: ['2-hour session', '30 edited photos', 'Digital gallery', 'Print-ready files', '2 fine art prints'],
                                popular: true
                            },
                            {
                                name: 'Premium',
                                price: '850',
                                gradient: 'from-cyan-600 to-blue-600',
                                features: ['Half-day session', '50 edited photos', 'Digital gallery', 'Print-ready files', 'Custom album', 'Wall canvas'],
                                popular: false
                            },
                        ].map((pkg, i) => (
                            <div
                                key={i}
                                className={`relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${pkg.popular ? 'md:-mt-8 md:mb-8' : ''
                                    }`}
                            >
                                {/* Background glow for popular */}
                                {pkg.popular && (
                                    <div className={`absolute -inset-1 bg-gradient-to-r ${pkg.gradient} blur-xl opacity-30`} />
                                )}

                                <div className={`relative h-full p-8 rounded-3xl bg-[#12121a] border ${pkg.popular ? 'border-fuchsia-500/50' : 'border-white/10'}`}>
                                    {/* Popular badge */}
                                    {pkg.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                            <div className={`px-4 py-1 rounded-full bg-gradient-to-r ${pkg.gradient} font-modern text-xs font-medium`}>
                                                Most Popular
                                            </div>
                                        </div>
                                    )}

                                    <div className="text-center mb-8">
                                        <h3 className="font-modern text-lg text-gray-400 mb-4">{pkg.name}</h3>
                                        <div className="flex items-baseline justify-center gap-1">
                                            <span className="text-2xl">$</span>
                                            <span className={`font-elegant text-6xl bg-gradient-to-r ${pkg.gradient} bg-clip-text text-transparent`}>
                                                {pkg.price}
                                            </span>
                                        </div>
                                    </div>

                                    <ul className="space-y-4 mb-8">
                                        {pkg.features.map((feature, j) => (
                                            <li key={j} className="flex items-center gap-3 font-modern text-gray-400">
                                                <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${pkg.gradient} flex items-center justify-center text-xs`}>
                                                    ✓
                                                </div>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <button className={`w-full py-4 rounded-xl font-modern font-medium transition-all ${pkg.popular
                                            ? `bg-gradient-to-r ${pkg.gradient} hover:opacity-90`
                                            : 'border border-white/20 hover:border-violet-500/50 hover:bg-violet-500/10'
                                        }`}>
                                        Choose Plan
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-32 px-8 relative overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/20 to-transparent" />

                <div className="max-w-4xl mx-auto text-center relative">
                    <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 font-modern text-sm text-green-300 mb-6">
                        Let's Create!
                    </div>
                    <h2 className="font-elegant text-5xl md:text-7xl mb-8">
                        Ready to Make{' '}
                        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                            Magic?
                        </span>
                    </h2>
                    <p className="font-modern text-xl text-gray-400 max-w-xl mx-auto mb-12">
                        Every great portrait starts with a conversation. Let's talk about your pet and create something extraordinary together!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="mailto:hello@pawtraits.co"
                            className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600" />
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                            <span className="relative font-modern font-medium text-lg">Get in Touch</span>
                            <span className="relative text-xl">✉️</span>
                        </a>
                        <a
                            href="#"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all font-modern"
                        >
                            <span>Follow on Instagram</span>
                            <span className="text-lg">📸</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 border-t border-white/10">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="font-elegant text-2xl bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            Pawtraits
                        </div>
                        <div className="flex gap-6 font-modern text-sm text-gray-500">
                            {['Instagram', 'TikTok', 'Pinterest', 'Facebook'].map((social, i) => (
                                <a key={i} href="#" className="hover:text-violet-400 transition-colors">{social}</a>
                            ))}
                        </div>
                        <div className="font-modern text-sm text-gray-600">
                            © 2024 Pawtraits. Made with 💜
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
                        className={`w-10 h-10 flex items-center justify-center font-modern text-sm rounded-full transition-all duration-300 ${n === 5
                                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30'
                                : 'bg-white/10 backdrop-blur-sm border border-white/10 hover:border-violet-500/50 text-gray-400'
                            }`}
                    >
                        {n}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Design5

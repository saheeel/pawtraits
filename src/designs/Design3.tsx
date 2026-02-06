/**
 * Design 3: Brutalist/Raw
 * 
 * Aesthetic: High contrast, bold, unconventional, grid-breaking
 * Typography: JetBrains Mono (headers) + JetBrains Mono (body) - monospace throughout
 * Colors: Black, white, electric yellow accents, occasional red
 * Key Features: Hard edges, overlapping elements, exposed grid, anti-design feel
 */

import { useState, useEffect } from 'react'

const Design3 = () => {
    const [time, setTime] = useState(new Date())
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => {
            clearInterval(timer)
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', { hour12: false })
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-mono overflow-x-hidden selection:bg-yellow-400 selection:text-black cursor-crosshair">
            {/* Grid overlay */}
            <div
                className="fixed inset-0 pointer-events-none z-0 opacity-10"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #fff 1px, transparent 1px),
            linear-gradient(to bottom, #fff 1px, transparent 1px)
          `,
                    backgroundSize: '60px 60px'
                }}
            />

            {/* Cursor tracker */}
            <div
                className="fixed w-3 h-3 bg-yellow-400 pointer-events-none z-50 mix-blend-difference"
                style={{ left: mousePos.x - 6, top: mousePos.y - 6 }}
            />

            {/* Navigation - Brutalist style */}
            <nav className="fixed top-0 left-0 right-0 z-40 border-b-2 border-white bg-[#0a0a0a]">
                <div className="flex">
                    <div className="px-6 py-4 border-r-2 border-white">
                        <span className="text-2xl font-bold tracking-tighter">PAWTRAITS_</span>
                    </div>
                    <div className="hidden md:flex flex-1">
                        {['WORK', 'INFO', 'CONTACT', 'BOOK→'].map((item, i) => (
                            <a
                                key={i}
                                href={`#${item.toLowerCase().replace('→', '')}`}
                                className="px-6 py-4 border-r-2 border-white hover:bg-white hover:text-black transition-colors text-sm tracking-widest"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                    <div className="ml-auto px-6 py-4 border-l-2 border-white text-yellow-400 font-bold">
                        {formatTime(time)}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="min-h-screen pt-20 relative">
                {/* Large background text */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                    <div className="text-[25vw] font-black text-white/[0.03] leading-none tracking-tighter whitespace-nowrap">
                        PET PHOTO<br />GRAPHY
                    </div>
                </div>

                <div className="relative z-10 pt-20 px-8">
                    {/* Top info strip */}
                    <div className="flex flex-wrap gap-8 mb-20 text-xs tracking-widest opacity-60">
                        <span>[LOCATION: WORLDWIDE]</span>
                        <span>[EST. 2017]</span>
                        <span>[STATUS: ACCEPTING_BOOKINGS]</span>
                    </div>

                    {/* Main headline with overlap */}
                    <div className="relative max-w-7xl mx-auto">
                        <h1 className="text-[clamp(3rem,15vw,12rem)] font-black leading-[0.85] tracking-tighter">
                            <span className="block">WE</span>
                            <span className="block relative">
                                <span className="relative z-10">PHOTOGRAPH</span>
                                {/* Yellow highlight box */}
                                <div className="absolute top-1/2 left-0 h-1/3 w-full bg-yellow-400 -z-0 -translate-y-1/2" />
                            </span>
                            <span className="block text-outline">YOUR PETS</span>
                        </h1>

                        {/* Offset descriptor */}
                        <div className="absolute right-0 bottom-0 max-w-sm text-right translate-x-0 lg:translate-x-20">
                            <p className="text-sm leading-relaxed opacity-70 mb-4">
                                RAW. AUTHENTIC. UNFORGETTABLE. WE DON'T DO PRETTY, WE DO REAL.
                            </p>
                            <div className="inline-block bg-red-600 px-4 py-2 text-sm font-bold animate-pulse">
                                NOW BOOKING 2024
                            </div>
                        </div>
                    </div>

                    {/* Stats strip */}
                    <div className="mt-32 border-t-2 border-b-2 border-white py-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { num: '500+', label: 'PETS_CAPTURED' },
                                { num: '007', label: 'YEARS_ACTIVE' },
                                { num: '100%', label: 'SUCCESS_RATE' },
                                { num: '∞', label: 'TREATS_DISPENSED' },
                            ].map((stat, i) => (
                                <div key={i} className="text-center group cursor-default">
                                    <div className="text-5xl md:text-6xl font-black text-yellow-400 group-hover:text-white transition-colors">
                                        {stat.num}
                                    </div>
                                    <div className="text-xs tracking-widest opacity-60 mt-2">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Work Section - Grid breaking layout */}
            <section id="work" className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Section header */}
                    <div className="flex items-baseline gap-8 mb-16">
                        <span className="text-xs tracking-widest opacity-60">[01]</span>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter">SELECTED_WORK</h2>
                    </div>

                    {/* Brutalist grid */}
                    <div className="grid grid-cols-12 gap-4">
                        {/* Large item */}
                        <div className="col-span-12 md:col-span-8 border-2 border-white group cursor-pointer hover:border-yellow-400 transition-colors">
                            <div className="aspect-[16/10] relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-8xl opacity-20 group-hover:opacity-40 transition-opacity">🐕</span>
                                </div>
                                <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-xs font-bold">
                                    FEATURED
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                                    <div className="text-2xl font-bold tracking-tight">LUNA_GOLDEN_HOUR.RAW</div>
                                    <div className="text-xs opacity-60 mt-1">2024.01.15 / OUTDOOR / 120 FRAMES</div>
                                </div>
                            </div>
                        </div>

                        {/* Info panel */}
                        <div className="col-span-12 md:col-span-4 border-2 border-white p-6 flex flex-col justify-between">
                            <div>
                                <div className="text-xs tracking-widest opacity-60 mb-4">PROCESS:</div>
                                <ol className="text-sm space-y-2">
                                    <li>01. MEET YOUR PET</li>
                                    <li>02. UNDERSTAND PERSONALITY</li>
                                    <li>03. CAPTURE RAW MOMENTS</li>
                                    <li>04. DELIVER AUTHENTICITY</li>
                                </ol>
                            </div>
                            <div className="mt-8">
                                <a href="#contact" className="block border-2 border-white hover:bg-white hover:text-black transition-colors text-center py-4 text-sm font-bold tracking-widest">
                                    REQUEST_ACCESS →
                                </a>
                            </div>
                        </div>

                        {/* Grid of smaller items */}
                        {[
                            { name: 'WHISKERS_001.RAW', type: 'CAT' },
                            { name: 'MAX_BELLA.RAW', type: 'DOGS' },
                            { name: 'CHARLIE_STUDIO.RAW', type: 'HAMSTER' },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="col-span-12 md:col-span-4 border-2 border-white group cursor-pointer hover:border-yellow-400 transition-colors"
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <div className="absolute inset-0 bg-zinc-900" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-6xl opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all">
                                            {i === 0 ? '🐈' : i === 1 ? '🐕' : '🐹'}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                                        <div className="text-sm font-bold">{item.name}</div>
                                        <div className="text-xs opacity-60">[{item.type}]</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Marquee Section */}
            <section className="border-t-2 border-b-2 border-yellow-400 py-6 overflow-hidden bg-yellow-400">
                <div className="animate-marquee flex whitespace-nowrap">
                    {Array(10).fill('AUTHENTIC PET PHOTOGRAPHY • NO FILTERS • RAW EMOTION • REAL MOMENTS • ').map((text, i) => (
                        <span key={i} className="text-black font-black text-xl tracking-widest mx-4">
                            {text}
                        </span>
                    ))}
                </div>
            </section>

            {/* Info Section */}
            <section id="info" className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-12 gap-8">
                        {/* Left - Large text */}
                        <div className="col-span-12 md:col-span-6">
                            <span className="text-xs tracking-widest opacity-60 block mb-4">[02]</span>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-8">
                                WE DON'T POSE.<br />
                                WE OBSERVE.<br />
                                <span className="text-yellow-400">WE CAPTURE.</span>
                            </h2>
                        </div>

                        {/* Right - Info blocks */}
                        <div className="col-span-12 md:col-span-6 space-y-8">
                            <div className="border-l-4 border-white pl-6">
                                <div className="text-xs tracking-widest opacity-60 mb-2">PHILOSOPHY</div>
                                <p className="text-lg leading-relaxed">
                                    Every pet has a story written in their movements, their eyes, their quirks.
                                    We don't create moments—we wait for them. Then we capture them in their rawest form.
                                </p>
                            </div>
                            <div className="border-l-4 border-yellow-400 pl-6">
                                <div className="text-xs tracking-widest opacity-60 mb-2">EQUIPMENT</div>
                                <p className="text-lg leading-relaxed">
                                    Medium format digital. Prime lenses only. Natural light preferred.
                                    No retouching of skin/fur. What you see is what you get.
                                </p>
                            </div>
                            <div className="border-l-4 border-red-600 pl-6">
                                <div className="text-xs tracking-widest opacity-60 mb-2">WARNING</div>
                                <p className="text-lg leading-relaxed">
                                    This is not for everyone. If you want Pinterest-perfect, go elsewhere.
                                    If you want truth, you've found us.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages Section */}
            <section className="py-32 px-8 bg-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-baseline gap-8 mb-16">
                        <span className="text-xs tracking-widest opacity-60">[03]</span>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter">PACKAGES_</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { name: 'BASIC', price: '350', features: ['1 hr session', '15 files', 'Digital delivery'], active: false },
                            { name: 'STANDARD', price: '550', features: ['2 hr session', '30 files', 'Digital + prints', 'Location scout'], active: true },
                            { name: 'PREMIUM', price: '850', features: ['Half day', '50 files', 'Digital + prints', 'Custom album', 'Wall art'], active: false },
                        ].map((pkg, i) => (
                            <div
                                key={i}
                                className={`border-2 ${pkg.active ? 'border-yellow-400 bg-yellow-400/5' : 'border-white'} p-8 relative group hover:border-yellow-400 transition-colors`}
                            >
                                {pkg.active && (
                                    <div className="absolute -top-4 left-8 bg-yellow-400 text-black px-4 py-1 text-xs font-bold">
                                        RECOMMENDED
                                    </div>
                                )}
                                <div className="text-xs tracking-widest opacity-60 mb-4">{pkg.name}_PACKAGE</div>
                                <div className="text-6xl font-black mb-8">
                                    ${pkg.price}
                                    <span className="text-lg font-normal opacity-60">/SESSION</span>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, j) => (
                                        <li key={j} className="flex items-center gap-3 text-sm">
                                            <span className="text-yellow-400">[✓]</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-4 border-2 font-bold tracking-widest text-sm transition-colors ${pkg.active
                                        ? 'border-yellow-400 bg-yellow-400 text-black hover:bg-yellow-300'
                                        : 'border-white hover:bg-white hover:text-black'
                                    }`}>
                                    SELECT →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-32 px-8 border-t-2 border-white">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-xs tracking-widest opacity-60 block mb-4">[04]</span>
                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8">
                        LET'S<br />
                        <span className="text-yellow-400">WORK_</span>
                    </h2>
                    <p className="text-lg opacity-70 mb-12 max-w-lg mx-auto">
                        Ready to capture your pet's authentic essence?
                        Drop us a line. We respond within 24 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="mailto:hello@pawtraits.co"
                            className="px-12 py-5 bg-yellow-400 text-black font-bold tracking-widest text-sm hover:bg-yellow-300 transition-colors"
                        >
                            EMAIL: HELLO@PAWTRAITS.CO
                        </a>
                        <a
                            href="#"
                            className="px-12 py-5 border-2 border-white font-bold tracking-widest text-sm hover:bg-white hover:text-black transition-colors"
                        >
                            INSTAGRAM →
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-8 border-t-2 border-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-2xl font-black">PAWTRAITS_</div>
                    <div className="text-xs tracking-widest opacity-60">
                        © 2024 / ALL_RIGHTS_RESERVED / NO_CATS_WERE_HARMED
                    </div>
                    <div className="flex gap-4 text-xs tracking-widest">
                        <a href="#" className="hover:text-yellow-400 transition-colors">[TW]</a>
                        <a href="#" className="hover:text-yellow-400 transition-colors">[IG]</a>
                        <a href="#" className="hover:text-yellow-400 transition-colors">[BE]</a>
                    </div>
                </div>
            </footer>

            {/* Design navigation */}
            <div className="fixed bottom-6 right-6 z-50 flex gap-1">
                {[1, 2, 3, 4, 5].map(n => (
                    <a
                        key={n}
                        href={`/${n}`}
                        className={`w-10 h-10 flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${n === 3
                                ? 'border-yellow-400 bg-yellow-400 text-black'
                                : 'border-white hover:border-yellow-400 hover:text-yellow-400'
                            }`}
                    >
                        {n}
                    </a>
                ))}
            </div>

            {/* Custom styles for text outline */}
            <style>{`
        .text-outline {
          -webkit-text-stroke: 2px white;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
        </div>
    )
}

export default Design3

/**
 * Design 2: Playful Organic
 * 
 * Aesthetic: Light, whimsical, organic shapes, joyful
 * Typography: Gloock (display) + Outfit (body)
 * Colors: Warm cream background, soft coral, sage green, lavender accents
 * Key Features: Blob shapes, playful animations, curved elements, handwritten touches
 */

import { useState, useEffect } from 'react'

const Design2 = () => {
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        setIsLoaded(true)
    }, [])

    const services = [
        { icon: '🐕', title: 'Dog Sessions', desc: 'From playful pups to dignified seniors' },
        { icon: '🐈', title: 'Cat Portraits', desc: 'Capturing feline grace and curiosity' },
        { icon: '🐾', title: 'All Pets Welcome', desc: 'Rabbits, birds, hamsters & more' },
        { icon: '👨‍👩‍👧', title: 'Family Sessions', desc: 'The whole pack, together forever' },
    ]

    const galleryImages = [
        { title: 'Happy Paws', color: 'from-rose-200 to-amber-100' },
        { title: 'Whisker Dreams', color: 'from-violet-200 to-rose-100' },
        { title: 'Golden Moments', color: 'from-amber-200 to-orange-100' },
        { title: 'Curious Eyes', color: 'from-emerald-200 to-teal-100' },
        { title: 'Pure Joy', color: 'from-sky-200 to-indigo-100' },
        { title: 'Gentle Soul', color: 'from-pink-200 to-fuchsia-100' },
    ]

    return (
        <div className="min-h-screen bg-[#FDF8F3] text-[#2D2A26] overflow-x-hidden">
            {/* Floating blob decorations */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-rose-200/40 to-orange-100/40 rounded-full blur-3xl animate-blob" />
                <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-violet-200/30 to-fuchsia-100/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
                <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-emerald-200/30 to-teal-100/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
            </div>

            {/* Navigation */}
            <nav className="relative z-20 px-8 py-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center text-2xl animate-bounce-subtle">
                            🐾
                        </div>
                        <span className="font-quirky text-2xl">Pawtraits</span>
                    </div>
                    <div className="hidden md:flex gap-10 font-modern text-sm">
                        <a href="#services" className="hover:text-rose-500 transition-colors relative group">
                            Services
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 group-hover:w-full transition-all duration-300 rounded-full" />
                        </a>
                        <a href="#gallery" className="hover:text-rose-500 transition-colors relative group">
                            Gallery
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 group-hover:w-full transition-all duration-300 rounded-full" />
                        </a>
                        <a href="#about" className="hover:text-rose-500 transition-colors relative group">
                            About
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 group-hover:w-full transition-all duration-300 rounded-full" />
                        </a>
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-rose-400 to-amber-400 text-white font-modern text-sm rounded-full hover:shadow-xl hover:shadow-rose-200/50 hover:-translate-y-1 transition-all duration-300">
                        Book Now ✨
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center py-20 px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left content */}
                    <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                        {/* Fun badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-8">
                            <span className="text-xl animate-bounce-subtle">📸</span>
                            <span className="font-modern text-sm text-rose-500">Pet Photography Magic</span>
                        </div>

                        <h1 className="font-quirky text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-8">
                            <span className="block">Your pet's</span>
                            <span className="block relative">
                                <span className="relative z-10">cutest</span>
                                <svg className="absolute -bottom-2 left-0 w-full h-4 text-amber-300 -z-0" viewBox="0 0 200 20" preserveAspectRatio="none">
                                    <path d="M0 15 Q50 5, 100 15 T200 15" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
                                </svg>
                            </span>
                            <span className="block">
                                moments,
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500"> forever</span>
                            </span>
                        </h1>

                        <p className="font-modern text-lg text-[#6B6560] max-w-md mb-10 leading-relaxed">
                            Professional pet photography that captures the joy, personality, and unconditional love your furry friend brings into your life. 🐕 🐈 ❤️
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2D2A26] text-white font-modern rounded-full hover:bg-rose-500 transition-all duration-300"
                            >
                                <span>Book a Session</span>
                                <span className="text-xl group-hover:rotate-12 transition-transform">🎉</span>
                            </a>
                            <a
                                href="#gallery"
                                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#2D2A26] font-modern rounded-full hover:bg-[#2D2A26] hover:text-white transition-all duration-300"
                            >
                                <span>See Our Work</span>
                                <span>→</span>
                            </a>
                        </div>

                        {/* Social proof */}
                        <div className="mt-12 flex items-center gap-6">
                            <div className="flex -space-x-3">
                                {['🐕', '🐈', '🐰', '🦜'].map((emoji, i) => (
                                    <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-100 to-amber-100 border-2 border-white flex items-center justify-center text-xl shadow-sm">
                                        {emoji}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="font-modern font-semibold">500+ Happy Pets</div>
                                <div className="flex items-center gap-1 text-amber-500">
                                    {'★'.repeat(5)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Hero image composition */}
                    <div className={`relative transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
                        {/* Main image blob */}
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Background blob */}
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-300 via-amber-200 to-violet-200 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-morph" />

                            {/* Image container */}
                            <div className="absolute inset-8 bg-white rounded-[40%_60%_60%_40%/50%_40%_60%_50%] shadow-2xl shadow-rose-200/50 flex items-center justify-center overflow-hidden animate-morph" style={{ animationDelay: '1s' }}>
                                {/* Placeholder artistic pattern */}
                                <div className="w-full h-full bg-gradient-to-br from-amber-50 via-rose-50 to-violet-50 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-8xl mb-4 animate-bounce-subtle">🐕</div>
                                        <span className="font-modern text-sm text-rose-400">Your adorable pet here!</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating elements */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center text-3xl animate-float">
                                📷
                            </div>
                            <div className="absolute bottom-8 -left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl animate-float" style={{ animationDelay: '1s' }}>
                                ❤️
                            </div>
                            <div className="absolute top-1/3 -left-8 w-14 h-14 bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-full shadow-lg flex items-center justify-center text-xl text-white animate-float" style={{ animationDelay: '2s' }}>
                                ✨
                            </div>
                        </div>
                    </div>
                </div>

                {/* Wavy divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
                        <path
                            fill="#ffffff"
                            d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z"
                        />
                    </svg>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 px-8 bg-white relative">
                <div className="max-w-6xl mx-auto">
                    {/* Section header */}
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-rose-100 rounded-full font-modern text-sm text-rose-600 mb-4">Our Services</span>
                        <h2 className="font-quirky text-4xl md:text-6xl mb-4">
                            What we <span className="text-rose-500">capture</span>
                        </h2>
                        <p className="font-modern text-[#6B6560] max-w-md mx-auto">
                            Every pet has a unique personality. We're here to capture it all!
                        </p>
                    </div>

                    {/* Services grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, i) => (
                            <div
                                key={i}
                                className="group p-8 bg-[#FDF8F3] rounded-3xl hover:bg-gradient-to-br hover:from-rose-50 hover:to-amber-50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-100/50 cursor-pointer"
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="font-quirky text-xl mb-2">{service.title}</h3>
                                <p className="font-modern text-sm text-[#6B6560]">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-24 px-8 bg-gradient-to-b from-white to-[#FDF8F3]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-violet-100 rounded-full font-modern text-sm text-violet-600 mb-4">Gallery</span>
                        <h2 className="font-quirky text-4xl md:text-6xl mb-4">
                            Some pawsome <span className="text-violet-500">moments</span>
                        </h2>
                    </div>

                    {/* Masonry-style grid with varied heights */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {galleryImages.map((img, i) => (
                            <div
                                key={i}
                                className={`group relative rounded-3xl overflow-hidden cursor-pointer hover:z-10 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${i === 0 ? 'row-span-2' : ''
                                    } ${i === 4 ? 'md:col-span-2' : ''}`}
                                style={{
                                    aspectRatio: i === 0 ? '3/4' : i === 4 ? '2/1' : '1/1'
                                }}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${img.color}`}>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center opacity-60 group-hover:opacity-100 transition-opacity">
                                            <div className="text-4xl md:text-6xl mb-2">🐾</div>
                                            <span className="font-modern text-sm text-[#2D2A26]/70">{img.title}</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-[#2D2A26]/0 group-hover:bg-[#2D2A26]/20 transition-colors duration-300 flex items-end p-6">
                                    <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="inline-block px-4 py-2 bg-white rounded-full font-modern text-sm shadow-lg">
                                            View Photo →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <a href="#" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#2D2A26] font-modern rounded-full hover:bg-[#2D2A26] hover:text-white transition-all duration-300">
                            View Full Gallery
                            <span>✨</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* About/Process Section */}
            <section id="about" className="py-24 px-8 bg-[#FDF8F3]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left - Process steps */}
                        <div>
                            <span className="inline-block px-4 py-2 bg-emerald-100 rounded-full font-modern text-sm text-emerald-600 mb-4">How It Works</span>
                            <h2 className="font-quirky text-4xl md:text-5xl mb-10">
                                Simple as <span className="text-emerald-500">1-2-3</span> 🎉
                            </h2>

                            <div className="space-y-8">
                                {[
                                    { num: '01', title: 'Book Your Session', desc: 'Choose a date and tell us about your pet!', emoji: '📅' },
                                    { num: '02', title: 'Photo Time!', desc: 'We capture genuine moments of joy and love', emoji: '📸' },
                                    { num: '03', title: 'Treasured Memories', desc: 'Receive your beautiful edited photos', emoji: '🖼️' },
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-400 text-white font-quirky text-xl flex items-center justify-center shadow-lg shadow-emerald-200/50 group-hover:scale-110 transition-transform">
                                            {step.num}
                                        </div>
                                        <div>
                                            <h3 className="font-quirky text-xl mb-1 flex items-center gap-2">
                                                {step.title} <span>{step.emoji}</span>
                                            </h3>
                                            <p className="font-modern text-[#6B6560]">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Fun stats */}
                        <div className="relative">
                            <div className="bg-white rounded-[40px] p-12 shadow-xl shadow-rose-100/30">
                                <div className="grid grid-cols-2 gap-8">
                                    {[
                                        { value: '7+', label: 'Years of Smiles', emoji: '😊' },
                                        { value: '500+', label: 'Happy Pets', emoji: '🐾' },
                                        { value: '∞', label: 'Treats Given', emoji: '🦴' },
                                        { value: '100%', label: 'Tail Wags', emoji: '💕' },
                                    ].map((stat, i) => (
                                        <div key={i} className="text-center group cursor-default">
                                            <div className="font-quirky text-5xl text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500 mb-2 group-hover:scale-110 transition-transform">
                                                {stat.value}
                                            </div>
                                            <div className="font-modern text-sm text-[#6B6560]">
                                                {stat.label} <span className="text-lg">{stat.emoji}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative floating elements */}
                            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-300 to-orange-300 rounded-full flex items-center justify-center text-4xl shadow-lg animate-float">
                                🌟
                            </div>
                            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-violet-300 to-fuchsia-300 rounded-full flex items-center justify-center text-2xl shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                                💝
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-8 bg-gradient-to-br from-rose-400 via-amber-400 to-violet-400 relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute bottom-10 right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl" />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="font-quirky text-4xl md:text-6xl text-white mb-6">
                        Ready to create some magic? ✨
                    </h2>
                    <p className="font-modern text-lg text-white/90 max-w-xl mx-auto mb-10">
                        Book your session today and let's capture the unconditional love and joy your pet brings into your life!
                    </p>
                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-4 px-10 py-5 bg-white text-[#2D2A26] font-modern font-semibold rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                    >
                        <span>Book Your Session</span>
                        <span className="text-2xl group-hover:scale-125 transition-transform">🐾</span>
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 bg-[#2D2A26] text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center text-2xl">
                                    🐾
                                </div>
                                <span className="font-quirky text-2xl">Pawtraits</span>
                            </div>
                            <p className="font-modern text-white/70 max-w-xs">
                                Capturing the joy, personality, and unconditional love of your furry companions since 2017.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-quirky text-lg mb-4">Quick Links</h4>
                            <ul className="space-y-2 font-modern text-sm text-white/70">
                                <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Gallery</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-quirky text-lg mb-4">Follow Us</h4>
                            <div className="flex gap-3">
                                {['📸', '📌', '👤'].map((emoji, i) => (
                                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                        {emoji}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/10 text-center font-modern text-sm text-white/50">
                        © 2024 Pawtraits. Made with 💕 for pets everywhere.
                    </div>
                </div>
            </footer>

            {/* Design navigation */}
            <div className="fixed bottom-6 right-6 z-50 flex gap-2">
                {[1, 2, 3, 4, 5].map(n => (
                    <a
                        key={n}
                        href={`/${n}`}
                        className={`w-10 h-10 flex items-center justify-center font-modern text-sm rounded-full transition-all duration-300 ${n === 2
                                ? 'bg-gradient-to-r from-rose-400 to-amber-400 text-white'
                                : 'bg-white shadow-md hover:shadow-lg text-[#6B6560]'
                            }`}
                    >
                        {n}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Design2

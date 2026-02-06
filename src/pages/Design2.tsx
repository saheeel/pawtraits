import { useState, useEffect } from 'react';

// Design 2: Playful & Whimsical with Vibrant Colors and Organic Shapes
export default function Design2() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    useEffect(() => {
        setIsLoaded(true);
        const interval = setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % 3);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const styles = [
        { name: 'Renaissance', emoji: '🏛️', color: 'from-amber-400 to-orange-500' },
        { name: 'Pop Art', emoji: '🎨', color: 'from-pink-500 to-rose-500' },
        { name: 'Watercolor', emoji: '💧', color: 'from-cyan-400 to-blue-500' },
        { name: 'Royal', emoji: '👑', color: 'from-purple-500 to-indigo-600' },
        { name: 'Anime', emoji: '✨', color: 'from-lime-400 to-emerald-500' },
        { name: 'Vintage', emoji: '📜', color: 'from-yellow-500 to-amber-600' },
    ];

    const testimonials = [
        { name: 'Sarah M.', pet: 'Max the Bulldog', text: 'Absolutely stunning! The royal portrait of Max is now hanging in our living room.' },
        { name: 'James L.', pet: 'Luna the Siamese', text: 'The watercolor style captured Luna\'s elegance perfectly. Everyone asks about it!' },
        { name: 'Emma R.', pet: 'Cooper the Golden', text: 'I cried happy tears when I saw Cooper\'s Renaissance portrait. Pure magic!' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-rose-50 text-gray-900 overflow-hidden">
            {/* Decorative background shapes */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <svg className="absolute top-0 right-0 w-[800px] h-[800px] -translate-y-1/3 translate-x-1/3 opacity-30" viewBox="0 0 200 200">
                    <path fill="#FCD34D" d="M45.3,-51.2C58.2,-40.3,67.8,-25.1,71.4,-8.1C75,8.9,72.5,27.7,62.4,41.1C52.3,54.5,34.6,62.5,16.6,66.6C-1.4,70.7,-19.7,70.9,-36.1,64.2C-52.5,57.5,-67.1,43.9,-72.3,27.5C-77.5,11.1,-73.3,-8.1,-65.1,-24.1C-56.9,-40.1,-44.8,-52.9,-31,-60.5C-17.2,-68.1,-1.6,-70.5,12.9,-67.5C27.4,-64.5,32.4,-62.1,45.3,-51.2Z" transform="translate(100 100)" />
                </svg>
                <svg className="absolute bottom-0 left-0 w-[600px] h-[600px] translate-y-1/3 -translate-x-1/3 opacity-30" viewBox="0 0 200 200">
                    <path fill="#F9A8D4" d="M43.6,-57.7C55.8,-47.5,64.3,-33.6,68.6,-18.4C72.9,-3.2,73.1,13.3,67.2,27.4C61.3,41.5,49.4,53.2,35.6,60.1C21.8,67,6.1,69.1,-8.8,66.7C-23.7,64.3,-37.8,57.4,-49.9,47.1C-62,36.8,-72.1,23.1,-74.6,7.8C-77.1,-7.5,-72,-24.4,-62.1,-37.5C-52.2,-50.6,-37.5,-59.9,-22.7,-68.6C-7.9,-77.3,6.9,-85.4,21.5,-82.3C36.1,-79.2,31.4,-67.9,43.6,-57.7Z" transform="translate(100 100)" />
                </svg>
                <svg className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 opacity-20" viewBox="0 0 200 200">
                    <path fill="#86EFAC" d="M41.8,-52.1C53.9,-42.2,63.2,-29.8,67.8,-15.5C72.4,-1.2,72.3,15,66.4,28.6C60.5,42.2,48.8,53.2,35.2,59.8C21.6,66.4,6.1,68.6,-9.3,67.3C-24.7,66,-40,61.2,-51.5,51.5C-63,41.8,-70.7,27.2,-73.3,11.6C-75.9,-4,-73.4,-20.6,-65.2,-34C-57,-47.4,-43.1,-57.6,-28.9,-66.4C-14.7,-75.2,-0.2,-82.6,12.5,-79.6C25.2,-76.6,29.7,-62,41.8,-52.1Z" transform="translate(100 100)" />
                </svg>
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-amber-200/50 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                <div className="mx-auto max-w-7xl px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-200 rotate-3 hover:rotate-0 transition-transform duration-300">
                                <span className="text-2xl">🐾</span>
                            </div>
                            <span className="text-2xl font-bold font-playfair text-gray-800">Pawtraits</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            {['Gallery', 'Styles', 'Pricing', 'Stories'].map((item) => (
                                <a key={item} href="#" className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
                                    {item}
                                </a>
                            ))}
                        </div>
                        <button className="px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full font-semibold text-white shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 transition-all duration-300 hover:scale-105 hover:-rotate-1">
                            Start Now ✨
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center pt-24 relative">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    {/* Floating elements */}
                    <div className={`transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-lg shadow-orange-100 mb-8">
                            <span className="text-xl">🎨</span>
                            <span className="text-sm font-medium text-gray-600">100+ Artistic Styles Available</span>
                            <span className="text-xl">✨</span>
                        </div>
                    </div>

                    <h1 className={`text-6xl md:text-7xl lg:text-8xl font-bold font-playfair leading-tight mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">Magical Portraits</span>
                        <br />
                        <span className="text-gray-800">For Your Pets</span>
                    </h1>

                    <p className={`text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        Turn your furry best friend into a masterpiece with our AI-powered portrait studio. It's like magic, but real! 🪄
                    </p>

                    <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <button className="group px-10 py-5 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 rounded-2xl font-bold text-lg text-white shadow-2xl shadow-pink-200 hover:shadow-pink-300 transition-all duration-300 hover:scale-105">
                            Create Your Portrait
                            <span className="ml-2 inline-block group-hover:translate-x-1 group-hover:scale-110 transition-transform">🐶</span>
                        </button>
                        <button className="px-10 py-5 bg-white rounded-2xl font-semibold text-lg text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-pink-200">
                            See Examples 👀
                        </button>
                    </div>

                    {/* Hero images */}
                    <div className={`relative h-[400px] md:h-[500px] transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                        {/* Main portrait */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-80 h-80 md:h-96 rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-200 z-20 rotate-0 hover:rotate-2 transition-transform duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-300 via-pink-300 to-purple-300" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[120px] drop-shadow-lg">🐕</span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-sm">
                                <div className="text-lg font-bold text-gray-800">Duke the Corgi</div>
                                <div className="text-sm text-gray-500">Renaissance Style</div>
                            </div>
                        </div>

                        {/* Side portraits */}
                        <div className="absolute top-1/4 left-10 md:left-1/4 w-40 md:w-48 h-48 md:h-56 rounded-[2rem] overflow-hidden shadow-xl shadow-orange-100 z-10 -rotate-12 hover:rotate-0 transition-transform duration-500 animate-float">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-300 to-blue-400" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[80px]">🐱</span>
                            </div>
                        </div>

                        <div className="absolute top-1/3 right-10 md:right-1/4 w-40 md:w-48 h-48 md:h-56 rounded-[2rem] overflow-hidden shadow-xl shadow-purple-100 z-10 rotate-12 hover:rotate-0 transition-transform duration-500 animate-float-delayed">
                            <div className="absolute inset-0 bg-gradient-to-br from-lime-300 to-emerald-400" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[80px]">🐰</span>
                            </div>
                        </div>

                        {/* Decorative dots */}
                        <div className="absolute top-10 right-20 w-4 h-4 rounded-full bg-orange-400 animate-bounce" />
                        <div className="absolute bottom-20 left-20 w-6 h-6 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
                        <div className="absolute top-1/3 left-10 w-3 h-3 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '1s' }} />
                    </div>
                </div>
            </section>

            {/* Styles Section */}
            <section className="py-32 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full text-sm font-medium text-pink-600 mb-4">
                            🎨 Art Styles
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold font-playfair text-gray-800 mb-4">
                            Choose Your Style
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            From classical paintings to modern digital art, find the perfect style for your pet
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {styles.map((style, index) => (
                            <div
                                key={style.name}
                                className="group p-6 bg-white rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-pink-200"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className={`w-full h-48 rounded-2xl bg-gradient-to-br ${style.color} mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative overflow-hidden`}>
                                    <span className="text-7xl relative z-10">{style.emoji}</span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">{style.name}</h3>
                                        <p className="text-gray-500">Popular choice</p>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-pink-500 transition-all duration-300">
                                        <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-32 relative bg-gradient-to-r from-orange-100 via-pink-100 to-purple-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="inline-block px-4 py-2 bg-white rounded-full text-sm font-medium text-orange-600 mb-4 shadow-md">
                            ✨ Simple Process
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold font-playfair text-gray-800">
                            Three Easy Steps
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { num: '1', title: 'Snap a Photo', desc: 'Take any photo of your pet. It can be silly, sleepy, or sophisticated!', emoji: '📸', bg: 'from-orange-400 to-amber-400' },
                            { num: '2', title: 'Pick a Style', desc: 'Browse our collection and choose the artistic style that fits your pet\'s personality.', emoji: '🎨', bg: 'from-pink-400 to-rose-400' },
                            { num: '3', title: 'Get Your Art', desc: 'Receive your stunning portrait in minutes. Frame it, share it, love it!', emoji: '🖼️', bg: 'from-purple-400 to-indigo-400' },
                        ].map((step, index) => (
                            <div key={step.num} className="relative">
                                {/* Connector */}
                                {index < 2 && (
                                    <div className="hidden md:block absolute top-16 left-full w-full h-1 bg-gradient-to-r from-pink-300 to-transparent z-0" style={{ width: 'calc(100% - 8rem)', left: '8rem' }} />
                                )}

                                <div className="relative bg-white rounded-[2.5rem] p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 z-10">
                                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.bg} flex items-center justify-center mb-6 shadow-lg rotate-3 hover:rotate-0 transition-transform duration-300`}>
                                        <span className="text-4xl">{step.emoji}</span>
                                    </div>
                                    <div className="absolute top-6 right-8 text-6xl font-bold text-gray-100 font-playfair">{step.num}</div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-32 relative">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full text-sm font-medium text-pink-600 mb-4">
                            💕 Happy Pet Parents
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold font-playfair text-gray-800">
                            What They Say
                        </h2>
                    </div>

                    <div className="relative bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-pink-100 overflow-hidden">
                        {/* Quote mark */}
                        <div className="absolute top-8 left-8 text-8xl text-pink-100 font-playfair">"</div>

                        <div className="relative z-10">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={index}
                                    className={`transition-all duration-500 ${activeTestimonial === index ? 'opacity-100 translate-x-0' : 'opacity-0 absolute top-0 translate-x-10'}`}
                                >
                                    <p className="text-2xl md:text-3xl text-gray-700 font-medium mb-8 leading-relaxed">
                                        {testimonial.text}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                                            <span className="text-2xl">🐾</span>
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-800">{testimonial.name}</div>
                                            <div className="text-gray-500">{testimonial.pet}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation dots */}
                        <div className="flex gap-3 justify-center mt-8">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveTestimonial(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${activeTestimonial === index
                                            ? 'bg-gradient-to-r from-orange-400 to-pink-500 w-8'
                                            : 'bg-gray-200 hover:bg-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing CTA */}
            <section className="py-32 relative">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="relative bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 rounded-[3rem] p-12 md:p-16 overflow-hidden shadow-2xl">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-0 w-40 h-40 bg-white/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/20 rounded-full blur-3xl" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold font-playfair text-white mb-6">
                                Ready to Create Some Magic? ✨
                            </h2>
                            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                                Start with just $19 and get a stunning portrait that will make everyone smile!
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="px-10 py-5 bg-white rounded-2xl font-bold text-lg text-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                                    Get Started 🚀
                                </button>
                                <button className="px-10 py-5 bg-white/20 backdrop-blur-sm rounded-2xl font-semibold text-lg text-white border-2 border-white/50 hover:bg-white/30 transition-all duration-300">
                                    See All Prices
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-100">
                                <span className="text-2xl">🐾</span>
                            </div>
                            <span className="text-2xl font-bold font-playfair text-gray-800">Pawtraits</span>
                        </div>
                        <div className="flex gap-8 text-gray-600">
                            {['About', 'Gallery', 'Pricing', 'FAQ', 'Contact'].map((item) => (
                                <a key={item} href="#" className="hover:text-pink-500 transition-colors">{item}</a>
                            ))}
                        </div>
                        <div className="flex gap-4">
                            {['📷', '🐦', '📘'].map((icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-pink-100 transition-colors">
                                    <span>{icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-gray-100 text-center text-gray-500">
                        Made with 💕 for pet lovers everywhere • © 2024 Pawtraits
                    </div>
                </div>
            </footer>
        </div>
    );
}

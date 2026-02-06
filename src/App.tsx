import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Design1 from './pages/Design1';
import Design2 from './pages/Design2';
import Design3 from './pages/Design3';
import Design4 from './pages/Design4';
import Design5 from './pages/Design5';
import './index.css';

// Home page with links to all designs
function Home() {
  const designs = [
    {
      path: '/1',
      name: 'Luxury Dark',
      desc: 'Neon accents, floating elements, and interactive cursor glow',
      gradient: 'from-violet-600 via-fuchsia-600 to-pink-600',
      emoji: '🌙'
    },
    {
      path: '/2',
      name: 'Playful & Whimsical',
      desc: 'Vibrant gradients, organic shapes, and bouncy animations',
      gradient: 'from-orange-400 via-pink-500 to-purple-500',
      emoji: '🎨'
    },
    {
      path: '/3',
      name: 'Minimalist Elegance',
      desc: 'Split layouts, refined typography, and sophisticated design',
      gradient: 'from-stone-400 to-stone-600',
      emoji: '✨'
    },
    {
      path: '/4',
      name: 'Editorial Magazine',
      desc: 'Bold typography, grid layouts, and striking color blocks',
      gradient: 'from-rose-500 via-orange-500 to-amber-400',
      emoji: '📰'
    },
    {
      path: '/5',
      name: 'Futuristic 3D',
      desc: 'Glassmorphism, neon gradients, and immersive effects',
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      emoji: '🚀'
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-violet-600/20 to-transparent rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-[100px] animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-20">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center animate-float">
              <span className="text-4xl">🐾</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-space mb-6">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Pawtraits
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Explore five unique design directions for your pet portrait marketing website.
            Each design showcases different aesthetic approaches and creative possibilities.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-violet-300">5 Designs Ready to Explore</span>
          </div>
        </div>

        {/* Design Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((design, index) => (
            <Link
              key={design.path}
              to={design.path}
              className="group relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2"
            >
              {/* Card background */}
              <div className={`aspect-[4/3] relative bg-gradient-to-br ${design.gradient} p-1`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

                {/* Inner content */}
                <div className="absolute inset-[1px] bg-[#0a0a0f]/90 rounded-[22px] p-8 flex flex-col justify-between">
                  {/* Number badge */}
                  <div className="flex items-start justify-between">
                    <span className="text-6xl">{design.emoji}</span>
                    <span className={`text-5xl font-bold bg-gradient-to-br ${design.gradient} bg-clip-text text-transparent opacity-50`}>
                      0{index + 1}
                    </span>
                  </div>

                  {/* Info */}
                  <div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                      {design.name}
                    </h3>
                    <p className="text-gray-500 group-hover:text-gray-400 transition-colors text-sm leading-relaxed">
                      {design.desc}
                    </p>

                    {/* CTA */}
                    <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
                      <span className={`bg-gradient-to-r ${design.gradient} bg-clip-text text-transparent`}>
                        View Design
                      </span>
                      <svg
                        className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[0_0_60px_rgba(167,139,250,0.15)]`} />
            </Link>
          ))}

          {/* Info card */}
          <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 p-8 flex flex-col justify-center">
            <div className="text-center">
              <span className="text-4xl mb-4 block">💡</span>
              <h3 className="text-xl font-bold mb-2">About This Project</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Each design explores different aesthetics: luxury dark mode, playful colors, minimalist elegance, editorial boldness, and futuristic 3D effects.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-600">
            Built with React + TypeScript + Tailwind CSS + Vite
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/1" element={<Design1 />} />
        <Route path="/2" element={<Design2 />} />
        <Route path="/3" element={<Design3 />} />
        <Route path="/4" element={<Design4 />} />
        <Route path="/5" element={<Design5 />} />
      </Routes>
    </Router>
  );
}

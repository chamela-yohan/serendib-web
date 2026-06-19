import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, MapPin, Shield, ChevronDown,
  Landmark, Waves, TreePine, Building2, PawPrint,
  Anchor, Sun, Mountain, Compass,
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

const destinations = [
  {
    name: 'Sigiriya',
    Icon: Landmark,
    desc: 'Ancient rock fortress',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    name: 'Mirissa',
    Icon: Waves,
    desc: 'Whale watching & beaches',
    bg: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  {
    name: 'Ella',
    Icon: TreePine,
    desc: 'Tea trails & waterfalls',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    name: 'Kandy',
    Icon: Building2,
    desc: 'Temple of the Tooth',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    name: 'Yala',
    Icon: PawPrint,
    desc: 'Leopards & wildlife',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    name: 'Galle',
    Icon: Anchor,
    desc: 'Dutch colonial fort',
    bg: 'bg-ocean-50',
    iconColor: 'text-ocean-600',
  },
]

const tickerItems = [
  { Icon: Landmark, label: 'Sigiriya' },
  { Icon: Waves,    label: 'Mirissa' },
  { Icon: TreePine, label: 'Ella' },
  { Icon: Building2,label: 'Kandy' },
  { Icon: PawPrint, label: 'Yala' },
  { Icon: Anchor,   label: 'Galle' },
  { Icon: Mountain, label: 'Nuwara Eliya' },
  { Icon: Sun,      label: 'Trincomalee' },
  { Icon: Compass,  label: 'Arugam Bay' },
]

const features = [
  {
    Icon: Zap,
    title: 'AI Itineraries',
    desc: 'Describe your dream trip and get a personalised day-by-day plan in seconds, powered by Gemini.',
  },
  {
    Icon: MapPin,
    title: 'Local Knowledge',
    desc: 'From misty mountains to turquoise beaches — we know every corner of the island.',
  },
  {
    Icon: Shield,
    title: 'Always Safe',
    desc: 'One-tap access to hospitals, police stations, and tourist helplines wherever you are.',
  },
]

export default function Home() {
  const { isAuthenticated } = useAuth()
  const cta = isAuthenticated ? '/dashboard' : '/register'

  return (
    <div>
      {/* ── Hero ────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center bg-gradient-to-br from-ocean-950 via-ocean-800 to-ocean-600 overflow-hidden px-4 sm:px-6">
        <div className="pointer-events-none absolute top-10 right-0 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-ocean-500/20 rounded-full blur-3xl translate-x-1/3" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-64 sm:w-[400px] h-64 sm:h-[400px] bg-sand-500/10 rounded-full blur-3xl -translate-x-1/3" />

        <div className="relative w-full max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 sm:mb-8">
            <span className="w-2 h-2 bg-sand-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-xs sm:text-sm">
              AI-powered Sri Lanka travel planning
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-5 sm:mb-6">
            Discover the
            <span className="block text-sand-400 mt-1">Soul of Serendib</span>
          </h1>

          <p className="text-white/70 text-base sm:text-xl leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto">
            Plan your perfect Sri Lanka journey with AI. Personalised itineraries,
            local insights, and real-time emergency assistance — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to={cta}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sand-500 hover:bg-sand-400 text-ocean-950 font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:scale-105"
            >
              Start planning free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/emergency"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full transition-all duration-200"
            >
              <Shield className="w-5 h-5" />
              Emergency contacts
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8 sm:gap-12 mt-12 sm:mt-16">
            {[
              { v: '50+', l: 'Destinations' },
              { v: 'AI',  l: 'Powered' },
              { v: '24/7', l: 'Emergency help' },
            ].map(s => (
              <div key={s.l} className="text-center">
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">{s.v}</p>
                <p className="text-white/50 text-xs sm:text-sm mt-0.5">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* ── Destination ticker ──────────────────────── */}
      <section className="bg-ocean-950 border-y border-ocean-900 py-3 overflow-hidden">
        <div className="flex gap-8 px-6 overflow-x-auto scrollbar-none">
          {tickerItems.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-white/60 whitespace-nowrap text-sm shrink-0"
            >
              <Icon className="w-3.5 h-3.5 text-ocean-400" />
              <span className="text-white/80 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ────────────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean-950 mb-4">
              Everything for the
              <span className="text-ocean-600"> perfect trip</span>
            </h2>
            <p className="text-stone-500 text-base sm:text-lg max-w-2xl mx-auto">
              From the first spark of inspiration to your last day on the island,
              Serendib AI has you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {features.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 hover:border-ocean-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-11 h-11 bg-ocean-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-ocean-100 transition-colors">
                  <Icon className="w-5 h-5 text-ocean-600" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ocean-950 mb-2">
                  {title}
                </h3>
                <p className="text-stone-500 text-sm sm:text-base leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Destinations grid ───────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ocean-950">
                Top Destinations
              </h2>
              <p className="text-stone-500 mt-1 text-sm sm:text-base">
                Must-see places on every Sri Lanka itinerary
              </p>
            </div>
            <Link
              to={cta}
              className="text-ocean-600 hover:text-ocean-700 font-medium flex items-center gap-1 text-sm shrink-0"
            >
              Plan a trip <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {destinations.map(({ name, Icon, desc, bg, iconColor }) => (
              <div key={name} className="group cursor-pointer">
                <div className={`aspect-square rounded-2xl ${bg} flex flex-col items-center justify-center p-4 group-hover:shadow-md transition-all duration-300`}>
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-2 shadow-sm">
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <p className="font-semibold text-stone-800 text-xs sm:text-sm text-center leading-snug">
                    {name}
                  </p>
                </div>
                <p className="text-stone-400 text-xs text-center mt-1.5 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-ocean-700 to-ocean-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
            Ready to explore Sri Lanka?
          </h2>
          <p className="text-white/70 text-base sm:text-lg mb-7 sm:mb-8">
            Create your free account and get your first AI itinerary in minutes.
          </p>
          <Link
            to={cta}
            className="inline-flex items-center gap-2 bg-sand-500 hover:bg-sand-400 text-ocean-950 font-semibold px-8 sm:px-10 py-4 rounded-full transition-all duration-200 hover:scale-105"
          >
            Get started for free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="bg-ocean-950 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-ocean-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-display text-lg text-white">Serendib AI</span>
            </div>
            <p className="text-ocean-400 text-sm">Built for Sri Lanka travelers</p>
            <div className="flex gap-4 text-sm text-ocean-400">
              <Link to="/emergency" className="hover:text-white transition-colors">Emergency</Link>
              <Link to="/login" className="hover:text-white transition-colors">Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
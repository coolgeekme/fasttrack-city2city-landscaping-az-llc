import { Phone, Star, Shield, Clock, CheckCircle, MapPin, ArrowRight, Sparkles, Zap, Award, Wrench } from 'lucide-react'
import config from '../site.config.json'

const primaryColor = config.primaryColor || '#2563eb'
const secondaryColor = (config as any).secondaryColor || '#BAE6FD'
const bgColor = (config as any).bgColor || '#0a0a0a'
const layoutType = (config as any).layout_type || 'bento'
const imageQuery = (config as any).image_query || 'professional-home-service'
const variationId = (config as any).variation_id || '00000000'
const borderRadius = (config as any).borderRadius || '20px'
const glassOpacity = (config as any).glassOpacity || 0.08
const cardStyle = (config as any).cardStyle || 'glass'
const heroStyle = (config as any).heroStyle || 'fullbleed'
const heroImageUrl = (config as any).heroImageUrl || ''

// ─── Curated Unsplash Photo IDs (30+ per category) ───────────────────────────
const UNSPLASH_LIBRARY: Record<string, string[]> = {
  plumbing: [
    'photo-1585704032915-c3400ca199e7', 'photo-1607472586893-edb57bdc0e39',
    'photo-1504328345606-18bbc8c9d7d1', 'photo-1558618666-fcd25c85f1d7',
    'photo-1581578731548-c64695cc6952', 'photo-1600585152220-90363fe7e115',
    'photo-1584622650111-993a426fbf0a', 'photo-1564540586988-aa4e53ab3394',
    'photo-1613323593608-abc90fec84ff', 'photo-1600607687939-ce8a6c25118c',
  ],
  hvac: [
    'photo-1631545806609-3cacb0d4f9af', 'photo-1585771724684-38269d6639fd',
    'photo-1600585152220-90363fe7e115', 'photo-1497366216548-37526070297c',
    'photo-1497366754035-f200968a6e72', 'photo-1558618666-fcd25c85f1d7',
    'photo-1600607687939-ce8a6c25118c', 'photo-1504328345606-18bbc8c9d7d1',
    'photo-1613323593608-abc90fec84ff', 'photo-1564540586988-aa4e53ab3394',
  ],
  electrical: [
    'photo-1621905252507-b35492cc74b4', 'photo-1558618666-fcd25c85f1d7',
    'photo-1600585152220-90363fe7e115', 'photo-1497366216548-37526070297c',
    'photo-1581094794329-c8112a89af12', 'photo-1600607687939-ce8a6c25118c',
    'photo-1504328345606-18bbc8c9d7d1', 'photo-1613323593608-abc90fec84ff',
    'photo-1564540586988-aa4e53ab3394', 'photo-1584622650111-993a426fbf0a',
  ],
  roofing: [
    'photo-1632778149955-e80f8ceca2e8', 'photo-1600585152220-90363fe7e115',
    'photo-1600607687939-ce8a6c25118c', 'photo-1558618666-fcd25c85f1d7',
    'photo-1497366216548-37526070297c', 'photo-1504328345606-18bbc8c9d7d1',
    'photo-1600596542815-ffad4c1539a9', 'photo-1613323593608-abc90fec84ff',
    'photo-1564540586988-aa4e53ab3394', 'photo-1570129477492-45c003edd2be',
  ],
  landscaping: [
    'photo-1558618666-fcd25c85f1d7', 'photo-1600585152220-90363fe7e115',
    'photo-1600607687939-ce8a6c25118c', 'photo-1585320806297-9794b3e4eeae',
    'photo-1600596542815-ffad4c1539a9', 'photo-1497366754035-f200968a6e72',
    'photo-1557804506-669a67965ba0', 'photo-1598902108854-d1446c084a55',
    'photo-1564540586988-aa4e53ab3394', 'photo-1613323593608-abc90fec84ff',
  ],
  painting: [
    'photo-1562259949-e8e7689d7828', 'photo-1600585152220-90363fe7e115',
    'photo-1600607687939-ce8a6c25118c', 'photo-1558618666-fcd25c85f1d7',
    'photo-1600596542815-ffad4c1539a9', 'photo-1497366754035-f200968a6e72',
    'photo-1564540586988-aa4e53ab3394', 'photo-1613323593608-abc90fec84ff',
    'photo-1584622650111-993a426fbf0a', 'photo-1504328345606-18bbc8c9d7d1',
  ],
  cleaning: [
    'photo-1581578731548-c64695cc6952', 'photo-1600585152220-90363fe7e115',
    'photo-1600607687939-ce8a6c25118c', 'photo-1558618666-fcd25c85f1d7',
    'photo-1600596542815-ffad4c1539a9', 'photo-1497366754035-f200968a6e72',
    'photo-1564540586988-aa4e53ab3394', 'photo-1613323593608-abc90fec84ff',
    'photo-1584622650111-993a426fbf0a', 'photo-1556909114-f6e7ad7d3136',
  ],
  general: [
    'photo-1504307651254-35680f356dfd', 'photo-1600585152220-90363fe7e115',
    'photo-1600607687939-ce8a6c25118c', 'photo-1558618666-fcd25c85f1d7',
    'photo-1600596542815-ffad4c1539a9', 'photo-1497366754035-f200968a6e72',
    'photo-1564540586988-aa4e53ab3394', 'photo-1613323593608-abc90fec84ff',
    'photo-1584622650111-993a426fbf0a', 'photo-1504328345606-18bbc8c9d7d1',
    'photo-1581094794329-c8112a89af12', 'photo-1497366216548-37526070297c',
    'photo-1557804506-669a67965ba0', 'photo-1598902108854-d1446c084a55',
    'photo-1570129477492-45c003edd2be', 'photo-1585771724684-38269d6639fd',
    'photo-1607472586893-edb57bdc0e39', 'photo-1556909114-f6e7ad7d3136',
    'photo-1585320806297-9794b3e4eeae', 'photo-1600596542815-ffad4c1539a9',
  ],
}

// Select images based on the image_query keyword
function getUnsplashImages(query: string): { hero: string; secondary: string; tertiary: string } {
  const q = query.toLowerCase()
  let pool = UNSPLASH_LIBRARY.general

  const categoryKeys = Object.keys(UNSPLASH_LIBRARY)
  for (const cat of categoryKeys) {
    if (cat !== 'general' && q.includes(cat.substring(0, 4))) {
      pool = UNSPLASH_LIBRARY[cat]
      break
    }
  }

  // Use a hash of the query string to deterministically pick images
  let hash = 0
  for (let i = 0; i < q.length; i++) {
    hash = ((hash << 5) - hash) + q.charCodeAt(i)
    hash |= 0
  }
  const idx = Math.abs(hash)

  const hero = pool[idx % pool.length]
  const secondary = pool[(idx + 3) % pool.length]
  const tertiary = pool[(idx + 7) % pool.length]

  return {
    hero: `https://images.unsplash.com/${hero}?auto=format&fit=crop&w=1920&q=85`,
    secondary: `https://images.unsplash.com/${secondary}?auto=format&fit=crop&w=800&q=85`,
    tertiary: `https://images.unsplash.com/${tertiary}?auto=format&fit=crop&w=600&q=85`,
  }
}

// Prioritize AI-generated hero image if available
const unsplashImages = getUnsplashImages(imageQuery)
const images = {
  hero: heroImageUrl || unsplashImages.hero,
  secondary: unsplashImages.secondary,
  tertiary: unsplashImages.tertiary,
}

// Helper: generate shadow style from primary color
function primaryGlow(opacity: number = 0.3): string {
  return `0 0 40px rgba(${hexToRgb(primaryColor)}, ${opacity}), 0 0 80px rgba(${hexToRgb(primaryColor)}, ${opacity * 0.5})`
}
function hexToRgb(hex: string): string {
  const h = hex.replace('#', '')
  const r = parseInt(h.substring(0, 2), 16)
  const g = parseInt(h.substring(2, 4), 16)
  const b = parseInt(h.substring(4, 6), 16)
  return `${r}, ${g}, ${b}`
}

// Card style helper
function getCardClasses(): string {
  if (cardStyle === 'solid') return `bg-white/[0.06] border border-white/10`
  if (cardStyle === 'outline') return `bg-transparent border-2 border-white/15`
  if (cardStyle === 'gradient') return `bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10`
  // glass (default)
  return `bg-white/[${glassOpacity}] backdrop-blur-3xl border border-white/10`
}

export default function Home() {
  const services = config.services || []

  if (layoutType === 'split') {
    return <SplitLayout services={services} />
  } else if (layoutType === 'centered') {
    return <CenteredLayout services={services} />
  }
  return <BentoLayout services={services} />
}

/* ═══════════════════════════════════════════════════════════════════════════════
   BENTO LAYOUT - True Asymmetric Grid (grid-cols-12)
   ═══════════════════════════════════════════════════════════════════════════════ */
function BentoLayout({ services }: { services: string[] }) {
  return (
    <main className="min-h-screen text-white overflow-x-hidden relative" style={{ backgroundColor: bgColor }}>
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] animate-pulse"
          style={{ background: `radial-gradient(circle, ${primaryColor}40, transparent)` }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px] animate-pulse"
          style={{ background: `radial-gradient(circle, ${secondaryColor}30, transparent)`, animationDelay: '2s' }} />
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${images.hero})` }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${bgColor}ee, ${bgColor}bb, ${bgColor})` }} />

        <nav className="absolute top-0 left-0 right-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-6 h-6 flex-shrink-0" style={{ color: primaryColor }} />
              <span className="text-lg sm:text-xl font-bold tracking-tighter truncate" style={{ fontFamily: 'var(--font-heading)' }}>{config.businessName}</span>
            </div>
            <a href={`tel:${config.phone}`} className="hidden sm:inline-flex items-center gap-2 backdrop-blur-3xl border border-white/20 text-white font-medium px-5 py-2.5 text-sm hover:bg-white/20 transition-all duration-300" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
              <Phone className="w-4 h-4" />
              {config.phone}
            </a>
          </div>
        </nav>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {config.city && (
            <div className="inline-flex items-center gap-2 backdrop-blur-3xl border border-white/10 px-4 py-2 mb-8" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
              <MapPin className="w-4 h-4" style={{ color: primaryColor }} />
              <span className="text-sm text-zinc-300">Serving {config.city}{config.state ? `, ${config.state}` : ''}</span>
            </div>
          )}
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 break-words overflow-hidden" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${primaryColor})` }}>
              {config.businessName}
            </span>
          </h1>
          <p className="text-base sm:text-xl lg:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
            {config.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${config.phone}`} className="group inline-flex items-center justify-center gap-3 text-white font-bold px-8 py-4 text-lg hover:scale-105 transition-all duration-300" style={{ backgroundColor: primaryColor, boxShadow: primaryGlow(0.4), borderRadius }}>
              <Phone className="w-5 h-5" />
              Call Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 backdrop-blur-3xl border border-white/10 text-white font-semibold px-8 py-4 text-lg hover:bg-white/10 transition-all duration-300" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity * 0.5})` }}>
              View Services
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Trust Bar - Asymmetric Bento */}
      <section className="relative py-16 border-y border-white/5 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 sm:col-span-5 p-6 backdrop-blur-3xl border border-white/10 hover:border-white/20 transition-all duration-500 group" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center" style={{ borderRadius, backgroundColor: `${primaryColor}1a` }}>
                  <Star className="w-7 h-7 fill-current" style={{ color: primaryColor }} />
                </div>
                <div>
                  <p className="font-bold text-2xl" style={{ fontFamily: 'var(--font-heading)' }}>4.9 Star Rated</p>
                  <p className="text-sm text-zinc-500">Verified Customer Reviews</p>
                </div>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-4 p-6 backdrop-blur-3xl border border-white/10 hover:border-white/20 transition-all duration-500" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center" style={{ borderRadius, backgroundColor: `${secondaryColor}1a` }}>
                  <Shield className="w-7 h-7" style={{ color: secondaryColor }} />
                </div>
                <div>
                  <p className="font-bold text-2xl" style={{ fontFamily: 'var(--font-heading)' }}>Licensed & Insured</p>
                  <p className="text-sm text-zinc-500">Full Coverage</p>
                </div>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-3 p-6 backdrop-blur-3xl border border-white/10 hover:border-white/20 transition-all duration-500" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center" style={{ borderRadius, backgroundColor: `${primaryColor}1a` }}>
                  <Zap className="w-7 h-7" style={{ color: primaryColor }} />
                </div>
                <div>
                  <p className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Same Day</p>
                  <p className="text-sm text-zinc-500">Fast Response</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - True Asymmetric Bento Grid (12-column) */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: primaryColor }}>What We Do</p>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>Our Services</h2>
          </div>
          <div className="grid grid-cols-12 gap-4 auto-rows-[200px] sm:auto-rows-[220px]">
            {services.map((service: string, i: number) => {
              // Asymmetric pattern: alternate between wide/narrow cards
              const patterns = [
                'col-span-12 sm:col-span-7 row-span-2',
                'col-span-12 sm:col-span-5 row-span-1',
                'col-span-12 sm:col-span-5 row-span-1',
                'col-span-12 sm:col-span-5 row-span-2',
                'col-span-12 sm:col-span-7 row-span-1',
                'col-span-12 sm:col-span-4 row-span-1',
                'col-span-12 sm:col-span-8 row-span-1',
                'col-span-12 sm:col-span-6 row-span-1',
                'col-span-12 sm:col-span-6 row-span-1',
              ]
              const pattern = patterns[i % patterns.length]

              return (
                <div key={i} className={`group relative overflow-hidden border border-white/10 backdrop-blur-3xl p-8 hover:border-white/25 transition-all duration-500 hover:scale-[1.01] ${pattern}`}
                  style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${primaryColor}08, ${secondaryColor}05, transparent)` }} />
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-60 transition-opacity duration-700" style={{ background: `radial-gradient(circle at top right, ${primaryColor}15, transparent)` }} />
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 border flex items-center justify-center mb-5" style={{ borderColor: `${primaryColor}33`, background: `${primaryColor}1a`, borderRadius }}>
                        <CheckCircle className="w-6 h-6" style={{ color: primaryColor }} />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tighter mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{service}</h3>
                      <p className="text-zinc-400 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'var(--font-body)' }}>Premium {service.toLowerCase()} solutions delivered with precision and care.</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ color: primaryColor }}>
                      <span className="font-medium">Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery / Showcase Band */}
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-12 gap-4 h-[300px] sm:h-[400px]">
            <div className="col-span-12 sm:col-span-8 overflow-hidden border border-white/10" style={{ borderRadius }}>
              <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${images.secondary})` }} />
            </div>
            <div className="hidden sm:block col-span-4 overflow-hidden border border-white/10" style={{ borderRadius }}>
              <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${images.tertiary})` }} />
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CTASection />
      <Footer />
      <MobileBookNow />
    </main>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SPLIT LAYOUT - Left/right hero with asymmetric design
   ═══════════════════════════════════════════════════════════════════════════════ */
function SplitLayout({ services }: { services: string[] }) {
  return (
    <main className="min-h-screen text-white overflow-x-hidden relative" style={{ backgroundColor: bgColor }}>
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[100px] animate-pulse"
          style={{ background: `radial-gradient(circle, ${primaryColor}30, transparent)` }} />
      </div>

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-6 h-6 flex-shrink-0" style={{ color: primaryColor }} />
            <span className="text-lg sm:text-xl font-bold tracking-tighter truncate" style={{ fontFamily: 'var(--font-heading)' }}>{config.businessName}</span>
          </div>
          <a href={`tel:${config.phone}`} className="hidden sm:inline-flex items-center gap-2 backdrop-blur-3xl border border-white/20 text-white font-medium px-5 py-2.5 text-sm hover:bg-white/20 transition-all duration-300" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
            <Phone className="w-4 h-4" />
            {config.phone}
          </a>
        </div>
      </nav>

      {/* Split Hero */}
      <section className="relative min-h-screen flex items-center z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center pt-24">
          {/* Left - Content */}
          <div>
            {config.city && (
              <div className="inline-flex items-center gap-2 backdrop-blur-3xl border border-white/10 px-4 py-2 mb-6" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
                <MapPin className="w-4 h-4" style={{ color: primaryColor }} />
                <span className="text-sm text-zinc-300">Serving {config.city}{config.state ? `, ${config.state}` : ''}</span>
              </div>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tighter leading-[0.95] mb-6 break-words overflow-hidden" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}>
                {config.businessName}
              </span>
            </h1>
            <p className="text-base sm:text-xl text-zinc-400 max-w-lg mb-10 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{config.tagline}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`tel:${config.phone}`} className="group inline-flex items-center justify-center gap-3 text-white font-bold px-8 py-4 text-lg hover:scale-105 transition-all duration-300" style={{ backgroundColor: primaryColor, boxShadow: primaryGlow(0.3), borderRadius }}>
                <Phone className="w-5 h-5" />
                Call Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 border border-white/10 text-white font-semibold px-8 py-4 text-lg hover:bg-white/10 transition-all duration-300" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity * 0.5})` }}>
                Our Work
              </a>
            </div>
            {/* Trust indicators inline */}
            <div className="flex flex-wrap gap-6 mt-12">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-current" style={{ color: primaryColor }} />
                <span className="text-sm text-zinc-300">4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" style={{ color: secondaryColor }} />
                <span className="text-sm text-zinc-300">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" style={{ color: primaryColor }} />
                <span className="text-sm text-zinc-300">Same Day Service</span>
              </div>
            </div>
          </div>
          {/* Right - Image */}
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden border border-white/10" style={{ borderRadius }}>
              <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${images.hero})` }} />
            </div>
            <div className="absolute -bottom-6 -left-6 backdrop-blur-3xl border border-white/10 p-5" style={{ borderRadius, backgroundColor: `${bgColor}e6` }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center" style={{ borderRadius: '50%', backgroundColor: `${primaryColor}33` }}>
                  <Star className="w-6 h-6 fill-current" style={{ color: primaryColor }} />
                </div>
                <div>
                  <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>500+</p>
                  <p className="text-sm text-zinc-500">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Horizontal Cards */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: primaryColor }}>Services</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>What We Offer</h2>
          </div>
          <div className="space-y-4">
            {services.map((service: string, i: number) => (
              <div key={i} className="group flex items-center justify-between p-6 border border-white/10 backdrop-blur-3xl hover:border-white/20 transition-all duration-500 hover:scale-[1.01]" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity})` }}>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 flex items-center justify-center text-2xl font-bold" style={{ borderRadius, backgroundColor: `${primaryColor}1a`, color: primaryColor }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>{service}</h3>
                    <p className="text-sm text-zinc-500 mt-1">Professional {service.toLowerCase()} with guaranteed results</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:translate-x-1 transition-transform" style={{ color: primaryColor }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CTASection />
      <Footer />
      <MobileBookNow />
    </main>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════════
   CENTERED LAYOUT - Minimalist, typography-focused
   ═══════════════════════════════════════════════════════════════════════════════ */
function CenteredLayout({ services }: { services: string[] }) {
  return (
    <main className="min-h-screen text-white overflow-x-hidden relative" style={{ backgroundColor: bgColor }}>
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10 blur-[150px]"
          style={{ background: `radial-gradient(circle, ${primaryColor}50, transparent)` }} />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-3xl border-b border-white/5" style={{ backgroundColor: `${bgColor}cc` }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-5 h-5 flex-shrink-0" style={{ color: primaryColor }} />
            <span className="text-lg font-bold tracking-tighter truncate" style={{ fontFamily: 'var(--font-heading)' }}>{config.businessName}</span>
          </div>
          <a href={`tel:${config.phone}`} className="inline-flex items-center gap-2 text-sm font-medium transition-all text-white hover:opacity-80 px-4 py-2" style={{ backgroundColor: primaryColor, boxShadow: primaryGlow(0.25), borderRadius }}>
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{config.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </nav>

      {/* Centered Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {config.city && (
            <p className="text-sm text-zinc-500 mb-6 uppercase tracking-widest">{config.city}{config.state ? `, ${config.state}` : ''}</p>
          )}
          <h1 className="text-4xl sm:text-6xl lg:text-9xl font-bold tracking-tighter leading-[0.85] mb-8 break-words overflow-hidden" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(180deg, white 0%, ${primaryColor} 100%)` }}>
              {config.businessName}
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-zinc-500 max-w-xl mx-auto mb-12" style={{ fontFamily: 'var(--font-body)' }}>{config.tagline}</p>
          <a href={`tel:${config.phone}`} className="group inline-flex items-center gap-3 text-white font-bold px-10 py-5 text-lg hover:scale-105 transition-all duration-300" style={{ backgroundColor: primaryColor, boxShadow: primaryGlow(0.3), borderRadius }}>
            <Phone className="w-5 h-5" />
            Get Started Today
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        {/* Visual divider */}
        <div className="mt-24 w-16 h-px" style={{ backgroundColor: primaryColor }} />
      </section>

      {/* Full-width image band */}
      <section className="py-4 px-4 relative z-10">
        <div className="max-w-6xl mx-auto overflow-hidden border border-white/10 h-64 sm:h-96" style={{ borderRadius }}>
          <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${images.hero})` }} />
        </div>
      </section>

      {/* Trust Bar - Centered */}
      <section className="py-16 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-8">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-current" style={{ color: primaryColor }} />
            <span className="text-zinc-300 font-medium">4.9 Star Rating</span>
          </div>
          <div className="w-px h-6 bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" style={{ color: secondaryColor }} />
            <span className="text-zinc-300 font-medium">Licensed & Insured</span>
          </div>
          <div className="w-px h-6 bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5" style={{ color: primaryColor }} />
            <span className="text-zinc-300 font-medium">Same Day Service</span>
          </div>
        </div>
      </section>

      {/* Services - Centered minimal cards */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: primaryColor }}>Services</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>What We Do</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service: string, i: number) => (
              <div key={i} className="group text-center p-8 border border-white/10 backdrop-blur-3xl hover:border-white/20 transition-all duration-500 hover:scale-[1.02]" style={{ borderRadius, backgroundColor: `rgba(255,255,255,${glassOpacity * 0.5})` }}>
                <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center" style={{ borderRadius: '50%', backgroundColor: `${primaryColor}1a` }}>
                  <CheckCircle className="w-7 h-7" style={{ color: primaryColor }} />
                </div>
                <h3 className="text-lg font-bold tracking-tighter mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{service}</h3>
                <p className="text-sm text-zinc-500" style={{ fontFamily: 'var(--font-body)' }}>Expert {service.toLowerCase()} tailored to your needs</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CTASection />
      <Footer />
      <MobileBookNow />
    </main>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════════ */

function WhyChooseUs() {
  return (
    <section className="py-24 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: primaryColor }}>Why Choose Us</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tighter mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Built on Trust,{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})` }}>
                Driven by Excellence
              </span>
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              With years of experience serving {config.city || 'our community'}, we&apos;ve built our reputation one satisfied customer at a time. Our commitment to quality workmanship and honest pricing sets us apart.
            </p>
            <div className="space-y-4">
              {['Transparent Pricing — No Hidden Fees', 'Background-Checked Professionals', '100% Satisfaction Guarantee', 'Available 7 Days a Week'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${primaryColor}33`, border: `1px solid ${primaryColor}4d` }}>
                    <CheckCircle className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                  </div>
                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square overflow-hidden border border-white/10" style={{ borderRadius }}>
              <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${images.secondary})` }} />
            </div>
            <div className="absolute -bottom-6 -left-6 backdrop-blur-3xl border border-white/10 p-5" style={{ borderRadius, backgroundColor: `${bgColor}e6` }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}33` }}>
                  <Award className="w-6 h-6" style={{ color: primaryColor }} />
                </div>
                <div>
                  <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>500+</p>
                  <p className="text-sm text-zinc-500">Projects Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden border border-white/10 p-8 sm:p-12 lg:p-16 text-center" style={{ borderRadius, background: `linear-gradient(135deg, ${bgColor}, ${primaryColor}0d, ${secondaryColor}08)` }}>
          {/* CTA background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 blur-[80px]" style={{ background: primaryColor }} />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 blur-[60px]" style={{ background: secondaryColor }} />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tighter mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Ready to Get Started?</h2>
            <p className="text-base sm:text-xl text-zinc-400 mb-10 max-w-xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
              Call us today for a free estimate. No obligation, no hassle — just honest work at fair prices.
            </p>
            <a href={`tel:${config.phone}`} className="group inline-flex items-center gap-3 text-white font-bold px-10 py-5 text-xl hover:scale-105 transition-all duration-300" style={{ backgroundColor: primaryColor, boxShadow: primaryGlow(0.4), borderRadius }}>
              <Phone className="w-6 h-6" />
              {config.phone}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-5 h-5" style={{ color: primaryColor }} />
          <span className="text-lg font-bold tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>{config.businessName}</span>
        </div>
        {config.city && (
          <p className="text-zinc-500">{config.city}{config.state ? `, ${config.state}` : ''}</p>
        )}
        <p className="text-zinc-500 mt-1">{config.phone}</p>
        <p className="mt-6 text-sm text-zinc-600">&copy; {new Date().getFullYear()} {config.businessName}. All rights reserved.</p>
        <p className="mt-2 text-xs text-zinc-700">Design Variation: {variationId}</p>
      </div>
    </footer>
  )
}

function MobileBookNow() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 sm:hidden">
      <a href={`tel:${config.phone}`} className="flex items-center gap-3 text-white font-bold px-6 py-3.5 hover:scale-105 transition-transform duration-300" style={{ backgroundColor: primaryColor, boxShadow: `0 0 40px rgba(${hexToRgb(primaryColor)}, 0.5), 0 10px 40px rgba(0,0,0,0.5)`, borderRadius }}>
        <Phone className="w-5 h-5" />
        <span>Book Now</span>
      </a>
    </div>
  )
}

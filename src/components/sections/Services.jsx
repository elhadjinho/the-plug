import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const services = [
  {
    num: '01',
    name: 'Image & Branding',
    desc: 'Logo, identité visuelle, direction artistique. Nous construisons des identités qui durent et qui imposent.',
    badge: 'Sur devis',
    video: null,
  },
  {
    num: '02',
    name: 'Production Textile',
    desc: 'DTF, flocage, broderie, séries personnalisées. Aucun minimum de commande — de la pièce unique à la série.',
    badge: 'Sur devis',
    video: '/videos/textile.mp4',
  },
  {
    num: '03',
    name: 'Digital',
    desc: 'Création de site web, optimisation, stratégie digitale. Des solutions pensées pour convertir et durer.',
    badge: 'Sur devis',
    video: null,
  },
  {
    num: '04',
    name: 'Cleaning Sneakers',
    desc: 'Analyse, devis sur mesure, intervention après validation. Dépôt sur place ou récupération à domicile sur Orléans.',
    badge: 'Récup. gratuite',
    video: '/videos/cleaning.mp4',
  },
  {
    num: '05',
    name: 'Personal Shopper',
    desc: "Sourcing d'articles spécifiques, pièces de luxe, paires rares, billets d'événements. Catalogue via WhatsApp.",
    badge: 'Budget requis',
    video: null,
  },
  {
    num: '06',
    name: 'Consulting',
    desc: 'Consultation stratégique premium. Un regard extérieur, des solutions concrètes pour votre activité.',
    badge: 'Premium',
    video: null,
  },
]

function ServiceCard({ service, i }) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef(null)

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      setPlaying(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      onMouseEnter={service.video ? handleMouseEnter : undefined}
      onMouseLeave={service.video ? handleMouseLeave : undefined}
      className="group relative border-b border-r border-white/10 cursor-pointer overflow-hidden"
    >
      {/* Vidéo en arrière-plan au hover */}
      {service.video && (
        <video
          ref={videoRef}
          src={service.video}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        />
      )}

      {/* Hover background */}
      <div className="absolute inset-0 bg-white/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Top border animée */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      <div className="relative p-8">
        <span className="absolute top-6 right-6 text-[9px] uppercase tracking-widest text-white/30 border border-white/10 px-2 py-0.5 group-hover:text-white/50 group-hover:border-white/20 transition-all duration-300">
          {service.badge}
        </span>

        {service.video && (
          <span className="absolute top-6 right-6 mt-6 text-[8px] uppercase tracking-widest text-white/20 flex items-center gap-1 mt-8">
          </span>
        )}

        <p className="text-xs tracking-widest mb-6 font-mono text-white/25 group-hover:text-white/40 transition-colors duration-300">
          {service.num}
        </p>

        <h3 className="text-lg font-black uppercase tracking-tight mb-3 leading-tight text-white">
          {service.name}
        </h3>

        <p className="text-sm leading-relaxed mb-8 text-white/45 group-hover:text-white/65 transition-colors duration-300">
          {service.desc}
        </p>

        {/* Indicateur vidéo */}
        {service.video && (
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${playing ? 'bg-white' : 'bg-white/20'}`} />
            <span className="text-[9px] uppercase tracking-widest text-white/25 group-hover:text-white/40 transition-colors">
              {playing ? 'Aperçu en cours' : 'Survoler pour aperçu'}
            </span>
          </div>
        )}

        <a href="#rdv"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 group-hover:text-white transition-colors duration-300">
          <span className="border-b border-white/20 pb-px group-hover:border-white transition-colors duration-300">
            Prendre RDV
          </span>
          <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </a>
      </div>
    </motion.div>
  )
}

function Services() {
  return (
    <section id="services" className="px-8 md:px-16 py-24 border-b border-white/10">
      <div className="mb-16">
        <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4">Ce que nous faisons</p>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none tracking-tight">Accès</h2>
        <motion.div
          className="h-px bg-white/10 mt-6 max-w-xs"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/10">
        {services.map((service, i) => (
          <ServiceCard key={service.num} service={service} i={i} />
        ))}
      </div>
    </section>
  )
}

export default Services

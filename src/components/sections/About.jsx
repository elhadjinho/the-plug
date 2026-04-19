import { motion } from 'framer-motion'

const values = [
  { num: '6', label: 'Accès' },
  { num: '0€', label: 'Min. commande' },
  { num: '24h', label: 'Rappel RDV' },
]

function About() {
  return (
    <section id="about" className="px-8 md:px-16 py-24 border-b border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4">Notre histoire</p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none tracking-tight mb-2">
            Qui<br />Sommes-Nous
          </h2>
          <motion.div className="h-px bg-white/10 mb-10 max-w-xs"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          />

          <p className="text-sm text-white/70 leading-relaxed mb-4 font-medium">
            THE PLUG, ce n'est pas une entreprise classique.
          </p>
          <p className="text-sm text-white/70 leading-relaxed mb-4 font-medium">
            C'est un point d'accès.
          </p>
          <p className="text-sm text-white/55 leading-relaxed mb-4">
            On connecte les bonnes personnes aux bonnes solutions.
            Textile, image, nettoyage, production, réseau.
          </p>
          <p className="text-sm text-white/55 leading-relaxed mb-4">
            Un besoin → une réponse.
          </p>
          <p className="text-sm text-white/55 leading-relaxed mb-14">
            Sans perte de temps. Sans intermédiaire inutile.<br />
            Ici, tout passe par un seul contact.
          </p>

          <div className="flex border border-white/10">
            {values.map((v, i) => (
              <motion.div key={v.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex-1 min-w-0 px-4 md:px-8 py-6 border-r border-white/10 last:border-r-0"
              >
                <div className="text-2xl md:text-4xl font-black mb-2 tracking-tight truncate">
                  {v.num}
                </div>
                <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 leading-tight">
                  {v.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="hidden lg:flex border border-white/10 aspect-square items-center justify-center relative overflow-hidden bg-[#0a0a0a]"
        >
          <div className="absolute inset-8 border border-white/5" />
          <div className="absolute inset-16 border border-white/5" />
          <div className="relative z-10 flex flex-col items-center gap-6 px-16">
            <img src="/logo.jpg" alt="The Plug" className="w-full max-w-[280px] object-contain" style={{ mixBlendMode: 'screen' }} />
            <div className="text-[10px] uppercase tracking-[0.4em] text-white/30">
              Accès. Réseaux. Solutions.
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default About

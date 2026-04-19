import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }
  })
}

function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-8 md:px-16 pt-32 pb-16 border-b border-white/10 relative">

      <motion.p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-8"
        variants={fadeUp} initial="hidden" animate="visible" custom={0}>
        Orléans & environs
      </motion.p>

      {/* Logo en grand */}
      <motion.div
        className="mb-6"
        variants={fadeUp} initial="hidden" animate="visible" custom={1}
      >
        <img
          src="/logo.jpg"
          alt="The Plug"
          className="w-full max-w-[600px] md:max-w-[700px] object-contain"
          style={{ mixBlendMode: 'screen' }}
        />
      </motion.div>

      <motion.div className="h-px bg-white/15 mb-10 max-w-xl"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      />

      <motion.p className="text-sm md:text-base text-white/55 max-w-md mb-12 leading-relaxed"
        variants={fadeUp} initial="hidden" animate="visible" custom={2}>
        Votre accès à des services premium. Image, textile, digital, sneakers — tout passe par nous.
      </motion.p>

      <motion.div className="flex flex-wrap gap-4"
        variants={fadeUp} initial="hidden" animate="visible" custom={3}>
        <a href="#rdv" className="bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
          Prendre rendez-vous
        </a>
        <a href="#services" className="border border-white/20 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:border-white/50 hover:bg-white/5 transition-all">
          Nos services
        </a>
      </motion.div>

      <motion.div className="absolute bottom-8 right-8 md:right-16 text-xs uppercase tracking-[0.25em] text-white/25"
        variants={fadeUp} initial="hidden" animate="visible" custom={4}>
        Accès. Réseaux. Solutions.
      </motion.div>
    </section>
  )
}

export default Hero

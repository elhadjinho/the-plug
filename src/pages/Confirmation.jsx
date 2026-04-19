import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'

const serviceLabels = {
  branding: 'Image & Branding',
  textile: 'Production Textile',
  digital: 'Digital',
  'cleaning-depot': 'Cleaning Sneakers — Dépôt',
  'cleaning-domicile': 'Cleaning Sneakers — Domicile',
  shopper: 'Personal Shopper',
  consulting: 'Consulting',
}

function Confirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const data = location.state

  // Si on arrive sans données, on redirige vers l'accueil
  useEffect(() => {
    if (!data) navigate('/')
  }, [data, navigate])

  if (!data) return null

  const dateFormatted = new Date(data.date).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">

      {/* Navbar minimale */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-white/10">
        <a href="/">
          <img src="/logo.jpg" alt="The Plug" className="h-9 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
        </a>
        <a href="/" className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors">
          Retour au site
        </a>
      </nav>

      {/* Contenu */}
      <div className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-lg">

          {/* Icône succès */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
            className="w-20 h-20 border border-white/20 flex items-center justify-center mb-10 mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-3xl"
            >
              ✓
            </motion.span>
          </motion.div>

          {/* Titre */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-12"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-3">Réservation confirmée</p>
            <h1 className="text-4xl md:text-5xl font-black uppercase leading-none tracking-tight mb-4">
              Demande<br />Envoyée
            </h1>
            <p className="text-sm text-white/50 leading-relaxed">
              Bonjour {data.prenom}, votre demande de rendez-vous a bien été reçue.<br />
              Un mail de confirmation vous a été envoyé à <span className="text-white/70">{data.email}</span>
            </p>
          </motion.div>

          {/* Récapitulatif */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border border-white/10 bg-white/[0.03] p-8 mb-8"
          >
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-6 pb-4 border-b border-white/10">
              Récapitulatif de votre demande
            </p>

            <div className="space-y-4">
              {[
                ['Service', serviceLabels[data.service] || data.service],
                ['Date', dateFormatted],
                ['Heure', data.heure],
                ['Nom', `${data.prenom} ${data.nom}`],
                ['Email', data.email],
                ['Téléphone', data.tel],
                data.adresse && ['Adresse', data.adresse],
                data.nbPaires && ['Nombre de paires', data.nbPaires],
                data.budget && ['Budget indicatif', data.budget],
              ].filter(Boolean).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 pb-4 border-b border-white/5 last:border-none last:pb-0">
                  <span className="text-[10px] uppercase tracking-widest text-white/35 pt-0.5 shrink-0">{label}</span>
                  <span className="text-sm text-right text-white/80">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Infos supplémentaires */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="border border-white/10 bg-white/[0.02] p-6 mb-10"
          >
            <div className="flex gap-4 mb-4">
              <span className="text-white/20 text-lg">📧</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1">Mail de confirmation</p>
                <p className="text-xs text-white/40">Un récapitulatif vous a été envoyé par email.</p>
              </div>
            </div>
            <div className="flex gap-4 mb-4">
              <span className="text-white/20 text-lg">🔔</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1">Rappel automatique</p>
                <p className="text-xs text-white/40">Vous recevrez un rappel 24h avant votre rendez-vous.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-white/20 text-lg">💬</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1">Aucun prix à ce stade</p>
                <p className="text-xs text-white/40">Un devis vous sera communiqué après analyse de votre demande.</p>
              </div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="/"
              className="flex-1 bg-white text-black py-4 text-xs font-bold uppercase tracking-widest text-center hover:opacity-80 transition-opacity">
              Retour à l'accueil
            </a>
            <a href="/#services"
              className="flex-1 border border-white/20 text-white py-4 text-xs font-bold uppercase tracking-widest text-center hover:border-white/50 hover:bg-white/5 transition-all">
              Voir nos services
            </a>
          </motion.div>

        </div>
      </div>

      {/* Footer minimal */}
      <div className="px-8 py-6 border-t border-white/10 flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-widest text-white/25">© 2026 The Plug</div>
        <div className="text-[10px] uppercase tracking-widest text-white/25">Accès. Réseaux. Solutions.</div>
      </div>

    </div>
  )
}

export default Confirmation

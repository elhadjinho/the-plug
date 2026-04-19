import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const SnapchatIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.552 1.228.41 3.174.343 4.327l-.007.13c-.01.144.12.28.26.28h.002c.426-.015 1.175-.32 1.586-.32.089 0 .176.011.254.033.488.137.646.579.645.893-.003.547-.54.851-1.119 1.059-.103.036-.206.07-.307.105-.416.139-.866.289-.962.755-.056.274.041.538.236.809.564.782 1.588 2.113 3.24 2.675.235.08.386.308.334.553-.13.624-1.028.99-1.956 1.164a.725.725 0 0 0-.547.49c-.103.312-.247.526-.45.529h-.013c-.203 0-.42-.176-.763-.373-.682-.393-1.592-.913-2.86-.913-.564 0-1.12.074-1.671.224-1.252.348-2.31 1.597-3.89 1.597h-.05c-1.58 0-2.64-1.249-3.89-1.597-.552-.15-1.108-.224-1.672-.224-1.268 0-2.178.52-2.86.913-.343.197-.56.373-.763.373h-.013c-.203-.003-.347-.217-.45-.53a.725.725 0 0 0-.547-.489c-.928-.174-1.826-.54-1.956-1.163-.052-.245.099-.473.334-.554 1.652-.562 2.676-1.893 3.24-2.675.195-.271.292-.535.236-.809-.096-.466-.546-.616-.962-.755a18.077 18.077 0 0 1-.307-.105c-.507-.182-1.12-.528-1.12-1.062 0-.37.19-.779.646-.892.078-.022.165-.033.254-.033.41 0 1.16.305 1.586.32h.002c.14 0 .27-.136.26-.28l-.007-.13c-.067-1.153-.21-3.099.343-4.327C7.86 1.07 11.216.793 12.206.793z"/>
  </svg>
)

const socialLinks = [
  { icon: <InstagramIcon />, href: 'https://instagram.com/the_plug_storee', label: 'Instagram' },
  { icon: <SnapchatIcon />, href: 'https://snapchat.com/add/le.vestiaire45', label: 'Snapchat' },
  { icon: <WhatsAppIcon />, href: 'https://wa.me/33745997760', label: 'WhatsApp' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0a0a]/95 backdrop-blur border-b border-white/10">

      <a href="/">
        <img src="/logo.jpg" alt="The Plug" className="h-9 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
      </a>

      <ul className="hidden md:flex gap-10 list-none">
        {[['Accès', '#services'], ['Rendez-vous', '#rdv'], ['À propos', '#about']].map(([label, href]) => (
          <li key={label}>
            <a href={href} className="text-white/50 text-xs uppercase tracking-widest hover:text-white transition-colors">
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex items-center gap-4">
        {socialLinks.map(({ icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" title={label}
            className="text-white/35 hover:text-white transition-colors">
            {icon}
          </a>
        ))}
        <div className="w-px h-4 bg-white/10 mx-1" />
        <a href="#rdv" className="bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
          Prendre RDV
        </a>
      </div>

      <button className="md:hidden flex flex-col gap-[5px] cursor-pointer" onClick={() => setOpen(!open)} aria-label="Menu">
        <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} className="w-6 h-px bg-white block" />
        <motion.span animate={{ opacity: open ? 0 : 1 }} className="w-6 h-px bg-white block" />
        <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} className="w-6 h-px bg-white block" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-white/10 flex flex-col px-8 py-6 gap-5 md:hidden"
          >
            {[['Accès', '#services'], ['Rendez-vous', '#rdv'], ['À propos', '#about']].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)}
                className="text-white/50 text-sm uppercase tracking-widest hover:text-white transition-colors">
                {label}
              </a>
            ))}
            <div className="flex gap-5 pt-2 border-t border-white/10">
              {socialLinks.map(({ icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="text-white/35 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest">
                  {icon} <span>{label}</span>
                </a>
              ))}
            </div>
            <a href="#rdv" onClick={() => setOpen(false)}
              className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-center hover:opacity-80 transition-opacity">
              Prendre RDV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar

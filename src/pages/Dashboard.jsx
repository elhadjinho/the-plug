import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion, AnimatePresence } from 'framer-motion'

const statutColors = {
  en_attente: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)' },
  confirme: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.3)' },
  annule: { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.3)' },
}

const statutLabels = { en_attente: 'En attente', confirme: 'Confirmé', annule: 'Annulé' }

const serviceLabels = {
  branding: 'Image & Branding', textile: 'Production Textile', digital: 'Digital',
  'cleaning-depot': 'Cleaning — Dépôt', 'cleaning-domicile': 'Cleaning — Domicile',
  shopper: 'Personal Shopper', consulting: 'Consulting',
}

function Dashboard() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('tous')
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  useEffect(() => { fetchAppointments() }, [])

  const fetchAppointments = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('appointments').select('*').order('date', { ascending: true })
    if (!error) setAppointments(data)
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin')
  }

  const updateStatut = async (id, statut) => {
    const { error } = await supabase.from('appointments').update({ statut }).eq('id', id)
    if (!error) {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, statut } : a))
      if (selected?.id === id) setSelected(prev => ({ ...prev, statut }))
    }
  }

  const deleteAppointment = async (id) => {
    if (!confirm('Supprimer ce rendez-vous ?')) return
    const { error } = await supabase.from('appointments').delete().eq('id', id)
    if (!error) {
      setAppointments(prev => prev.filter(a => a.id !== id))
      if (selected?.id === id) setSelected(null)
    }
  }

  const exportCSV = () => {
    const headers = ['Service', 'Prénom', 'Nom', 'Email', 'Téléphone', 'Date', 'Heure', 'Statut', 'Description', 'Adresse', 'Nb Paires', 'Budget']
    const rows = filtered.map(a => [
      serviceLabels[a.service] || a.service, a.prenom, a.nom, a.email, a.tel,
      a.date, a.heure, statutLabels[a.statut] || a.statut,
      `"${a.description}"`, a.adresse || '', a.nb_paires || '', a.budget || '',
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rdv-the-plug-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  const filtered = filter === 'tous' ? appointments : appointments.filter(a => a.statut === filter)
  const counts = {
    tous: appointments.length,
    en_attente: appointments.filter(a => a.statut === 'en_attente').length,
    confirme: appointments.filter(a => a.statut === 'confirme').length,
    annule: appointments.filter(a => a.statut === 'annule').length,
  }

  return (
    <div className="bg-[#111111] min-h-screen text-white">

      <div className="bg-[#151515] border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <div>
          <div className="text-base font-black uppercase tracking-widest">The Plug</div>
          <div className="text-[10px] uppercase tracking-widest text-white/35 mt-0.5">Dashboard admin</div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={exportCSV}
            className="border border-white/15 text-white/55 px-4 py-2 text-xs uppercase tracking-widest hover:text-white hover:border-white/35 transition-all">
            Exporter CSV
          </button>
          <button onClick={handleLogout}
            className="text-xs uppercase tracking-widest text-white/30 hover:text-white transition-colors">
            Déconnexion
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 border-b border-white/10">
        {[
          { key: 'tous', label: 'Total' },
          { key: 'en_attente', label: 'En attente' },
          { key: 'confirme', label: 'Confirmés' },
          { key: 'annule', label: 'Annulés' },
        ].map((item) => (
          <button key={item.key} onClick={() => setFilter(item.key)}
            className={`px-8 py-6 text-left border-r border-white/10 last:border-r-0 transition-all ${filter === item.key ? 'bg-white/5' : 'hover:bg-white/[0.02]'}`}
          >
            <div className="text-3xl font-black mb-1" style={{
              color: item.key !== 'tous' && counts[item.key] > 0 ? statutColors[item.key]?.color : '#ffffff'
            }}>
              {counts[item.key]}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-white/35">{item.label}</div>
            {filter === item.key && <div className="h-px bg-white mt-3" />}
          </button>
        ))}
      </div>

      <div className="flex" style={{ height: 'calc(100vh - 180px)' }}>

        <div className="flex-1 overflow-y-auto border-r border-white/10">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-xs uppercase tracking-widest text-white/25">Chargement...</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-xs uppercase tracking-widest text-white/25">Aucun rendez-vous</div>
            </div>
          ) : (
            filtered.map((appt) => (
              <motion.div key={appt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                onClick={() => setSelected(appt)}
                className={`px-8 py-5 border-b border-white/10 cursor-pointer transition-all hover:bg-white/[0.03] ${selected?.id === appt.id ? 'bg-white/5' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{appt.prenom} {appt.nom}</span>
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5"
                      style={{ color: statutColors[appt.statut]?.color, background: statutColors[appt.statut]?.bg, border: `1px solid ${statutColors[appt.statut]?.border}` }}>
                      {statutLabels[appt.statut]}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-white/35">
                    {new Date(appt.date).toLocaleDateString('fr-FR')} · {appt.heure}
                  </div>
                </div>
                <div className="text-xs uppercase tracking-wider text-white/35">
                  {serviceLabels[appt.service] || appt.service}
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="w-96 overflow-y-auto">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div key={selected.id}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="p-8"
              >
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-black uppercase">{selected.prenom} {selected.nom}</h2>
                    <p className="text-xs uppercase tracking-wider text-white/35 mt-1">
                      {serviceLabels[selected.service] || selected.service}
                    </p>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-white/25 hover:text-white transition-colors text-xl">×</button>
                </div>

                <div className="space-y-3 mb-8 pb-8 border-b border-white/10">
                  {[
                    ['Date', new Date(selected.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })],
                    ['Heure', selected.heure],
                    ['Email', selected.email],
                    ['Téléphone', selected.tel],
                    selected.adresse && ['Adresse', selected.adresse],
                    selected.nb_paires && ['Nb paires', selected.nb_paires],
                    selected.budget && ['Budget', selected.budget],
                  ].filter(Boolean).map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <span className="text-[10px] uppercase tracking-widest text-white/35 pt-0.5">{label}</span>
                      <span className="text-sm text-right text-white">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-8 pb-8 border-b border-white/10">
                  <p className="text-[10px] uppercase tracking-widest text-white/35 mb-3">Description</p>
                  <p className="text-sm text-white/55 leading-relaxed">{selected.description}</p>
                </div>

                <div className="mb-8">
                  <p className="text-[10px] uppercase tracking-widest text-white/35 mb-3">Changer le statut</p>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(statutLabels).map(([key, label]) => (
                      <button key={key} onClick={() => updateStatut(selected.id, key)}
                        style={selected.statut === key
                          ? { background: statutColors[key]?.color, color: '#000', border: `1px solid ${statutColors[key]?.color}` }
                          : { background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.45)' }
                        }
                        className="py-2 text-xs uppercase tracking-wider transition-all hover:opacity-80">
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => deleteAppointment(selected.id)}
                  className="w-full py-3 text-xs uppercase tracking-widest transition-all hover:bg-red-400/10"
                  style={{ border: '1px solid rgba(248,113,113,0.2)', color: 'rgba(248,113,113,0.6)' }}>
                  Supprimer ce RDV
                </button>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-center justify-center h-full p-8 text-center">
                <div>
                  <div className="text-4xl mb-4 text-white/10">→</div>
                  <p className="text-xs uppercase tracking-widest text-white/25">Sélectionnez un rendez-vous</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

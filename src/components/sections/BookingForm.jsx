import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

import { sendConfirmationEmail, createCalendarEvent } from '../../lib/resend'

const baseSchema = z.object({
  service: z.string().min(1, 'Veuillez choisir un service'),
  prenom: z.string().min(2, 'Prénom requis'),
  nom: z.string().min(2, 'Nom requis'),
  tel: z.string().min(10, 'Numéro invalide'),
  email: z.string().email('Email invalide'),
  date: z.string().min(1, 'Date requise'),
  heure: z.string().min(1, 'Heure requise'),
  description: z.string().min(10, 'Décrivez votre demande (min. 10 caractères)'),
  adresse: z.string().optional(),
  nbPaires: z.string().optional(),
  budget: z.string().optional(),
})

const services = [
  { value: '', label: '— Sélectionner un service —' },
  { value: 'branding', label: 'Image & Branding' },
  { value: 'textile', label: 'Production Textile' },
  { value: 'digital', label: 'Digital' },
  { value: 'cleaning-depot', label: 'Cleaning — Dépôt sur place' },
  { value: 'cleaning-domicile', label: 'Cleaning — Récupération domicile' },
  { value: 'shopper', label: 'Personal Shopper' },
  { value: 'consulting', label: 'Consulting' },
]

const creneaux = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
]

const steps = [
  { num: '01', title: 'Choisir le service', desc: 'Sélectionnez le service qui correspond à votre besoin.' },
  { num: '02', title: 'Date & créneau', desc: "Choisissez la date et l'heure qui vous conviennent." },
  { num: '03', title: 'Décrire le motif', desc: 'Détaillez votre demande pour que nous puissions préparer au mieux.' },
  { num: '04', title: 'Confirmation', desc: 'Vous recevez un mail de confirmation + rappel 24h avant.' },
  { num: '✦', title: 'Aucun prix affiché', desc: 'Tous nos tarifs sont sur devis, établis après analyse de votre projet.' },
]

function getAvailableDates() {
  const dates = []
  const today = new Date()
  for (let i = 1; i <= 60; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    if (d.getDay() !== 0) dates.push(d)
  }
  return dates
}

const availableDates = getAvailableDates()

function formatDateValue(date) {
  return date.toISOString().split('T')[0]
}

const inputClass = "w-full bg-[#0a0a0a] border border-white/10 text-white text-sm px-4 py-3 outline-none focus:border-white/40 hover:border-white/25 transition-colors placeholder:text-white/20"
const labelClass = "block text-[10px] uppercase tracking-widest text-white/40 mb-2"
const errorClass = "text-[10px] text-red-400 mt-1.5"

function BookingForm() {
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState('')
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedHeure, setSelectedHeure] = useState('')
  const [dateError, setDateError] = useState('')
  const [heureError, setHeureError] = useState('')
  const [bookedSlots, setBookedSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(baseSchema),
  })

  const watchService = watch('service', '')
  const isDomicile = watchService === 'cleaning-domicile'
  const isShopper = watchService === 'shopper'

  const handleDateSelect = async (date) => {
    setSelectedDate(date)
    setValue('date', formatDateValue(date))
    setDateError('')
    setSelectedHeure('')
    setValue('heure', '')
    setLoadingSlots(true)
    const { data, error } = await supabase.rpc('get_booked_slots', {
      selected_date: formatDateValue(date)
    })
    if (!error && data) {
      setBookedSlots(data.map(row => row.heure.slice(0, 5)))
    } else {
      setBookedSlots([])
    }
    setLoadingSlots(false)
  }

  const handleHeureSelect = (h) => {
    if (bookedSlots.includes(h)) return
    setSelectedHeure(h)
    setValue('heure', h)
    setHeureError('')
  }

  const onSubmit = async (data) => {
    if (!selectedDate) { setDateError('Veuillez choisir une date'); return }
    if (!selectedHeure) { setHeureError('Veuillez choisir un créneau'); return }
    setSubmitError('')
    try {
      const { error } = await supabase.from('appointments').insert([{
        service: data.service, prenom: data.prenom, nom: data.nom,
        tel: data.tel, email: data.email, date: data.date, heure: data.heure,
        description: data.description, adresse: data.adresse || null,
        nb_paires: data.nbPaires ? parseInt(data.nbPaires) : null,
        budget: data.budget || null, statut: 'en_attente',
      }]).select()
      if (error) throw error
      await sendConfirmationEmail(data)
      await createCalendarEvent(data)
      navigate('/confirmation', { state: data })
    } catch (err) {
      setSubmitError("Une erreur est survenue. Veuillez réessayer.")
      console.error(err)
    }
  }

  return (
    <section id="rdv" className="px-8 md:px-16 py-24 border-b border-white/10">
      <div className="mb-16">
        <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4">Réservation en ligne</p>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none tracking-tight mb-6">
          Prendre<br />Rendez-vous
        </h2>
        <p className="text-sm text-white/50 max-w-lg leading-relaxed">
          Choisissez votre service, sélectionnez un créneau et décrivez votre besoin. Confirmation par mail + rappel 24h avant.
        </p>
        <motion.div className="h-px bg-white/10 mt-6 max-w-xs"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Steps */}
        <div>
          {steps.map((step, i) => (
            <motion.div key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-6 py-6 border-b border-white/10 last:border-none"
            >
              <span className="text-xs tracking-widest text-white/25 min-w-[2rem] pt-0.5 font-mono">{step.num}</span>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{step.title}</h4>
                <p className="text-sm text-white/50">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.03] border border-white/10 p-8"
        >
          <p className="text-xs uppercase tracking-widest font-bold mb-8 pb-6 border-b border-white/10">
            Formulaire de réservation
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>

            {/* Service */}
            <div className="mb-6">
              <label className={labelClass}>Service souhaité *</label>
              <select {...register('service')} className={inputClass}
                style={{ appearance: 'none', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {services.map(s => (
                  <option key={s.value} value={s.value} style={{ background: '#0a0a0a' }}>{s.label}</option>
                ))}
              </select>
              {errors.service && <p className={errorClass}>{errors.service.message}</p>}
            </div>

            {/* Prénom / Nom */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className={labelClass}>Prénom *</label>
                <input {...register('prenom')} type="text" placeholder="Votre prénom" className={inputClass} />
                {errors.prenom && <p className={errorClass}>{errors.prenom.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Nom *</label>
                <input {...register('nom')} type="text" placeholder="Votre nom" className={inputClass} />
                {errors.nom && <p className={errorClass}>{errors.nom.message}</p>}
              </div>
            </div>

            {/* Tel / Email */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className={labelClass}>Téléphone *</label>
                <input {...register('tel')} type="tel" placeholder="06 xx xx xx xx" className={inputClass} />
                {errors.tel && <p className={errorClass}>{errors.tel.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input {...register('email')} type="email" placeholder="votre@email.com" className={inputClass} />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>
            </div>

            {/* Date picker */}
            <div className="mb-6">
              <label className={labelClass}>Date souhaitée *</label>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {availableDates.slice(0, 14).map((date) => {
                  const isSelected = selectedDate && formatDateValue(date) === formatDateValue(selectedDate)
                  return (
                    <button key={formatDateValue(date)} type="button"
                      onClick={() => handleDateSelect(date)}
                      className={`flex-shrink-0 min-w-[62px] px-2 py-2.5 text-center border transition-all duration-200 ${
                        isSelected
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
                      }`}
                    >
                      <div className="text-[8px] uppercase tracking-wider mb-0.5 font-medium">
                        {date.toLocaleDateString('fr-FR', { weekday: 'short' })}
                      </div>
                      <div className="text-base font-black leading-none">{date.getDate()}</div>
                      <div className="text-[8px] uppercase tracking-wider mt-0.5">
                        {date.toLocaleDateString('fr-FR', { month: 'short' })}
                      </div>
                    </button>
                  )
                })}
              </div>
              {dateError && <p className={errorClass}>{dateError}</p>}
              {selectedDate && (
                <p className="text-[10px] text-white/35 mt-2 tracking-wide">
                  ✓ {selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              )}
              <input type="hidden" {...register('date')} />
            </div>

            {/* Créneaux */}
            <AnimatePresence>
              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelClass} style={{ marginBottom: 0 }}>Créneau horaire *</label>
                    {loadingSlots && (
                      <span className="text-[10px] text-white/30 uppercase tracking-widest">Chargement...</span>
                    )}
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
                    {creneaux.map(h => {
                      const isBooked = bookedSlots.includes(h)
                      const isSelected = selectedHeure === h
                      return (
                        <button key={h} type="button"
                          onClick={() => handleHeureSelect(h)}
                          disabled={isBooked}
                          title={isBooked ? 'Créneau indisponible' : ''}
                          className={`py-2.5 text-xs font-mono border transition-all duration-200 ${
                            isBooked
                              ? 'border-white/5 text-white/15 cursor-not-allowed line-through'
                              : isSelected
                              ? 'bg-white text-black border-white'
                              : 'bg-transparent border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
                          }`}
                        >
                          {h}
                        </button>
                      )
                    })}
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 border border-white/10" />
                      <span className="text-[9px] uppercase tracking-widest text-white/30">Disponible</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 border border-white/5" />
                      <span className="text-[9px] uppercase tracking-widest text-white/20 line-through">Indisponible</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 bg-white" />
                      <span className="text-[9px] uppercase tracking-widest text-white/30">Sélectionné</span>
                    </div>
                  </div>
                  {heureError && <p className={errorClass}>{heureError}</p>}
                  <input type="hidden" {...register('heure')} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Domicile */}
            <AnimatePresence>
              {isDomicile && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mb-6">
                    <label className={labelClass}>Adresse complète *</label>
                    <input {...register('adresse')} type="text" placeholder="Rue, code postal, ville" className={inputClass} />
                  </div>
                  <div className="mb-6">
                    <label className={labelClass}>Nombre de paires *</label>
                    <input {...register('nbPaires')} type="number" min="1" placeholder="Ex : 2" className={inputClass} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Shopper */}
            <AnimatePresence>
              {isShopper && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
                  <label className={labelClass}>Budget indicatif (€) *</label>
                  <input {...register('budget')} type="text" placeholder="Ex : 150 – 300 €" className={inputClass} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Description */}
            <div className="mb-8">
              <label className={labelClass}>Description *</label>
              <textarea {...register('description')} placeholder="Décrivez précisément votre besoin..." rows={4}
                className={`${inputClass} resize-none`} />
              {errors.description && <p className={errorClass}>{errors.description.message}</p>}
            </div>

            {submitError && <p className="text-red-400 text-xs mb-4">{submitError}</p>}

            <button type="submit" disabled={isSubmitting}
              className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity disabled:opacity-40">
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
            </button>

            <p className="text-[10px] text-white/25 mt-4 leading-relaxed">
              En soumettant ce formulaire, vous acceptez d'être contacté par The Plug. Aucun paiement requis à ce stade.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default BookingForm

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const sendConfirmationEmail = async (data) => {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/bright-function`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({
      prenom: data.prenom,
      email: data.email,
      service: data.service,
      date: data.date,
      heure: data.heure,
    }),
  })
  const result = await res.json()
  console.log('Mail:', result)
  return result
}

export const createCalendarEvent = async (data) => {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/google-calendar-event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        service: data.service,
        prenom: data.prenom,
        nom: data.nom,
        email: data.email,
        tel: data.tel,
        date: data.date,
        heure: data.heure,
        description: data.description,
        adresse: data.adresse || null,
        nb_paires: data.nbPaires || null,
        budget: data.budget || null,
      }),
    })
    const result = await res.json()
    console.log('Google Calendar:', result)
    return result
  } catch (err) {
    console.error('Erreur Google Calendar:', err)
  }
}

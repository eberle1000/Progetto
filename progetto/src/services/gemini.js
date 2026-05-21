const GEMINI_KEY = 'AIzaSyBcPUZKqumz5E1so-L2A1YlhcZSlk38YQ4'

export async function chiamaGemini(prompt) {
  try {
    const risposta = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=' + GEMINI_KEY,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    )
    const dati = await risposta.json()
    console.log('Gemini risposta:', dati)
    return dati.candidates?.[0]?.content?.parts?.[0]?.text || 'Nessuna risposta.'
  } catch (e) {
    console.error('Errore Gemini:', e)
    return 'Errore nella generazione del riassunto.'
  }
}
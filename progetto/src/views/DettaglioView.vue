<template>
  <div class="dettaglio" v-if="notizia">

    <div class="det-categoria">{{ notizia.cate }}</div>
    <h1 class="det-titolo">{{ notizia.tit }}</h1>

    <div class="det-meta">
      <span class="det-origine">📰 {{ notizia.origine }}</span>
      <span class="det-data">📅 {{ notizia.data }}</span>
    </div>

    <div class="det-img" v-if="notizia.img">
      <img :src="notizia.img" alt="immagine notizia" />
    </div>

    <p class="det-testo">{{ notizia.desc }}</p>

    <a :href="notizia.url" target="_blank" class="det-link">
      🔗 Leggi l'articolo completo
    </a>

    <div class="ai-pannello">
      <div class="ai-header">
        <span class="ai-badge">✦ Gemini AI</span>
        <span class="ai-titolo">Riassunto rapido</span>
      </div>
      <div class="ai-testo">
        {{ riassunto || 'Clicca il bottone per ottenere un riassunto AI di questa notizia.' }}
      </div>
      <button class="ai-btn" @click="riassumiFineNews">
        ✦ Genera riassunto
      </button>
    </div>

    <div class="attribuzione">
      Powered by <a href="https://freenewsapi.io">FreeNewsApi</a>
    </div>

  </div>

  <div class="stato-caricamento" v-else>
    Caricamento notizia...
  </div>
</template>

<script>
import { chiamaGemini } from '../services/gemini.js'

export default {
  name: 'DettaglioView',
  data() {
    return {
      notizia: null,
      riassunto: ''
    }
  },
  created() {
    // Recupera la notizia salvata al click
    const salvata = sessionStorage.getItem('notizia-corrente')
    if (salvata) {
      this.notizia = JSON.parse(salvata)
    }
  },
  methods: {
    async riassumiFineNews() {
  if (!this.notizia) return
  this.riassunto = '⏳ Generazione riassunto...'
  const prompt = `Sei un giornalista italiano esperto. Basandoti su queste informazioni scrivi un commento approfondito di 3-4 frasi in italiano.
Scrivi SOLO il testo del commento, senza titoli, senza introduzioni, senza frasi come "Ecco il commento:" o "Certamente!".

Titolo: ${this.notizia.tit}
Descrizione: ${this.notizia.desc}`
  this.riassunto = await chiamaGemini(prompt)
}
  }
}
</script>

<style scoped>
.dettaglio {
  padding: 24px 20px 60px;
  max-width: 800px;
  margin: 0 auto;
}

.det-categoria {
  display: inline-block;
  background: #1e3a5f;
  color: #38bdf8;
  font-size: 11px;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
  text-transform: capitalize;
  margin-bottom: 14px;
}

.det-titolo {
  font-size: 26px;
  color: white;
  line-height: 1.3;
  margin-bottom: 16px;
}

.det-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 0.5px solid #1e293b;
}

.det-origine,
.det-data {
  font-size: 13px;
  color: #64748b;
}

.det-img {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 20px;
}

.det-img img {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
}

.det-testo {
  font-size: 15px;
  color: #cbd5e1;
  line-height: 1.8;
  margin-bottom: 24px;
}

.det-link {
  display: inline-block;
  padding: 12px 24px;
  background: #1e293b;
  border: 0.5px solid #334155;
  border-radius: 8px;
  color: #38bdf8;
  text-decoration: none;
  font-size: 14px;
  margin-bottom: 30px;
  transition: background 0.2s;
}

.det-link:hover {
  background: #334155;
}

.ai-pannello {
  background: #1e293b;
  border-radius: 10px;
  border: 0.5px solid #334155;
  padding: 20px;
  margin-bottom: 30px;
}

.ai-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.ai-badge {
  background: #1d4ed8;
  color: #bfdbfe;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.ai-titolo {
  color: white;
  font-size: 15px;
  font-weight: 500;
}

.ai-testo {
  background: #0f172a;
  border-radius: 8px;
  padding: 14px;
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.7;
  min-height: 70px;
  margin-bottom: 14px;
}

.ai-btn {
  padding: 10px 20px;
  background: #1d4ed8;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.ai-btn:hover {
  background: #2563eb;
}

.stato-caricamento {
  text-align: center;
  padding: 100px;
  color: #64748b;
}

.attribuzione {
  text-align: center;
  font-size: 12px;
  color: #475569;
}

.attribuzione a { color: #38bdf8; }
</style>
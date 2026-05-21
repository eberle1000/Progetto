<template>
  <v-container class="home">

    <div class="sezione-titolo">
      <h2>🗞️ Ultime Notizie</h2>
      <span class="sottotitolo">Le 15 notizie più recenti</span>
    </div>

    <div class="stato-caricamento" v-if="staCaricando">
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
      <p>Caricamento notizie...</p>
    </div>

    <v-row v-else-if="notizie.length">
      <v-col
        v-for="notizia in notizie"
        :key="notizia.id"
        cols="12" sm="6" md="4"
      >
        <v-card
          class="card-notizia"
          @click="vaiAlDettaglio(notizia)"
          hover
        >
          <v-img
            :src="notizia.img"
            height="200"
            cover
            v-if="notizia.img"
          ></v-img>
          <div class="img-placeholder" v-else>📰</div>

          <v-card-text>
            <div class="card-categoria">{{ notizia.cate }}</div>
            <div class="card-titolo">{{ notizia.tit }}</div>
            <div class="card-meta">
              <span>{{ notizia.origine }}</span>
              <span>{{ notizia.data }}</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <div class="stato-vuoto" v-else>
      Nessuna notizia disponibile.
    </div>

    <v-card class="ai-pannello mt-8">
      <v-card-text>
        <div class="ai-header">
          <v-chip color="primary" size="small">✦ Gemini AI</v-chip>
          <span class="ai-titolo">Riassunto notizie del giorno</span>
        </div>
        <div class="ai-testo">
          {{ riassuntoAI || 'Clicca il bottone per generare il riassunto delle notizie di oggi.' }}
        </div>
        <div class="ai-footer">
          <v-text-field
            v-model="domandaute"
            placeholder="Chiedi qualcosa alle notizie di oggi..."
            variant="outlined"
            density="compact"
            hide-details
            class="ai-input"
          ></v-text-field>
          <v-btn color="primary" @click="chiediAI">Chiedi</v-btn>
        </div>
      </v-card-text>
    </v-card>

    <div class="attribuzione">
      Powered by <a href="https://freenewsapi.io">FreeNewsApi</a>
    </div>

  </v-container>
</template>

<script>
import { caricaNotizie } from '../services/notizie.js'
import { chiamaGemini } from '../services/gemini.js'

export default {
  name: 'HomeView',
  data() {
    return {
      notizie: [],
      staCaricando: false,
      riassuntoAI: '',
      domandaute: ''
    }
  },
  async created() {
    this.staCaricando = true
    this.notizie = await caricaNotizie()
    this.staCaricando = false
  },
  methods: {
    vaiAlDettaglio(notizia) {
      sessionStorage.setItem('notizia-corrente', JSON.stringify(notizia))
      this.$router.push(`/dettaglio/${notizia.id}`)
    },
    async chiediAI() {
      if (!this.domandaute.trim()) return
      this.riassuntoAI = '⏳ Sto pensando...'
      const titoli = this.notizie.slice(0, 8).map(n => `- ${n.tit}`).join('\n')
      const prompt = `Sei un assistente giornalistico italiano. Rispondi in modo conciso e diretto in italiano.
Scrivi SOLO la risposta, senza introduzioni, senza frasi come "Certamente!" o "Ecco la risposta:".

Notizie di oggi:
${titoli}

Domanda: ${this.domandaute}`
      this.riassuntoAI = await chiamaGemini(prompt)
    }
  }
}
</script>

<style scoped>
.home { padding: 24px 20px 60px; }

.sezione-titolo {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
}

.sezione-titolo h2 { font-size: 20px; }

.sottotitolo { font-size: 13px; color: #64748b; }

.card-notizia { cursor: pointer; }

.img-placeholder {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  background: #1e293b;
}

.card-categoria {
  font-size: 10px;
  color: #38bdf8;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 6px;
}

.card-titolo {
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 8px;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: #64748b;
}

.stato-caricamento {
  text-align: center;
  padding: 60px;
}

.stato-vuoto {
  text-align: center;
  padding: 60px;
  color: #64748b;
}

.ai-pannello { margin-bottom: 30px; }

.ai-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.ai-titolo { font-size: 15px; font-weight: 500; }

.ai-testo {
  background: rgba(0,0,0,0.2);
  border-radius: 8px;
  padding: 14px;
  font-size: 13px;
  line-height: 1.7;
  min-height: 70px;
  margin-bottom: 14px;
  color: #94a3b8;
}

.ai-footer { display: flex; gap: 10px; align-items: center; }
.ai-input { flex: 1; }

.attribuzione {
  text-align: center;
  font-size: 12px;
  color: #475569;
  margin-top: 20px;
}

.attribuzione a { color: #38bdf8; }
</style>
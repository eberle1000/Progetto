```vue
<template>
  <div class="ricerca">

    <div class="barra-ricerca">
      <input
        class="input-ricerca"
        v-model="parola"
        @keyup.enter="cercaNotizie"
        placeholder="Cerca una notizia..."
      />
      <button class="btn-cerca" @click="cercaNotizie">🔍 Cerca</button>
    </div>

    <div class="filtri">
      <div class="filtro-gruppo">
        <label class="filtro-label">Categoria</label>
        <select class="filtro-select" v-model="catesel">
          <option value="">Tutte</option>
          <option value="cronaca">📍 Cronaca</option>
          <option value="sport">⚽ Sport</option>
          <option value="tecnologia">💻 Tecnologia</option>
          <option value="economia">📈 Economia</option>
          <option value="politica">🏛️ Politica</option>
          <option value="salute">❤️ Salute</option>
        </select>
      </div>
    </div>

    <div class="stato-caricamento" v-if="staCaricando">
      Ricerca in corso...
    </div>

    <div v-else-if="risultati.length">
      <div class="risultati-header">
        Trovati <span>{{ risultati.length }} risultati</span>
      </div>

      <div class="lista-risultati">
        <div
          class="riga-risultato"
          v-for="notizia in risultati"
          :key="notizia.id"
          @click="vaiAlDettaglio(notizia)"
        >
          <div class="riga-img">
            <img :src="notizia.img" v-if="notizia.img" alt="img" />
            <div class="img-placeholder" v-else>📰</div>
          </div>

          <div class="riga-body">
            <div class="riga-top">
              <span class="riga-cat">{{ notizia.cate }}</span>
              <span class="riga-origine">{{ notizia.origine }}</span>
            </div>

            <div class="riga-titolo">{{ notizia.tit }}</div>

            <div class="riga-data">
              📅 {{ notizia.data }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="stato-vuoto" v-else-if="cercatouna">
      Nessun risultato per "{{ parola }}"
    </div>

    <div class="attribuzione">
      Powered by <a href="https://freenewsapi.io">FreeNewsApi</a>
    </div>

  </div>
</template>

<script>
import { cercaNotizie } from '../services/notizie.js'

export default {
  name: 'RicercaView',

  data() {
    return {
      parola: '',
      catesel: '',
      risultati: [],
      staCaricando: false,
      cercatouna: false
    }
  },

  methods: {
    async cercaNotizie() {

      if (!this.parola.trim() && !this.catesel) return

      this.staCaricando = true
      this.cercatouna = true

      this.risultati = await cercaNotizie({
        parola: this.parola,
        cate: this.catesel
      })

      this.staCaricando = false
    },

    vaiAlDettaglio(notizia) {
      sessionStorage.setItem('notizia-corrente', JSON.stringify(notizia))
      this.$router.push(`/dettaglio/${notizia.id}`)
    }
  }
}
</script>

<style scoped>
.ricerca {
  padding: 24px 20px 60px;
  max-width: 900px;
  margin: 0 auto;
}

.barra-ricerca {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.input-ricerca {
  flex: 1;
  padding: 12px 16px;
  background: #1e293b;
  border: 0.5px solid #334155;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  outline: none;
}

.input-ricerca:focus {
  border-color: #38bdf8;
}

.btn-cerca {
  padding: 12px 20px;
  background: #38bdf8;
  color: #0f172a;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
}

.filtri {
  display: flex;
  gap: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filtro-gruppo {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filtro-label {
  font-size: 11px;
  color: #64748b;
}

.filtro-select {
  background: #1e293b;
  border: 0.5px solid #334155;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 13px;
  padding: 8px 12px;
  outline: none;
}

.risultati-header {
  font-size: 13px;
  color: #64748b;
  margin-bottom: 16px;
}

.risultati-header span {
  color: #38bdf8;
  font-weight: 600;
}

.lista-risultati {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 40px;
}

.riga-risultato {
  background: #1e293b;
  border-radius: 10px;
  border: 0.5px solid #334155;
  display: flex;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.riga-risultato:hover {
  border-color: #38bdf8;
}

.riga-img {
  width: 80px;
  height: 65px;
  background: #334155;
  border-radius: 8px;
  flex-shrink: 0;
  overflow: hidden;
}

.riga-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.riga-body {
  flex: 1;
}

.riga-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.riga-cat {
  font-size: 10px;
  background: #1e3a5f;
  color: #38bdf8;
  padding: 2px 8px;
  border-radius: 20px;
  font-weight: 500;
  text-transform: capitalize;
}

.riga-origine {
  font-size: 11px;
  color: #64748b;
}

.riga-titolo {
  font-size: 13px;
  color: #e2e8f0;
  line-height: 1.4;
  margin-bottom: 6px;
}

.riga-data {
  font-size: 11px;
  color: #475569;
}

.stato-caricamento,
.stato-vuoto {
  text-align: center;
  padding: 60px;
  color: #64748b;
}

.attribuzione {
  text-align: center;
  font-size: 12px;
  color: #475569;
}

.attribuzione a {
  color: #38bdf8;
}
</style>
```

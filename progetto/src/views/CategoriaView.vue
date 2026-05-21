<template>
  <div class="categoria">

    <div class="cat-header">
      <div class="cat-icona">{{ icone[$route.params.nome] || '📰' }}</div>
      <div>
        <h2 class="cat-titolo">{{ $route.params.nome }}</h2>
        <p class="cat-sub">Le ultime notizie su {{ $route.params.nome }}</p>
      </div>
    </div>

    <div class="stato-caricamento" v-if="staCaricando">
      Caricamento notizie...
    </div>

    <div class="lista-notizie" v-else-if="notizie.length">
      <div
        class="riga-notizia"
        v-for="notizia in notizie"
        :key="notizia.id"
        @click="vaiAlDettaglio(notizia)"
      >
        <div class="riga-img">
          <img :src="notizia.img" v-if="notizia.img" alt="img" />
          <div class="img-placeholder" v-else>📰</div>
        </div>
        <div class="riga-body">
          <div class="riga-origine">{{ notizia.origine }}</div>
          <div class="riga-titolo">{{ notizia.tit }}</div>
          <div class="riga-desc">{{ notizia.desc }}</div>
          <div class="riga-meta">
            <span>🕐 {{ notizia.data }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="stato-vuoto" v-else>
      Nessuna notizia trovata per questa categoria.
    </div>

    <div class="attribuzione">
      Powered by <a href="https://freenewsapi.io">FreeNewsApi</a>
    </div>

  </div>
</template>

<script>
import { caricaCategoria } from '../services/notizie.js'

export default {
  name: 'CategoriaView',
  data() {
    return {
      notizie: [],
      staCaricando: false,
      icone: {
        cronaca: '📍', sport: '⚽', tecnologia: '💻',
        economia: '📈', politica: '🏛️', salute: '❤️'
      }
    }
  },
  async created() {
    await this.carica()
  },
  methods: {
    async carica() {
      this.staCaricando = true
      this.notizie = await caricaCategoria(this.$route.params.nome)
      this.staCaricando = false
    },
    vaiAlDettaglio(notizia) {
      sessionStorage.setItem('notizia-corrente', JSON.stringify(notizia))
      this.$router.push(`/dettaglio/${notizia.id}`)
    }
  },
  watch: {
    '$route.params.nome'() {
      this.carica()
    }
  }
}
</script>

<style scoped>
.categoria {
  padding: 24px 20px 60px;
  max-width: 900px;
  margin: 0 auto;
}

.cat-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 0.5px solid #1e293b;
}

.cat-icona {
  font-size: 36px;
  width: 60px;
  height: 60px;
  background: #1e293b;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cat-titolo {
  font-size: 22px;
  color: white;
  text-transform: capitalize;
  margin-bottom: 4px;
}

.cat-sub {
  font-size: 13px;
  color: #64748b;
  text-transform: capitalize;
}

.lista-notizie {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
}

.riga-notizia {
  background: #1e293b;
  border-radius: 10px;
  border: 0.5px solid #334155;
  display: flex;
  gap: 14px;
  padding: 14px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.riga-notizia:hover {
  border-color: #38bdf8;
}

.riga-img {
  width: 90px;
  height: 75px;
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
  font-size: 24px;
}

.riga-body {
  flex: 1;
}

.riga-origine {
  font-size: 11px;
  color: #38bdf8;
  font-weight: 600;
  margin-bottom: 4px;
}

.riga-titolo {
  font-size: 14px;
  color: #e2e8f0;
  line-height: 1.4;
  margin-bottom: 6px;
}

.riga-desc {
  font-size: 12px;
  color: #64748b;
  line-height: 1.4;
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.riga-meta {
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

.attribuzione a { color: #38bdf8; }
</style>
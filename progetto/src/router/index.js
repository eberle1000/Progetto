import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView      from '../views/HomeView.vue'
import CategoriaView from '../views/CategoriaView.vue'
import RicercaView   from '../views/RicercaView.vue'
import DettaglioView from '../views/DettaglioView.vue'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'home', component: HomeView },
  { path: '/categoria/:nome', name: 'categoria', component: CategoriaView },
  { path: '/ricerca', name: 'ricerca', component: RicercaView },
  { path: '/dettaglio/:id', name: 'dettaglio', component: DettaglioView }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
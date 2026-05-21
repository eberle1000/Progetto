<template>
  <v-app theme="dark">

    <v-app-bar color="#020617" elevation="1">

      <v-app-bar-title>
        <span style="font-weight: bold; color: white;">📰 News</span>
        <span style="color: #38bdf8; font-weight: bold;">Italia</span>
      </v-app-bar-title>

      <div class="nav-tabs">
        <router-link to="/home" class="nav-tab">🏠 Home</router-link>
        <router-link to="/categoria/cronaca" class="nav-tab">📍 Cronaca</router-link>
        <router-link to="/categoria/sport" class="nav-tab">⚽ Sport</router-link>
        <router-link to="/categoria/tecnologia" class="nav-tab">💻 Tecnologia</router-link>
        <router-link to="/categoria/economia" class="nav-tab">📈 Economia</router-link>
        <router-link to="/categoria/politica" class="nav-tab">🏛️ Politica</router-link>
        <router-link to="/categoria/salute" class="nav-tab">❤️ Salute</router-link>
      </div>

      <template v-slot:append>
        <router-link to="/ricerca" style="text-decoration:none">
          <v-btn icon="mdi-magnify" variant="text" color="white"></v-btn>
        </router-link>
      </template>

    </v-app-bar>

    <v-main style="background: #0f172a; min-height: 100vh;">
      <router-view />
    </v-main>

  </v-app>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  box-sizing: border-box;
}

.nav-tabs {
  display: flex;
  overflow-x: auto;
  height: 64px;
  align-items: center;
}

.nav-tab {
  padding: 0 14px;
  height: 64px;
  display: flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
  transition: color 0.2s;
}

.nav-tab:hover {
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255,255,255,0.05);
}

.nav-tab.router-link-active {
  color: #38bdf8;
  border-bottom: 2px solid #38bdf8;
}
</style>
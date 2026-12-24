<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navItems,site } from '../data/site'
import { useLocale } from '../composables/useLocale'
const route=useRoute(), mobileOpen=ref(false), isDark=ref(false)
const {locale,t,toggleLocale,restoreLocale}=useLocale()
onMounted(()=>{isDark.value=document.documentElement.classList.contains('dark');restoreLocale()})
watch(()=>route.path,()=>mobileOpen.value=false)
function theme(){isDark.value=!isDark.value;document.documentElement.classList.toggle('dark',isDark.value);try{localStorage.setItem('site-theme',isDark.value?'dark':'light')}catch{}}
function active(path:string){return path==='/'?route.path==='/':route.path===path||route.path.startsWith(path+'/')}
</script>
<template><a class="skip" href="#main">Skip to content</a><header><div class="nav-inner"><RouterLink to="/" class="brand" :aria-label="site.name"><span>{{site.name}}</span></RouterLink><button class="burger" :aria-expanded="mobileOpen" aria-controls="navigation" aria-label="Menu" @click="mobileOpen=!mobileOpen">☰</button><nav id="navigation" :class="{open:mobileOpen}" @keydown.esc="mobileOpen=false"><template v-for="item in navItems.filter(n=>n.enabled)" :key="item.id"><a v-if="item.external" :href="item.path" target="_blank" rel="noopener">{{t(item.label)}}</a><RouterLink v-else :to="item.path" :class="{active:active(item.path)}">{{t(item.label)}}</RouterLink></template><button @click="toggleLocale" aria-label="Toggle language">{{locale==='en'?'中文':'EN'}}</button><button @click="theme" aria-label="Toggle theme">{{isDark?'☀':'☾'}}</button></nav></div></header></template>
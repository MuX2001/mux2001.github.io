<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import { useRoute } from 'vue-router'
import './academic.css'
const route = useRoute()
const academicPaths = ['/', '/publications', '/projects', '/cv']
</script>
<template><NavBar/><main id="main" :class="{ 'academic-page': academicPaths.includes(route.path.replace(/\/$/, '') || '/') }"><RouterView/></main><footer>© Mu Xie <span>Robotics · Robot learning · Control</span></footer></template>

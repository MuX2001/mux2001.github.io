import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import './style.css'
import { isDisabledPath } from './data/site'
import Home from './pages/index.vue'
import Publications from './pages/publications.vue'
import Projects from './pages/projects.vue'
import Repositories from './pages/repositories.vue'
import CV from './pages/cv.vue'
import Blog from './pages/blog/index.vue'
import Article from './pages/blog/article.vue'
import Activities from './pages/activities.vue'
import Story from './pages/story.vue'
import NotFound from './pages/404.vue'
import { posts } from './data/blog'
const routes = [
 {path:'/',component:Home},{path:'/story',component:Story},{path:'/publications',component:Publications},
 {path:'/projects',component:Projects},{path:'/repositories',component:Repositories},
 {path:'/cv',component:CV},{path:'/blog',component:Blog},
 ...posts.map(post=>({path:'/blog/'+post.slug,component:Article,props:{post}})),
 {path:'/talks',component:Activities},{path:'/teaching',component:Activities},
 {path:'/404',component:NotFound},{path:'/:pathMatch(.*)*',component:NotFound},
]
export const createApp = ViteSSG(App, {
 routes,
 async scrollBehavior(to, _from, savedPosition) {
  if (savedPosition) return savedPosition
  if (to.hash) {
   // Wait for Vue to mount over the static page before measuring the anchor.
   await new Promise(resolve => requestAnimationFrame(resolve))
   const target = document.getElementById(to.hash.slice(1))
   if (target) return { el: target, top: parseFloat(getComputedStyle(target).scrollMarginTop) || 0 }
  }
  return { top: 0 }
 },
},({router})=>{
 router.beforeEach(to=>isDisabledPath(to.path)?'/404':undefined)
})

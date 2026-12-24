<script setup lang="ts">
import {ref,computed} from 'vue'
import {posts} from '../../data/blog'
import {useLocale} from '../../composables/useLocale'
const {t}=useLocale(),language=ref('')
const filtered=computed(()=>posts.filter(p=>!language.value||p.language===language.value))
</script><template><h1>{{t({en:'Notes',zh:'随笔'})}}</h1><p class="lead">{{t({en:'Thinking out loud, in two languages.',zh:'用两种语言记录思考。'})}}</p><div class="filters"><button v-for="l in [{id:'',label:'All'},{id:'en',label:'EN'},{id:'zh',label:'中文'}]" :key="l.id" :aria-pressed="language===l.id" @click="language=l.id">{{l.label}}</button></div><article v-for="p in filtered" :key="p.slug" class="timeline"><time>{{p.date}} · {{p.language.toUpperCase()}}</time><h2><RouterLink :to="'/blog/'+p.slug">{{p.title}}</RouterLink></h2></article><p v-if="!filtered.length" class="empty">{{t({en:'No notes published yet.',zh:'暂无已发布的随笔。'})}}</p></template>
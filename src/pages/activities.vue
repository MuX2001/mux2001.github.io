<script setup lang="ts">
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {talks,teaching} from '../data/talks'
import {useLocale} from '../composables/useLocale'
const route=useRoute(),{t}=useLocale()
const isTalks=computed(()=>route.path==='/talks')
</script><template><h1>{{t(isTalks?{en:'Talks',zh:'报告'}:{en:'Teaching',zh:'教学'})}}</h1><article v-for="item in (isTalks?talks:teaching)" :key="item.date+t(item.title)" class="timeline"><time>{{item.date}}</time><h2>{{t(item.title)}}</h2><p>{{t(item.detail)}}</p><a v-if="item.url" :href="item.url">{{t({en:'Materials ↗',zh:'相关材料 ↗'})}}</a></article><p v-if="!(isTalks?talks:teaching).length" class="empty">{{t({en:'Updates coming soon.',zh:'内容即将更新。'})}}</p></template>
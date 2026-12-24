<script setup lang="ts">
import {repositories} from '../data/projects'
import {site} from '../data/site'
import {useLocale} from '../composables/useLocale'
const {t}=useLocale()
</script><template><h1>{{t({en:'Repositories',zh:'开源'})}}</h1><p class="lead">{{t({en:'Open-source code and tools.',zh:'开源代码与工具。'})}}</p><div class="grid"><article v-for="r in repositories" :key="r.url" class="card"><h3><a :href="r.url">{{r.name}} ↗</a></h3><p>{{r.description}}</p><small>{{r.language}} <span v-if="r.stars!==undefined"> · ★ {{r.stars}}</span></small></article></div><p v-if="!repositories.length" class="empty"><a :href="site.github" target="_blank" rel="noopener">{{t({en:'Browse repositories on GitHub ↗',zh:'在 GitHub 浏览仓库 ↗'})}}</a></p></template>
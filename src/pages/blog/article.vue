<script setup lang="ts">
import {computed} from 'vue'
import MarkdownIt from 'markdown-it'
import type {Post} from '../../data/blog'
const props=defineProps<{post:Post}>()
const markdown=new MarkdownIt({html:false,linkify:true})
const html=computed(()=>markdown.render(props.post.body))
</script><template><article :lang="post.language"><RouterLink to="/blog">← Blog</RouterLink><h1>{{post.title}}</h1><time>{{post.date}}</time><div class="prose" v-html="html"/></article></template>
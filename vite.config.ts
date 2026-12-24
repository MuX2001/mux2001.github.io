import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { navItems, isDisabledPath } from './src/data/site'
export default defineConfig({
 plugins: [vue()],
 ssgOptions: {
  script: 'async', formatting: 'minify', dirStyle: 'nested',
  includedRoutes: (paths) => paths.filter(path => !path.includes(':') && !isDisabledPath(path, navItems)),
 },
})
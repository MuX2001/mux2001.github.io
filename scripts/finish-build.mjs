import { copyFile, access, rm } from 'node:fs/promises'
try {
 await access('dist/404/index.html')
 await copyFile('dist/404/index.html', 'dist/404.html')
 await rm('dist/404', { recursive:true })
} catch (error) {
 if (error.code !== 'ENOENT') throw error
 await access('dist/404.html')
}

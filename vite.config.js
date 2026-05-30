import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function copyHtaccess(mode) {
  return {
    name: 'copy-htaccess',
    closeBundle() {
      const source =
        mode === 'landingpage' ? '.htaccess.landingpage' : '.htaccess'
      copyFileSync(resolve('public', source), resolve('dist', '.htaccess'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss(), copyHtaccess(mode)],
  }
})

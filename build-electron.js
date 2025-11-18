const { build } = require('vite')
const path = require('path')

async function buildElectron() {
  await build({
    configFile: path.resolve(__dirname, 'vite.config.electron.ts'),
  })
}

buildElectron().catch(console.error)

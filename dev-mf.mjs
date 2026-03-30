import { spawn } from 'child_process'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { watch } from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))

const auth      = resolve(__dirname, 'auth')
const shell     = resolve(__dirname, 'shell')
const home      = resolve(__dirname, 'home')
const analytics = resolve(__dirname, 'analytics')
const patients  = resolve(__dirname, 'patients')

function run(cmd, cwd, label) {
  const p = spawn(cmd, { cwd, shell: true, stdio: 'pipe' })
  p.stdout.on('data', d => process.stdout.write(`[${label}] ${d}`))
  p.stderr.on('data', d => process.stderr.write(`[${label}] ${d}`))
  return p
}

async function build(cwd, name) {
  return new Promise((res, rej) => {
    console.log(`Building ${name}...`)
    const p = spawn('npx vite build', { cwd, shell: true, stdio: 'inherit' })
    p.on('exit', code => code === 0 ? res() : rej(new Error(`${name} failed`)))
  })
}

// Initial build — auth + shell first, remotes depend on them
await build(auth,      'auth')
await build(shell,     'shell')
await build(home,      'home')
await build(analytics, 'analytics')
await build(patients,  'patients')

console.log('\nStarting previews...')

run('npx vite preview', auth,      'auth')
run('npx vite preview', shell,     'shell')
run('npx vite preview', home,      'home')
run('npx vite preview', analytics, 'analytics')
run('npx vite preview', patients,  'patients')

// Watch and rebuild
let rebuilding = false
let debounce = null

function watchAndRebuild(srcPath, appPath, appName) {
  watch(srcPath, { recursive: true }, async (_, filename) => {
    if (!filename?.match(/\.(tsx?|jsx?|css|scss)$/)) return
    if (rebuilding) return

    clearTimeout(debounce)
    debounce = setTimeout(async () => {
      rebuilding = true
      console.log(`\n[${appName}] ${filename} changed — rebuilding...`)
      await build(appPath, appName).catch(console.error)

      // auth changed → rebuild everything that depends on it
      if (appName === 'auth') {
        await build(shell,     'shell').catch(console.error)
        await build(home,      'home').catch(console.error)
        await build(analytics, 'analytics').catch(console.error)
        await build(patients,  'patients').catch(console.error)
      }

      // shell changed → rebuild all remotes that consume shell
      if (appName === 'shell') {
        await build(home,      'home').catch(console.error)
        await build(analytics, 'analytics').catch(console.error)
        await build(patients,  'patients').catch(console.error)
      }

      rebuilding = false
      console.log(`[done] Refresh your browser`)
    }, 500)
  })
}

watchAndRebuild(resolve(auth,      'src'), auth,      'auth')
watchAndRebuild(resolve(shell,     'src'), shell,     'shell')
watchAndRebuild(resolve(home,      'src'), home,      'home')
watchAndRebuild(resolve(analytics, 'src'), analytics, 'analytics')
watchAndRebuild(resolve(patients,  'src'), patients,  'patients')

console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Shell     → http://localhost:3000
  Auth      → http://localhost:3001
  Home      → http://localhost:3002
  Analytics → http://localhost:3003
  Patients  → http://localhost:3004

  Watching for changes...
  (refresh browser after rebuild)
  Ctrl+C to stop
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`)

process.on('SIGINT', () => process.exit(0))
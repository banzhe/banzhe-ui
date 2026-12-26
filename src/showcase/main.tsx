import '@fontsource-variable/inter'
import '@/styles/showcase.css'
import { render } from '@solidjs/web'
import { App } from '@/showcase/App'

const root = document.getElementById('root')
if (root) {
  render(() => <App />, root)
}

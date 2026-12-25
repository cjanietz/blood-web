import {run} from './runtime.mjs'

const $ = id => document.getElementById(id)
const source = $('query')
const button = $('run')
const examples = {
  greeting: source.value,
  aliases: '{\n  a: greet(name: "Éva")\n  b: greet(name: "<Jo>")\n}',
  field: '{ missing }',
  syntax: '{ greet(name: "Ada")'
}

let module
function execute() {
  $('status').textContent = ''
  $('syntax').textContent = $('json').textContent = $('html').textContent = '—'
  try {
    const view = run(module, source.value)
    $('syntax').textContent = view.syntax
    if (view.response) {
      const result = JSON.parse(view.response)
      $('json').textContent = JSON.stringify(result, null, 2)
      $('html').textContent = view.html || 'No HTML produced'
      $('status').textContent = result.errors ? 'GraphQL error' : 'Complete'
    } else {
      $('status').textContent = 'Parse error'
    }
  } catch (error) {
    $('status').textContent = error instanceof WebAssembly.RuntimeError ?
      'Query failed. Try a shorter example.' : error.message
  }
}

button.addEventListener('click', execute)
source.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && module) {
    event.preventDefault()
    execute()
  }
})
source.addEventListener('input', () => {
  if (module) $('status').textContent = 'Edited · run again'
  $('example').value = ''
})
$('example').addEventListener('change', event => {
  source.value = examples[event.target.value]
  execute()
})
function openExample() {
  const key = location.hash.slice(1)
  if (Object.hasOwn(examples, key)) {
    $('example').value = key
    source.value = examples[key]
  }
  execute()
}

try {
  const response = await fetch('./blood.wasm')
  if (!response.ok) throw Error()
  module = await WebAssembly.compile(await response.arrayBuffer())
  button.disabled = $('example').disabled = false
  window.addEventListener('hashchange', openExample)
  openExample()
} catch {
  $('status').textContent = 'WebAssembly unavailable. See the source on GitHub.'
}

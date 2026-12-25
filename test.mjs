import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {run} from './docs/runtime.mjs'

const module = new WebAssembly.Module(readFileSync('docs/blood.wasm'))
assert.deepEqual(WebAssembly.Module.imports(module), [])
const query = source => run(module, source)
const hello = query('{ greet(name: "Ada & Lin") }')
assert.equal(hello.syntax, 'Document · 1 definition')
assert.deepEqual(JSON.parse(hello.response), {data: {greet: 'Hello, Ada & Lin!'}})
assert.equal(hello.html, '<h1>Hello, Ada &amp; Lin!</h1>')
assert.equal(query('{ a:greet(name: "Éva") b:greet(name: "<Jo>") }').html,
  '<h1>Hello, Éva!</h1><h1>Hello, &lt;Jo&gt;!</h1>')
assert.match(query('{').syntax, /^1:2/)
assert.equal(query('').response, '')
const error = query('{ missing }')
assert.match(JSON.parse(error.response).errors[0].message, /Unknown field/)
assert.equal(error.html, '')
assert.equal(query('{ greet }').html, '')
assert.throws(() => query('é'.repeat(513)), /1,024/)
console.log('WebAssembly checks passed')

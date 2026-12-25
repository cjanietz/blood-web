// Use a fresh instance per query. All data stays in the caller's WebAssembly memory.
export function run(module, query) {
  const bytes = new TextEncoder().encode(query)
  if (bytes.length > 1024) throw Error('Use at most 1,024 UTF-8 bytes.')
  const wasm = new WebAssembly.Instance(module).exports
  wasm.__wasm_call_ctors?.()
  const capacity = 65536
  const input = wasm.blood_alloc(Math.max(bytes.length, 1), 16)
  const output = wasm.blood_alloc(capacity, 16)
  if (!input || !output) throw Error('Could not allocate memory.')
  new Uint8Array(wasm.memory.buffer, input, bytes.length).set(bytes)
  const length = Number(wasm.run_query(input, bytes.length, output, capacity))
  if (!length || length > capacity) throw Error('Try a smaller query.')
  const result = new Uint8Array(wasm.memory.buffer, output, length)
  return JSON.parse(new TextDecoder().decode(result))
}

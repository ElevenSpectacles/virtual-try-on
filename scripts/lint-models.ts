#!/usr/bin/env -S npx tsx
import { statSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { createGltfIO, listGlbs } from './lib/gltf-io'
import { countErrors, formatFinding, lintModel } from './lib/model-lint'

async function main() {
  const { values } = parseArgs({ options: { input: { type: 'string' } } })
  if (!values.input) {
    console.error('Usage: lint-models --input <dir>')
    process.exit(1)
  }
  const io = await createGltfIO()
  let errors = 0
  for (const file of listGlbs(values.input).sort()) {
    const path = join(values.input, file)
    const findings = lintModel(await io.read(path), { fileSize: statSync(path).size })
    errors += countErrors(findings)
    console.log(`${file}: ${findings.length ? '' : 'ok'}`)
    for (const f of findings) console.log(formatFinding(f))
  }
  if (errors) {
    console.error(`${errors} error(s)`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

#!/usr/bin/env -S npx tsx
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { draco } from '@gltf-transform/functions'
import { createGltfIO, listGlbs } from './lib/gltf-io'

function readArgs() {
  const { values } = parseArgs({
    options: { input: { type: 'string' }, output: { type: 'string' } }
  })
  const { input, output } = values
  if (!input || !output) {
    console.error(
      'Usage: compress-models --input <dir> --output <dir>\n' +
        'Reads every .glb in --input, writes Draco-compressed copies to --output.'
    )
    process.exit(1)
  }
  return { input, output }
}

async function main() {
  const { input, output } = readArgs()

  const io = await createGltfIO({ encoder: true })

  mkdirSync(output, { recursive: true })

  const files = listGlbs(input)
  if (files.length === 0) {
    console.warn(`No .glb files found in ${input}`)
    return
  }

  for (const file of files) {
    const document = await io.read(join(input, file))
    await document.transform(draco({ method: 'edgebreaker' }))
    await io.write(join(output, file), document)
    console.log(`compressed ${file}`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

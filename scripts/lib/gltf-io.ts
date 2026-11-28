import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
import { NodeIO, getBounds, type Document } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import draco3d from 'draco3dgltf'
import type { TryOnCalibrationFile } from '../../src/runtime/types/tryon-calibration'
import { parseCalibrationFile, type MeasuredModel } from './calibration'

export async function createGltfIO({ encoder = false }: { encoder?: boolean } = {}): Promise<NodeIO> {
  const dependencies = encoder
    ? {
        'draco3d.encoder': await draco3d.createEncoderModule(),
        'draco3d.decoder': await draco3d.createDecoderModule()
      }
    : { 'draco3d.decoder': await draco3d.createDecoderModule() }
  return new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies(dependencies)
}

export function listGlbs(dir: string): string[] {
  return readdirSync(dir).filter((file) => extname(file).toLowerCase() === '.glb')
}

export function glbName(file: string): string {
  return file.replace(/\.glb$/i, '')
}

export function measureModel(document: Document, file: string): MeasuredModel | null {
  const root = document.getRoot()
  const scene = root.getDefaultScene() ?? root.listScenes()[0]
  if (!scene) return null
  const { min, max } = getBounds(scene)
  return {
    name: glbName(file),
    bounds: {
      min: { x: min[0], y: min[1], z: min[2] },
      max: { x: max[0], y: max[1], z: max[2] }
    }
  }
}

export function readCalibration(path: string): TryOnCalibrationFile | null {
  return existsSync(path) ? parseCalibrationFile(JSON.parse(readFileSync(path, 'utf8')) as unknown) : null
}

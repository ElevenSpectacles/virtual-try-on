import type { TryOnGuideHint } from '../types/tryon-experience'

export const TRACKING_HOLD_MS = 300

export const GUIDE_TURN_BACK_YAW_RAD = (55 * Math.PI) / 180

export const GUIDE_DARK_LUMA = 0.12
export const GUIDE_DARK_HYSTERESIS = 0.03

export interface GuideInputs {
  tracking: boolean
  hasFace: boolean
  anchored: boolean
  yaw: number | null
  lastYaw: number | null
  luma: number | null
  previous: TryOnGuideHint | null
}

export function guideHintFor(inputs: GuideInputs): TryOnGuideHint | null {
  if (!inputs.tracking) return null
  const darkEdge =
    GUIDE_DARK_LUMA + (inputs.previous === 'tooDark' ? GUIDE_DARK_HYSTERESIS : 0)
  const dark = inputs.luma !== null && inputs.luma < darkEdge
  const lost = !inputs.hasFace || !inputs.anchored
  const turnYaw = lost ? inputs.lastYaw : inputs.yaw
  if (turnYaw !== null && Math.abs(turnYaw) >= GUIDE_TURN_BACK_YAW_RAD) return 'turnBack'
  if (dark) return 'tooDark'
  return lost ? 'noFace' : 'aligned'
}

export function createTrackingLossTimer(resetAfterMs: number) {
  let lostAt: number | null = null
  return {
    expired(hasFace: boolean, now: number): boolean {
      if (!hasFace) {
        lostAt ??= now
        return now - lostAt >= resetAfterMs
      }
      const expired = lostAt !== null && now - lostAt >= resetAfterMs
      lostAt = null
      return expired
    }
  }
}

export function isHeld(lastSeenAt: number | null, now: number, holdMs = TRACKING_HOLD_MS): boolean {
  return lastSeenAt !== null && now - lastSeenAt < holdMs
}

export const FRAME_FADE_MS = 150

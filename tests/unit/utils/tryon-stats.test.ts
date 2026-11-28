import { describe, expect, it } from 'vitest'
import { tryOnMedian } from '../../../src/runtime/utils/tryon-stats'
import { PD_MAX_PITCH_RAD, PD_MAX_YAW_RAD, isFrontalPose } from '../../../src/runtime/utils/tryon-measure'

describe('tryOnMedian', () => {
  it('returns the middle value of an odd count', () => {
    expect(tryOnMedian([3, 1, 2])).toBe(2)
  })

  it('averages the two middle values of an even count', () => {
    expect(tryOnMedian([4, 1, 3, 2])).toBe(2.5)
  })

  it('returns 0 for no values', () => {
    expect(tryOnMedian([])).toBe(0)
  })

  it('leaves its input unsorted', () => {
    const values = [3, 1, 2]
    tryOnMedian(values)
    expect(values).toEqual([3, 1, 2])
  })
})

describe('isFrontalPose', () => {
  it('accepts a pose at the yaw and pitch limits', () => {
    expect(isFrontalPose(PD_MAX_YAW_RAD, -PD_MAX_PITCH_RAD)).toBe(true)
  })

  it('rejects a pose past either limit', () => {
    expect(isFrontalPose(PD_MAX_YAW_RAD + 0.01, 0)).toBe(false)
    expect(isFrontalPose(0, -PD_MAX_PITCH_RAD - 0.01)).toBe(false)
  })

  it('rejects NaN angles', () => {
    expect(isFrontalPose(Number.NaN, 0)).toBe(false)
  })
})

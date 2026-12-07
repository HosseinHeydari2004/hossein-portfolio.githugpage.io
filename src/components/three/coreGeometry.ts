import type { Vector2 } from 'three'

export const turn = Math.PI * 2

export type CoreUniforms = {
  uTime: { value: number }
  uPulse: { value: number }
  uScroll: { value: number }
  uDpr: { value: number }
  uPointer: { value: Vector2 }
  uPulseOrigin: { value: Vector2 }
}

export function shellPoint(t: number, angle: number, thickness = 1): [number, number, number] {
  const corner = Math.cos(3 * t + 0.62)
  const spin = angle + t
  const bevel = 1 + 0.085 * Math.cos(6 * angle + 3 * t)
  const tube = (0.274 + 0.030 * corner) * thickness * bevel
  const radius = 1.23 + 0.213 * corner + tube * Math.cos(spin)
  const height = 0.18 * Math.sin(2 * t - 0.48) + tube * Math.sin(spin)
  return [radius * Math.cos(t), 0.92 * radius * Math.sin(t), height]
}

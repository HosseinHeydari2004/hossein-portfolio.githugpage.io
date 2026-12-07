import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, Group, MathUtils, Vector2 } from 'three'
import CoreShell from './CoreShell'
import { shellPoint, turn } from './coreGeometry'
import type { CoreUniforms } from './coreGeometry'
import type { RefObject } from 'react'

export type CoreInput = { x: number; y: number; pulse: number; pulseX: number; pulseY: number; scroll: number }

const vertexShader = `
  attribute float aSeed;
  attribute float aLayer;
  uniform float uTime, uPulse, uScroll, uDpr;
  uniform vec2 uPointer, uPulseOrigin;
  varying float vSeed, vLight, vLayer;
  void main(){
    vec3 p = position;
    float radius = length(p);
    float wave = exp(-24.0 * pow(length(p.xy - uPulseOrigin) - uPulse, 2.0)) * step(0.0, uPulse);
    float prox = exp(-4.3 * length(p.xy - uPointer));
    p *= 1.0 + wave * 0.075 + sin(uTime * 1.25 + aSeed * 6.283) * 0.016;
    p.xy += (p.xy - uPointer) * prox * 0.16;
    float release = uScroll * smoothstep(0.46, 1.0, aSeed);
    p.x -= release * (0.53 + 0.14 * sin(aSeed * 24.0));
    p.y -= release * (1.30 + aSeed * 0.68);
    p.z += release * (radius - 0.7);
    vec4 projected = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * projected;
    gl_PointSize = uDpr * (2.3 + 4.1 * pow(aSeed, 11.0) + 2.8 * wave) * (7.5 / -projected.z);
    vSeed = aSeed;
    vLayer = aLayer;
    vLight = 0.83 + p.z * 0.20 + wave * 0.66 + prox * 0.3;
  }
`
const fragmentShader = `
  varying float vSeed, vLight, vLayer;
  void main(){
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = exp(-2.6 * d * d) * (1.0 - smoothstep(0.72, 1.0, d));
    vec3 violet = vec3(0.63, 0.35, 1.0);
    vec3 cyan = vec3(0.13, 0.90, 1.0);
    vec3 color = mix(violet, cyan, smoothstep(0.12, 0.93, vLayer));
    color = mix(color, vec3(0.87, 0.98, 1.0), pow(vSeed, 10.0) * 0.86);
    gl_FragColor = vec4(color, alpha * vLight);
  }
`

function makeCore(count: number) {
  let state = 32698
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const points = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const layers = new Float32Array(count)
  const filaments: number[] = []
  const orbits: number[] = []

  for (let i = 0; i < count; i++) {
    seeds[i] = random()
    const phase = random() * turn
    const t = random() * turn
    const layer = i % 3
    const width = 0.91 + 0.35 * layer + 0.4 * random()
    const next = shellPoint(t, phase, width)
    next[2] += (layer - 1) * 0.24
    if (i % 23 === 0) {
      next[0] *= 0.46 * random()
      next[1] *= 0.46 * random()
      next[2] *= 0.64
    }
    layers[i] = 0.51 + 0.44 * Math.sin(t + 0.45) + 0.16 * Math.cos(phase)
    points.set(next, i * 3)
    if (i % 19 === 0 && i % 23 !== 0) filaments.push(...next, ...shellPoint(t + 0.086 + 0.14 * seeds[i], phase + 0.16, width))
  }
  for (let ring = 0; ring < 3; ring++) {
    const radius = 1.91 + ring * 0.18
    const orbitalPoint = (t: number) => [radius * Math.cos(t), radius * Math.sin(t) * (0.47 + ring * 0.17), 0.55 * Math.sin(t + ring)]
    for (let i = 0; i < 144; i++) {
      if ((i + ring * 9) % 70 > 56) continue
      orbits.push(...orbitalPoint(i * turn / 144), ...orbitalPoint((i + 1) * turn / 144))
    }
  }
  return { points, seeds, layers, filaments: new Float32Array(filaments), orbits: new Float32Array(orbits) }
}

function Core({ input, lite, onReady }: { input: RefObject<CoreInput>; lite: boolean; onReady: () => void }) {
  const shape = useMemo(() => makeCore(lite ? 2400 : 6400), [lite])
  const group = useRef<Group>(null)
  const uniforms = useMemo<CoreUniforms>(() => ({
    uTime: { value: 0 }, uPulse: { value: -1 }, uScroll: { value: 0 },
    uDpr: { value: 1 }, uPointer: { value: new Vector2(8, 8) }, uPulseOrigin: { value: new Vector2() },
  }), [])
  const ready = useRef(false)
  const time = useRef(0)

  useFrame(({ gl, camera }, delta) => {
    if (!group.current) return
    const state = input.current
    const dt = Math.min(delta, 0.05)
    time.current += dt
    uniforms.uTime.value = time.current
    const pulseAge = (performance.now() - state.pulse) / 1000
    uniforms.uPulse.value = pulseAge < 1.35 ? pulseAge * 3.5 : -1
    uniforms.uScroll.value = MathUtils.damp(uniforms.uScroll.value, state.scroll, 5, dt)
    uniforms.uDpr.value = gl.getPixelRatio()
    uniforms.uPointer.value.set(state.x * 2.1, state.y * 2.1)
    uniforms.uPulseOrigin.value.set(state.pulseX * 1.9, state.pulseY * 1.9)
    const scroll = uniforms.uScroll.value
    camera.position.z = 7.5 - scroll * 0.53
    group.current.position.y = -0.21 * scroll
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.24 + (Math.abs(state.y) <= 1 ? state.y * 0.22 : 0), 3.5, dt)
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, Math.sin(time.current * 0.29) * 0.22 + (Math.abs(state.x) <= 1 ? state.x * 0.31 : 0) + scroll * 1.55, 3.5, dt)
    group.current.rotation.z = -0.41 + Math.sin(time.current * 0.33) * 0.13 + scroll * 0.48
    if (!ready.current) {
      ready.current = true
      onReady()
    }
  })

  return (
    <group ref={group} rotation={[0.24, 0, -0.41]}>
      <CoreShell lite={lite} uniforms={uniforms} />
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shape.points, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[shape.seeds, 1]} />
          <bufferAttribute attach="attributes-aLayer" args={[shape.layers, 1]} />
        </bufferGeometry>
        <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} blending={AdditiveBlending} transparent depthWrite={false} />
      </points>
      <Lines coordinates={shape.filaments} color="#608afc" opacity={0.22} />
      <Lines coordinates={shape.orbits} color="#4c91bb" opacity={0.34} />
    </group>
  )
}

function Lines({ coordinates, color, opacity }: { coordinates: Float32Array; color: string; opacity: number }) {
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[coordinates, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} opacity={opacity} transparent depthWrite={false} blending={AdditiveBlending} />
    </lineSegments>
  )
}

export default function NeuralScene({ input, paused, onReady }: { input: RefObject<CoreInput>; paused: boolean; onReady: () => void }) {
  const lite = (navigator.hardwareConcurrency || 4) <= 4 || innerWidth < 1000
  return (
    <Canvas camera={{ position: [0, 0, 7.5], fov: 40 }} dpr={[1, lite ? 1.25 : 1.6]} frameloop={paused ? 'never' : 'always'} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <Core input={input} lite={lite} onReady={onReady} />
    </Canvas>
  )
}

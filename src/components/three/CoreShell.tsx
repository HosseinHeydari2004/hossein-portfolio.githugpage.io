import { useMemo } from 'react'
import { Vector3 } from 'three'
import { shellPoint, turn } from './coreGeometry'
import type { CoreUniforms } from './coreGeometry'

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal, vView, vPosition;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);
    vView = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`

const fragmentShader = `
  uniform float uPulse;
  uniform vec2 uPulseOrigin;
  varying vec2 vUv;
  varying vec3 vNormal, vView, vPosition;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    vec3 key = normalize(vec3(0.7, 0.6, 0.86));
    vec3 fill = normalize(vec3(-0.9, -0.34, 0.36));
    vec3 cyan = vec3(0.19, 0.84, 0.99);
    vec3 violet = vec3(0.53, 0.29, 0.95);
    float facing = max(dot(n, v), 0.0);
    float rim = pow(1.0 - facing, 2.4);
    float diffuse = max(dot(n, key), 0.0);
    float back = max(dot(n, fill), 0.0);
    float sheen = pow(max(dot(n, normalize(key + v)), 0.0), 52.0);
    float bounce = pow(max(dot(n, normalize(fill + v)), 0.0), 19.0);
    float groove = smoothstep(0.81, 0.99, cos(6.283185 * (vUv.y * 13.0 + vUv.x * 2.0)));
    float seam = pow(0.5 + 0.5 * cos(6.283185 * (vUv.x * 3.0 - vUv.y)), 19.0);
    float wave = exp(-30.0 * pow(length(vPosition.xy - uPulseOrigin) - uPulse, 2.0)) * step(0.0, uPulse);
    vec3 edge = mix(violet, cyan, smoothstep(-0.6, 0.7, n.x + n.y));
    vec3 color = vec3(0.037, 0.058, 0.113) * (0.82 + diffuse * 0.9);
    color += cyan * (0.24 * diffuse + 0.52 * sheen);
    color += violet * (0.17 * back + 0.20 * bounce);
    color += edge * (0.34 * rim + 0.13 * groove * (0.30 + diffuse) + 0.105 * seam);
    color *= 1.0 - 0.105 * groove;
    color += mix(edge, vec3(0.73, 0.97, 1.0), 0.58) * wave * (0.62 + 0.34 * groove);
    gl_FragColor = vec4(color, min(0.96, 0.68 + 0.23 * rim + 0.07 * diffuse + 0.16 * wave));
  }
`

function makeSurface(segments: number, sides: number) {
  const positions: number[] = []
  const normals: number[] = []
  const uv: number[] = []
  const indices: number[] = []
  const row = sides + 1

  for (let ring = 0; ring <= segments; ring++) {
    const u = ring / segments
    const t = u * turn
    for (let side = 0; side <= sides; side++) {
      const v = side / sides
      const angle = v * turn
      const point = shellPoint(t, angle)
      const tangent = new Vector3(...shellPoint(t + 0.004, angle)).sub(new Vector3(...shellPoint(t - 0.004, angle)))
      const across = new Vector3(...shellPoint(t, angle + 0.004)).sub(new Vector3(...shellPoint(t, angle - 0.004)))
      const normal = tangent.cross(across).normalize()
      positions.push(...point)
      normals.push(normal.x, normal.y, normal.z)
      uv.push(u, v)
      if (ring < segments && side < sides) {
        const a = ring * row + side
        const b = a + row
        indices.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uv: new Float32Array(uv),
    indices: new Uint16Array(indices),
  }
}

export default function CoreShell({ lite, uniforms }: { lite: boolean; uniforms: CoreUniforms }) {
  const surface = useMemo(() => makeSurface(lite ? 108 : 144, lite ? 28 : 36), [lite])
  return (
    <mesh renderOrder={-2}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[surface.positions, 3]} />
        <bufferAttribute attach="attributes-normal" args={[surface.normals, 3]} />
        <bufferAttribute attach="attributes-uv" args={[surface.uv, 2]} />
        <bufferAttribute attach="index" args={[surface.indices, 1]} />
      </bufferGeometry>
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent />
    </mesh>
  )
}

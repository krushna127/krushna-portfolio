'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PURPLE = new THREE.Color('#8b5cf6')
const CYAN = new THREE.Color('#22d3ee')

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius))
  }
  return points
}

function NeuralSphere() {
  const group = useRef<THREE.Group>(null)

  const { nodePositions, nodeColors, linePositions } = useMemo(() => {
    const nodes = fibonacciSphere(140, 1.6)
    const nodePositions = new Float32Array(nodes.length * 3)
    const nodeColors = new Float32Array(nodes.length * 3)
    const lines: number[] = []
    nodes.forEach((p, i) => {
      nodePositions.set([p.x, p.y, p.z], i * 3)
      const c = PURPLE.clone().lerp(CYAN, (p.y + 1.6) / 3.2)
      nodeColors.set([c.r, c.g, c.b], i * 3)
      for (let j = i + 1; j < nodes.length; j++) {
        if (p.distanceTo(nodes[j]) < 0.55) lines.push(p.x, p.y, p.z, nodes[j].x, nodes[j].y, nodes[j].z)
      }
    })
    return { nodePositions, nodeColors, linePositions: new Float32Array(lines) }
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    const { pointer } = state
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.4, 0.05)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.x * 0.25, 0.05)
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * 0.25, 0.05)
  })

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.06} vertexColors transparent opacity={0.95} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={PURPLE} transparent opacity={0.22} />
      </lineSegments>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.18} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={0.9} roughness={0.3} />
      </mesh>
    </group>
  )
}

function FloatingShape({
  position,
  color,
  geometry,
  speed,
}: {
  position: [number, number, number]
  color: THREE.Color
  geometry: 'torus' | 'octa' | 'tetra'
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    ref.current.rotation.x = t * 0.6
    ref.current.rotation.y = t * 0.8
    ref.current.position.y = position[1] + Math.sin(t) * 0.2
  })
  return (
    <mesh ref={ref} position={position}>
      {geometry === 'torus' && <torusGeometry args={[0.22, 0.07, 16, 48]} />}
      {geometry === 'octa' && <octahedronGeometry args={[0.24]} />}
      {geometry === 'tetra' && <tetrahedronGeometry args={[0.22]} />}
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.4} roughness={0.35} />
    </mesh>
  )
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(600 * 3)
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 14
    return arr
  }, [])
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.015
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.08, 0.02)
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#94a3b8" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={30} color={CYAN} />
      <pointLight position={[-3, -2, 2]} intensity={25} color={PURPLE} />
      <ParticleField />
      <NeuralSphere />
      <FloatingShape position={[2.3, 1.2, -0.5]} color={CYAN} geometry="torus" speed={0.7} />
      <FloatingShape position={[-2.2, -1.1, 0]} color={PURPLE} geometry="octa" speed={0.9} />
      <FloatingShape position={[1.9, -1.5, 0.4]} color={PURPLE} geometry="tetra" speed={0.6} />
      <FloatingShape position={[-1.9, 1.5, -0.8]} color={CYAN} geometry="tetra" speed={0.8} />
    </Canvas>
  )
}

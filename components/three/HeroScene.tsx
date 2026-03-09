'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 80
const CONNECTION_DISTANCE = 3
const MAX_LINES = 400

function CyberNetwork() {
  const pointsRef = useRef<THREE.Points>(null!)
  const linesRef = useRef<THREE.LineSegments>(null!)
  const mouse = useRef({ x: 0, y: 0 })

  const particles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const speeds: { x: number; y: number; z: number }[] = []

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spawn particles outside the center text zone for readability
      let px: number, py: number
      do {
        px = (Math.random() - 0.5) * 16
        py = (Math.random() - 0.5) * 10
      } while (Math.abs(px) < 3.5 && Math.abs(py) < 2.5)
      positions[i * 3] = px
      positions[i * 3 + 1] = py
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2

      speeds.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.006,
        z: (Math.random() - 0.5) * 0.003,
      })
    }

    return { positions, speeds }
  }, [])

  // Pre-allocate line buffers
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(MAX_LINES * 6), 3)
    )
    geometry.setAttribute(
      'color',
      new THREE.BufferAttribute(new Float32Array(MAX_LINES * 6), 3)
    )
    geometry.setDrawRange(0, 0)
    return geometry
  }, [])

  const lineMaterial = useMemo(() => {
    return new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return

    const time = state.clock.elapsedTime

    // Smooth mouse follow
    mouse.current.x += (state.pointer.x * 5 - mouse.current.x) * 0.03
    mouse.current.y += (state.pointer.y * 3 - mouse.current.y) * 0.03

    const pos = pointsRef.current.geometry.attributes.position
      .array as Float32Array

    // Animate particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      const sp = particles.speeds[i]

      pos[i3] += sp.x + Math.sin(time * 0.2 + i * 0.1) * 0.002
      pos[i3 + 1] += sp.y + Math.cos(time * 0.15 + i * 0.15) * 0.002
      pos[i3 + 2] += sp.z

      // Boundary bounce
      if (Math.abs(pos[i3]) > 8) sp.x *= -1
      if (Math.abs(pos[i3 + 1]) > 5) sp.y *= -1
      if (pos[i3 + 2] > 1 || pos[i3 + 2] < -5) sp.z *= -1

      // Center repulsion - keep particles out of the text zone
      const cx = pos[i3]
      const cy = pos[i3 + 1]
      if (Math.abs(cx) < 4 && Math.abs(cy) < 3) {
        pos[i3] += Math.sign(cx || 0.1) * 0.015
        pos[i3 + 1] += Math.sign(cy || 0.1) * 0.012
      }

      // Mouse repulsion
      const dx = pos[i3] - mouse.current.x
      const dy = pos[i3 + 1] - mouse.current.y
      const d = Math.sqrt(dx * dx + dy * dy)
      if (d < 2.5) {
        pos[i3] += dx * 0.008
        pos[i3 + 1] += dy * 0.008
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true

    // Compute connections
    const linePos = lineGeometry.attributes.position.array as Float32Array
    const lineCol = lineGeometry.attributes.color.array as Float32Array
    let count = 0

    for (let i = 0; i < PARTICLE_COUNT && count < MAX_LINES; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT && count < MAX_LINES; j++) {
        const i3 = i * 3
        const j3 = j * 3
        const ddx = pos[i3] - pos[j3]
        const ddy = pos[i3 + 1] - pos[j3 + 1]
        const ddz = pos[i3 + 2] - pos[j3 + 2]
        const dist = Math.sqrt(ddx * ddx + ddy * ddy + ddz * ddz)

        if (dist < CONNECTION_DISTANCE) {
          const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15
          const c6 = count * 6

          linePos[c6] = pos[i3]
          linePos[c6 + 1] = pos[i3 + 1]
          linePos[c6 + 2] = pos[i3 + 2]
          linePos[c6 + 3] = pos[j3]
          linePos[c6 + 4] = pos[j3 + 1]
          linePos[c6 + 5] = pos[j3 + 2]

          // Cyan-tinted connections
          lineCol[c6] = 0
          lineCol[c6 + 1] = 0.94 * alpha
          lineCol[c6 + 2] = alpha
          lineCol[c6 + 3] = 0
          lineCol[c6 + 4] = 0.94 * alpha
          lineCol[c6 + 5] = alpha

          count++
        }
      }
    }

    ;(lineGeometry.attributes.position as THREE.BufferAttribute).needsUpdate =
      true
    ;(lineGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true
    lineGeometry.setDrawRange(0, count * 2)
  })

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={particles.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={2.5}
          color="#00f0ff"
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments geometry={lineGeometry} material={lineMaterial} />
    </>
  )
}

function FloatingGrid() {
  const ref = useRef<THREE.GridHelper>(null!)

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        -4.5 + Math.sin(state.clock.elapsedTime * 0.15) * 0.2
    }
  })

  return (
    <gridHelper
      ref={ref}
      args={[40, 40, '#0a2a30', '#0a1a20']}
      position={[0, -4.5, -2]}
    />
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <CyberNetwork />
        <FloatingGrid />
      </Canvas>
    </div>
  )
}

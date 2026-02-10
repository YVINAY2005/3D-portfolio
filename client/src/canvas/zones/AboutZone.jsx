import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Box, Sphere, Torus, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

const AboutZone = ({ position }) => {
  const groupRef = useRef()
  const nodesRef = useRef()

  const nodes = useMemo(() => [
    { pos: [1.5, 1.5, 0], color: "#00ffff" },
    { pos: [-1.5, -1.5, 0], color: "#ff00ff" },
    { pos: [1.5, -1.5, 0], color: "#00ff88" },
    { pos: [-1.5, 1.5, 0], color: "#ffff00" }
  ], [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }

    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(time + i) * 0.002
      })
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Abstract Head/Brain representation */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Sphere args={[1, 32, 32]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#ff00ff"
            speed={2}
            distort={0.4}
            radius={1}
            emissive="#ff00ff"
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
      </Float>

      {/* Orbiting data rings */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Torus args={[2, 0.02, 8, 48]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} />
        </Torus>
      </Float>

      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.3}>
        <Torus args={[2.2, 0.01, 8, 48]} rotation={[0, Math.PI / 4, 0]}>
          <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.5} />
        </Torus>
      </Float>

      {/* Floating knowledge nodes */}
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <Box key={i} position={node.pos} args={[0.2, 0.2, 0.2]}>
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.5} />
          </Box>
        ))}
      </group>

      <Text
        position={[0, 3, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        THE CREATIVE MIND
      </Text>
    </group>
  )
}

export default AboutZone

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Cylinder, TorusKnot } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const ContactZone = ({ position }) => {
  const groupRef = useRef()
  const particlesRef = useRef()
  const screensRef = useRef()
  const torusRef = useRef()

  const particles = useMemo(() => {
    return Array.from({ length: 40 }, () => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6
      ],
      color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
      speed: 0.1 + Math.random() * 0.2
    }))
  }, [])

  // ScrollTrigger animations for Contact zone
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "75% top",
        end: "95% top",
        scrub: 1,
        onEnter: () => {
          // Animate torus knot pulsing
          if (torusRef.current && torusRef.current.material) {
            gsap.to(torusRef.current.material, {
              emissiveIntensity: 0.8,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        },
        onLeaveBack: () => {
          if (torusRef.current && torusRef.current.material) {
            gsap.to(torusRef.current.material, {
              emissiveIntensity: 0.4,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        }
      }
    })

    // Animate terminal screens entrance
    if (screensRef.current) {
      screensRef.current.children.forEach((child, i) => {
        tl.fromTo(child.scale,
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 1, z: 1, duration: 0.6, ease: "back.out(1.7)" },
          i * 0.1 // Stagger
        )

        // Animate opacity for all meshes within the screen group
        child.children.forEach(mesh => {
          if (mesh.material) {
            mesh.material.transparent = true
            tl.fromTo(mesh.material,
              { opacity: 0 },
              { opacity: mesh.material.opacity || 1, duration: 0.6 },
              i * 0.1
            )
          }
        })
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Procedural motion
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.004
      groupRef.current.rotation.x += 0.001
    }

    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, i) => {
        const p = particles[i]
        child.position.y += Math.sin(time * p.speed) * 0.002
      })
    }

    if (screensRef.current) {
      screensRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(time + i) * 0.005
      })
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Central terminal structure */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <Cylinder args={[0.8, 1.2, 3, 12]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.1}
            metalness={0.8}
            roughness={0.2}
          />
        </Cylinder>
      </Float>

      {/* Terminal screens */}
      <group ref={screensRef}>
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2
          const radius = 3
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius

          return (
            <group key={i} position={[x, 0, z]} rotation={[0, angle, 0]}>
              {/* Screen frame */}
              <Cylinder args={[0.3, 0.3, 0.1, 6]} position={[0, 0, 0]}>
                <meshStandardMaterial
                  color="#333333"
                  emissive="#00ffff"
                  emissiveIntensity={0.2}
                />
              </Cylinder>

              {/* Screen content */}
              <mesh position={[0, 0, 0.06]}>
                <planeGeometry args={[0.5, 0.3]} />
                <meshBasicMaterial
                  color="#00ff88"
                  transparent
                  opacity={0.8}
                />
              </mesh>
            </group>
          )
        })}
      </group>

      {/* Floating data particles */}
      <group ref={particlesRef}>
        {particles.map((p, i) => (
          <mesh key={i} position={p.position}>
            <boxGeometry args={[0.05, 0.05, 0.05]} />
            <meshBasicMaterial
              color={p.color}
              transparent
              opacity={0.7}
            />
          </mesh>
        ))}
      </group>

      {/* Communication torus knot */}
      <Float speed={0.8} rotationIntensity={0.6} floatIntensity={0.4}>
        <TorusKnot args={[1.5, 0.3, 32, 6]} position={[0, 2, 0]} ref={torusRef}>
          <meshStandardMaterial
            color="#ff00ff"
            emissive="#ff00ff"
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </TorusKnot>
      </Float>

      {/* Zone title */}
      <Float speed={0.2} rotationIntensity={0.05} floatIntensity={0.1}>
        <Text
          position={[0, -4, 0]}
          fontSize={0.6}
          color="#00ff88"
          anchorX="center"
          anchorY="middle"
        >
          CONTACT TERMINAL
        </Text>
      </Float>

      {/* Connection status indicator */}
      <Float speed={0.3} rotationIntensity={0.1} floatIntensity={0.2}>
        <Text
          position={[0, -5.5, 0]}
          fontSize={0.2}
          color="#00ff88"
          anchorX="center"
          anchorY="middle"
        >
          STATUS: ONLINE
        </Text>
      </Float>
    </group>
  )
}

export default ContactZone

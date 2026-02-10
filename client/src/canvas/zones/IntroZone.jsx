import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Sphere, Torus } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const IntroZone = ({ position }) => {
  const groupRef = useRef()
  const particlesRef = useRef()
  const textRef = useRef()

  // Generate random particles once
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, () => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4
      ],
      color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
      speed: 0.2 + Math.random() * 0.5
    }))
  }, [])

  // ScrollTrigger animations
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "15% top",
        scrub: 1,
        onEnter: () => {
          // Animate text entrance
          if (textRef.current) {
            gsap.fromTo(textRef.current.position,
              { y: -5 },
              { y: -3, duration: 1, ease: "power2.out" }
            )
          }
        }
      }
    })

    // Animate particles based on scroll
    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, i) => {
        if (child.material) {
          child.material.transparent = true
          tl.to(child.material, {
            opacity: 0.3,
            duration: 0.5,
            ease: "power2.inOut"
          }, i * 0.05) // Manual stagger
        }
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Animated floating geometry
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
      groupRef.current.rotation.x += 0.002
    }

    // Animate particles manually to save on Float component overhead
    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, i) => {
        const p = particles[i]
        child.position.y += Math.sin(time * p.speed) * 0.005
      })
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Central floating sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Sphere args={[1, 24, 24]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
      </Float>

      {/* Orbiting rings */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Torus args={[2, 0.1, 12, 48]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial
            color="#ff00ff"
            emissive="#ff00ff"
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
          />
        </Torus>
      </Float>

      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.3}>
        <Torus args={[3, 0.05, 12, 48]} rotation={[0, Math.PI / 2, 0]}>
          <meshStandardMaterial
            color="#00ff88"
            emissive="#00ff88"
            emissiveIntensity={0.2}
            transparent
            opacity={0.5}
          />
        </Torus>
      </Float>

      {/* Floating particles around the sphere */}
      <group ref={particlesRef}>
        {particles.map((p, i) => (
          <Sphere
            key={i}
            args={[0.05, 8, 8]}
            position={p.position}
          >
            <meshBasicMaterial
              color={p.color}
              transparent
              opacity={0.8}
            />
          </Sphere>
        ))}
      </group>

      {/* Welcome text */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <Text
          ref={textRef}
          position={[0, -3, 0]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          WELCOME TO MY WORLD
        </Text>
      </Float>
    </group>
  )
}

export default IntroZone

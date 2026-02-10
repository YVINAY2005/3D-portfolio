import * as THREE from 'three'
import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, Float, Text } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '../store'
import IntroZone from './zones/IntroZone'
import AboutZone from './zones/AboutZone'
import SkillsZone from './zones/SkillsZone'
import ProjectsZone from './zones/ProjectsZone'
import ContactZone from './zones/ContactZone'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const World = () => {
  const { camera, gl } = useThree()
  const worldRef = useRef()
  const { scrollProgress, currentZone, quality, isMobile, setCurrentZone } = useStore()

  // Camera animation setup
  useEffect(() => {
    if (!camera) return

    const handleResize = () => {
      const isMobileNow = window.innerWidth < 768
      useStore.getState().setMobile(isMobileNow)
      
      // Adjust camera FOV and position based on screen size
      camera.fov = isMobileNow ? 90 : 75
      camera.updateProjectionMatrix()
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    // Create camera animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress
          useStore.getState().setScrollProgress(progress)
          
          // Determine current zone based on scroll progress
          if (progress < 0.1) setCurrentZone('home')
          else if (progress < 0.3) setCurrentZone('about')
          else if (progress < 0.5) setCurrentZone('skills')
          else if (progress < 0.7) setCurrentZone('projects')
          else setCurrentZone('contact')
        }
      }
    })

    // Camera movement through zones
    tl.to(camera.position, {
      z: -5,
      duration: 1,
      ease: "none"
    })
    .to(camera.position, {
      z: -10,
      duration: 1,
      ease: "none"
    })
    .to(camera.position, {
      z: -15,
      duration: 1,
      ease: "none"
    })
    .to(camera.position, {
      z: -20,
      duration: 1,
      ease: "none"
    })
    .to(camera.position, {
      z: -25,
      duration: 1,
      ease: "none"
    })

    return () => {
      window.removeEventListener('resize', handleResize)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [camera])

  // Mouse parallax effect
  useFrame((state) => {
    if (!worldRef.current || isMobile) return

    const { mouse } = state
    const targetX = mouse.x * 0.05
    const targetY = -mouse.y * 0.05

    // Smooth rotation using lerp for better performance
    worldRef.current.rotation.y = THREE.MathUtils.lerp(worldRef.current.rotation.y, targetX, 0.05)
    worldRef.current.rotation.x = THREE.MathUtils.lerp(worldRef.current.rotation.x, targetY, 0.05)
  })

  return (
    <group ref={worldRef}>
      {/* Environment and Lighting */}
      <Environment preset="night" />
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Fog for depth */}
      <fog attach="fog" args={['#05070d', 10, 50]} />

      {/* World Zones */}
      <IntroZone position={[0, 0, 0]} />
      <AboutZone position={[0, 0, -5]} />
      <SkillsZone position={[0, 0, -10]} />
      <ProjectsZone position={[0, 0, -15]} />
      <ContactZone position={[0, 0, -20]} />

      {/* Floating particles for atmosphere */}
      {quality !== 'low' && (
        <group>
          {Array.from({ length: 50 }, (_, i) => (
            <Float key={i} speed={1} rotationIntensity={1} floatIntensity={2}>
              <mesh position={[
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 30
              ]}>
                <sphereGeometry args={[0.02, 8, 8]} />
                <meshBasicMaterial
                  color="#00ffff"
                  transparent
                  opacity={0.3}
                />
              </mesh>
            </Float>
          ))}
        </group>
      )}

      {/* Debug helpers (only in development) */}
      {process.env.NODE_ENV === 'development' && (
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxDistance={50}
          minDistance={1}
        />
      )}
    </group>
  )
}

export default World

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Box, MeshWobbleMaterial, Octahedron } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const ProjectsZone = ({ position }) => {
  const groupRef = useRef()
  const projectsRef = useRef()
  const coreRef = useRef()

  // ScrollTrigger animations for Projects zone
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "55% top",
        end: "75% top",
        scrub: 1,
        onEnter: () => {
          // Wobble the central core
          if (coreRef.current && coreRef.current.material) {
            gsap.to(coreRef.current.material, {
              factor: 0.8,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        },
        onLeaveBack: () => {
          if (coreRef.current && coreRef.current.material) {
            gsap.to(coreRef.current.material, {
              factor: 0.6,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        }
      }
    })

    // Animate project boxes entrance with stagger
    if (projectsRef.current) {
      projectsRef.current.children.forEach((child, i) => {
        tl.fromTo(child.scale,
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 1, z: 1, duration: 0.8, ease: "back.out(1.7)" },
          i * 0.1 // Stagger
        )

        tl.fromTo(child.rotation,
          { y: -Math.PI },
          { y: 0, duration: 0.8, ease: "back.out(1.7)" },
          i * 0.1
        )

        // Find mesh for opacity animation
        // Float component structure: Group -> Group -> Mesh
        const mesh = child.children[0]?.children?.find(c => c.type === 'Mesh') || 
                     child.children.find(c => c.type === 'Mesh')
                     
        if (mesh && mesh.material) {
          mesh.material.transparent = true
          tl.fromTo(mesh.material,
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            i * 0.1
          )
        }
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003
    }
  })

  const projects = useMemo(() => [
    { pos: [-3, 0, 0], color: "#00ffff", scale: 0.8 },
    { pos: [3, 0, 0], color: "#ff00ff", scale: 0.8 },
    { pos: [0, 2, -2], color: "#00ff88", scale: 1 },
    { pos: [-2, -2, 1], color: "#ffff00", scale: 0.6 },
    { pos: [2, -2, 1], color: "#ff4400", scale: 0.6 }
  ], [])

  const connectionLines = useMemo(() => {
    return projects.map(proj => {
      const pos = new THREE.Vector3(...proj.pos)
      const length = pos.length()
      const center = pos.clone().multiplyScalar(0.5)
      const quaternion = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        pos.clone().normalize()
      )
      return { length, center, quaternion, color: proj.color }
    })
  }, [projects])

  return (
    <group ref={groupRef} position={position}>
      {/* Central data core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Octahedron args={[1, 0]} ref={coreRef}>
          <MeshWobbleMaterial
            color="#00ff00"
            speed={1}
            factor={0.6}
            emissive="#00ff00"
            emissiveIntensity={0.2}
          />
        </Octahedron>
      </Float>

      {/* Floating project boxes */}
      <group ref={projectsRef}>
        {projects.map((proj, i) => (
          <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <Box position={proj.pos} args={[proj.scale, proj.scale, proj.scale]}>
              <meshStandardMaterial
                color={proj.color}
                emissive={proj.color}
                emissiveIntensity={0.5}
                transparent
                opacity={0.8}
              />
            </Box>
          </Float>
        ))}
      </group>

      {/* Data streams (lines) */}
      {connectionLines.map((line, i) => (
        <mesh 
          key={`line-${i}`} 
          position={line.center}
          quaternion={line.quaternion}
        >
          <cylinderGeometry args={[0.01, 0.01, line.length, 8]} />
          <meshBasicMaterial color={line.color} transparent opacity={0.2} />
        </mesh>
      ))}

      <Text
        position={[0, 4, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        PROJECT SHOWCASE
      </Text>
    </group>
  )
}

export default ProjectsZone

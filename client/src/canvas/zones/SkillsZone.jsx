import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Octahedron, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const SkillsZone = ({ position }) => {
  const groupRef = useRef()
  const skillsRef = useRef()
  const icosaRef = useRef()

  // ScrollTrigger animations for Skills zone
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "35% top",
        end: "55% top",
        scrub: 1,
        onEnter: () => {
          // Pulse the central icosahedron
          if (icosaRef.current && icosaRef.current.material) {
            gsap.to(icosaRef.current.material, {
              emissiveIntensity: 0.3,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        },
        onLeaveBack: () => {
          if (icosaRef.current && icosaRef.current.material) {
            gsap.to(icosaRef.current.material, {
              emissiveIntensity: 0.1,
              duration: 1,
              ease: "power2.inOut"
            })
          }
        }
      }
    })

    // Animate skill nodes entrance with stagger
    if (skillsRef.current) {
      skillsRef.current.children.forEach((child, i) => {
        tl.fromTo(child.scale,
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 1, z: 1, duration: 0.6, ease: "back.out(1.7)" },
          i * 0.05 // Stagger
        )

        // Find the mesh inside the group to animate opacity
        const mesh = child.children.find(c => c.type === 'Mesh')
        if (mesh && mesh.material) {
          mesh.material.transparent = true
          tl.fromTo(mesh.material,
            { opacity: 0 },
            { opacity: 1, duration: 0.6 },
            i * 0.05
          )
        }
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
      groupRef.current.rotation.y += 0.008
      groupRef.current.rotation.x += 0.003
    }

    if (skillsRef.current) {
      skillsRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(time + i) * 0.005
      })
    }
  })

  const skills = useMemo(() => [
    { name: 'React', color: '#61dafb', position: [-3, 2, 0] },
    { name: 'Three.js', color: '#ffffff', position: [3, 2, 0] },
    { name: 'Node.js', color: '#68a063', position: [-2, 0, 2] },
    { name: 'WebGL', color: '#990000', position: [2, 0, 2] },
    { name: 'GSAP', color: '#0ac775', position: [0, -2, 0] },
    { name: 'CSS3', color: '#1572b6', position: [-2, 0, -2] },
    { name: 'TypeScript', color: '#3178c6', position: [2, 0, -2] },
    { name: 'MongoDB', color: '#47a248', position: [0, 2, -1] }
  ], [])

  const connectionLines = useMemo(() => {
    return skills.map(skill => {
      const pos = new THREE.Vector3(...skill.position)
      const length = pos.length()
      const center = pos.clone().multiplyScalar(0.5)
      const quaternion = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        pos.clone().normalize()
      )
      return { length, center, quaternion, color: skill.color }
    })
  }, [skills])

  return (
    <group ref={groupRef} position={position}>
      {/* Central geometric field */}
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
        <Icosahedron ref={icosaRef} args={[1.5, 0]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.1}
            wireframe
            transparent
            opacity={0.3}
          />
        </Icosahedron>
      </Float>

      {/* Skill nodes */}
      <group ref={skillsRef}>
        {skills.map((skill, i) => (
          <group key={skill.name} position={skill.position}>
            {/* Skill geometry */}
            <Octahedron args={[0.2, 0]} position={[0, 0, 0]}>
              <meshStandardMaterial
                color={skill.color}
                emissive={skill.color}
                emissiveIntensity={0.3}
                metalness={0.8}
                roughness={0.2}
              />
            </Octahedron>

            {/* Skill label */}
            <Text
              position={[0, -0.8, 0]}
              fontSize={0.15}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              {skill.name}
            </Text>
          </group>
        ))}
      </group>

      {/* Connection lines to center */}
      {connectionLines.map((line, i) => (
        <mesh 
          key={`line-${i}`}
          position={line.center}
          quaternion={line.quaternion}
        >
          <cylinderGeometry args={[0.005, 0.005, line.length, 6]} />
          <meshBasicMaterial
            color={line.color}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}

      {/* Floating particles */}
      {Array.from({ length: 30 }, (_, i) => (
        <Float key={`particle-${i}`} speed={0.3} rotationIntensity={0.2} floatIntensity={0.5}>
          <mesh position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 6
          ]}>
            <sphereGeometry args={[0.03, 6, 6]} />
            <meshBasicMaterial
              color={new THREE.Color().setHSL(Math.random(), 0.8, 0.7)}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}

      {/* Zone title */}
      <Float speed={0.2} rotationIntensity={0.05} floatIntensity={0.1}>
        <Text
          position={[0, 4, 0]}
          fontSize={0.6}
          color="#00ffff"
          anchorX="center"
          anchorY="middle"
        >
          SKILLS & EXPERTISE
        </Text>
      </Float>
    </group>
  )
}

export default SkillsZone

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, DepthOfField } from '@react-three/postprocessing'
import { Lenis, useLenis } from '@studio-freight/react-lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

import World from './canvas/World'
import UI from './components/UI'
import LoadingScreen from './components/LoadingScreen'
import { useStore } from './store'

function App() {
  const { isLoaded } = useStore()

  // Initialize Lenis smooth scrolling
  useLenis()

  return (
    <div className="relative w-full h-[600vh] overflow-x-hidden">
      {/* Scroll Container Placeholder for GSAP ScrollTrigger */}
      <div className="absolute inset-0 pointer-events-none" />

      {/* Loading Screen */}
      {!isLoaded && <LoadingScreen />}

      <div className="fixed inset-0 w-full h-screen">
        {/* 3D Canvas */}
        <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 75,
          near: 0.1,
          far: 100
        }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        dpr={[1, 1.5]}
        className="absolute inset-0"
      >
        <Suspense fallback={null}>
          {/* World Scene */}
          <World />

          {/* Postprocessing Effects */}
          <EffectComposer disableNormalPass>
            <Bloom
              intensity={0.4}
              luminanceThreshold={0.9}
              luminanceSmoothing={0.9}
            />
            <Vignette
              offset={0.5}
              darkness={0.5}
            />
          </EffectComposer>

          <Preload all />
        </Suspense>
      </Canvas>
    </div>

    {/* UI Overlays */}
    <UI />

      {/* Lenis Smooth Scrolling */}
      <Lenis
        options={{
          duration: 1.4,
          easing: (t) => {
            // Custom easing for smoother feel
            return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
          },
          direction: 'vertical',
          gestureDirection: 'vertical',
          smooth: true,
          mouseMultiplier: 1.2,
          smoothTouch: true,
          touchMultiplier: 1.8,
          infinite: false,
          lerp: 0.08, // Lower for smoother interpolation
          wheelMultiplier: 0.8,
          normalizeWheel: true,
        }}
      />
    </div>
  )
}

export default App

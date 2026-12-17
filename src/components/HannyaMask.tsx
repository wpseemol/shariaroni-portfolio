import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import type { Group } from 'three'
import * as THREE from 'three'
import { ErrorBoundary } from './ErrorBoundary'

type PointerTarget = { x: number; y: number }

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    )
  } catch {
    return false
  }
}

function MaskModel({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  const group = useRef<Group>(null)
  const { scene } = useGLTF('/models/hannya-mask.glb')
  const spring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.isMesh) {
        mesh.castShadow = true
        mesh.receiveShadow = true
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((mat) => {
            const m = mat as THREE.MeshStandardMaterial
            if (m.isMeshStandardMaterial) {
              m.envMapIntensity = 1.15
              m.roughness = Math.min(m.roughness ?? 0.45, 0.55)
              m.metalness = Math.max(m.metalness ?? 0.2, 0.15)
              m.needsUpdate = true
            }
          })
        }
      }
    })
  }, [scene])

  useFrame(() => {
    if (!group.current) return
    const targetX = pointer.current.y * 0.35
    const targetY = pointer.current.x * 0.55
    spring.current.x += (targetX - spring.current.x) * 0.08
    spring.current.y += (targetY - spring.current.y) * 0.08
    group.current.rotation.x = spring.current.x
    group.current.rotation.y = spring.current.y
  })

  return (
    <group ref={group} position={[0, -0.15, 0]} scale={1.15}>
      <primitive object={scene} />
    </group>
  )
}

function MaskFallback({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    let frame = 0
    const spring = { x: 0, y: 0 }

    const tick = () => {
      spring.x += (pointer.current.x * 18 - spring.x) * 0.08
      spring.y += (pointer.current.y * 12 - spring.y) * 0.08
      if (imgRef.current) {
        imgRef.current.style.transform = `translate(-50%, -50%) translate3d(${spring.x}px, ${spring.y}px, 0) rotateY(${spring.x * 0.35}deg) rotateX(${-spring.y * 0.35}deg)`
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [pointer])

  return (
    <img
      ref={imgRef}
      className="hero__mask-fallback"
      src="/shariaroni_images/imgi_36_dc22a.png"
      alt="Oni mask"
      draggable={false}
    />
  )
}

function MaskCanvas({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 2.35], fov: 35, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.4, 2.2, 3]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-2.5, 0.4, 1.2]} intensity={0.85} color="#f13353" />
      <spotLight
        position={[0, 2.5, 2]}
        angle={0.45}
        penumbra={0.7}
        intensity={1.1}
        color="#ffe8ec"
      />
      <Suspense fallback={null}>
        <MaskModel pointer={pointer} />
        <Environment preset="city" environmentIntensity={0.45} />
      </Suspense>
    </Canvas>
  )
}

export function HannyaMask() {
  const pointer = useRef<PointerTarget>({ x: 0, y: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const [webglOk, setWebglOk] = useState(true)
  const fallback = useMemo(
    () => <MaskFallback pointer={pointer} />,
    [],
  )

  useEffect(() => {
    setWebglOk(canUseWebGL())
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      gsap.to(pointer.current, {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
        duration: 0.55,
        ease: 'power3.out',
        overwrite: true,
      })
    }

    const onLeave = () => {
      gsap.to(pointer.current, {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        overwrite: true,
      })
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="hero__mask" aria-label="Interactive 3D Oni mask">
      <div className="hero__mask-hit" ref={rootRef}>
        {webglOk ? (
          <ErrorBoundary fallback={fallback}>
            <MaskCanvas pointer={pointer} />
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </div>
    </div>
  )
}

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

/** Pointer in -1..1 relative to the mask centre, plus whether it is over the mask. */
type PointerState = PointerTarget & { hover: boolean }

const MAX_YAW = 0.62
const MAX_PITCH = 0.38

function MaskModel({ pointer }: { pointer: MutableRefObject<PointerState> }) {
  const group = useRef<Group>(null)
  const { scene } = useGLTF('/models/hannya-mask.glb')
  const motion = useRef({ yaw: 0, pitch: 0, x: 0, y: 0, scale: 1 })

  // The model is authored facing +X; turn it to face the camera and centre it.
  const offset = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const centre = box.getCenter(new THREE.Vector3())
    return [-centre.x, -centre.y, -centre.z] as const
  }, [scene])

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

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const m = motion.current
    const p = pointer.current
    const t = state.clock.elapsedTime
    // Frame-rate independent easing: heavier for rotation, lighter for drift.
    const ease = (speed: number) => 1 - Math.exp(-Math.min(delta, 0.1) * speed)

    m.yaw += (p.x * MAX_YAW - m.yaw) * ease(5)
    m.pitch += (p.y * MAX_PITCH - m.pitch) * ease(5)
    m.x += (p.x * 0.08 - m.x) * ease(3)
    m.y += (-p.y * 0.05 - m.y) * ease(3)
    m.scale += ((p.hover ? 1.05 : 1) - m.scale) * ease(6)

    // Slow idle breathing so the mask never feels frozen.
    const idleYaw = Math.sin(t * 0.6) * 0.04
    const idlePitch = Math.sin(t * 0.9) * 0.025

    g.rotation.set(m.pitch + idlePitch, m.yaw + idleYaw, -m.yaw * 0.12)
    g.position.set(m.x, -0.05 + m.y + Math.sin(t * 1.1) * 0.015, 0)
    g.scale.setScalar(1.2 * m.scale)
  })

  return (
    <group ref={group}>
      <group rotation={[0, -Math.PI / 2, 0]}>
        <primitive object={scene} position={offset} />
      </group>
    </group>
  )
}

function MaskFallback({ pointer }: { pointer: MutableRefObject<PointerState> }) {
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
      src="/images/ui/imgi_36_dc22a.png"
      alt="Oni mask"
      draggable={false}
    />
  )
}

function RimLight({ pointer }: { pointer: MutableRefObject<PointerState> }) {
  const light = useRef<THREE.DirectionalLight>(null)
  useFrame((_, delta) => {
    if (!light.current) return
    const p = pointer.current
    const target = p.hover ? 2.1 : 0.85
    light.current.intensity += (target - light.current.intensity) * (1 - Math.exp(-delta * 4))
    // The red rim swings to the side opposite the cursor, like a real light catching the edge.
    light.current.position.x += (-2.5 - p.x * 1.2 - light.current.position.x) * (1 - Math.exp(-delta * 3))
  })
  return <directionalLight ref={light} position={[-2.5, 0.4, 1.2]} intensity={0.85} color="#f13353" />
}

function MaskCanvas({
  pointer,
  active,
}: {
  pointer: MutableRefObject<PointerState>
  active: boolean
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.05, 2.35], fov: 35, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.4, 2.2, 3]} intensity={1.35} color="#ffffff" />
      <RimLight pointer={pointer} />
      <spotLight position={[0, 2.5, 2]} angle={0.45} penumbra={0.7} intensity={1.1} color="#ffe8ec" />
      <Suspense fallback={null}>
        <MaskModel pointer={pointer} />
        <Environment preset="city" environmentIntensity={0.45} />
      </Suspense>
    </Canvas>
  )
}

export function HannyaMask() {
  const pointer = useRef<PointerState>({ x: 0, y: 0, hover: false })
  const rootRef = useRef<HTMLDivElement>(null)
  const [webglOk, setWebglOk] = useState(true)
  const [active, setActive] = useState(true)
  const fallback = useMemo(() => <MaskFallback pointer={pointer} />, [])

  useEffect(() => {
    setWebglOk(canUseWebGL())
  }, [])

  // Stop rendering while the hero is off screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // The mask follows the cursor anywhere in the window, aimed from its own centre.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const onMove = (event: PointerEvent) => {
      gsap.killTweensOf(pointer.current)
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const nx = (event.clientX - cx) / (window.innerWidth / 2)
      const ny = (event.clientY - cy) / (window.innerHeight / 2)
      const inner = el.querySelector('canvas, img')?.getBoundingClientRect() ?? rect
      const hx = (event.clientX - (inner.left + inner.width / 2)) / (inner.width / 2)
      const hy = (event.clientY - (inner.top + inner.height / 2)) / (inner.height / 2)
      pointer.current.hover = hx * hx + hy * hy < 0.35
      pointer.current.x = THREE.MathUtils.clamp(nx, -1, 1)
      pointer.current.y = THREE.MathUtils.clamp(ny, -1, 1)
    }

    const onLeave = () => {
      pointer.current.hover = false
      gsap.to(pointer.current, { x: 0, y: 0, duration: 1.2, ease: 'power3.out', overwrite: true })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="hero__mask" aria-label="Interactive 3D Oni mask">
      <div className="hero__mask-hit" ref={rootRef}>
        {webglOk ? (
          <ErrorBoundary fallback={fallback}>
            <MaskCanvas pointer={pointer} active={active} />
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </div>
    </div>
  )
}

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import gsap from 'gsap'
import type { Group, Mesh } from 'three'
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

/** Stylized 3D pointer cursor — UI/UX tool metaphor */
function CursorMesh({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  const ref = useRef<Group>(null)
  const spring = useRef({ x: 0, y: 0 })

  useFrame((_, dt) => {
    if (!ref.current) return
    spring.current.x += (pointer.current.x * 1.35 - spring.current.x) * Math.min(1, dt * 10)
    spring.current.y += (pointer.current.y * 0.95 - spring.current.y) * Math.min(1, dt * 10)
    ref.current.position.x = spring.current.x
    ref.current.position.y = spring.current.y + 0.15
    ref.current.position.z = 1.15
    ref.current.rotation.z = -0.35 + spring.current.x * 0.12
    ref.current.rotation.x = spring.current.y * 0.08
  })

  return (
    <group ref={ref} scale={0.42}>
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, -0.35]}>
        <coneGeometry args={[0.22, 0.7, 3]} />
        <meshStandardMaterial color="#080807" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0.12, -0.42, 0.02]}>
        <boxGeometry args={[0.18, 0.32, 0.08]} />
        <meshStandardMaterial color="#f13353" roughness={0.4} metalness={0.15} />
      </mesh>
    </group>
  )
}

/** Floating UI artboard / layer stack — relevant to product design */
function LayerStack({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  const group = useRef<Group>(null)
  const layers = useRef<Array<Mesh | null>>([])
  const spring = useRef({ x: 0, y: 0 })

  const panels = useMemo(
    () =>
      [
        { y: -0.35, z: -0.35, s: 1.05, color: '#080807', opacity: 1 },
        { y: -0.05, z: -0.05, s: 0.92, color: '#e8e8e3', opacity: 1 },
        { y: 0.25, z: 0.25, s: 0.78, color: '#f13353', opacity: 1 },
      ] as const,
    [],
  )

  useFrame((state, dt) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    spring.current.x += (pointer.current.x * 0.45 - spring.current.x) * Math.min(1, dt * 6)
    spring.current.y += (pointer.current.y * 0.3 - spring.current.y) * Math.min(1, dt * 6)

    group.current.rotation.y = spring.current.x + Math.sin(t * 0.35) * 0.08
    group.current.rotation.x = -0.2 + spring.current.y * 0.5

    layers.current.forEach((mesh, i) => {
      if (!mesh) return
      mesh.position.y = panels[i].y + Math.sin(t * 0.8 + i * 0.9) * 0.04
      mesh.rotation.z = Math.sin(t * 0.45 + i) * 0.03
    })
  })

  return (
    <group ref={group} position={[0, 0, 0]}>
      {panels.map((p, i) => (
        <RoundedBox
          key={i}
          ref={(el) => {
            layers.current[i] = el
          }}
          args={[1.6 * p.s, 1.05 * p.s, 0.06]}
          radius={0.08}
          smoothness={4}
          position={[0, p.y, p.z]}
        >
          <meshStandardMaterial
            color={p.color}
            roughness={i === 0 ? 0.55 : 0.35}
            metalness={i === 2 ? 0.35 : 0.05}
          />
        </RoundedBox>
      ))}

      {/* Wireframe frame — layout grid feel */}
      <mesh position={[0, 0.55, 0.4]}>
        <torusGeometry args={[0.55, 0.018, 8, 48]} />
        <meshStandardMaterial color="#080807" roughness={0.4} metalness={0.25} />
      </mesh>

      {/* Accent “component” chips */}
      <RoundedBox args={[0.42, 0.14, 0.05]} radius={0.04} position={[-0.45, 0.55, 0.55]}>
        <meshStandardMaterial color="#080807" roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[0.28, 0.14, 0.05]} radius={0.04} position={[0.05, 0.55, 0.55]}>
        <meshStandardMaterial color="#f13353" roughness={0.35} metalness={0.2} />
      </RoundedBox>
    </group>
  )
}

function Scene({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[2.2, 2.5, 3]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-2, 0.5, 1.5]} intensity={0.7} color="#f13353" />
      <pointLight position={[0, 1.2, 2]} intensity={0.55} color="#ffe8ec" />
      <Suspense fallback={null}>
        <LayerStack pointer={pointer} />
        <CursorMesh pointer={pointer} />
      </Suspense>
    </>
  )
}

function CanvasScene({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 3.2], fov: 36, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <Scene pointer={pointer} />
    </Canvas>
  )
}

function CssFallback({ pointer }: { pointer: MutableRefObject<PointerTarget> }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const spring = { x: 0, y: 0 }
    const tick = () => {
      spring.x += (pointer.current.x * 28 - spring.x) * 0.08
      spring.y += (pointer.current.y * 18 - spring.y) * 0.08
      if (ref.current) {
        ref.current.style.transform = `translate3d(${spring.x}px, ${spring.y}px, 0) rotateY(${spring.x * 0.4}deg)`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [pointer])

  return (
    <div className="ui-object__fallback" ref={ref} aria-hidden>
      <span className="ui-object__fallback-layer ui-object__fallback-layer--base" />
      <span className="ui-object__fallback-layer ui-object__fallback-layer--mid" />
      <span className="ui-object__fallback-layer ui-object__fallback-layer--top" />
      <span className="ui-object__fallback-cursor" />
    </div>
  )
}

export function UiDesignObject() {
  const pointer = useRef<PointerTarget>({ x: 0, y: 0 })
  const hitRef = useRef<HTMLDivElement>(null)
  const [webglOk, setWebglOk] = useState(true)
  const fallback = useMemo(() => <CssFallback pointer={pointer} />, [])

  useEffect(() => {
    setWebglOk(canUseWebGL())
  }, [])

  useEffect(() => {
    const el = hitRef.current
    if (!el) return

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      gsap.to(pointer.current, {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(-ny, -1, 1),
        duration: 0.45,
        ease: 'power3.out',
        overwrite: true,
      })
    }

    const onLeave = () => {
      gsap.to(pointer.current, {
        x: 0,
        y: 0,
        duration: 0.85,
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
    <div className="ui-object" aria-label="Interactive UI design layers">
      <div className="ui-object__hit" ref={hitRef}>
        {webglOk ? (
          <ErrorBoundary fallback={fallback}>
            <CanvasScene pointer={pointer} />
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

const MODEL_URL = '/models/hannya-mask.glb'
const DRACO_PATH = '/draco/'

let cachedTemplatePromise: Promise<THREE.Group> | null = null

function loadMaskTemplate(): Promise<THREE.Group> {
  if (!cachedTemplatePromise) {
    cachedTemplatePromise = new Promise<THREE.Group>((resolve, reject) => {
      const dracoLoader = new DRACOLoader()
      dracoLoader.setDecoderPath(DRACO_PATH)
      dracoLoader.preload()

      const loader = new GLTFLoader()
      loader.setDRACOLoader(dracoLoader)
      loader.setMeshoptDecoder(MeshoptDecoder)

      loader.load(
        MODEL_URL,
        (gltf) => {
          dracoLoader.dispose()
          resolve(gltf.scene)
        },
        undefined,
        (err) => {
          dracoLoader.dispose()
          cachedTemplatePromise = null
          reject(err)
        },
      )
    })
  }
  return cachedTemplatePromise
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()

  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x787870)

  const softboxes: Array<[number, number, number, number, number, number]> = [
    [18, 14, 0xffffff, 0, 8, 4],
    [16, 12, 0xf2f2f6, 0, 2, 10],
    [14, 10, 0xeaeae0, 8, 1, 5],
    [14, 10, 0xdcdce2, -8, 1, 5],
    [16, 8, 0x909098, 0, -7, 4],
  ]

  const disposables: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material }> = []
  for (const [w, h, color, x, y, z] of softboxes) {
    const geo = new THREE.PlaneGeometry(w, h)
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.lookAt(0, 0, 0)
    envScene.add(mesh)
    disposables.push({ geo, mat })
  }

  const envTarget = pmrem.fromScene(envScene, 0.06)
  for (const { geo, mat } of disposables) {
    geo.dispose()
    mat.dispose()
  }
  pmrem.dispose()
  return envTarget
}

/**
 * Pure Three.js interactive 3D Hannya mask matching sakishiro.vercel.app:
 * - Local Draco + Meshopt decoding (zero external CDN requests)
 * - Procedural PMREM studio softbox reflections + NeutralToneMapping (1.22)
 * - Full-hero pointer tracking + idle breathing + touch drag / autonomous gaze
 */
export function HannyaMask() {
  const hitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = hitRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        stencil: false,
        powerPreference: 'high-performance',
      })
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true })
      } catch (err) {
        console.error('WebGLRenderer unavailable:', err)
        return
      }
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.NeutralToneMapping
    renderer.toneMappingExposure = 1.22
    renderer.setClearColor(0x080807, 0)

    const canvas = renderer.domElement
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    container.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
    camera.position.set(0, 0, 15)
    camera.lookAt(0, 0, 0)

    const envTarget = buildStudioEnvironment(renderer)
    scene.environment = envTarget.texture
    scene.environmentIntensity = 1.1

    const hemiLight = new THREE.HemisphereLight(0xf0f0ec, 0x6c6a62, 1.55)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85)
    keyLight.position.set(0, 4, 6)
    const fillLight = new THREE.DirectionalLight(0xffffff, 1.15)
    fillLight.position.set(4, 0, 5)
    scene.add(hemiLight, keyLight, fillLight)

    const pivot = new THREE.Group()
    pivot.rotation.order = 'YXZ'
    scene.add(pivot)

    const syncSize = () => {
      const w = Math.max(1, Math.round(container.clientWidth || container.getBoundingClientRect().width))
      const h = Math.max(1, Math.round(container.clientHeight || container.getBoundingClientRect().height))
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    syncSize()

    const resizeObserver = new ResizeObserver(syncSize)
    resizeObserver.observe(container)

    let disposed = false
    let modelLoaded = false
    let inView = true
    let rafId = 0
    let lastTime = performance.now()
    const startTime = lastTime

    const coarseMedia = window.matchMedia('(hover: none), (pointer: coarse)')
    let isCoarse = coarseMedia.matches
    const onCoarseChange = (e: MediaQueryListEvent) => {
      isCoarse = e.matches
    }
    coarseMedia.addEventListener('change', onCoarseChange)

    const target = { yaw: 0, pitch: 0, z: 0 }
    const current = { yaw: 0, pitch: 0, z: 0 }
    let touchDragging = false
    let lastClient: { x: number; y: number } | null = null

    const updateTargetFromClient = (clientX: number, clientY: number) => {
      const hero = document.getElementById('hero')
      const about = document.getElementById('about')
      const heroRect = (hero ?? container).getBoundingClientRect()
      const bottomEdge = about ? about.getBoundingClientRect().top : heroRect.bottom
      const stageHeight = Math.max(1, bottomEdge - heroRect.top)
      const stageWidth = Math.max(1, heroRect.width)

      const nx = THREE.MathUtils.clamp(((clientX - heroRect.left) / stageWidth) * 2 - 1, -1, 1)
      const ny = THREE.MathUtils.clamp(((clientY - heroRect.top) / stageHeight) * 2 - 1, -1, 1)

      target.yaw = nx * 0.75
      target.pitch = ny * 0.52
      target.z = -Math.abs(nx) * 0.08
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (!touchDragging) return
        updateTargetFromClient(e.clientX, e.clientY)
        return
      }
      lastClient = { x: e.clientX, y: e.clientY }
      updateTargetFromClient(e.clientX, e.clientY)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        touchDragging = true
        updateTargetFromClient(e.clientX, e.clientY)
      }
    }

    const onPointerUp = () => {
      touchDragging = false
    }

    const onPointerLeave = () => {
      lastClient = null
      target.yaw = 0
      target.pitch = 0
      target.z = 0
    }

    const onScroll = () => {
      if (lastClient && !isCoarse) {
        updateTargetFromClient(lastClient.x, lastClient.y)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    window.addEventListener('pointercancel', onPointerUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })

    const renderFrame = (now: number) => {
      rafId = 0
      if (disposed || !inView) return

      const dt = Math.min((now - lastTime) / 1000, 0.1)
      lastTime = now
      const elapsed = (now - startTime) / 1000

      if (isCoarse && !touchDragging) {
        target.yaw = Math.sin(elapsed * 0.85) * 0.34
        target.pitch = Math.sin(elapsed * 0.425 + 0.6) * 0.08
        target.z = -Math.max(0, Math.cos(elapsed * 0.85)) * 0.12
      }

      const damp = 1 - Math.exp(-8.5 * dt)
      current.yaw += (target.yaw - current.yaw) * damp
      current.pitch += (target.pitch - current.pitch) * damp
      current.z += (target.z - current.z) * damp

      const idlePosY = Math.sin(elapsed * 1.3) * 0.09 + Math.cos(elapsed * 0.65) * 0.03
      const idlePosX = Math.sin(elapsed * 0.92) * 0.05
      const idlePosZ = current.z + Math.cos(elapsed * 1.1) * 0.03
      const idleRotX = current.pitch + Math.cos(elapsed * 1.3) * 0.015
      const idleRotY = current.yaw + Math.sin(elapsed * 0.92) * 0.015
      const idleRotZ = Math.sin(elapsed * 0.75) * 0.02

      pivot.position.set(idlePosX, idlePosY, idlePosZ)
      pivot.rotation.set(idleRotX, idleRotY, idleRotZ)

      if (modelLoaded) {
        renderer.render(scene, camera)
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    const startLoop = () => {
      if (!rafId && !disposed && inView) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) startLoop()
        else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0 },
    )
    visibilityObserver.observe(document.getElementById('hero') ?? container)

    loadMaskTemplate()
      .then(async (template) => {
        if (disposed) return
        const clone = template.clone(true)
        clone.traverse((node) => {
          const mesh = node as THREE.Mesh
          if (mesh.isMesh) {
            mesh.castShadow = false
            mesh.receiveShadow = false
            mesh.frustumCulled = false
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
            for (const m of mats) {
              if (m) m.side = THREE.DoubleSide
            }
          }
        })

        const wrapper = new THREE.Group()
        clone.rotation.order = 'YXZ'
        clone.rotation.y = -Math.PI / 2
        wrapper.add(clone)

        const rawBox = new THREE.Box3().setFromObject(wrapper)
        const size = rawBox.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const scale = 5.6 / maxDim
        wrapper.scale.set(scale, scale, scale * 1.1)

        const scaledBox = new THREE.Box3().setFromObject(wrapper)
        const center = scaledBox.getCenter(new THREE.Vector3())
        wrapper.position.set(-center.x, -center.y, -center.z)

        pivot.add(wrapper)

        if (typeof renderer.compileAsync === 'function') {
          try {
            await renderer.compileAsync(scene, camera)
          } catch {
            renderer.compile(scene, camera)
          }
        } else {
          renderer.compile(scene, camera)
        }

        if (disposed) return
        modelLoaded = true
        renderer.render(scene, camera)
        startLoop()
      })
      .catch((err) => {
        console.error('Failed to load Hannya 3D mask:', err)
      })

    startLoop()

    return () => {
      disposed = true
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      coarseMedia.removeEventListener('change', onCoarseChange)
      window.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      envTarget.dispose()
      renderer.dispose()
      if (canvas.parentElement === container) {
        container.removeChild(canvas)
      }
    }
  }, [])

  return (
    <div className="hero__mask" aria-label="Interactive 3D Oni mask">
      <div className="hero__mask-hit" ref={hitRef} />
    </div>
  )
}

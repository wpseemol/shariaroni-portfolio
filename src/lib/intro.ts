/**
 * The preloader runs once per browser tab: sessionStorage survives reloads in the
 * same tab but starts empty in a new tab.
 */
const KEY = 'shariaroni:preloader-seen'

function readSeen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return true
  }
}

export const showPreloader = !readSeen()

let ready = !showPreloader
const listeners = new Set<() => void>()

export function markPreloaderSeen() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* storage unavailable: the loader simply shows again */
  }
}

/** Fires once the preloader has handed over (immediately when it is skipped). */
export function onSiteReady(callback: () => void) {
  if (ready) {
    callback()
    return () => {}
  }
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

export function setSiteReady() {
  if (ready) return
  ready = true
  listeners.forEach((callback) => callback())
  listeners.clear()
}

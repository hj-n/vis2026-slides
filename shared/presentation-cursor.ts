import { showPresenterCursor, cursorStyle } from '@slidev/client/state/storage.ts'
import { isPresenterWindow, publishPresentationState, subscribePresentationState } from './presentation-sync'
type Cursor = { page: string; x: number; y: number; shape: string; visible: boolean }
const icons = {
  default: '<path d="M3 2v25l6-7 5 11 5-3-6-10h10Z"/>',
  crosshair: '<path d="M16 3v26M3 16h26" fill="none"/>',
  text: '<path d="M10 3h12M16 3v28M10 31h12" fill="none"/>',
  pointer: '<path d="M11 16V5a3 3 0 0 1 6 0v9-3a3 3 0 0 1 5 0v4-2a3 3 0 0 1 5 1v3a3 3 0 0 1 5 1v8l-4 7H15L5 21a3 3 0 0 1 4-4l2 2Z"/>',
  move: '<path d="M16 2v30M2 16h30M11 7l5-5 5 5M11 27l5 5 5-5M7 11l-5 5 5 5M27 11l5 5-5 5" fill="none"/>',
  horizontal: '<path d="M2 16h30M9 9l-7 7 7 7M25 9l7 7-7 7" fill="none"/>',
  vertical: '<path d="M16 2v30M9 9l7-7 7 7M9 25l7 7 7-7" fill="none"/>',
}
export function installPresentationCursor(router: any) {
  const cursor = document.createElement('div')
  cursor.dataset.presentationCursor = ''
  Object.assign(cursor.style, { position: 'fixed', pointerEvents: 'none', zIndex: '10000', display: 'none', width: '26px', height: '28px' })
  document.body.append(cursor)
  const style = document.createElement('style')
  style.textContent = 'body[data-synced-presenter-cursor] #slide-container .stroke-white.dark\\:stroke-black { visibility: hidden !important; }'
  document.head.append(style)
  const page = () => String(router.currentRoute.value.params.no || '1')
  let latest: Cursor | undefined, lastSent = 0, lastShape = '', pending: Cursor | undefined, timer = 0
  const hide = () => { cursor.style.display = 'none'; delete document.body.dataset.syncedPresenterCursor }
  const render = () => {
    // A fullscreen element hides nodes outside its subtree.
    const layer = document.fullscreenElement || document.body
    if (cursor.parentElement !== layer) layer.appendChild(cursor)
    const rect = document.getElementById('slide-content')?.getBoundingClientRect()
    if (!latest?.visible || latest.page !== page() || isPresenterWindow() || !rect) { hide(); return }
    let shape = latest.shape
    // Slidev may hide the native cursor while idle; the shared pointer must
    // remain visible even when computed cursor style inherits that 'none'.
    if (shape === 'none' || shape === 'auto') shape = 'default'
    const icon = shape.includes('resize') ? (shape.includes('ew') || shape === 'col-resize' ? 'horizontal' : 'vertical') : shape === 'grab' || shape === 'grabbing' ? 'pointer' : shape in icons ? shape : 'default'
    if (lastShape !== icon) {
      cursor.innerHTML = `<svg viewBox="0 0 36 36" width="100%" height="100%" aria-hidden="true"><g stroke="white" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="white">${icons[icon]}</g><g stroke="#17232d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="white">${icons[icon]}</g></svg>`
      lastShape = icon
    }
    cursor.dataset.shape = shape
    cursor.style.left = `${rect.left + latest.x * rect.width}px`
    cursor.style.top = `${rect.top + latest.y * rect.height}px`
    // Anchor the SVG hotspot, rather than the icon's bounding box, to the pointer.
    const [hotspotX, hotspotY] = icon === 'default' ? [3, 2] : icon === 'pointer' ? [14, 2] : icon === 'text' ? [16, 17] : [16, 16]
    cursor.style.transform = `translate(${-hotspotX * 26 / 36}px, ${-hotspotY * 28 / 36}px)`
    cursor.style.display = 'block'
    document.body.dataset.syncedPresenterCursor = 'true'
  }
  const send = () => {
    timer = 0
    if (pending) { publishPresentationState('cursor', pending); lastSent = performance.now(); pending = undefined }
  }
  const move = (event: PointerEvent) => {
    if (!isPresenterWindow()) return
    // Exclude presenter panes and audience letterboxing from both coordinate spaces.
    const slide = document.getElementById('slide-content'), rect = slide?.getBoundingClientRect()
    if (!rect) return
    const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height
    const enabled = showPresenterCursor.value && cursorStyle.value !== 'laser'
    const element = event.composedPath().find(node => node instanceof Element) as Element | undefined
    let shape = element ? getComputedStyle(element).cursor : 'default'
    if (shape === 'auto' && element?.closest('a,button')) shape = 'pointer'
    pending = { page: page(), x, y, shape, visible: enabled && x >= 0 && x <= 1 && y >= 0 && y <= 1 }
    if (performance.now() - lastSent >= 16) send()
    else if (!timer) timer = window.setTimeout(send, 16)
  }
  const leave = () => { if (isPresenterWindow()) publishPresentationState('cursor', { page: page(), x: 0, y: 0, shape: 'default', visible: false }) }
  const stop = subscribePresentationState<Cursor>('cursor', value => { latest = value; render() })
  window.addEventListener('pointermove', move, true)
  const out = (event: PointerEvent) => { if (!event.relatedTarget) leave() }
  window.addEventListener('pointerout', out)
  window.addEventListener('blur', leave)
  window.addEventListener('pagehide', leave)
  window.addEventListener('resize', render)
  document.addEventListener('fullscreenchange', render)
  const unroute = router.afterEach(() => { if (latest?.page !== page()) latest = undefined; render(); leave() })
  if (import.meta.hot) import.meta.hot.dispose(() => {
    stop(); unroute(); clearTimeout(timer); window.removeEventListener('pointermove', move, true); window.removeEventListener('pointerout', out); window.removeEventListener('blur', leave); window.removeEventListener('pagehide', leave); window.removeEventListener('resize', render); document.removeEventListener('fullscreenchange', render); cursor.remove(); style.remove(); hide()
  })
}

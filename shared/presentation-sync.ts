/** Same-deck interaction transport: browser windows plus a local Vite relay. */
type Envelope = { kind: 'state'; topic: string; value: unknown; time: number; sequence: number; sender: string }
type Listener = (value: any) => void
const state = new Map<string, Envelope>()
const listeners = new Map<string, Set<Listener>>()
const sender = typeof crypto !== 'undefined' ? crypto.randomUUID() : String(Math.random())
let sequence = 0
const scope = typeof location === 'undefined' ? '' : location.origin + location.pathname
const channel = typeof BroadcastChannel === 'undefined' ? undefined : new BroadcastChannel(`vis-presentations:interaction:${scope}`)
export const isPresenterWindow = () => typeof location !== 'undefined' && location.hash.startsWith('#/presenter/')
const newer = (a: Envelope, b?: Envelope) => !b || a.time > b.time || a.time === b.time && (a.sequence > b.sequence || a.sequence === b.sequence && a.sender > b.sender)
const receive = (data: any) => {
  if (data?.kind !== 'state' || typeof data.topic !== 'string' || !newer(data, state.get(data.topic))) return
  state.set(data.topic, data)
  listeners.get(data.topic)?.forEach(fn => fn(data.value))
}
if (channel) {
  channel.onmessage = ({ data }) => {
    if (data?.kind === 'hello') { state.forEach(entry => channel.postMessage(entry)); return }
    receive(data)
  }
  // An audience window opened after a selection requests the current state.
  channel.postMessage({ kind: 'hello' })
}
if (import.meta.hot) {
  import.meta.hot.on('vis:interaction', receive)
  const requestState = () => import.meta.hot?.send('vis:interaction:hello', {})
  import.meta.hot.on('vite:ws:connect', requestState)
  requestState()
}

export function publishPresentationState(topic: string, value: unknown) {
  const entry: Envelope = { kind: 'state', topic, value: structuredClone(value), time: Date.now(), sequence: ++sequence, sender }
  state.set(topic, entry)
  channel?.postMessage(entry)
  import.meta.hot?.send('vis:interaction', entry)
}
export function subscribePresentationState<T>(topic: string, listener: (value: T) => void) {
  let subscribers = listeners.get(topic)
  if (!subscribers) listeners.set(topic, subscribers = new Set())
  subscribers.add(listener)
  const existing = state.get(topic)
  if (existing) listener(existing.value as T)
  return () => { subscribers!.delete(listener) }
}
if (import.meta.hot) import.meta.hot.dispose(() => channel?.close())

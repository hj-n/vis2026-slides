/** Relay interaction snapshots through Vite so local browsers also stay in sync. */
export function presentationRelay() {
  return {
    name: 'vis-presentations-interaction-relay',
    configureServer(server: any) {
      const states = new Map<string, any>()
      server.ws.on('vis:interaction', (entry: any) => {
        if (entry?.kind !== 'state' || typeof entry.topic !== 'string' || typeof entry.sender !== 'string' || !Number.isFinite(entry.time) || !Number.isFinite(entry.sequence)) return
        const old = states.get(entry.topic)
        if (old && (entry.time < old.time || entry.time === old.time && (entry.sequence < old.sequence || entry.sequence === old.sequence && entry.sender <= old.sender))) return
        states.set(entry.topic, entry)
        server.ws.send('vis:interaction', entry)
      })
      server.ws.on('vis:interaction:hello', (_: unknown, client: any) => {
        states.forEach(entry => client.send('vis:interaction', entry))
      })
    },
  }
}

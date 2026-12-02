import { syncDirections } from '@slidev/client/state/storage.ts'
import { isPresenterWindow, publishPresentationState, subscribePresentationState } from './presentation-sync'
type Navigation = { page: string; clicks: string }
function enabled(key: string) {
  try { return JSON.parse(localStorage.getItem('slidev-sync-directions') || '{}')[key] !== false }
  catch { return true }
}
/** Keep audience navigation with the presenter, including clicks inside demos. */
export function installPresentationNavigation(router: any) {
  let latest: Navigation | undefined
  // A newly opened audience can carry an older page. It must not send the
  // presenter backwards through Slidev's otherwise bidirectional native sync.
  let configured = false
  const configurePresenter = () => {
    if (isPresenterWindow() && !configured) {
      configured = true
      syncDirections.value.presenterReceive = false
    }
  }
  configurePresenter()
  const apply = () => {
    const route = router.currentRoute.value
    if (!latest || isPresenterWindow() || route.name !== 'play' || !enabled('viewerReceive')) return
    if (String(route.params.no) === latest.page && String(route.query.clicks || '0') === latest.clicks) return
    router.replace({ path: `/${latest.page}`, query: { ...route.query, clicks: latest.clicks === '0' ? undefined : latest.clicks } })
  }
  const publish = () => {
    configurePresenter()
    const route = router.currentRoute.value
    if (!isPresenterWindow() || !route.params.no || !enabled('presenterSend')) return
    publishPresentationState('navigation', { page: String(route.params.no), clicks: String(route.query.clicks || '0') })
  }
  const unsubscribe = subscribePresentationState<Navigation>('navigation', value => {
    if (!value || !/^\d+$/.test(value.page) || !/^\d+$/.test(value.clicks)) return
    latest = value
    apply()
  })
  const unroute = router.afterEach(publish)
  router.isReady().then(() => { publish(); apply() })
  if (import.meta.hot) import.meta.hot.dispose(() => { unsubscribe(); unroute() })
}

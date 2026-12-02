import { installPresentationCursor } from '../../../../shared/presentation-cursor'
import { installPresentationNavigation } from '../../../../shared/presentation-navigation'
export default ({ router }) => {
  installPresentationCursor(router)
  installPresentationNavigation(router)
}

import FeatherIcon from './FeatherIcon'
import { IIcon } from './types'

const ArrowUp = (props: IIcon) => (
  <FeatherIcon {...props}>
    <line x1='12' y1='19' x2='12' y2='5' />
    <polyline points='5 12 12 5 19 12' />
  </FeatherIcon>
)

export default ArrowUp

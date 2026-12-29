import FeatherIcon from './FeatherIcon'
import { IIcon } from './types'

const ArrowRight = (props: IIcon) => (
  <FeatherIcon {...props}>
    <line x1='5' y1='12' x2='19' y2='12' />
    <polyline points='12 5 19 12 12 19' />
  </FeatherIcon>
)

export default ArrowRight

import FeatherIcon from './FeatherIcon'
import { IIcon } from './types'

const ArrowLeft = (props: IIcon) => (
  <FeatherIcon {...props}>
    <line x1='19' y1='12' x2='5' y2='12' />
    <polyline points='12 19 5 12 12 5' />
  </FeatherIcon>
)

export default ArrowLeft

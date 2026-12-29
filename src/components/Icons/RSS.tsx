import FeatherIcon from './FeatherIcon'
import { IIcon } from './types'

const RSS = (props: IIcon) => (
  <FeatherIcon {...props}>
    <title>RSS feed</title>
    <path d='M4 4a16 16 0 0 1 16 16' />
    <path d='M4 11a9 9 0 0 1 9 9' />
    <circle cx='5' cy='19' r='1' />
  </FeatherIcon>
)

export default RSS

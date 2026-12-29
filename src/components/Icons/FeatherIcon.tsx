import { ReactNode } from 'react'

import { IIcon } from './types'

interface IFeatherIcon extends IIcon {
  children: ReactNode
}

const FeatherIcon = ({ width, height, children }: IFeatherIcon) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 24 24'
    width={width}
    height={height}
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    {children}
  </svg>
)

export default FeatherIcon

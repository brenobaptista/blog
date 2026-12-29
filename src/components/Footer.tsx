import { ArrowUp } from '@/components/Icons'
import RetroFooter from '@/components/RetroFooter'
import Separator from '@/components/Separator'
import {
  Wrapper,
  Bottom,
  Copyright,
  BackToTop
} from '@/styles/components/Footer'

const Footer = () => (
  <Wrapper>
    <Separator margin='32px 0 24px 0' />
    <RetroFooter />
    <Bottom>
      <Copyright suppressHydrationWarning>
        © 2020-{new Date().getFullYear()} Breno Baptista
      </Copyright>
      <BackToTop href='#'>
        Back to top
        <ArrowUp width={18} height={18} />
      </BackToTop>
    </Bottom>
  </Wrapper>
)

export default Footer

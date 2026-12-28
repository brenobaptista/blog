import RetroFooter from '@/components/RetroFooter'
import Separator from '@/components/Separator'
import { Wrapper, Copyright } from '@/styles/components/Footer'

const Footer = () => (
  <Wrapper>
    <Separator margin='32px 0 24px 0' />
    <RetroFooter />
    <Copyright suppressHydrationWarning>
      © 2020-{new Date().getFullYear()} Breno Baptista
    </Copyright>
  </Wrapper>
)

export default Footer

import { ReactNode } from 'react'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import RetroBrowserTab from '@/components/RetroBrowserTab'
import RetroCursorEffect from '@/components/RetroCursorEffect'

import { Container } from '@/styles/components/Layout'
import RetroGlobalStyle from '@/styles/retro-global'

interface ILayout {
  children: ReactNode
}

const Layout = ({ children }: ILayout) => (
  <Container>
    <Header />
    <main>{children}</main>
    <Footer />
    <RetroBrowserTab />
    <RetroCursorEffect />
    <RetroGlobalStyle />
  </Container>
)

export default Layout

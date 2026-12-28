import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

import ThemeSwitcher from '@/components/ThemeSwitcher'
import { Toolbar } from '@/styles/components/Layout'

const Header = () => {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [isStuck, setIsStuck] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsStuck(!entry.isIntersecting)
    )
    observer.observe(sentinelRef.current!)

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={sentinelRef} />
      <Toolbar $isStuck={isStuck}>
        <Link href='/'>Home</Link>
        <ThemeSwitcher />
      </Toolbar>
    </>
  )
}

export default Header

import styled from 'styled-components'

export const Wrapper = styled.footer`
  position: sticky;
  top: 100vh;
`

export const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`

export const Copyright = styled.div`
  font-size: ${props => props.theme.mode !== 'retro' && '0.7rem'};
  color: ${props => props.theme.mode !== 'retro' && props.theme.colors.altText};
`

export const BackToTop = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  font-size: ${props => props.theme.mode !== 'retro' && '0.8rem'};
  white-space: nowrap;
`

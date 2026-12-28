import styled from 'styled-components'

export const Wrapper = styled.footer`
  position: sticky;
  top: 100vh;
`

export const Copyright = styled.div`
  text-align: center;
  font-size: ${props => props.theme.mode !== 'retro' && '0.7rem'};
  color: ${props => props.theme.mode !== 'retro' && props.theme.colors.altText};
`

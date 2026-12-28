import styled from 'styled-components'

export const Container = styled.div`
  max-width: 768px;
  padding: 16px;
  margin: 16px auto;
  min-height: ${props => props.theme.mode !== 'retro' && 'calc(100dvh - 32px)'};
  background-color: ${props => props.theme.colors.background};
  border: ${props =>
    props.theme.mode === 'retro'
      ? `1px solid ${props.theme.colors.selector}`
      : 'none'};
  border-radius: 8px;
  font-family: ${props => props.theme.mode === 'retro' && 'monospace'};

  @media screen and (max-width: 768px) {
    margin: 8px;
  }

  img {
    max-width: 100%;
    display: block;
  }
`

export const Toolbar = styled.header<{ $isStuck: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  margin-bottom: 32px;
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: ${props => props.theme.colors.background};

  /* Line across the whole window, wider than the header itself */
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: calc(50% - 50vw);
    width: 100vw;
    border-bottom: 1px solid ${props => props.theme.colors.altBackground};
    opacity: ${props =>
      props.$isStuck && props.theme.mode !== 'retro' ? 1 : 0};
    transition: opacity 0.2s;
  }

  a {
    font-size: 1.2rem;
    font-weight: bold;
    line-height: 64px;
  }
`

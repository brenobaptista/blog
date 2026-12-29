import styled from 'styled-components'

export const SearchContainer = styled.div`
  position: relative;
  width: 180px;

  @media screen and (max-width: 480px) {
    width: 100%;
  }
`

export const Input = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 40px 0 16px;
  font-size: 0.8rem;
  font-family: inherit;
  color: ${props => props.theme.colors.altText};
  background: none;
  border: 1px solid
    ${props =>
      props.theme.mode === 'retro'
        ? props.theme.colors.selector
        : props.theme.colors.altBackground};
  border-radius: 8px;
  cursor: ${props =>
    props.theme.mode === 'retro' &&
    "url('/images/retro/cursor/text.cur'), text"};

  &::placeholder {
    color: ${props => props.theme.colors.altText};
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
`

export const IconWrapper = styled.span`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  line-height: 0;

  svg {
    stroke: ${props => props.theme.colors.altText};
  }
`

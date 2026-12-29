import styled from 'styled-components'

export const Wrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 12px;
  border: 1px solid
    ${props =>
      props.theme.mode === 'retro'
        ? props.theme.colors.selector
        : props.theme.colors.altBackground};
  border-radius: 8px;
  font-size: 0.6rem;
  font-weight: 500;
  cursor: ${props =>
    props.theme.mode === 'retro'
      ? "url('/images/retro/cursor/pointer.cur'), pointer"
      : 'pointer'};

  @media (hover: hover) {
    &:hover {
      border-color: ${props => props.theme.colors.primary};
    }
  }
`

export const InvisibleCheckbox = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
`

export const Background = styled.span<{ $startAnnoyingAnimation: boolean }>`
  position: relative;
  border-radius: 20px;
  width: 36px;
  height: 20px;
  background-color: ${props => props.theme.colors.primary};
  animation: ${props =>
    props.$startAnnoyingAnimation && `annoyingBackground 1.5s ease-in-out`};

  ${InvisibleCheckbox}:focus-visible + & {
    outline: 2px solid ${props => props.theme.colors.text};
    outline-offset: 2px;
  }

  @keyframes annoyingBackground {
    45%,
    55% {
      background-color: orange;
      transform: scale(1.1);
      filter: drop-shadow(0 0 5px orange);
    }
  }
`

export const Toggle = styled.span<{ $startAnnoyingAnimation: boolean }>`
  position: absolute;
  top: 3px;
  left: 3px;
  border-radius: 14px;
  width: 14px;
  height: 14px;
  background-color: ${props => props.theme.colors.background};
  transition: 0.2s all ease-in-out;
  animation: ${props =>
    props.$startAnnoyingAnimation && `annoyingToggle 1.5s ease-in-out`};

  @keyframes annoyingToggle {
    45%,
    55% {
      background-color: black;
      left: calc(100% - 3px);
      transform: translateX(-100%);
    }
  }

  ${InvisibleCheckbox}:checked + ${Background} & {
    left: calc(100% - 3px);
    transform: translateX(-100%);
  }
`

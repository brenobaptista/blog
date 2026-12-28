import styled, { keyframes } from 'styled-components'

const fall = keyframes`
  from {
    clip-path: inset(0);
  }
  to {
    clip-path: inset(2px);
    transform: translate(var(--drift), 50px);
  }
`

/* A 5px plus sign that shrinks to a single pixel as it falls */
const Star = styled.div<{ $color: string; $drift: number }>`
  --drift: ${props => props.$drift}px;
  position: fixed;
  z-index: 999;
  width: 5px;
  height: 5px;
  pointer-events: none;
  background:
    linear-gradient(${props => props.$color} 0 0) center / 5px 1px no-repeat,
    linear-gradient(${props => props.$color} 0 0) center / 1px 5px no-repeat;
  animation: ${fall} 0.8s linear forwards;
`

export default Star

import styled from 'styled-components'

export const ThematicBreak = styled.hr<{ $margin?: string }>`
  margin: ${props => props.$margin};
  border: 0;
  border-top: 1px solid;
  border-image: ${props => {
    const { selector, selectorEdge } = props.theme.colors

    return `linear-gradient(to right, ${selectorEdge}, ${selector}, ${selectorEdge}) 1`
  }};
`

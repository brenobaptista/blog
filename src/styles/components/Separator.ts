import styled from 'styled-components'

export const ThematicBreak = styled.hr<{ $margin?: string }>`
  margin: ${props => props.$margin};
  border: 0;
  border-top: 1px solid ${props => props.theme.colors.border};
`

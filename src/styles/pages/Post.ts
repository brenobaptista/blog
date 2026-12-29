import Link from 'next/link'
import styled from 'styled-components'

export const Body = styled.div`
  a {
    text-decoration: underline;
  }

  img {
    margin-left: auto;
    margin-right: auto;
  }

  blockquote {
    margin-left: 0;
    margin-right: 0;
    padding-left: 16px;
    border-left: 4px solid ${props => props.theme.colors.text};
  }

  code,
  pre {
    font-size: 0.8rem;
    font-family: monospace;
    background-color: ${props => props.theme.colors.altBackground};
  }

  pre {
    padding: 24px;
    border: ${props =>
      props.theme.mode === 'retro'
        ? `1px solid ${props.theme.colors.selector}`
        : 'none'};
    border-radius: 8px;
    overflow: auto;
  }

  code {
    padding: 4px 8px;
    border-radius: 4px;
    word-break: break-word;
  }

  pre > code {
    padding: 0;
  }

  li,
  li p {
    margin: 8px 0;
  }

  .shiki span {
    color: var(--shiki-${props => props.theme.mode});
    font-style: var(--shiki-${props => props.theme.mode}-font-style);
  }
`

export const MorePosts = styled.nav`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 32px 0 16px;
  font-size: ${props => (props.theme.mode === 'retro' ? '0.8rem' : '0.7rem')};

  @media screen and (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const PreviousCard = styled(Link)`
  padding: 16px;
  border: 1px solid
    ${props =>
      props.theme.mode === 'retro'
        ? props.theme.colors.selector
        : props.theme.colors.altBackground};
  border-radius: 8px;

  &:hover {
    border-color: ${props => props.theme.colors.primary};
    text-decoration: none;
  }

  span {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${props => props.theme.colors.altText};
  }
`

export const NextCard = styled(PreviousCard)`
  grid-column: -2;
  text-align: right;

  span {
    justify-content: flex-end;
  }
`

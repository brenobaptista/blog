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

export const MorePosts = styled.div`
  display: flex;
  gap: 16px 32px;
  margin: 32px 0 16px;
  font-size: 0.8rem;

  @media screen and (max-width: 768px) {
    flex-direction: column;
  }
`

export const Card = styled.div`
  flex: 1;
  padding: 16px;
  border: 1px solid
    ${props =>
      props.theme.mode === 'retro'
        ? props.theme.colors.selector
        : props.theme.colors.altBackground};
  border-radius: 8px;

  &:first-child {
    text-align: right;

    @media screen and (max-width: 768px) {
      text-align: left;
    }
  }

  span {
    display: block;
    color: ${props => props.theme.colors.text};
  }
`

export const Placeholder = styled.div`
  flex: 1;
`

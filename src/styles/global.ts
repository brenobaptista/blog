import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
  html,
  body {
    padding: 0;
    margin: 0;
    font-family: sans-serif;
    overflow-x: clip;
  }

  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  * {
    box-sizing: border-box;
  }

  html {
    line-height: 1.6;
    font-size: 1.25em;
    color: ${props => props.theme.colors.text};
    background-color: ${props => props.theme.colors.background};
  }

  h1 {
    font-size: 2rem;
    line-height: 1.3;
    font-weight: 800;
    margin-block: 16px;
  }

  h2 {
    font-size: 1.6rem;
    line-height: 1.4;
    margin-block: 32px 16px;
  }

  h3,
  h4,
  p {
    margin-block: 16px;
  }

  h2,
  h3,
  h4 {
    scroll-margin-top: 4rem;
  }

  abbr {
    cursor: help;
  }

  ::selection {
    color: ${props => props.theme.colors.background};
    background-color: ${props => props.theme.colors.primary};
  }

  /* Custom scrollbar on Firefox */
  * {
    scrollbar-width: thin;
    scrollbar-color: ${props => {
      const { primary, altBackground } = props.theme.colors

      return `${primary} ${altBackground}`
    }};
  }

  /* Custom scrollbar on Chrome, Edge and Safari */
  *::-webkit-scrollbar {
    width: 6px;
  }

  *::-webkit-scrollbar-track {
    background-color: ${props => props.theme.colors.altBackground};
  }

  *::-webkit-scrollbar-thumb {
    background-color: ${props => props.theme.colors.primary};
  }
`

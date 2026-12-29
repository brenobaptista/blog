import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    mode: string
    colors: {
      primary: string
      text: string
      altText: string
      background: string
      altBackground: string
      border: string
      visited: string
    }
  }
}

export const dracula = {
  mode: 'dracula',
  colors: {
    primary: '#bd93f9',
    text: '#eaeaea',
    altText: '#bababa',
    background: '#21222c',
    altBackground: ' #44475a',
    border: '#44475a',
    visited: '#8466ae'
  }
}

export const retro = {
  mode: 'retro',
  colors: {
    primary: 'orange',
    text: 'white',
    altText: 'gray',
    background: 'black',
    altBackground: 'black',
    border: 'gray',
    visited: 'brown'
  }
}

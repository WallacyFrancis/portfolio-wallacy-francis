import { createGlobalStyle } from 'styled-components'
import { defaultTheme } from './configThemes'

export default createGlobalStyle`
  body {
  padding: 0;
  margin: 0;
  font-family: 'Roboto', 'Oxygen',
    'Ubuntu', 'Fira Sans', sans-serif;
    background-color: ${props => props.theme?.background || defaultTheme.background};
  }

  h1,
  h2,
  h3,
  h4,
  h5 {
    color: ${props => props.theme?.text || defaultTheme.text};
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  * {
    box-sizing: border-box;
  }

  :root {
    --primary-color: ${props => props.theme?.primary || defaultTheme.primary};
    --secondary-color: ${props => props.theme?.secondary || defaultTheme.secondary};
    --third-color: ${props => props.theme?.third || defaultTheme.third};
    --text-color: ${props => props.theme?.text || defaultTheme.text};
    --global-padding: 0px 20px;
    --font-family: 'Roboto', sans-serif;
  }
`
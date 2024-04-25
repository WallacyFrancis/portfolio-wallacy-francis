import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
  body {
  padding: 0;
  margin: 0;
  font-family: 'Roboto', 'Oxygen',
    'Ubuntu', 'Fira Sans', sans-serif;
    background-color: #f5dd9d;
  }

  h1,
  h2,
  h3,
  h4,
  h5 {
    color: #506266;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  * {
    box-sizing: border-box;
  }

  :root {
    --primary-color: #92a68a;
    --secondary-color: #bcc499;
    --third-color: #7b8f8a;
    --global-padding: 0px 10px;
    --audiency-font: 'Roboto', sans-serif;
    --audiency-text-color: #506266;
  }
`
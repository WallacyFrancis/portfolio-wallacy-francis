export function hexToRgba(hex, alpha) {
  hex = hex.replace("#", "");

  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  if (isNaN(r) || isNaN(g) || isNaN(b)) {
    throw new Error("Formato hexadecimal inválido.");
  }

  if (alpha < 0 || alpha > 1) {
    throw new Error("O valor de alfa deve estar entre 0 e 1.");
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const defaultTheme = {
  name: 'blue',
    primary: '#005bc5',
    secondary: '#012677',
    background: '#17f9ff',
    text: '#001449',
    third: '#00b4fc',
}


export const themes = [
  {
    name: 'blue',
    primary: '#005bc5',
    secondary: '#012677',
    background: '#17f9ff',
    text: '#001449',
    third: '#00b4fc',
  },
  {
    name: 'graygreen',
    primary: '#9bb0a8',
    secondary: '#839790',
    background: '#cae0d8',
    text: '#6b7f78',
    third: '#b2c8c0',
  },
  {
    name: 'green',
    primary: '#038614',
    secondary: '#05981d',
    background: '#06aa27',
    text: '#006200',
    third: '#02740a',
  },
  {
    name: 'purple',
    primary: '#a76be9',
    secondary: '#8c53dd',
    background: '#dc9aff',
    text: '#8c53dd',
    third: '#c182f4',
  },
]
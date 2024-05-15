import styled from 'styled-components'
import { hexToRgba } from '@/styles/configThemes'

export const Container = styled.div`
  height: 80px;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  /* border-bottom: 1px solid white; */
  padding: 20px 20px 0 20px;
  box-shadow: 2px 2px 5px ${hexToRgba('#000000', 0.2)};
  background-color: ${p => p.theme.secondary};
`

export const ContentPopover = styled.div`
  max-width: 120px;
`

export const ButtonTheme = styled.button`
  border: none;
  width: 20px;
  height: 20px;
  background-color: ${p => p.color};
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 0 0 0 2px ${hexToRgba('#000000', 0.2)};

  &:hover {
    background-color: ${p => hexToRgba(p.color, 0.80)};
    transition: 450ms;
  }
`


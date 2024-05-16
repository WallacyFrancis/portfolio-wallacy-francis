import styled from "styled-components"

export const Container = styled.div`
  width: 100%;

  background: rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(2.5px);
  -webkit-backdrop-filter: blur(2.5px);

  border: 1px solid ${p => p.theme.secondary};
  padding: 15px;
`
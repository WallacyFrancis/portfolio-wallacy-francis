'use client'
import { createContext, useContext, useState } from 'react'

const GlobalContext = createContext()

export const GlobalProvider = ({ children }) => {
  const [state, setState] = useState({
    activePage: 'home',
  })

  const value = {
    ...state,
    setState,
  };

  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
}

export const useGlobal = () => {
  return useContext(GlobalContext)
}

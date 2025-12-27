import React, { createContext, useReducer, useContext } from 'react'
import reducer, { initialState } from '../reducers/reducer'

const StoreContext = createContext()

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}

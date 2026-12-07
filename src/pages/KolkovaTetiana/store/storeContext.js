import { createContext, useContext } from 'react';

export const StateContext = createContext(null);
export const DispatchContext = createContext(null);

export function useSelector(selector) {
  const state = useContext(StateContext);
  return selector(state);
}

export function useDispatch() {
  return useContext(DispatchContext);
}
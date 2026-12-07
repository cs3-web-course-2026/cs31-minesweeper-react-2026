import { createContext, useContext, useReducer } from 'react';
import { createInitialState, minesweeperReducer } from './minesweeperSlice';

const StateContext = createContext(null);
const DispatchContext = createContext(null);

export function MinesweeperProvider({ children }) {
  const [state, dispatch] = useReducer(
    minesweeperReducer,
    undefined,
    createInitialState
  );

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

export function useSelector(selector) {
  const state = useContext(StateContext);
  return selector(state);
}

export function useDispatch() {
  return useContext(DispatchContext);
}
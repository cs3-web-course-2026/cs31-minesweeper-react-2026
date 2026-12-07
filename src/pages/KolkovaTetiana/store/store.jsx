import { useReducer } from 'react';
import { createInitialState, minesweeperReducer } from './minesweeperSlice';
import { StateContext, DispatchContext } from './storeContext';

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
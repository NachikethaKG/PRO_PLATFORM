import { configureStore } from '@reduxjs/toolkit';
import issueReducer from './issueSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    issue: issueReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

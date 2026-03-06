import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IIssue } from '@pro-platform/common';

interface IssueState {
  issues: IIssue[];
  selectedIssue: IIssue | null;
  loading: boolean;
  error: string | null;
}

const initialState: IssueState = {
  issues: [],
  selectedIssue: null,
  loading: false,
  error: null,
};

export const issueSlice = createSlice({
  name: 'issue',
  initialState,
  reducers: {
    setIssues: (state, action: PayloadAction<IIssue[]>) => {
      state.issues = action.payload;
    },
    selectIssue: (state, action: PayloadAction<IIssue | null>) => {
      state.selectedIssue = action.payload;
    },
    addIssue: (state, action: PayloadAction<IIssue>) => {
      state.issues.push(action.payload);
    },
    updateIssue: (state, action: PayloadAction<IIssue>) => {
      const index = state.issues.findIndex((i) => i.id === action.payload.id);
      if (index !== -1) {
        state.issues[index] = action.payload;
      }
    },
    removeIssue: (state, action: PayloadAction<string>) => {
      state.issues = state.issues.filter((i) => i.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setIssues, selectIssue, addIssue, updateIssue, removeIssue, setLoading, setError } =
  issueSlice.actions;

export default issueSlice.reducer;

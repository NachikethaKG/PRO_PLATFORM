import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';

export const useAppSelector = <T,>(selector: (state: RootState) => T) => useSelector(selector);
export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAuth = () => {
  const user = useAppSelector((state) => state.user.user);
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  return { user, isAuthenticated };
};

export const useIssues = () => {
  const issues = useAppSelector((state) => state.issue.issues);
  const selectedIssue = useAppSelector((state) => state.issue.selectedIssue);
  const loading = useAppSelector((state) => state.issue.loading);
  return { issues, selectedIssue, loading };
};

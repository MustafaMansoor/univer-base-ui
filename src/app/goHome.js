import { MODES } from '../config/constants';
import { syncView } from './syncView';

export const goHome = (state) => {
  state.mode = MODES.HOME;
  state.status = 'You are on home. Open a file anytime.';
  syncView(state);
};

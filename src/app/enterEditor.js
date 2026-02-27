import { MODES } from '../config/constants';
import { syncView } from './syncView';

export const enterEditor = (state) => {
  state.mode = MODES.EDITOR;
  syncView(state);
};

import { MODES, SEL } from '../config/constants';
import { q } from '../ui/dom/query';
import { toggleView } from '../ui/dom/toggle';
import { renderHome } from './renderHome';

export const syncView = (state) => {
  const showHome = state.mode === MODES.HOME;
  toggleView(q(state, SEL.home), showHome);
  toggleView(q(state, SEL.editor), !showHome);
  if (showHome) renderHome(state);
};

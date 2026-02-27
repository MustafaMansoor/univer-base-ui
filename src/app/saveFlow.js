import { syncView } from './syncView';

export const saveFlow = (state) => {
  const ok = state.bridge?.save();
  state.status = ok
    ? 'Saved as .univer.json file.'
    : 'No active document to save.';
  syncView(state);
};

import { createState } from './createState';
import { buildShell } from '../ui/layout/buildShell';
import { bindHomeActions } from './bindHomeActions';
import { bindEditorActions } from './bindEditorActions';
import { syncView } from './syncView';

export const bootstrap = (root) => {
  const state = createState(root);
  buildShell(state);
  bindHomeActions(state);
  bindEditorActions(state);
  syncView(state);
};

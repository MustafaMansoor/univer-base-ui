import { q } from '../ui/dom/query';
import { goHome } from './goHome';
import { newFileFlow } from './newFileFlow';
import { saveFlow } from './saveFlow';

export const bindEditorActions = (state) => {
  q(state, '#btn-new').onclick = () => newFileFlow(state);
  q(state, '#btn-save').onclick = () => saveFlow(state);
  q(state, '#btn-home').onclick = () => goHome(state);
};

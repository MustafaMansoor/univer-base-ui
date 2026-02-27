import { homeView } from './homeView';
import { editorView } from './editorView';

export const buildShell = (state) => {
  state.root.innerHTML = [
    '<div class="app-shell">',
    homeView(),
    editorView(),
    '</div>',
  ].join('');
};

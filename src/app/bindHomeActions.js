import { q } from '../ui/dom/query';
import { enterEditor } from './enterEditor';
import { newFileFlow } from './newFileFlow';
import { openRecentFlow } from './openRecentFlow';

export const bindHomeActions = (state) => {
  const open = async () => {
    enterEditor(state);
    await newFileFlow(state);
  };
  q(state, '#open-new-file').onclick = open;
  q(state, '#open-new-file-card').onclick = open;
  q(state, '#recent-list').onclick = async (event) => {
    const target = event.target.closest('[data-recent-id]');
    if (!target) return;
    enterEditor(state);
    await openRecentFlow(state, target.dataset.recentId);
  };
};

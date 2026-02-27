import { createBridge } from '../univer/createBridge';
import { getRecentById } from '../utils/recentStore';
import { q } from '../ui/dom/query';
import { SEL } from '../config/constants';
import { syncView } from './syncView';

export const openRecentFlow = async (state, id) => {
  const item = getRecentById(id);
  if (!item?.snapshot) {
    state.status = 'This recent entry cannot be opened.';
    syncView(state);
    return;
  }
  state.bridge ??= createBridge(q(state, SEL.host));
  state.bridge.openRecent(item.snapshot);
  state.status = `Opened ${item.name}`;
  syncView(state);
};

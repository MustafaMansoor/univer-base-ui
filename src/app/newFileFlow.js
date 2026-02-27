import { createBridge } from '../univer/createBridge';
import { q } from '../ui/dom/query';
import { SEL } from '../config/constants';
import { syncView } from './syncView';

export const newFileFlow = async (state) => {
  state.bridge ??= createBridge(q(state, SEL.host));
  state.bridge.newDoc();
  state.status = 'New Univer document is ready.';
  syncView(state);
};

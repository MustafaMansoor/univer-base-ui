import { SEL } from '../config/constants';
import { q } from '../ui/dom/query';
import { setText } from '../ui/dom/text';

export const renderStatus = (state) => {
  setText(q(state, SEL.status), state.status);
};

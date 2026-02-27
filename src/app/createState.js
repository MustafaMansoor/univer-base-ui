import { MODES } from '../config/constants';

export const createState = (root) => ({
  root,
  mode: MODES.HOME,
  status: 'Open a new file to start editing.',
  bridge: null,
});

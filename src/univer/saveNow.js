import { saveDoc } from './saveDoc';
import { downloadJson } from '../utils/downloadJson';

export const saveNow = (api) => {
  const snapshot = saveDoc(api);
  if (!snapshot) return false;
  downloadJson(`univer-${Date.now()}.univer.json`, snapshot);
  return true;
};

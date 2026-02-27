import { safeStringify } from './safeStringify';
import { pushRecent } from './recentStore';

export const downloadJson = (name, data) => {
  const blob = new Blob([safeStringify(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  pushRecent(name, data);
  URL.revokeObjectURL(url);
};

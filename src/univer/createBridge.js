import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets';
import SheetsLocaleEnUS from '@univerjs/presets/preset-sheets-core/locales/en-US';
import { makePreset } from './makePreset';
import { newDoc } from './newDoc';
import { saveNow } from './saveNow';

export const createBridge = (host) => {
  const { univerAPI } = createUniver({
    locale: LocaleType.EN_US,
    locales: { [LocaleType.EN_US]: mergeLocales(SheetsLocaleEnUS) },
    presets: [makePreset(host)],
  });
  let docId = '';
  return {
    newDoc: () => (docId = newDoc(univerAPI, docId)),
    openRecent: (snapshot) => (docId = newDoc(univerAPI, docId, snapshot)),
    save: () => saveNow(univerAPI),
  };
};

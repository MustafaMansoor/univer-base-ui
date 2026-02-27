import { UniverSheetsCorePreset } from '@univerjs/presets/preset-sheets-core';

export const makePreset = (container) =>
  UniverSheetsCorePreset({
    container,
    toolbar: true,
    header: true,
    footer: true,
    contextMenu: true,
    ribbonType: 'classic',
  });

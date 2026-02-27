import { createDocData } from './createDocData';
import { disposeDoc } from './disposeDoc';

export const newDoc = (api, oldId, snapshot) => {
  disposeDoc(api, oldId);
  const book = api.createWorkbook(snapshot || createDocData());
  return book.getId();
};

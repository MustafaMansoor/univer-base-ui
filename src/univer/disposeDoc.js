export const disposeDoc = (api, id) => {
  if (!id) return;
  api.disposeUnit(id);
};

export const saveDoc = (api) => {
  const book = api.getActiveWorkbook();
  return book ? book.save() : null;
};

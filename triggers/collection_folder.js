const { getCollectionFolders } = require('../lib/dropdowns');

module.exports = {
  key: 'collection_folder',
  noun: 'Collection Folder',
  display: {
    label: 'Collection Folder',
    description: 'Lists collection folders for dropdowns.',
    hidden: true,
  },
  operation: {
    perform: getCollectionFolders,
    sample: { id: 1, name: 'Uncategorized (0)' },
  },
};

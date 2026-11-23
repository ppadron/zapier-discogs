const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');
const { flattenCollectionItem } = require('../lib/format');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const folderId = bundle.inputData.folder_id || 0;

  const response = await z.request({
    url: apiUrl(
      `/users/${encodeURIComponent(username)}/collection/folders/${folderId}/releases`
    ),
    params: {
      sort: 'added',
      sort_order: 'desc',
      per_page: 50,
      page: 1,
    },
  });

  return (response.data.releases || []).map(flattenCollectionItem);
};

module.exports = {
  key: 'new_collection_item',
  noun: 'Collection Item',
  display: {
    label: 'New Collection Item',
    description: 'Triggers when a release is added to your Discogs collection.',
  },
  operation: {
    type: 'polling',
    perform,
    inputFields: [
      {
        key: 'folder_id',
        label: 'Collection Folder',
        type: 'integer',
        required: false,
        dynamic: 'collection_folder.id.name',
        helpText:
          'Optional. Defaults to All (folder 0). Use Uncategorized or a specific folder to narrow results.',
      },
    ],
    sample: {
      id: '1',
      instance_id: 1,
      release_id: 2464521,
      folder_id: 1,
      rating: 0,
      date_added: '2024-01-15T12:00:00-08:00',
      title: 'Information Chase',
      year: 2006,
      artists: 'Bit Shifter',
      labels: '8bitpeoples',
      catno: '8BP059',
      formats: 'CDr — Mini, EP',
      genres: 'Electronic, Pop',
      styles: 'Chiptune',
      thumb: 'https://i.discogs.com/example.jpg',
      resource_url: 'https://api.discogs.com/releases/2464521',
    },
    outputFields: [
      { key: 'id', label: 'Instance ID' },
      { key: 'instance_id', label: 'Instance ID (numeric)' },
      { key: 'release_id', label: 'Release ID' },
      { key: 'folder_id', label: 'Folder ID' },
      { key: 'title', label: 'Title' },
      { key: 'artists', label: 'Artists' },
      { key: 'year', label: 'Year' },
      { key: 'labels', label: 'Labels' },
      { key: 'catno', label: 'Catalog Number' },
      { key: 'formats', label: 'Formats' },
      { key: 'genres', label: 'Genres' },
      { key: 'styles', label: 'Styles' },
      { key: 'date_added', label: 'Date Added' },
      { key: 'thumb', label: 'Thumbnail URL' },
      { key: 'resource_url', label: 'Resource URL' },
    ],
  },
};

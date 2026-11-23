const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');
const { flattenCollectionItem } = require('../lib/format');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const releaseId = bundle.inputData.release_id;

  const response = await z.request({
    url: apiUrl(
      `/users/${encodeURIComponent(username)}/collection/releases/${releaseId}`
    ),
  });

  return (response.data.releases || []).map(flattenCollectionItem);
};

module.exports = {
  key: 'find_collection_item',
  noun: 'Collection Item',
  display: {
    label: 'Find Collection Item',
    description: 'Finds instances of a release in your Discogs collection.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'release_id',
        label: 'Release ID',
        type: 'integer',
        required: true,
      },
    ],
    sample: {
      id: '1',
      instance_id: 1,
      release_id: 249504,
      folder_id: 1,
      rating: 5,
      title: 'Nevermind',
      artists: 'Nirvana',
      year: 1991,
    },
  },
};

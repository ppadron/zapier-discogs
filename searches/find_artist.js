const { apiUrl } = require('../lib/request');
const { flattenArtist, flattenSearchResult } = require('../lib/format');

const perform = async (z, bundle) => {
  const { artist_id, query, name } = bundle.inputData;

  if (artist_id) {
    const response = await z.request({
      url: apiUrl(`/artists/${artist_id}`),
    });
    return [flattenArtist(response.data)];
  }

  const params = {
    type: 'artist',
    per_page: 25,
    page: 1,
  };

  if (query) params.q = query;
  if (name) params.title = name;

  if (!query && !name) {
    throw new z.errors.Error(
      'Provide an Artist ID or a search query/name.',
      'InvalidInput',
      400
    );
  }

  const response = await z.request({
    url: apiUrl('/database/search'),
    params,
  });

  return (response.data.results || []).map(flattenSearchResult);
};

module.exports = {
  key: 'find_artist',
  noun: 'Artist',
  display: {
    label: 'Find Artist',
    description: 'Finds a Discogs artist by ID or name.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'artist_id',
        label: 'Artist ID',
        type: 'integer',
        required: false,
        helpText: 'If set, fetches this artist directly and ignores search fields.',
      },
      {
        key: 'query',
        label: 'Search Query',
        type: 'string',
        required: false,
      },
      {
        key: 'name',
        label: 'Artist Name',
        type: 'string',
        required: false,
      },
    ],
    sample: {
      id: '125246',
      name: 'Nirvana',
      title: 'Nirvana',
      type: 'artist',
      resource_url: 'https://api.discogs.com/artists/125246',
      uri: 'https://www.discogs.com/artist/125246-Nirvana',
    },
  },
};

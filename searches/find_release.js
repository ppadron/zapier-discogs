const { apiUrl } = require('../lib/request');
const { flattenRelease, flattenSearchResult } = require('../lib/format');

const perform = async (z, bundle) => {
  const { release_id, query, artist, title, barcode, catno } = bundle.inputData;

  if (release_id) {
    const response = await z.request({
      url: apiUrl(`/releases/${release_id}`),
    });
    return [flattenRelease(response.data)];
  }

  const params = {
    type: 'release',
    per_page: 25,
    page: 1,
  };

  if (query) params.q = query;
  if (artist) params.artist = artist;
  if (title) params.release_title = title;
  if (barcode) params.barcode = barcode;
  if (catno) params.catno = catno;

  if (!query && !artist && !title && !barcode && !catno) {
    throw new z.errors.Error(
      'Provide a Release ID or at least one search field (query, artist, title, barcode, or catalog number).',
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
  key: 'find_release',
  noun: 'Release',
  display: {
    label: 'Find Release',
    description: 'Finds a Discogs release by ID or search criteria.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'release_id',
        label: 'Release ID',
        type: 'integer',
        required: false,
        helpText: 'If set, fetches this release directly and ignores search fields.',
      },
      {
        key: 'query',
        label: 'Search Query',
        type: 'string',
        required: false,
      },
      {
        key: 'artist',
        label: 'Artist',
        type: 'string',
        required: false,
      },
      {
        key: 'title',
        label: 'Release Title',
        type: 'string',
        required: false,
      },
      {
        key: 'barcode',
        label: 'Barcode',
        type: 'string',
        required: false,
      },
      {
        key: 'catno',
        label: 'Catalog Number',
        type: 'string',
        required: false,
      },
    ],
    sample: {
      id: '249504',
      title: 'Nevermind',
      year: 1991,
      artists: 'Nirvana',
      country: 'US',
      resource_url: 'https://api.discogs.com/releases/249504',
      uri: 'https://www.discogs.com/release/249504-Nirvana-Nevermind',
    },
  },
};

const { apiUrl } = require('../lib/request');
const { flattenLabel, flattenSearchResult } = require('../lib/format');

const perform = async (z, bundle) => {
  const { label_id, query, name } = bundle.inputData;

  if (label_id) {
    const response = await z.request({
      url: apiUrl(`/labels/${label_id}`),
    });
    return [flattenLabel(response.data)];
  }

  const params = {
    type: 'label',
    per_page: 25,
    page: 1,
  };

  if (query) params.q = query;
  if (name) params.title = name;

  if (!query && !name) {
    throw new z.errors.Error(
      'Provide a Label ID or a search query/name.',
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
  key: 'find_label',
  noun: 'Label',
  display: {
    label: 'Find Label',
    description: 'Finds a Discogs label by ID or name.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'label_id',
        label: 'Label ID',
        type: 'integer',
        required: false,
        helpText: 'If set, fetches this label directly and ignores search fields.',
      },
      {
        key: 'query',
        label: 'Search Query',
        type: 'string',
        required: false,
      },
      {
        key: 'name',
        label: 'Label Name',
        type: 'string',
        required: false,
      },
    ],
    sample: {
      id: '2311',
      name: 'DGC',
      title: 'DGC',
      type: 'label',
      resource_url: 'https://api.discogs.com/labels/2311',
      uri: 'https://www.discogs.com/label/2311-DGC',
    },
  },
};

const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');
const { flattenWantlistItem } = require('../lib/format');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const releaseId = bundle.inputData.release_id;
  const body = {};

  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;
  if (bundle.inputData.rating !== undefined && bundle.inputData.rating !== '') {
    body.rating = Number(bundle.inputData.rating);
  }

  const response = await z.request({
    method: 'PUT',
    url: apiUrl(`/users/${encodeURIComponent(username)}/wants/${releaseId}`),
    body,
  });

  const flattened = flattenWantlistItem(response.data);
  return {
    ...flattened,
    id: String(response.data.id || releaseId),
  };
};

module.exports = {
  key: 'add_to_wantlist',
  noun: 'Wantlist Item',
  display: {
    label: 'Add to Wantlist',
    description: 'Adds a release to your Discogs wantlist.',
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
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
      },
      {
        key: 'rating',
        label: 'Rating',
        type: 'integer',
        required: false,
        helpText: 'Optional rating from 0–5.',
      },
    ],
    sample: {
      id: '249504',
      release_id: 249504,
      notes: 'Looking for NM copy',
      rating: 0,
      title: 'Nevermind',
      artists: 'Nirvana',
    },
  },
};

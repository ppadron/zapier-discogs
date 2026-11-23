const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const releaseId = bundle.inputData.release_id;

  await z.request({
    method: 'DELETE',
    url: apiUrl(`/users/${encodeURIComponent(username)}/wants/${releaseId}`),
  });

  return {
    id: String(releaseId),
    release_id: Number(releaseId),
    deleted: true,
  };
};

module.exports = {
  key: 'remove_from_wantlist',
  noun: 'Wantlist Item',
  display: {
    label: 'Remove from Wantlist',
    description: 'Removes a release from your Discogs wantlist.',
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
      id: '249504',
      release_id: 249504,
      deleted: true,
    },
  },
};

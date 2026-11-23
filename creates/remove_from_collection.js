const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const { folder_id, release_id, instance_id } = bundle.inputData;

  await z.request({
    method: 'DELETE',
    url: apiUrl(
      `/users/${encodeURIComponent(username)}/collection/folders/${folder_id}/releases/${release_id}/instances/${instance_id}`
    ),
  });

  return {
    id: String(instance_id),
    instance_id: Number(instance_id),
    release_id: Number(release_id),
    folder_id: Number(folder_id),
    deleted: true,
  };
};

module.exports = {
  key: 'remove_from_collection',
  noun: 'Collection Item',
  display: {
    label: 'Remove from Collection',
    description: 'Removes a specific instance of a release from your Discogs collection.',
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
        key: 'instance_id',
        label: 'Instance ID',
        type: 'integer',
        required: true,
        helpText: 'The collection instance ID for this copy of the release.',
      },
      {
        key: 'folder_id',
        label: 'Collection Folder',
        type: 'integer',
        required: true,
        dynamic: 'collection_folder.id.name',
      },
    ],
    sample: {
      id: '1',
      instance_id: 1,
      release_id: 249504,
      folder_id: 1,
      deleted: true,
    },
  },
};

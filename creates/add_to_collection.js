const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const folderId = bundle.inputData.folder_id || 1;
  const releaseId = bundle.inputData.release_id;

  const response = await z.request({
    method: 'POST',
    url: apiUrl(
      `/users/${encodeURIComponent(username)}/collection/folders/${folderId}/releases/${releaseId}`
    ),
  });

  return {
    instance_id: response.data.instance_id,
    resource_url: response.data.resource_url,
    release_id: Number(releaseId),
    folder_id: Number(folderId),
    id: String(response.data.instance_id),
  };
};

module.exports = {
  key: 'add_to_collection',
  noun: 'Collection Item',
  display: {
    label: 'Add to Collection',
    description: 'Adds a release to a folder in your Discogs collection.',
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
        key: 'folder_id',
        label: 'Collection Folder',
        type: 'integer',
        required: false,
        dynamic: 'collection_folder.id.name',
        helpText: 'Defaults to Uncategorized (folder 1). Folder 0 (All) is not allowed.',
      },
    ],
    sample: {
      id: '1',
      instance_id: 1,
      release_id: 249504,
      folder_id: 1,
      resource_url:
        'https://api.discogs.com/users/example/collection/folders/1/releases/249504/instances/1',
    },
  },
};

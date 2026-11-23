const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');
const { flattenWantlistItem } = require('../lib/format');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);

  const response = await z.request({
    url: apiUrl(`/users/${encodeURIComponent(username)}/wants`),
    params: {
      per_page: 50,
      page: 1,
    },
  });

  // Prefer newest-looking items first when date_added is present.
  const items = (response.data.wants || []).map(flattenWantlistItem);
  return items.sort((a, b) => String(b.date_added || '').localeCompare(String(a.date_added || '')));
};

module.exports = {
  key: 'new_wantlist_item',
  noun: 'Wantlist Item',
  display: {
    label: 'New Wantlist Item',
    description: 'Triggers when a release is added to your Discogs wantlist.',
  },
  operation: {
    type: 'polling',
    perform,
    sample: {
      id: '249504',
      release_id: 249504,
      rating: 0,
      notes: '',
      date_added: '2024-01-15T12:00:00-08:00',
      title: "Nevermind",
      year: 1991,
      artists: 'Nirvana',
      labels: 'DGC',
      catno: 'DGCD-24425',
      formats: 'CD, Album',
      genres: 'Rock',
      styles: 'Grunge',
      thumb: 'https://i.discogs.com/example.jpg',
      resource_url: 'https://api.discogs.com/releases/249504',
    },
    outputFields: [
      { key: 'id', label: 'Release ID' },
      { key: 'release_id', label: 'Release ID (numeric)' },
      { key: 'title', label: 'Title' },
      { key: 'artists', label: 'Artists' },
      { key: 'year', label: 'Year' },
      { key: 'labels', label: 'Labels' },
      { key: 'catno', label: 'Catalog Number' },
      { key: 'formats', label: 'Formats' },
      { key: 'notes', label: 'Notes' },
      { key: 'date_added', label: 'Date Added' },
      { key: 'thumb', label: 'Thumbnail URL' },
      { key: 'resource_url', label: 'Resource URL' },
    ],
  },
};

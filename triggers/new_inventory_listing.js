const { apiUrl } = require('../lib/request');
const { getUsername } = require('../lib/identity');
const { flattenListing } = require('../lib/format');
const { listingStatusFilterChoices } = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const params = {
    sort: 'listed',
    sort_order: 'desc',
    per_page: 50,
    page: 1,
  };

  if (bundle.inputData.status) {
    params.status = bundle.inputData.status;
  }

  const response = await z.request({
    url: apiUrl(`/users/${encodeURIComponent(username)}/inventory`),
    params,
  });

  return (response.data.listings || []).map(flattenListing);
};

module.exports = {
  key: 'new_inventory_listing',
  noun: 'Inventory Listing',
  display: {
    label: 'New Inventory Listing',
    description: 'Triggers when a new listing appears in your Discogs inventory.',
  },
  operation: {
    type: 'polling',
    perform,
    inputFields: [
      {
        key: 'status',
        label: 'Listing Status',
        type: 'string',
        required: false,
        choices: listingStatusFilterChoices,
        helpText: 'Optional. Filter inventory by status (e.g. For Sale, Draft).',
      },
    ],
    sample: {
      id: '41578241',
      status: 'For Sale',
      condition: 'Near Mint (NM or M-)',
      sleeve_condition: 'Near Mint (NM or M-)',
      price_amount: 25,
      price_currency: 'USD',
      comments: 'Includes original insert.',
      allow_offers: true,
      ships_from: 'United States',
      posted: '2024-01-15T12:00:00-08:00',
      uri: 'https://www.discogs.com/sell/item/41578241',
      resource_url: 'https://api.discogs.com/marketplace/listings/41578241',
      release_id: 249504,
      release_title: 'Nevermind',
      artist: 'Nirvana',
      label: 'DGC',
      year: 1991,
      format: 'CD, Album',
      thumb: 'https://i.discogs.com/example.jpg',
    },
    outputFields: [
      { key: 'id', label: 'Listing ID' },
      { key: 'status', label: 'Status' },
      { key: 'condition', label: 'Media Condition' },
      { key: 'sleeve_condition', label: 'Sleeve Condition' },
      { key: 'price_amount', label: 'Price' },
      { key: 'price_currency', label: 'Currency' },
      { key: 'release_id', label: 'Release ID' },
      { key: 'release_title', label: 'Release Title' },
      { key: 'artist', label: 'Artist' },
      { key: 'posted', label: 'Listed At' },
      { key: 'uri', label: 'Listing URL' },
    ],
  },
};

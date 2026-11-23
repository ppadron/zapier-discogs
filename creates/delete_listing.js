const { apiUrl } = require('../lib/request');

const perform = async (z, bundle) => {
  const listingId = bundle.inputData.listing_id;

  await z.request({
    method: 'DELETE',
    url: apiUrl(`/marketplace/listings/${listingId}`),
  });

  return {
    id: String(listingId),
    listing_id: Number(listingId),
    deleted: true,
  };
};

module.exports = {
  key: 'delete_listing',
  noun: 'Listing',
  display: {
    label: 'Delete Listing',
    description: 'Deletes a Discogs Marketplace listing from your inventory.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'listing_id',
        label: 'Listing ID',
        type: 'integer',
        required: true,
      },
    ],
    sample: {
      id: '41578241',
      listing_id: 41578241,
      deleted: true,
    },
  },
};

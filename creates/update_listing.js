const { apiUrl } = require('../lib/request');
const {
  mediaConditionChoices,
  sleeveConditionChoices,
  listingStatusCreateChoices,
} = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const listingId = bundle.inputData.listing_id;
  const body = {};

  if (bundle.inputData.condition) body.condition = bundle.inputData.condition;
  if (bundle.inputData.sleeve_condition) {
    body.sleeve_condition = bundle.inputData.sleeve_condition;
  }
  if (bundle.inputData.price !== undefined && bundle.inputData.price !== '') {
    body.price = Number(bundle.inputData.price);
  }
  if (bundle.inputData.status) body.status = bundle.inputData.status;
  if (bundle.inputData.comments !== undefined) body.comments = bundle.inputData.comments;
  if (bundle.inputData.allow_offers !== undefined && bundle.inputData.allow_offers !== '') {
    body.allow_offers = Boolean(bundle.inputData.allow_offers);
  }
  if (bundle.inputData.external_id !== undefined) {
    body.external_id = bundle.inputData.external_id;
  }
  if (bundle.inputData.location !== undefined) body.location = bundle.inputData.location;
  if (bundle.inputData.weight !== undefined && bundle.inputData.weight !== '') {
    body.weight = Number(bundle.inputData.weight);
  }
  if (
    bundle.inputData.format_quantity !== undefined &&
    bundle.inputData.format_quantity !== ''
  ) {
    body.format_quantity = Number(bundle.inputData.format_quantity);
  }

  const response = await z.request({
    method: 'POST',
    url: apiUrl(`/marketplace/listings/${listingId}`),
    body,
  });

  // Discogs may return empty body on success; return useful echo + any payload
  return {
    id: String(listingId),
    listing_id: Number(listingId),
    ...(response.data || {}),
    ...body,
  };
};

module.exports = {
  key: 'update_listing',
  noun: 'Listing',
  display: {
    label: 'Update Listing',
    description: 'Updates an existing Discogs Marketplace listing.',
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
      {
        key: 'condition',
        label: 'Media Condition',
        type: 'string',
        required: false,
        choices: mediaConditionChoices,
      },
      {
        key: 'sleeve_condition',
        label: 'Sleeve Condition',
        type: 'string',
        required: false,
        choices: sleeveConditionChoices,
      },
      {
        key: 'price',
        label: 'Price',
        type: 'number',
        required: false,
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: [
          ...listingStatusCreateChoices,
          { label: 'Expired', sample: 'Expired', value: 'Expired' },
        ],
      },
      {
        key: 'comments',
        label: 'Comments',
        type: 'text',
        required: false,
      },
      {
        key: 'allow_offers',
        label: 'Allow Offers',
        type: 'boolean',
        required: false,
      },
      {
        key: 'external_id',
        label: 'External ID',
        type: 'string',
        required: false,
      },
      {
        key: 'location',
        label: 'Location',
        type: 'string',
        required: false,
      },
      {
        key: 'weight',
        label: 'Weight (grams)',
        type: 'number',
        required: false,
      },
      {
        key: 'format_quantity',
        label: 'Format Quantity',
        type: 'integer',
        required: false,
      },
    ],
    sample: {
      id: '41578241',
      listing_id: 41578241,
      price: 22.5,
      status: 'For Sale',
      condition: 'Very Good Plus (VG+)',
    },
  },
};

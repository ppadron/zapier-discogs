const { apiUrl } = require('../lib/request');
const {
  mediaConditionChoices,
  sleeveConditionChoices,
  listingStatusCreateChoices,
} = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const body = {
    release_id: Number(bundle.inputData.release_id),
    condition: bundle.inputData.condition,
    price: Number(bundle.inputData.price),
    status: bundle.inputData.status || 'For Sale',
  };

  if (bundle.inputData.sleeve_condition) {
    body.sleeve_condition = bundle.inputData.sleeve_condition;
  }
  if (bundle.inputData.comments) body.comments = bundle.inputData.comments;
  if (bundle.inputData.allow_offers !== undefined && bundle.inputData.allow_offers !== '') {
    body.allow_offers = Boolean(bundle.inputData.allow_offers);
  }
  if (bundle.inputData.external_id) body.external_id = bundle.inputData.external_id;
  if (bundle.inputData.location) body.location = bundle.inputData.location;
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
    url: apiUrl('/marketplace/listings'),
    body,
  });

  return {
    id: String(response.data.listing_id),
    listing_id: response.data.listing_id,
    resource_url: response.data.resource_url,
    release_id: body.release_id,
    status: body.status,
    price: body.price,
    condition: body.condition,
  };
};

module.exports = {
  key: 'create_listing',
  noun: 'Listing',
  display: {
    label: 'Create Listing',
    description: 'Creates a new Discogs Marketplace inventory listing.',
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
        key: 'condition',
        label: 'Media Condition',
        type: 'string',
        required: true,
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
        required: true,
        helpText: 'Price in your seller currency.',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: listingStatusCreateChoices,
        default: 'For Sale',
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
        helpText: 'Private storage location (visible only to you).',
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
      resource_url: 'https://api.discogs.com/marketplace/listings/41578241',
      release_id: 249504,
      status: 'For Sale',
      price: 25,
      condition: 'Near Mint (NM or M-)',
    },
  },
};

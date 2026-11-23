const { apiUrl } = require('../lib/request');

const perform = async (z, bundle) => {
  const releaseId = bundle.inputData.release_id;
  const response = await z.request({
    url: apiUrl(`/marketplace/price_suggestions/${releaseId}`),
  });

  const suggestions = response.data || {};
  const rows = Object.keys(suggestions).map((condition) => {
    const entry = suggestions[condition] || {};
    return {
      id: `${releaseId}-${condition}`,
      release_id: Number(releaseId),
      condition,
      price_amount: entry.value,
      price_currency: entry.currency,
    };
  });

  return rows;
};

module.exports = {
  key: 'get_price_suggestions',
  noun: 'Price Suggestion',
  display: {
    label: 'Get Price Suggestions',
    description: 'Gets Discogs Marketplace price suggestions for a release by condition.',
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
      id: '249504-Mint (M)',
      release_id: 249504,
      condition: 'Mint (M)',
      price_amount: 40.5,
      price_currency: 'USD',
    },
  },
};

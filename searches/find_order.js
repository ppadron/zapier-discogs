const { apiUrl } = require('../lib/request');
const { flattenOrder } = require('../lib/format');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: apiUrl(`/marketplace/orders/${encodeURIComponent(bundle.inputData.order_id)}`),
  });

  return [flattenOrder(response.data)];
};

module.exports = {
  key: 'find_order',
  noun: 'Order',
  display: {
    label: 'Find Order',
    description: 'Finds a Discogs Marketplace order by ID.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'order_id',
        label: 'Order ID',
        type: 'string',
        required: true,
        helpText: 'Order ID in the form sellerId-orderNumber, e.g. 123-1.',
      },
    ],
    sample: {
      id: '1-1',
      status: 'Payment Received',
      total_amount: 25.5,
      total_currency: 'USD',
      buyer_username: 'buyer_example',
      uri: 'https://www.discogs.com/sell/order/1-1',
    },
  },
};

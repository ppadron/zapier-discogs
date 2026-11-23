const { apiUrl } = require('../lib/request');
const { flattenOrder } = require('../lib/format');
const { orderStatusChoices } = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const params = {
    sort: 'created',
    sort_order: 'desc',
    per_page: 50,
    page: 1,
  };

  if (bundle.inputData.status) {
    params.status = bundle.inputData.status;
  }

  const response = await z.request({
    url: apiUrl('/marketplace/orders'),
    params,
  });

  return (response.data.orders || []).map(flattenOrder);
};

module.exports = {
  key: 'new_order',
  noun: 'Order',
  display: {
    label: 'New Order',
    description: 'Triggers when you receive a new Discogs Marketplace order.',
  },
  operation: {
    type: 'polling',
    perform,
    inputFields: [
      {
        key: 'status',
        label: 'Order Status',
        type: 'string',
        required: false,
        choices: orderStatusChoices,
        helpText: 'Optional. Only return orders with this status.',
      },
    ],
    sample: {
      id: '1-1',
      status: 'New Order',
      created: '2024-01-15T12:00:00-08:00',
      last_activity: '2024-01-15T12:00:00-08:00',
      shipping_amount: 5,
      shipping_currency: 'USD',
      total_amount: 25.5,
      total_currency: 'USD',
      fee_amount: 2.55,
      fee_currency: 'USD',
      buyer_id: 123,
      buyer_username: 'buyer_example',
      seller_id: 456,
      seller_username: 'seller_example',
      items_count: 1,
      items_summary: 'Nevermind x1',
      uri: 'https://www.discogs.com/sell/order/1-1',
      resource_url: 'https://api.discogs.com/marketplace/orders/1-1',
      next_status: 'Buyer Contacted, Invoice Sent',
    },
    outputFields: [
      { key: 'id', label: 'Order ID' },
      { key: 'status', label: 'Status' },
      { key: 'created', label: 'Created' },
      { key: 'total_amount', label: 'Total Amount' },
      { key: 'total_currency', label: 'Total Currency' },
      { key: 'shipping_amount', label: 'Shipping Amount' },
      { key: 'buyer_username', label: 'Buyer Username' },
      { key: 'items_summary', label: 'Items Summary' },
      { key: 'uri', label: 'Order URL' },
    ],
  },
};

const { apiUrl } = require('../lib/request');
const { orderStatusChoices } = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const orderId = bundle.inputData.order_id;
  const body = {};

  if (bundle.inputData.message) body.message = bundle.inputData.message;
  if (bundle.inputData.status) body.status = bundle.inputData.status;

  if (!body.message && !body.status) {
    throw new z.errors.Error(
      'Provide a message and/or a status update.',
      'InvalidInput',
      400
    );
  }

  const response = await z.request({
    method: 'POST',
    url: apiUrl(`/marketplace/orders/${encodeURIComponent(orderId)}/messages`),
    body,
  });

  const data = response.data || {};
  return {
    id: String(data.id || `${orderId}-${Date.now()}`),
    order_id: String(orderId),
    message: data.message || body.message || '',
    status: data.status || body.status || '',
    timestamp: data.timestamp,
    type: data.type,
    ...data,
  };
};

module.exports = {
  key: 'add_order_message',
  noun: 'Order Message',
  display: {
    label: 'Add Order Message',
    description:
      'Adds a message to a Discogs Marketplace order, optionally updating status at the same time.',
  },
  operation: {
    perform,
    inputFields: [
      {
        key: 'order_id',
        label: 'Order ID',
        type: 'string',
        required: true,
      },
      {
        key: 'message',
        label: 'Message',
        type: 'text',
        required: false,
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: orderStatusChoices,
        helpText: 'Optional status change sent with the message.',
      },
    ],
    sample: {
      id: '123',
      order_id: '1-1',
      message: 'Shipped today via USPS.',
      status: 'Shipped',
      type: 'message',
      timestamp: '2024-01-15T12:00:00-08:00',
    },
  },
};

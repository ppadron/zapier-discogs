const { apiUrl } = require('../lib/request');
const { flattenOrder } = require('../lib/format');
const { orderStatusChoices, trackingCarrierChoices } = require('../lib/dropdowns');

const perform = async (z, bundle) => {
  const orderId = bundle.inputData.order_id;
  const body = {};

  if (bundle.inputData.status) body.status = bundle.inputData.status;
  if (bundle.inputData.shipping !== undefined && bundle.inputData.shipping !== '') {
    body.shipping = Number(bundle.inputData.shipping);
  }

  if (bundle.inputData.tracking_number) {
    body.tracking = {
      number: bundle.inputData.tracking_number,
    };
    if (bundle.inputData.tracking_carrier) {
      body.tracking.carrier = bundle.inputData.tracking_carrier;
    }
  }

  const response = await z.request({
    method: 'POST',
    url: apiUrl(`/marketplace/orders/${encodeURIComponent(orderId)}`),
    body,
  });

  return flattenOrder(response.data);
};

module.exports = {
  key: 'update_order',
  noun: 'Order',
  display: {
    label: 'Update Order',
    description: 'Updates a Discogs Marketplace order (status, shipping, or tracking).',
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
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: orderStatusChoices,
        helpText:
          'Cannot set status and shipping in the same request. Prefer next_status values from Find Order when possible.',
      },
      {
        key: 'shipping',
        label: 'Shipping Amount',
        type: 'number',
        required: false,
        helpText:
          'Setting shipping invoices the buyer and sets status to Invoice Sent.',
      },
      {
        key: 'tracking_number',
        label: 'Tracking Number',
        type: 'string',
        required: false,
      },
      {
        key: 'tracking_carrier',
        label: 'Tracking Carrier',
        type: 'string',
        required: false,
        choices: trackingCarrierChoices,
      },
    ],
    sample: {
      id: '1-1',
      status: 'Shipped',
      total_amount: 25.5,
      total_currency: 'USD',
      buyer_username: 'buyer_example',
      uri: 'https://www.discogs.com/sell/order/1-1',
    },
  },
};

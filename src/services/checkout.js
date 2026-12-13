export const createCheckoutSession = async (items) => {
  const response = await fetch('/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: items.map(({ id, quantity }) => ({ id, quantity: quantity || 1 })),
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) {
    throw new Error(data.error || 'Could not start secure checkout');
  }

  return data.url;
};

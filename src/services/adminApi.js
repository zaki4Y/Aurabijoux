export const adminFetch = (url, options = {}) => {
  return fetch(url, {
    ...options,
    credentials: 'same-origin',
    headers: {
      ...options.headers,
    },
  });
};

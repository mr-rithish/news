export const createPageUrl = (page, params = {}) => {
  if (page.includes('?')) {
    // If page already contains query string, return as is
    return `/${page}`;
  }
  const baseUrl = page.toLowerCase().replace(/\s+/g, '-');
  const queryString = new URLSearchParams(params).toString();
  return `/${baseUrl}${queryString ? `?${queryString}` : ''}`;
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

const WA_NUMBER = process.env.REACT_APP_WA_NUMBER || '919876543210';

export const buildWhatsAppUrl = (item = null) => {
  let message;
  if (item) {
    message =
      `Hi Shagun! I'm interested in *${item.title}* ` +
      `(Category: ${item.category}, Price: ${item.displayPrice}). ` +
      `Could you please share more details and availability?`;
  } else {
    message = 'Hi Shagun! I would like to know more about your wedding services.';
  }
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const openWhatsApp = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

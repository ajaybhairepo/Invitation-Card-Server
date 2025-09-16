exports.generateShareLink = (cardId, platform) => {
  const baseUrl = `https://yourdomain.com/card/${cardId}`;
  switch (platform) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(baseUrl)}`;
    case "messenger":
      return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        baseUrl
      )}`;
    default:
      return baseUrl;
  }
};

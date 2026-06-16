export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

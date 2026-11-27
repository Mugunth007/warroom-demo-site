// Shared pricing and health check core logic
function computeOrderSummary(items, options = {}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const taxRate = options.taxConfig?.rate ?? 0;
  const tax = Number((subtotal * taxRate).toFixed(2));
  return {
    status: "ok",
    subtotal,
    tax,
    total: Number((subtotal + tax).toFixed(2)),
  };
}

module.exports = { computeOrderSummary };

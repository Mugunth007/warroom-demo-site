const { computeOrderSummary } = require("../lib/pricing");

module.exports = function handler(req, res) {
  try {
    const sample = computeOrderSummary([{ name: "Pro Plan", price: 49, qty: 1 }]);
    res.status(200).json({
      service: "warroom-demo-site",
      healthy: true,
      sample_order: sample,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      service: "warroom-demo-site",
      healthy: false,
      error: err.message,
      stack: err.stack,
    });
  }
};

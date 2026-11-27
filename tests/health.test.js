const test = require("node:test");
const assert = require("node:assert/strict");
const { computeOrderSummary } = require("../lib/pricing");
const healthHandler = require("../api/health");

test("computeOrderSummary defaults tax rate safely when taxConfig is omitted", () => {
  const result = computeOrderSummary([{ name: "Pro Plan", price: 100, qty: 1 }]);
  assert.equal(result.status, "ok");
  assert.equal(result.subtotal, 100);
  assert.equal(result.total, 100);
});

test("/api/health returns HTTP 200 without throwing", () => {
  let statusCode = 0;
  let body = null;
  const mockRes = {
    status(c) { statusCode = c; return this; },
    json(obj) { body = obj; },
  };
  healthHandler({}, mockRes);
  assert.equal(statusCode, 200);
  assert.equal(body.healthy, true);
});

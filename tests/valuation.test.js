const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('../data/financials.json');
const { common, cases } = require('../data/assumptions.json');
const { value, reverse } = require('../model/valuation');
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-8, a + ' differs from ' + b);

test('Historical streams reconcile to QCT and consolidated FY26', () => {
  for (const f of [data.FY2024, data.FY2025, data.FY2026]) {
    near(f.handsets + f.auto + f.iot, f.qct);
  }
  const f = data.FY2026;
  near(f.qct + f.qtl + f.otherRevenue + f.unallocatedRevenue, f.sales);
  near(f.qctEbt + f.qtlEbt + f.otherEbt - 4.858, f.ebit);
  near(f.cfo - f.capex, 8.651);
});

for (const [name, s] of Object.entries(cases)) {
  test(name + ' operating bridge and discounted cash flows', () => {
    const r = value(data, common, s);
    for (const y of r.years.slice(0, 3)) {
      near(y.qctEbt, 10.101 - y.lost + y.autoGain + y.iotGain + y.dcProfit + y.adjustment);
    }
    for (const y of r.years) near(y.fcff, y.ebit * 0.83 - y.netCapex - y.workingCapital);
    near(r.perShare * 1.07, r.explicit + r.terminalPV - 6.44);
    assert.ok(value(data, common, s, {wacc: r.wacc + 0.01}).perShare < r.perShare);
  });
  test(name + ' reverse paths reprice the stock', () => {
    const hurdle = reverse(data, common, s);
    near(value(data, common, s, {marginShift:hurdle.shift}).perShare, data.market.price);
    if (hurdle.dc !== null) near(value(data, common, s, {dc29:hurdle.dc}).perShare, data.market.price);
  });
}
test('Reject divergent perpetuities and invalid sales', () => {
  for (const options of [{wacc:0.03}, {dc29:-1}, {terminalGrowth:0.18}]) {
    assert.throws(() => value(data, common, cases.Base, options), RangeError);
  }
});

const { compare } = require('../model/competition');
const peerData = require('../data/competition.json');
test('Peer snapshot uses the quote date, excludes QCOM from the median and matches beta', () => {
  assert.equal(peerData.asOf, data.market.closeDate);
  near(peerData.companies[0].beta5y, common.beta);
  const peers = compare(data, common, cases.Base);
  near(peers.multiples.forwardPE.median, (13.80 + 17.71) / 2);
  near(peers.multiples.evEbitda.median, (12.78 + 27.08) / 2);
  near(peers.autoGap.latest, 0.08);
  assert.deepEqual(peers.unitGap, [9, 10, 11, 8, 5]);
});
test('Implied cost of capital recovers the close and the higher beta reduces value', () => {
  const { impliedWacc, sensitivity } = compare(data, common, cases.Base);
  near(value(data, common, cases.Base, { wacc: impliedWacc }).perShare, data.market.price);
  assert.ok(sensitivity.observed.fairValue < sensitivity.priorBeta.fairValue);
});

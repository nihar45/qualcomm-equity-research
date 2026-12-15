const { value, reverse } = require('./valuation');
const market = require('../data/competition.json');

function compare(data, common, base) {
  const [qcom, ...peers] = market.companies;
  const forwardEPS = data.market.price / qcom.forwardPE;
  const multiples = {};
  for (const metric of ['trailingPE', 'forwardPE', 'evEbitda']) {
    const sorted = peers.map(peer => peer[metric]).sort((a,b) => a-b);
    const median = (sorted[1] + sorted[2]) / 2;
    multiples[metric] = { median, relative: qcom[metric] / median - 1 };
  }
  const referencePrices = peers.map(peer => ({
    ticker: peer.ticker, priceAtPeerPE: peer.forwardPE * forwardEPS
  }));
  const { shipments, quarterly: q } = market;
  const unitGap = shipments.MediaTek.map((share, i) => share - shipments.Qualcomm[i]);
  const autoGap = {
    prior: q.nxpAutoSep25 - q.qualcommAutoSep25,
    latest: q.nxpAutoSep26 - q.qualcommAutoSep26
  };
  const sensitivity = {};
  function evaluate(name, assumptions, scenario = base, options = {}) {
    const result = value(data, assumptions, scenario, options);
    const hurdle = reverse(data, assumptions, scenario, options);
    sensitivity[name] = { wacc: result.wacc, fairValue: result.perShare,
      gap: result.gap, requiredMargin: hurdle.margin };
  }
  evaluate('priorRiskInputs', { ...common, beta: 1.20, erp: 0.0475 });
  evaluate('priorBeta', { ...common, beta: 1.20 });
  evaluate('beta150', { ...common, beta: 1.50 });
  evaluate('observed', common);
  evaluate('beta200', { ...common, beta: 2.00 });
  for (const margin of [0.30, 0.50]) {
    evaluate('handset' + margin, common, { ...base, handsetMargin: margin });
  }
  evaluate('autoLower', common, { ...base, autoMargin: 0.20 });
  evaluate('iotLower', common, { ...base, iotMargin: 0.23 });
  evaluate('dcLower', common, { ...base, dcMargin: [-0.05, 0.12, 0.16] });
  evaluate('androidFlat', common, { ...base, otherHandsetGrowth: [-0.04, 0, 0] });
  const richMix = { ...base, iot: [8, 9.4, 15], dc: [5, 8, 15] };
  const shift = 0.30 - value(data, common, richMix).years[2].qctMargin;
  evaluate('mixAndMargin', common, richMix, { marginShift: shift });
  evaluate('mixAndMarginLowerRisk', { ...common, beta: 1.50 }, richMix, { marginShift: shift });
  // Holding operating expectations fixed, find the discount rate consistent with the price.
  let lower = common.terminalGrowth + 0.00001;
  let upper = 0.50;
  const priceAtRate = wacc => value(data, common, base, { wacc }).perShare;
  if (priceAtRate(lower) < data.market.price || priceAtRate(upper) > data.market.price) {
    throw new RangeError('Observed price falls outside the discount rate search interval');
  }
  for (let i = 0; i < 55; i++) {
    const middle = (lower + upper) / 2;
    if (priceAtRate(middle) > data.market.price) lower = middle;
    else upper = middle;
  }
  const impliedWacc = (lower + upper) / 2;
  const basePrice = value(data, common, base).perShare;
  const impliedPE = basePrice / forwardEPS;
  return { impliedWacc, multiples, forwardEPS, impliedPE, referencePrices, unitGap, autoGap, sensitivity };
}
module.exports = { compare };

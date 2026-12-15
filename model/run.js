const fs = require('node:fs');
const path = require('node:path');
const { value, capital, reverse } = require('./valuation');
const data = require('../data/financials.json');
const { common, cases } = require('../data/assumptions.json');
const folder = path.join(__dirname, '../analysis');
const base = cases.Base;
const rate = capital(data, common).wacc;
const results = {};
for (const [name, scenario] of Object.entries(cases)) {
  const forecast = value(data, common, scenario);
  const hurdle = reverse(data, common, scenario);
  results[name] = { ...forecast, hurdle };
  console.log(name, forecast.perShare.toFixed(2), 'USD/share');
}

const sensitivity = [0.095, 0.11, rate, 0.135, 0.145].map(wacc => ({
  wacc, prices: [0.02, 0.025, 0.03, 0.035, 0.04].map(terminalGrowth =>
    value(data, common, base, { wacc, terminalGrowth }).perShare),
  requiredMargin: reverse(data, common, base, { wacc }).margin
}));
const frontier = [7, 10, 12, 15, 18, results.Base.hurdle.dc].filter(x => x !== null).map(dc29 => {
  const options = { dc29 };
  const model = value(data, common, base, options);
  const hurdle = reverse(data, common, base, options);
  return { dc29, price: model.perShare, modeled: model.years[2].qctMargin, required: hurdle.margin };
});
const stresses = {};
function stress(name, assumptions, scenario, options = {}) {
  const result = value(data, assumptions, scenario, options);
  stresses[name] = { price: result.perShare, loss: result.years[2].lost,
    margin: result.years[2].qctMargin, required: reverse(data, assumptions, scenario, options).margin };
}
for (const appleProxy of [3, 6]) stress('apple' + appleProxy, { ...common, appleProxy }, base);
for (const tax of [0.14, 0.21]) stress('tax' + tax, { ...common, tax }, base);
for (const terminalRoic of [0.12, 0.24]) stress('roic' + terminalRoic, { ...common, terminalRoic }, base);
stress('workingCapital', { ...common, wcRate: 0.25 }, base);
stress('overhead', { ...common, costBase: 5.1 }, base);
stress('licensing', { ...common, qtlMargin: 0.65 }, base);
stress('delay', common, { ...base, dc: [3, 5, 8], dcMargin: [-0.12, -0.05, 0.12] });
stress('targetMix', common, { ...base, auto: [8.2, 9.2, 10], iot: [8, 9.4, 15], dc: [5, 8, 15] });
stress('targetMargin', common, base, { marginShift: 0.30 - results.Base.years[2].qctMargin });
stress('legacyFlat', common, { ...base, legacyAdjustment: [0, 0, 0] });
const { compare } = require('./competition');
const report = { competition: compare(data, common, base), capital: capital(data, common), results, sensitivity, frontier, stresses };
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(path.join(folder, 'valuation.json'), JSON.stringify(report, null, 2) + '\n');

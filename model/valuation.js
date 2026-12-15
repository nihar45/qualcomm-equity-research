/* USD billions. All rates are decimal. The same engine powers the offline calculator. */
function capital(data, common) {
  const { FY2026: f, market: m } = data;
  const debt = f.currentDebt + f.longDebt;
  const debtWeight = (debt + m.newNotes) / (debt + m.newNotes + m.price * m.shares);
  const equityCost = m.treasury10y + common.beta * common.erp;
  const wacc = (1 - debtWeight) * equityCost + debtWeight * common.debtCost * (1 - common.tax);
  // Issuance proceeds offset new debt dollar for dollar before fees or deployment.
  const bridge = f.cash + f.securities + f.investments * common.investmentCredit - debt;
  return { debtWeight, equityCost, bridge, wacc };
}

function value(data, common, scenario, options = {}) {
  const f = data.FY2026;
  const { bridge, wacc: defaultRate } = capital(data, common);
  const { wacc = defaultRate, terminalGrowth: g = common.terminalGrowth,
    marginShift = 0, dc29 = scenario.dc[2], price = data.market.price } = options;
  if (!(g < wacc && g < common.terminalRoic && g >= 0 && dc29 >= 0)) {
    throw new RangeError('Check terminal growth, hurdle rates and data center sales.');
  }
  const years = [];
  let otherHandsets = f.handsets - common.appleProxy;
  let priorSales = f.sales;
  for (let i = 0; i < 8; i++) {
    const year = 2027 + i;
    let sales, ebit, operations = {};
    if (i < 3) {
      otherHandsets *= 1 + scenario.otherHandsetGrowth[i];
      const apple = common.appleProxy * scenario.appleRetained[i];
      const handsets = apple + otherHandsets;
      const auto = scenario.auto[i], iot = scenario.iot[i];
      const dc = i === 2 ? dc29 : scenario.dc[i];
      const qtl = f.qtl * (1 + scenario.qtlGrowth) ** (i + 1);
      const qct = handsets + auto + iot + dc;
      sales = qct + qtl + common.otherSales;
      const lost = (f.handsets - handsets) * scenario.handsetMargin;
      const autoGain = (auto - f.auto) * scenario.autoMargin;
      const iotGain = (iot - f.iot) * scenario.iotMargin;
      const dcProfit = dc * scenario.dcMargin[i];
      const replacement = autoGain + iotGain + dcProfit;
      const adjustment = scenario.legacyAdjustment[i];
      const qctEbt = f.qctEbt - lost + replacement + adjustment + marginShift * qct * (i + 1) / 3;
      const qtlEbt = qtl * common.qtlMargin;
      const deductions = common.costBase * (1 + common.costGrowth) ** i;
      ebit = qctEbt + qtlEbt - deductions;
      operations = { apple, otherHandsets, handsets, auto, iot, dc, qtl, qct,
        lost, autoGain, iotGain, dcProfit, replacement, adjustment, qctEbt,
        qctMargin: qctEbt / qct, qtlEbt, deductions };
    } else {
      sales = priorSales * (1 + scenario.fadeGrowth[i - 3]);
      ebit = sales * (years[2].ebitMargin + scenario.marginLift * (i - 2) / 5);
    }
    const nopat = ebit * (1 - common.tax);
    const netCapex = sales * common.netCapexRate[i];
    const workingCapital = (sales - priorSales) * common.wcRate;
    const fcff = nopat - netCapex - workingCapital;
    const remaining = i === 0 ? common.stub : 1;
    const discount = (1 + wacc) ** -(common.stub + i);
    const pv = fcff * remaining * discount;
    years.push({ year, ...operations, sales, ebit, ebitMargin: ebit / sales,
      nopat, netCapex, workingCapital, fcff, remaining, discount, pv });
    priorSales = sales;
  }
  const explicit = years.reduce((total, row) => total + row.pv, 0);
  const last = years[7];
  const terminalCash = last.nopat * (1 + g) * (1 - g / common.terminalRoic);
  const terminalPV = terminalCash / (wacc - g) * last.discount;
  const ev = explicit + terminalPV;
  const equity = ev + bridge;
  const perShare = equity / data.market.shares;
  const impliedCash = (price * data.market.shares - bridge - explicit) * (wacc - g) / last.discount;
  return { years, wacc, g, bridge, explicit, terminalCash, terminalPV, ev, equity,
    perShare, gap: perShare / price - 1, impliedCash };
}

// Both paths are affine in the changed variable when all other inputs are fixed.
function reverse(data, common, scenario, options = {}) {
  const price = options.price ?? data.market.price;
  const evaluate = changes => value(data, common, scenario, { ...options, ...changes });
  const start = evaluate({ marginShift: 0 });
  const step = evaluate({ marginShift: 0.01 });
  const shift = 0.01 * (price - start.perShare) / (step.perShare - start.perShare);
  const dc = options.dc29 ?? scenario.dc[2];
  const delta = evaluate({ dc29: dc + 1 }).perShare - start.perShare;
  const solution = dc + (price - start.perShare) / delta;
  return { shift, margin: start.years[2].qctMargin + shift,
    dc: delta > 0 && solution >= 0 ? solution : null,
    perPoint: step.perShare - start.perShare, perBillion: delta };
}

if (typeof module !== 'undefined') module.exports = { capital, value, reverse };

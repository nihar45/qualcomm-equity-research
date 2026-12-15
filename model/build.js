// Package a self-contained calculator that also works without a local server.
const fs = require('node:fs');
const path = require('node:path');
const data = require('../data/financials.json');
const assumptions = require('../data/assumptions.json');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const script = [
  read('valuation.js'),
  'const data = ' + JSON.stringify(data) + ';',
  'const { common, cases } = ' + JSON.stringify(assumptions) + ';'
].join('\n');
const html = read('calculator.template.html').replace('/* bundled inputs */', () => script);
fs.writeFileSync(path.join(__dirname, '../analysis/Qualcomm-Valuation.html'), html);

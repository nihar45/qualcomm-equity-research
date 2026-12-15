# Qualcomm after the modem shift

**NASDAQ · QCOM  |  Equity research  |  15 December 2026**

How much annual profit must Qualcomm earn from automotive, connected devices and data centers to offset weaker handset chip sales by FY2029? What growth would justify the share price?

[Read the 12-page report](report/Qualcomm-Equity-Research.pdf) · [Download the offline calculator](analysis/Qualcomm-Valuation.html?raw=1) · [Check the sources](docs/sources.md)

## Investment thesis

The base case replaces lost handset earnings in FY2028. By FY2029, the three growth businesses add **$4.60B** in annual pretax profit against **$1.58B** lost in handsets. Their $3.02B surplus is measured before changes in legacy pricing and costs. The result depends on an assumed $4.50B of FY2026 Apple-related sales and a 40% decremental margin.

At the December 14 close of **$148.35**, the stock requires more than profit replacement. Base cash flows support **$131.09 per share** at a 9.92% weighted average cost of capital. The price can be reconciled by raising the FY2029 QCT margin from 25.36% to 28.48%, phasing in the uplift over three years. A different path reaches $148.24 with $10B of automotive, $15B of IoT and $15B of data center revenue.

| Operating case | FY29 handsets | FY29 non-handset QCT | FY29 QCT margin | Value today | Gap to close |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bear | $17.47B | $24.30B | 19.9% | $63.53 | −57.2% |
| Base | $20.13B | $33.00B | 25.4% | $131.09 | −11.6% |
| Bull | $21.78B | $41.50B | 28.9% | $187.78 | +26.6% |

These conditional values use the same discount rate and terminal growth. The gap is intrinsic value divided by the closing price less one. The cases have no assigned probabilities.

## Work through the valuation

1. **Read pages 2–3.** Trace handset chips through QCT and device royalties through QTL. Reconcile the 69% sales offset with the decline in pretax profit.
2. **Rebuild the earnings hurdle on pages 4–6.** Multiply the decline in handset sales by the decremental margin. Subtract this loss from incremental auto, IoT and data center earnings. Reconcile chip and licensing results to group operating income.
3. **Value cash flows on pages 7–8.** Deduct taxes, net capital spending and additional working capital. Discount the remaining cash flows and adjust enterprise value for debt, cash and investment holdings.
4. **Invert the model on pages 9–10.** Holding the sales path fixed, solve for the chip margin that produces the closing price. Then change sales and solve again. Use page 11 to track the next earnings release.

Download the HTML file and open it locally in a browser. All inputs and calculations are embedded. Set FY29 data center sales to $15B, then move IoT to $15B. Reset the case and change only the discount rate. Compare how each action changes the market-implied margin.

## Project structure

| Location | Purpose |
| --- | --- |
| [report/](report/) | Dated research note with exhibits, worked examples and linked references |
| [data/financials.json](data/financials.json) | FY2024–26 historical financials and the market snapshot |
| [data/assumptions.json](data/assumptions.json) | Common valuation inputs and three operating cases |
| [model/valuation.js](model/valuation.js) | Operating model, capital structure, discounted cash flow and reverse solutions |
| [model/run.js](model/run.js) | Scenario comparisons, sensitivity matrix and single-factor tests |
| [analysis/valuation.json](analysis/valuation.json) | Full-precision forecasts, cash flows, implied margins and risk tests |
| [analysis/Qualcomm-Valuation.html](analysis/Qualcomm-Valuation.html) | Standalone interactive valuation calculator |
| [docs/sources.md](docs/sources.md) | Source links, accounting conventions and estimate boundaries |
| [tests/](tests/) | Historical reconciliations, cash flow identities and reverse pricing tests |

## Reproduce the analysis

Run from the repository root with Node.js 20 or later. The model uses only built-in modules.

```sh
node model/run.js
node model/build.js
node --test
```

The first command writes the numerical schedules. The second packages the same engine and input files into the calculator. The PDF records the published scenario. After editing assumptions, use the regenerated JSON and HTML for revised values.

The first three forecast years use product sales. FY2030–34 use group growth and margin changes. Arrays for retained Apple revenue and product inputs start in FY2027, the five later growth rates start in FY2030, and net capital spending rates span all eight years. Amounts use USD billions, shares use billions, and rates use decimals.

## Valuation mechanics

- **Operating profit** starts with FY2026 QCT earnings, subtracts lost handset profit and adds automotive and IoT increments, full data center profit and the net effect of legacy pricing and costs. QTL profit enters separately. Central costs include stock compensation.
- **Free cash flow to the firm** equals operating profit after tax less net capital spending and incremental working capital. The first year includes 78% of the annual cash flow. Terminal cash flow uses a reinvestment rate of growth divided by the return on new capital.
- **Reverse valuation** uses the change in price per percentage point of chip margin, ramped by one-third each year through FY2029. The alternative data center calculation varies FY2029 sales alone and carries the revised starting point forward. Both relationships are linear under the fixed assumptions. The tests reprice the solutions to the observed quote.

Data center sales enter QCT in FY2027. Product profit margins and Apple exposure are estimates. The main uncertainties are the cost of scaling new products, customer concentration and long-run reinvestment. About 65% of base enterprise value comes from the terminal period.

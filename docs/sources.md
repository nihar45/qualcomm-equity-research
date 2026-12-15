# Source register and reporting conventions

The valuation uses the last completed trading session before 15 December 2026. Historical figures in [financials.json](../data/financials.json) divide reported USD millions by 1,000. Dollar values are billions except per-share prices. Shares are billions. Rates in JSON are fractions.

## Financials and company expectations

1. [Qualcomm FY2026 Form 10-K](https://investor.qualcomm.com/files/content_files/QCOM-09-27-26-10-K_Final-v2-IR.pdf) · [SEC filing index](https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/0000804328-26-000128-index.htm)
   - The cover gives 1,070 million shares at November 2. The income statement gives 1,073 million weighted diluted shares for FY2026. Use the former for valuation and the latter in the illustrative historical EPS adjustment.
   - MD&A, FY2026 overview and QCT results explain the valuation allowance, inventory adjustments and automotive contributions. Financial statements F-3 through F-6 provide cash, securities, debt, EBIT, net income, CFO, capex, stock compensation and depreciation and amortization. Capex uses a positive spending convention.
   - Note 2 supplies equity method and non-marketable investment balances, product revenue and customer concentration. Note 8 provides segment costs, profit, geographic attribution, nonreportable operations, the move of data centers into QCT and the reconciliation to consolidated results.
2. [FY2026 fourth-quarter results](https://investor.qualcomm.com/files/content_files/FY2026-4th-Quarter-Earnings-Release.pdf), pp. 1–3. Q4 automotive revenue of $1.990B, QTL agreements, pricing and Q1 guidance. Fiscal 2026 ended September 27.
3. [November 4 conference call](https://s204.q4cdn.com/645488518/files/content_files/Q4FY26-Earnings-Conference-Call_Transcript_11-5-26_Final.pdf). CFO prepared remarks and the Q&A on data center mix, operating leverage, pricing and the 30% chip margin objective. Management expects $5B of FY2027 data center sales and $15B in FY2029. The $7B exit rate annualizes a quarter. The model uses no incremental revenue from the headline Amazon opportunity outside the data center path.
4. [Investor Day diversification targets](https://investor.qualcomm.com/news-events/press-releases/news-details/2026/Qualcomm-Accelerates-Diversification-with-Comprehensive-Strategy-for-Data-Center-and-Sees-Multiple-Inflection-Points-Over-the-Next-3-to-5-Years/default.aspx). The FY2029 objectives include $40B of non-handset revenue, $10B of automotive revenue and more than $14B in IoT. The $15B IoT allocation in the target mix is illustrative.
5. [November financing, SEC Form 8-K](https://www.sec.gov/Archives/edgar/data/804328/000110465926127163/tm2629667d1_8k.htm), Item 1.01. $4B principal across five notes. Gross debt weights include the notes. Proceeds net against issuance in the enterprise-to-equity adjustment before deployment or fees.

## Market inputs

6. [Stock Analysis historical prices](https://stockanalysis.com/stocks/qcom/history/), QCOM, December 14, 2026. Open $155.07, high $155.71, low $148.28, close $148.35.
7. [Investing.com historical quote](https://ca.investing.com/equities/qualcomm-inc-historical-data), same date and closing price. Historical feeds roll forward. Select the valuation date to retrieve the observation.
8. [Federal Reserve Bank of St. Louis, FRED series DGS10](https://fred.stlouisfed.org/series/DGS10), December 14, 2026. The 10-year nominal Treasury yield was 4.86%.

## Analytical boundaries

The [scenario file](../data/assumptions.json) contains estimates. The Apple proxy, retained fractions, product-level margins, expense path, capital intensity, risk premium, beta, normalized tax rate, reinvestment returns and terminal growth all involve judgment. Management targets appear as benchmarks. The 30% margin case assumes attainment in FY2029 for sensitivity purposes.

The FY2026 QCT starting point excludes the data center business. The forecast includes its full estimated pretax result once. The FY2026 nonreportable loss also includes other operations. Residual other revenue and central expenses therefore use a reset estimate. The contribution bridge measures the change from reported FY2026 chip EBT, with no separate credit for the earlier nonreportable loss. Holding the September balance sheet and November share count fixed leaves potential timing differences.

A permanent loss of one dollar of handset sales can reduce pretax profit by more than the segment's average margin because engineering costs can remain fixed. The reverse calculation holds interest rates, cost structure and other inputs constant along each stated path. At extreme inputs the algebra may imply economically implausible margins.

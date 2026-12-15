# Source register and reporting conventions

The valuation uses the closing price on 15 December 2026. Historical figures in [financials.json](../data/financials.json) divide reported USD millions by 1,000. Dollar values are billions except per-share prices. Shares are billions. Rates in JSON are fractions.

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

6. [Stock Analysis — QCOM price history](https://stockanalysis.com/stocks/qcom/history/). Regular-session closes of $148.35 on December 14 and $145.98 on December 15, 2026.
7. [Investing.com — QCOM historical data](https://ca.investing.com/equities/qualcomm-inc-historical-data). Independent closing-price check. Select December 15, 2026 in the historical table.
8. [US Treasury — Daily par yield curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612). December 15, 2026. The ten-year yield was 4.84%. The preceding session’s yield was 4.86%.

## Market structure and competition

9. [Counterpoint Research — Global smartphone SoC tracker](https://counterpointresearch.com/en/insights/global-smartphone-apsoc-market-share-quarterly). Quarterly shipment share by vendor, Q3 2025 through Q3 2026. Units exclude standalone modems.
10. [MediaTek — Q3 2026 conference transcript](https://www.mediatek.com/hubfs/MediaTek-Assets/Pdfs/Quarterly%20Earnings%20Release/2026/Quarterly%20Earnings%20Release-2026Q3/%E8%AA%AA%E6%98%8E%E6%9C%83%E9%80%90%E5%AD%97%E7%A8%BF.pdf). Mobile revenue mix, year-over-year change and Dimensity flagship launches.
11. [NXP Semiconductors — Q3 2026 Form 10-Q](https://investors.nxp.com/static-files/aa2ef14d-3e56-4344-b433-da6f7d2254c7). MD&A, revenue by end market. September automotive sales and changes in product mix.
12. [Broadcom — Q4 FY2026 earnings, SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm). November 1 quarter. AI semiconductor sales of $22.3B and group revenue of $35.442B.
13. [NVIDIA — Q3 FY2027 financial results](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx). October 25 quarter. Data center revenue of $107.6B and total revenue of $115.8B.
14. [Qualcomm — aiMotive acquisition closing](https://www.qualcomm.com/news/releases/2026/12/-qualcomm-completes-aimotive-acquisition--building-on-snapdragon). December 15 announcement. Driving, parking and simulation capabilities acquired from Stellantis.

## Cost of capital and trading multiples

15. [Kroll — US equity risk premium and risk-free rate policy](https://www.kroll.com/en/reports/cost-of-capital/recommended-us-equity-risk-premium-and-corresponding-risk-free-rates). September 10 report. Kroll reaffirmed a 5.0% premium and recommends prevailing spot rates.
16. [S&P Global Market Intelligence — Qualcomm](https://stockanalysis.com/stocks/qcom/statistics/). Five-year equity beta, trailing and forward P/E, and enterprise value to EBITDA.
17. [S&P Global Market Intelligence — MediaTek](https://stockanalysis.com/quote/tpe/2454/statistics/). Taiwan listing 2454. Multiples and five-year beta as displayed on December 15.
18. [S&P Global Market Intelligence — NXP](https://stockanalysis.com/stocks/nxpi/statistics/). Nasdaq listing NXPI. Multiples and five-year beta as displayed on December 15.
19. [S&P Global Market Intelligence — Broadcom](https://stockanalysis.com/stocks/avgo/statistics/). Nasdaq listing AVGO. Multiples and five-year beta as displayed on December 15.
20. [S&P Global Market Intelligence — NVIDIA](https://stockanalysis.com/stocks/nvda/statistics/). Nasdaq listing NVDA. Multiples and five-year beta as displayed on December 15.

## Additional segment disclosures

21. [Broadcom — Q3 FY2026 Form 10-Q](https://investors.broadcom.com/static-files/96641754-401f-4090-a4ab-210728c83a28). MD&A, pages 25–26. Custom accelerators and networking solutions for large computing customers.

The five trading screens identify S&P Global Market Intelligence as their financial data provider. These are live pages. [The December 15 snapshot](../data/competition.json) preserves the inputs used in the report. Trailing P/E, forward P/E and EV/EBITDA are the displayed vendor ratios. Different earnings definitions, currencies, fiscal calendars and pricing times affect comparability. Rounding and provider adjustments can produce differences from ratios calculated using standalone accounts. Forward earnings of $9.62 are implied by price divided by the vendor multiple. Peer comparisons exclude QCOM, use unrounded medians of the middle two observations and hold that earnings denominator fixed.

The [September Kroll recommendation](https://edge.sitecorecloud.io/krollllc17bf0-kroll6fee-proda464-0e9b/media/cost-of-capital/kroll-cost-of-capital-recommendations-updated-to-use-spot-risk-free-rates-september-2026.pdf) supplies the 5% US equity risk premium. The December 15 Treasury ten-year yield is a duration convention. The model uses the five-year historical beta for every period, including the terminal value. [The previous model](https://github.com/nihar45/qualcomm-equity-research/tree/ea4969e45a35c5ee8b538451005a7af8fb6a3479) used a 1.20 beta and a 4.75% premium. The scenario named priorRiskInputs holds the current Treasury yield and closing price fixed to isolate the effect of those two inputs.

## Analytical boundaries

The [scenario file](../data/assumptions.json) contains estimates. The Apple proxy, retained fractions, product-level margins, expense path, capital intensity, risk premium, beta, normalized tax rate, reinvestment returns and terminal growth all involve judgment. Management targets appear as benchmarks. The 30% margin case assumes attainment in FY2029 for sensitivity purposes.

The FY2026 QCT starting point excludes the data center business. The forecast includes its full estimated pretax result once. The FY2026 nonreportable loss also includes other operations. Residual other revenue and central expenses therefore use a reset estimate. The contribution bridge measures the change from reported FY2026 chip EBT, with no separate credit for the earlier nonreportable loss. Holding the September balance sheet and November share count fixed leaves potential timing differences.

A permanent loss of one dollar of handset sales can reduce pretax profit by more than the segment's average margin because engineering costs can remain fixed. The reverse calculation holds interest rates, cost structure and other inputs constant along each stated path. At extreme inputs the algebra may imply economically implausible margins.

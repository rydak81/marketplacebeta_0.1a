# MB-MIX-001 v1 · MarketplaceBeta Research · December 24, 2026

Decision: investigate allocation or commission a creative change? Synthetic test of summary arithmetic, independent of platform software. We made up two disjoint video groups for the same item, equal total views (10,000 per week) and attributed USD merchandise value per thousand views ($100, $20 then $110, $30). No real accounts, returns, ad costs or model responses. A and B are fixed video sets. Attribution is exclusive by construction.

Protocol before execution: vary A from 10% to 90% of views in five-point steps in each week, B the remainder. Enumerate the full Cartesian grid. Count strict blended declines while both group rates rise. Compare with constant shares and a zero rate-change control. Check the counts against an independent inequality using the $80 gap and $10 lift. The grid is a stress test, not a distribution of shops. No missing data or exclusions in the grid. Use week one shares for the fixed comparison and week two rates for the mix effect. With different rate changes a different reference week can change the decomposition.

From the downloaded directory use Python 3.11+ with no packages:
    sha256sum -c SHA256SUMS
    python3 replay.py > check.json
    diff results.json check.json
    python3 replay.py sample.csv

Expected: 289 pairs, 17 unchanged splits. The example returns 84, 46 and 94 dollars per thousand views (before, after and after with prior shares), +10 within, -48 mix. See results.json for the complete grid and controls. Percentages in the grid refer to A's share of views. Other outputs are USD per thousand views except the counts. Computation uses exact fractions and rounds displayed values to six decimal places. See operator.md before using your own aggregates.

Context only: TikTok Shop US Seller University, Weekly Report (November 4) https://seller-us.tiktok.com/university/essay?knowledge_id=3068864036783880 and AI Workbench (December 18) https://seller-us.tiktok.com/university/essay?knowledge_id=649190931056402 accessed December 24, 2026. Our chosen rate and calculation are independent of TikTok's interface and recommendations.

Cite MarketplaceBeta Research, MB-MIX-001 v1, 2026-12-24, https://marketplacebeta.com/intelligence/analysis/tiktok-shop-weekly-report-mix-test . Original fictional inputs and outputs for local reuse and replication with attribution. Repository license applies to covered code. No third-party content or rights included.

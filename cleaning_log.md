# Cleaning & Validation Log (Assignment 2)

| Collection | Raw Count | Clean Count | Issues Found & Fixes Applied |
|---|---:|---:|---|
| `customers` | 31 | 30 | 1 duplicate `_id` (`C005`) removed; inconsistent `segment` casing (`regular`, `vip`) normalized to `Regular`/`VIP`. |
| `orders` | 121 | 119 | 1 duplicate `_id` (`O0001`) removed; 1 broken reference (`customer_id: "C999"` in `O0025`) dropped; date `"14/03/2026"` converted to ISO `"2026-03-14"`; lowercase category normalized; negative `quantity` (`-2`) fixed to `2`; string `unit_price_inr` cast to integer and `order_value_inr` recalculated. |

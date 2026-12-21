# Assignment 2: Two Business Problems, Analysed With MongoDB Queries

## Dataset Source, Licence & Period
- **Domain:** Quick-Commerce / Grocery & Essentials Deliveries (distinct from Assignment 1).
- **Source & Licence:** **Synthetic dataset** generated reproducibly in Python (`random.seed(101)`). Licence: **CC0 / Public Domain** (safe for academic submission and public GitHub repos).
- **Period:** `2026-01-01` to `2026-06-30` (6 months).
- **Collections:**
  - `customers` (30 clean docs): one document = one registered customer (`_id`, `name`, `city`, `signup_date`, `segment`).
  - `orders` (119 clean docs): one document = one order referencing `customers._id` via `customer_id`.

## Files in This Repository
- `customers_raw.json`, `orders_raw.json` — Raw synthetic data with intentional quality defects.
- `customers_clean.json`, `orders_clean.json` — Cleaned, validated data ready for MongoDB.
- `cleaning_log.md` — Before/after counts and evidence of every fix applied.
- `generate_and_clean.py` — Script documenting dataset generation.
- `mongodb_analysis.js` — Runnable `mongosh` aggregation pipelines for both business problems + reconciliation.
- `analysis_report.md` — Problem statements, metrics, outputs, reconciliation table, recommendations, and limitations.
- `dashboard.html` — Interactive HTML dashboard (open directly in any browser; part of Assignment 2).

## How to Run Locally
```bash
mongoimport --db quickcommerce_db --collection customers --file customers_clean.json --jsonArray
mongoimport --db quickcommerce_db --collection orders --file orders_clean.json --jsonArray
mongosh < mongodb_analysis.js
```


<img width="1860" height="227" alt="image" src="https://github.com/user-attachments/assets/704c3957-750b-43df-bffb-a1f0215b3b5a" />

<img width="936" height="600" alt="image" src="https://github.com/user-attachments/assets/1bab48e3-9e9b-4856-b210-d34eb63aa79b" />

<img width="953" height="588" alt="image" src="https://github.com/user-attachments/assets/bb1522af-1ca8-4913-85b9-c41f44b05d25" />

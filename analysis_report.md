# Assignment 2: Analysis Report — Quick-Commerce Orders

## 1. Reconciliation Against Cleaned Source
| Check | Cleaned Source (`orders_clean.json` / `customers_clean.json`) | Pipeline Output | Match? |
|---|---:|---:|:---:|
| Total Customers | 30 | 30 | Yes |
| Total Orders | 119 | 119 | Yes |
| Total Gross Merchandise Value (GMV) | INR 160,190 | INR 160,190 | Yes |
| Delivered Orders (Problem 2 Pop.) | 95 | 95 | Yes |

## 2. Business Problem 1: Category Cancellation & Return Rate
- **Stakeholder:** Head of Merchandising & Fulfillment
- **Decision:** Prioritize packaging/quality audits and stock-buffer policies for high-failure categories.
- **Population:** All cleaned orders from 2026-01-01 to 2026-06-30 in categories with **>= 10 orders** (threshold avoids noisy percentages from tiny samples).
- **Metric:** `failure_rate_pct = ((cancelled + returned) / total_orders) * 100` (unit: `%`).

### Results
```json
[
  {
    "category": "Snacks",
    "total_orders": 19,
    "cancelled": 3,
    "returned": 3,
    "failure_rate_pct": 31.58,
    "lost_gmv_inr": 5370,
    "total_gmv_inr": 20230
  },
  {
    "category": "Groceries",
    "total_orders": 24,
    "cancelled": 5,
    "returned": 1,
    "failure_rate_pct": 25.0,
    "lost_gmv_inr": 12950,
    "total_gmv_inr": 27670
  },
  {
    "category": "Dairy",
    "total_orders": 17,
    "cancelled": 3,
    "returned": 1,
    "failure_rate_pct": 23.53,
    "lost_gmv_inr": 2570,
    "total_gmv_inr": 25660
  },
  {
    "category": "Electronics",
    "total_orders": 19,
    "cancelled": 2,
    "returned": 1,
    "failure_rate_pct": 15.79,
    "lost_gmv_inr": 4880,
    "total_gmv_inr": 33240
  },
  {
    "category": "Beverages",
    "total_orders": 21,
    "cancelled": 1,
    "returned": 2,
    "failure_rate_pct": 14.29,
    "lost_gmv_inr": 5400,
    "total_gmv_inr": 26950
  },
  {
    "category": "Personal Care",
    "total_orders": 19,
    "cancelled": 1,
    "returned": 1,
    "failure_rate_pct": 10.53,
    "lost_gmv_inr": 250,
    "total_gmv_inr": 26440
  }
]
```

### Interpretation & Limitations
- **Finding:** `Snacks` has the highest combined failure rate at **31.58%** (lost GMV: **INR 5,370**).
- **Recommendation:** Audit supplier fulfillment, packaging, and checkout ETA accuracy for the top two failure-rate categories before running promotional campaigns.
- **Limitation:** Data is synthetic and does not include cancellation *reason codes* (e.g., customer remorse vs. out-of-stock), so findings are descriptive rather than causal.

## 3. Business Problem 2: City-Level On-Time Delivery SLA
- **Stakeholder:** Regional Operations Manager
- **Decision:** Reallocate rider shifts or adjust promised delivery ETAs in underperforming cities.
- **Population:** All **delivered** orders (`status == "delivered"`) joined with `customers.city`.
- **Metric:** `on_time_rate_pct = (on_time_orders / delivered_orders) * 100`, where on-time means `actual_delivery_mins <= promised_delivery_mins`.

### Results
```json
[
  {
    "city": "Mumbai",
    "delivered_orders": 22,
    "on_time_orders": 2,
    "on_time_rate_pct": 9.09,
    "avg_variance_mins": 9.55
  },
  {
    "city": "Delhi",
    "delivered_orders": 17,
    "on_time_orders": 3,
    "on_time_rate_pct": 17.65,
    "avg_variance_mins": 11.24
  },
  {
    "city": "Gurugram",
    "delivered_orders": 29,
    "on_time_orders": 6,
    "on_time_rate_pct": 20.69,
    "avg_variance_mins": 10.83
  },
  {
    "city": "Bengaluru",
    "delivered_orders": 27,
    "on_time_orders": 6,
    "on_time_rate_pct": 22.22,
    "avg_variance_mins": 11.22
  }
]
```

### Interpretation & Limitations
- **Finding:** `Mumbai` has the lowest on-time delivery rate at **9.09%** with an average delay variance of **9.55 mins**.
- **Recommendation:** Review rider staffing and dark-store picking SLAs in `Mumbai` during peak windows.
- **Limitation:** Weather, traffic, and time-of-day are not recorded in the dataset, so root causes of delays cannot be attributed solely to operations.

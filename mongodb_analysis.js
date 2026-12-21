// Assignment 2: Two Business Problems — Runnable MongoDB Aggregation Pipelines
// Run via: mongosh < mongodb_analysis.js

use quickcommerce_db;

// Load data using mongoimport before running:
// mongoimport --db quickcommerce_db --collection customers --file customers_clean.json --jsonArray
// mongoimport --db quickcommerce_db --collection orders --file orders_clean.json --jsonArray

// Reconciliation Checks
db.customers.countDocuments();
db.orders.countDocuments();
db.orders.aggregate([{ $group: { _id: null, total_gmv_inr: { $sum: "$order_value_inr" } } }]);

// BUSINESS PROBLEM 1: Category Cancellation & Return Rate (threshold: >= 10 orders)
// Metric: failure_rate_pct = ((cancelled + returned) / total_orders) * 100
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      total_orders: { $sum: 1 },
      cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } },
      returned: { $sum: { $cond: [{ $eq: ["$status", "returned"] }, 1, 0] } },
      lost_gmv_inr: {
        $sum: {
          $cond: [{ $in: ["$status", ["cancelled", "returned"]] }, "$order_value_inr", 0]
        }
      },
      total_gmv_inr: { $sum: "$order_value_inr" }
    }
  },
  { $match: { total_orders: { $gte: 10 } } },
  {
    $project: {
      _id: 0,
      category: "$_id",
      total_orders: 1,
      cancelled: 1,
      returned: 1,
      failure_rate_pct: {
        $round: [{ $multiply: [{ $divide: [{ $add: ["$cancelled", "$returned"] }, "$total_orders"] }, 100] }, 2]
      },
      lost_gmv_inr: 1,
      total_gmv_inr: 1
    }
  },
  { $sort: { failure_rate_pct: -1 } }
]);

// BUSINESS PROBLEM 2: City-level On-Time Delivery SLA Rate (delivered orders only)
// Metric: on_time_rate_pct = (on_time_orders / delivered_orders) * 100
db.orders.aggregate([
  { $match: { status: "delivered" } },
  {
    $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },
  {
    $addFields: {
      variance_mins: { $subtract: ["$actual_delivery_mins", "$promised_delivery_mins"] },
      is_on_time: { $lte: ["$actual_delivery_mins", "$promised_delivery_mins"] }
    }
  },
  {
    $group: {
      _id: "$customer.city",
      delivered_orders: { $sum: 1 },
      on_time_orders: { $sum: { $cond: ["$is_on_time", 1, 0] } },
      avg_variance_mins: { $avg: "$variance_mins" }
    }
  },
  {
    $project: {
      _id: 0,
      city: "$_id",
      delivered_orders: 1,
      on_time_orders: 1,
      on_time_rate_pct: {
        $round: [{ $multiply: [{ $divide: ["$on_time_orders", "$delivered_orders"] }, 100] }, 2]
      },
      avg_variance_mins: { $round: ["$avg_variance_mins", 2] }
    }
  },
  { $sort: { on_time_rate_pct: 1 } }
]);

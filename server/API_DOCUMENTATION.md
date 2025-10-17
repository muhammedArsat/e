# Line Chart Metrics API Documentation

## Endpoint: `/api/lineChartMetrics`

### Method: `POST`

### Description

Fetches daily aggregated metrics for all products within a specified date range. This endpoint is designed to provide data for line chart visualizations.

### Default Behavior

- **Date Range**: Last 15 days (from 15 days before current date to current date)
- **Metric 1**: `totalRevenue` (total final revenue)
- **Metric 2**: `totalOrders` (total orders)

### Request Body (All fields are optional)

```json
{
  "start": "2025-10-01", // Optional: Start date (YYYY-MM-DD format)
  "end": "2025-10-17", // Optional: End date (YYYY-MM-DD format)
  "metric1": "totalRevenue", // Optional: First metric name
  "metric2": "totalOrders" // Optional: Second metric name
}
```

### Available Metrics

| Metric Name         | Description                | Database Field        |
| ------------------- | -------------------------- | --------------------- |
| `totalRevenue`      | Total final revenue        | `total_final_revenue` |
| `totalOrders`       | Total orders               | `total_orders`        |
| `totalMrpRevenue`   | Total MRP revenue          | `total_mrp_revenue`   |
| `adSpend`           | Advertisement spend        | `ad_spend`            |
| `adRevenue`         | Advertisement revenue      | `ad_revenue`          |
| `adImpressions`     | Advertisement impressions  | `ad_impressions`      |
| `adAddToCarts`      | Advertisement add to carts | `ad_add_to_carts`     |
| `adOrders`          | Advertisement orders       | `ad_orders`           |
| `stockAtDarkstores` | Stock at darkstores        | `stock_at_darkstores` |
| `stockAtWarehouses` | Stock at warehouses        | `stock_at_warehouses` |

### Response Format

```json
{
  "success": true,
  "message": "Daily metrics fetched successfully",
  "dateRange": {
    "startDate": "2025-10-01T00:00:00.000Z",
    "endDate": "2025-10-17T00:00:00.000Z"
  },
  "metrics": {
    "metric1": "totalRevenue",
    "metric2": "totalOrders"
  },
  "data": [
    {
      "date": "2025-10-01",
      "metric1Value": 125000.5,
      "metric2Value": 450
    },
    {
      "date": "2025-10-02",
      "metric1Value": 132000.75,
      "metric2Value": 478
    }
    // ... more daily data
  ]
}
```

### Example Usage

#### Example 1: Default (Last 15 days, totalRevenue & totalOrders)

```bash
curl -X POST http://localhost:3000/api/lineChartMetrics \
  -H "Content-Type: application/json" \
  -d '{}'
```

#### Example 2: Custom Date Range

```bash
curl -X POST http://localhost:3000/api/lineChartMetrics \
  -H "Content-Type: application/json" \
  -d '{
    "start": "2025-09-01",
    "end": "2025-09-30"
  }'
```

#### Example 3: Custom Metrics (Ad Spend vs Ad Revenue)

```bash
curl -X POST http://localhost:3000/api/lineChartMetrics \
  -H "Content-Type: application/json" \
  -d '{
    "metric1": "adSpend",
    "metric2": "adRevenue"
  }'
```

#### Example 4: Custom Date Range and Metrics

```bash
curl -X POST http://localhost:3000/api/lineChartMetrics \
  -H "Content-Type: application/json" \
  -d '{
    "start": "2025-10-01",
    "end": "2025-10-15",
    "metric1": "totalRevenue",
    "metric2": "adSpend"
  }'
```

### Error Responses

#### Invalid Date Range

```json
{
  "success": false,
  "message": "Start date cannot be after end date."
}
```

#### Invalid Metric Names

```json
{
  "success": false,
  "message": "Invalid metric names. Available metrics: totalRevenue, totalOrders, totalMrpRevenue, adSpend, adRevenue, adImpressions, adAddToCarts, adOrders, stockAtDarkstores, stockAtWarehouses",
  "error": {}
}
```

### Frontend Integration Example (React/JavaScript)

```javascript
const fetchLineChartData = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/lineChartMetrics", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        start: "2025-10-01",
        end: "2025-10-17",
        metric1: "totalRevenue",
        metric2: "totalOrders",
      }),
    });

    const result = await response.json();

    if (result.success) {
      // Format data for chart library (e.g., Chart.js, Recharts)
      const chartData = {
        labels: result.data.map((item) => item.date),
        datasets: [
          {
            label: result.metrics.metric1,
            data: result.data.map((item) => item.metric1Value),
            borderColor: "rgb(75, 192, 192)",
            tension: 0.1,
          },
          {
            label: result.metrics.metric2,
            data: result.data.map((item) => item.metric2Value),
            borderColor: "rgb(255, 99, 132)",
            tension: 0.1,
          },
        ],
      };

      console.log(chartData);
      // Use chartData with your charting library
    }
  } catch (error) {
    console.error("Error fetching line chart data:", error);
  }
};
```

### Notes

- All dates are processed in UTC timezone
- Daily aggregation includes all products across all categories, clients, and platforms
- The response `data` array is sorted by date in ascending order (oldest to newest)
- If no data exists for a particular date in the range, that date will not appear in the response array

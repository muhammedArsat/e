// components/CategoryTable.tsx
interface Props {
  data: any[];
  onSort: (key: string) => void;
  sortBy: string;
  order: string;
}

// Helper component for displaying value with diff indicator
const ValueWithDiff = ({ value, diff }: { value: any; diff?: number }) => {
  const isPositive = diff !== undefined && diff > 0;
  const isNegative = diff !== undefined && diff < 0;

  return (
    <div className="flex items-center justify-end gap-2">
      <span>{value}</span>
      {diff !== undefined && diff !== 0 && (
        <span
          className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-semibold ${
            isPositive
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {!isPositive ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-trending-down-icon lucide-trending-down"
            >
              <path d="M16 17h6v-6" />
              <path d="m22 17-8.5-8.5-5 5L2 7" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-trending-up-icon lucide-trending-up"
            >
              <path d="M16 7h6v6" />
              <path d="m22 7-8.5 8.5-5-5L2 17" />
            </svg>
          )}
        </span>
      )}
    </div>
  );
};

export default function CategoryTable({ data, onSort, sortBy, order }: Props) {
  const headers = [
    { key: "category", label: "Category" },
    { key: "totalRevenue", label: "Total Revenue" },
    { key: "totalOrders", label: "Total Order Qty" },
    { key: "adSpends", label: "AD Spends" },
    { key: "roas", label: "Total ROAS" },
    { key: "aov", label: "AOV" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow mt-6 overflow-hidden">
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-gray-100 text-xs uppercase text-gray-500">
          <tr>
            {headers.map((h) => (
              <th
                key={h.key}
                onClick={() => onSort(h.key)}
                className="px-4 py-3 text-left cursor-pointer select-none"
              >
                <div className="flex items-center justify-between">
                  {h.label}
                  {sortBy === h.key && (
                    <span className="ml-2 text-xs">
                      {order === "asc" ? "▲" : "▼"}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="border-t hover:bg-gray-50 justify-center items-center"
            >
              <td className="px-4 py-2 font-medium">{row.category}</td>
              <td className="px-4 py-2">
                <ValueWithDiff
                  value={row.totalRevenue?.toLocaleString() || row.totalRevenue}
                  diff={row.totalRevenueDiff}
                />
              </td>
              <td className="px-4 py-2">
                <ValueWithDiff
                  value={row.totalOrders?.toLocaleString() || row.totalOrders}
                  diff={row.totalOrdersDiff}
                />
              </td>
              <td className="px-4 py-2">
                <ValueWithDiff
                  value={row.adSpends?.toLocaleString() || row.adSpends}
                  diff={row.adSpendsDiff}
                />
              </td>
              <td className="px-4 py-2">
                <ValueWithDiff
                  value={row.roas?.toFixed(2) || row.roas}
                  diff={row.roasDiff}
                />
              </td>
              <td className="px-4 py-2">
                <ValueWithDiff
                  value={row.aov?.toFixed(2) || row.aov}
                  diff={row.aovDiff}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

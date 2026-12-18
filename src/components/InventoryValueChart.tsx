import React from "react";
import type { Product } from "@/types/products";

const CHART_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

interface InventoryValueChartProps {
  products: Product[];
}

export default function InventoryValueChart({ products }: InventoryValueChartProps) {
  const valueItems = products
    .map((p) => ({
      id: p.id,
      name: p.product_name,
      totalValue: Number(p.price) * Number(p.stock),
    }))
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, 5);

  const maxTotalValue = Math.max(...valueItems.map((v) => v.totalValue), 1);

  return (
    <div style={cardStyle}>
      <div style={chartHeaderStyle}>
        <h3 style={chartTitleStyle}>4. มูลค่ารวมในคลัง (฿)</h3>
        <span style={chartBadgeStyle}>Horizontal Bar</span>
      </div>

      {valueItems.length === 0 ? (
        <div style={emptyChartStyle}>ยังไม่มีข้อมูล</div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "12px",
            height: "165px",
          }}
        >
          {valueItems.map((item, idx) => {
            const widthPercent = Math.max((item.totalValue / maxTotalValue) * 100, 4);
            return (
              <div key={item.id} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                  <span
                    style={{
                      color: "#334155",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "65%",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    style={{
                      color: "#0f172a",
                      fontWeight: 600,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ฿{item.totalValue.toLocaleString("th-TH")}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    backgroundColor: "#f1f5f9",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${widthPercent}%`,
                      height: "100%",
                      backgroundColor: CHART_COLORS[idx % CHART_COLORS.length],
                      borderRadius: "999px",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "20px 24px",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
  border: "1px solid #e2e8f0",
};

const chartHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "10px",
};

const chartTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "14px",
  fontWeight: 600,
  color: "#0f172a",
};

const chartBadgeStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "#64748b",
  backgroundColor: "#f1f5f9",
  padding: "2px 8px",
  borderRadius: "6px",
};

const emptyChartStyle: React.CSSProperties = {
  height: "160px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#94a3b8",
  fontSize: "13px",
};
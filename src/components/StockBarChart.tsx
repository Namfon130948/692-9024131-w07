import React from "react";
import type { Product } from "@/types/products";

const CHART_COLORS = ["#0f172a", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

interface StockBarChartProps {
  products: Product[];
}

export default function StockBarChart({ products }: StockBarChartProps) {
  const stockItems = products.slice(0, 6);
  const maxStock = Math.max(...stockItems.map((p) => Number(p.stock)), 1);

  return (
    <div style={cardStyle}>
      <div style={chartHeaderStyle}>
        <h3 style={chartTitleStyle}>1. สินค้าคงเหลือ (ชิ้น)</h3>
        <span style={chartBadgeStyle}>Bar Chart</span>
      </div>

      {stockItems.length === 0 ? (
        <div style={emptyChartStyle}>ยังไม่มีข้อมูล</div>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              height: "145px",
              paddingTop: "20px",
              borderBottom: "1px solid #e2e8f0",
              gap: "8px",
            }}
          >
            {stockItems.map((item, idx) => {
              const heightPercent = Math.max((Number(item.stock) / maxStock) * 100, 6);
              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flex: 1,
                    height: "100%",
                    justifyContent: "flex-end",
                  }}
                >
                  <span style={{ fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "4px" }}>
                    {item.stock}
                  </span>
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "30px",
                      height: `${heightPercent}%`,
                      backgroundColor: CHART_COLORS[idx % CHART_COLORS.length],
                      borderRadius: "6px 6px 0 0",
                      transition: "height 0.3s ease",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: "8px", gap: "4px" }}>
            {stockItems.map((item) => (
              <span
                key={item.id}
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  flex: 1,
                  textAlign: "center",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.product_name}
              </span>
            ))}
          </div>
        </>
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
import React from "react";
import type { Product } from "@/types/products";

const CHART_COLORS = ["#0f172a", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

interface CategoryDonutChartProps {
  products: Product[];
}

export default function CategoryDonutChart({ products }: CategoryDonutChartProps) {
  const categoryMap: Record<string, number> = {};
  products.forEach((p) => {
    const cat = p.category || "ไม่ระบุ";
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  });

  const categories = Object.entries(categoryMap).map(([name, count], idx) => ({
    name,
    count,
    color: CHART_COLORS[idx % CHART_COLORS.length],
  }));

  const totalItems = products.length || 1;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div style={cardStyle}>
      <div style={chartHeaderStyle}>
        <h3 style={chartTitleStyle}>2. สัดส่วนตามหมวดหมู่</h3>
        <span style={chartBadgeStyle}>Donut Chart</span>
      </div>

      {categories.length === 0 ? (
        <div style={emptyChartStyle}>ยังไม่มีข้อมูล</div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "165px", gap: "12px" }}>
          <div style={{ position: "relative", width: "130px", height: "130px", flexShrink: 0 }}>
            <svg width="130" height="130" viewBox="0 0 130 130">
              {categories.map((cat) => {
                const percent = cat.count / totalItems;
                const strokeDasharray = `${percent * circumference} ${circumference}`;
                const strokeDashoffset = -cumulativePercent * circumference;
                cumulativePercent += percent;
                return (
                  <circle
                    key={cat.name}
                    cx="65"
                    cy="65"
                    r={radius}
                    fill="transparent"
                    stroke={cat.color}
                    strokeWidth="16"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 65 65)"
                  />
                );
              })}
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>{products.length}</span>
              <span style={{ fontSize: "10px", color: "#64748b" }}>รายการ</span>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px", overflowY: "auto", maxHeight: "145px" }}>
            {categories.map((cat) => (
              <div key={cat.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", overflow: "hidden" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: cat.color, flexShrink: 0 }} />
                  <span style={{ color: "#334155", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {cat.name}
                  </span>
                </div>
                <span style={{ fontWeight: 600, color: "#0f172a" }}>
                  {Math.round((cat.count / totalItems) * 100)}%
                </span>
              </div>
            ))}
          </div>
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
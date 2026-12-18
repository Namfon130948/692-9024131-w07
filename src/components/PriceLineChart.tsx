import React from "react";
import type { Product } from "@/types/products";

interface PriceLineChartProps {
  products: Product[];
}

export default function PriceLineChart({ products }: PriceLineChartProps) {
  const lineItems = products.slice(0, 8);
  const maxPrice = Math.max(...lineItems.map((p) => Number(p.price)), 1);

  const svgW = 280;
  const svgH = 125;
  const padLeft = 36;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 26;
  const plotW = svgW - padLeft - padRight;
  const plotH = svgH - padTop - padBottom;

  const linePoints = lineItems.map((item, idx) => {
    const count = lineItems.length;
    const x = count === 1 ? padLeft + plotW / 2 : padLeft + (idx / (count - 1)) * plotW;
    const y = padTop + plotH - (Number(item.price) / maxPrice) * plotH;
    return { x, y, item };
  });

  const polylinePointsStr = linePoints.map((pt) => `${pt.x},${pt.y}`).join(" ");

  return (
    <div style={cardStyle}>
      <div style={chartHeaderStyle}>
        <h3 style={chartTitleStyle}>3. ราคาสินค้า (บาท)</h3>
        <span style={chartBadgeStyle}>Line Chart</span>
      </div>

      {linePoints.length === 0 ? (
        <div style={emptyChartStyle}>ยังไม่มีข้อมูล</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
            <span
              style={{
                display: "inline-block",
                width: "24px",
                height: "10px",
                backgroundColor: "rgba(255, 99, 132, 0.35)",
                border: "1.5px solid rgb(255, 99, 132)",
              }}
            />
            <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 500 }}>
              ราคาต่อหน่วย (฿)
            </span>
          </div>

          <svg width="100%" height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: "visible" }}>
            {[0, 0.5, 1].map((ratio, idx) => {
              const yPos = padTop + plotH - ratio * plotH;
              const val = Math.round(ratio * maxPrice);
              return (
                <g key={idx}>
                  <line
                    x1={padLeft}
                    y1={yPos}
                    x2={svgW - padRight}
                    y2={yPos}
                    stroke="#f1f5f9"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 6}
                    y={yPos + 3}
                    textAnchor="end"
                    fontSize="9"
                    fill="#94a3b8"
                  >
                    {val.toLocaleString()}
                  </text>
                </g>
              );
            })}

            {linePoints.length > 1 && (
              <polyline
                fill="none"
                stroke="rgb(255, 99, 132)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePointsStr}
              />
            )}

            {linePoints.map((pt) => (
              <g key={pt.item.id}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4"
                  fill="rgba(255, 99, 132, 0.45)"
                  stroke="rgb(255, 99, 132)"
                  strokeWidth="1.5"
                >
                  <title>{`${pt.item.product_name}: ฿${Number(pt.item.price).toLocaleString()}`}</title>
                </circle>
                <text
                  x={pt.x}
                  y={svgH - 4}
                  textAnchor="end"
                  fontSize="9"
                  fill="#64748b"
                  transform={`rotate(-30 ${pt.x} ${svgH - 4})`}
                >
                  {pt.item.product_name.length > 7
                    ? pt.item.product_name.slice(0, 7) + "…"
                    : pt.item.product_name}
                </text>
              </g>
            ))}
          </svg>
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
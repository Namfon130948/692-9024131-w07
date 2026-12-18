"use client";

import { useState, useEffect } from "react";
import type { Product } from "@/types/products";
import StockBarChart from "@/components/StockBarChart";
import CategoryDonutChart from "@/components/CategoryDonutChart";
import PriceLineChart from "@/components/PriceLineChart";
import InventoryValueChart from "@/components/InventoryValueChart";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      product_name: productName,
      category,
      price: Number(price),
      stock: Number(stock),
    };

    if (editingId !== null) {
      await fetch(`/api/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setEditingId(null);
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }

    resetForm();
    fetchProducts();
  };

  const resetForm = () => {
    setEditingId(null);
    setProductName("");
    setCategory("");
    setPrice("");
    setStock("");
  };

  const handleEdit = (item: Product) => {
    setEditingId(item.id);
    setProductName(item.product_name);
    setCategory(item.category);
    setPrice(String(item.price));
    setStock(String(item.stock));
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบรายการสินค้านี้ใช่หรือไม่?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        color: "#0f172a",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        padding: "48px 20px",
      }}
    >
      <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "28px" }}>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 6px 0",
              color: "#0f172a",
            }}
          >
            จัดการข้อมูลสินค้า & ภาพรวมคลัง
          </h1>
          <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>
            ระบบเพิ่ม แก้ไข ลบ และวิเคราะห์ข้อมูลคลังสินค้าแบบเรียลไทม์
          </p>
        </div>

        {/* โซนกราฟทั้ง 4 รูปแบบ (จัดเรียงแบบ 2x2) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "20px",
            marginBottom: "28px",
          }}
        >
          <StockBarChart products={products} />
          <CategoryDonutChart products={products} />
          <PriceLineChart products={products} />
          <InventoryValueChart products={products} />
        </div>

        {/* Form Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            padding: "20px 24px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
            border: "1px solid #e2e8f0",
            marginBottom: "24px",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.5fr 1fr 1fr auto",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <input
              type="text"
              placeholder="ชื่อสินค้า"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="หมวดหมู่"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="ราคา (฿)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="number"
              min="0"
              placeholder="จำนวน"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
              style={inputStyle}
            />

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="submit"
                style={{
                  backgroundColor: editingId !== null ? "#2563eb" : "#0f172a",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 18px",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {editingId !== null ? "บันทึก" : "+ เพิ่มสินค้า"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    backgroundColor: "#f1f5f9",
                    color: "#475569",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  ยกเลิก
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
            border: "1px solid #e2e8f0",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e2e8f0", backgroundColor: "#f8fafc" }}>
                <th style={{ ...thStyle, width: "70px" }}>ID</th>
                <th style={thStyle}>ชื่อสินค้า</th>
                <th style={thStyle}>หมวดหมู่</th>
                <th style={{ ...thStyle, textAlign: "right" }}>ราคา</th>
                <th style={{ ...thStyle, textAlign: "right" }}>คงเหลือ</th>
                <th style={{ ...thStyle, textAlign: "center", width: "150px" }}>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      padding: "48px 20px",
                      textAlign: "center",
                      color: "#94a3b8",
                      fontSize: "14px",
                    }}
                  >
                    ยังไม่มีรายการสินค้าในระบบ ลองเพิ่มสินค้าใหม่ด้านบน
                  </td>
                </tr>
              ) : (
                products.map((item) => (
                  <tr
                    key={item.id}
                    onMouseEnter={() => setHoveredRow(item.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      borderBottom: "1px solid #f1f5f9",
                      backgroundColor: hoveredRow === item.id ? "#f8fafc" : "#ffffff",
                      transition: "background-color 0.15s ease",
                    }}
                  >
                    <td style={{ ...tdStyle, color: "#94a3b8", fontSize: "13px" }}>#{item.id}</td>
                    <td style={{ ...tdStyle, fontWeight: 500, color: "#0f172a" }}>
                      {item.product_name}
                    </td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          backgroundColor: "#f1f5f9",
                          color: "#475569",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        {item.category}
                      </span>
                    </td>
                    <td style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                      ฿{Number(item.price).toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                      <span
                        style={{
                          color: item.stock > 0 ? "#16a34a" : "#dc2626",
                          fontWeight: 500,
                        }}
                      >
                        {item.stock} ชิ้น
                      </span>
                    </td>
                    <td style={{ ...tdStyle, textAlign: "center" }}>
                      <div style={{ display: "inline-flex", gap: "6px" }}>
                        <button
                          onClick={() => handleEdit(item)}
                          style={{
                            backgroundColor: "#f1f5f9",
                            color: "#334155",
                            border: "none",
                            borderRadius: "8px",
                            padding: "6px 12px",
                            fontSize: "13px",
                            fontWeight: 500,
                            cursor: "pointer",
                          }}
                        >
                          แก้ไข
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          style={{
                            backgroundColor: "#fef2f2",
                            color: "#dc2626",
                            border: "none",
                            borderRadius: "8px",
                            padding: "6px 12px",
                            fontSize: "13px",
                            fontWeight: 500,
                            cursor: "pointer",
                          }}
                        >
                          ลบ
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  fontSize: "14px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  backgroundColor: "#ffffff",
  color: "#0f172a",
  outline: "none",
  boxSizing: "border-box",
};

const thStyle: React.CSSProperties = {
  padding: "14px 18px",
  fontSize: "12px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "#64748b",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 18px",
  fontSize: "14px",
  color: "#334155",
};
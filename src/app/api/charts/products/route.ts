import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";

interface StockRow extends RowDataPacket {
  id: number;
  product_name: string;
  stock: number;
}

interface CategorySummaryRow extends RowDataPacket {
  category: string;
  item_count: number;
  total_stock: number;
  avg_price: number;
}

interface AboveAvgPriceRow extends RowDataPacket {
  id: number;
  product_name: string;
  category: string;
  price: number;
  overall_avg_price: number;
}

// GET /api/charts/products : ดึงข้อมูลสำหรับสร้างกราฟโดยใช้ SQL Sub Query
export async function GET() {
  try {
    // 1. กราฟแท่ง (Bar Chart): ดึงสินค้าที่จำนวนคงเหลือมากกว่าหรือเท่ากับค่าเฉลี่ย (Sub Query ใน WHERE)
    const highStockProducts = await query<StockRow[]>({
      query: `
        SELECT id, product_name, stock
        FROM products
        WHERE stock >= (SELECT AVG(stock) FROM products)
        ORDER BY stock DESC
      `,
    });

    // 2. กราฟโดนัท (Donut Chart): สรุปสัดส่วนตามหมวดหมู่ (Sub Query ใน FROM / Derived Table)
    const categorySummary = await query<CategorySummaryRow[]>({
      query: `
        SELECT category, item_count, total_stock, avg_price
        FROM (
          SELECT 
            category,
            COUNT(*) AS item_count,
            SUM(stock) AS total_stock,
            ROUND(AVG(price), 2) AS avg_price
          FROM products
          GROUP BY category
        ) AS cat_summary
        ORDER BY item_count DESC
      `,
    });

    // 3. กราฟเส้น (Line Chart): ดึงสินค้าพร้อมแสดงราคาเฉลี่ยรวมเพื่อเปรียบเทียบ (Sub Query ใน SELECT และ WHERE)
    const priceTrend = await query<AboveAvgPriceRow[]>({
      query: `
        SELECT 
          id,
          product_name,
          category,
          price,
          (SELECT ROUND(AVG(price), 2) FROM products) AS overall_avg_price
        FROM products
        ORDER BY price ASC
      `,
    });

    return NextResponse.json(
      {
        highStockProducts,
        categorySummary,
        priceTrend,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Chart API Error:", error);
    return NextResponse.json(
      { message: "error", error: "ไม่สามารถดึงข้อมูลกราฟได้" },
      { status: 500 }
    );
  }
}
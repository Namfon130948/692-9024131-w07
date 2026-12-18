import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type {
  ProductApiResponse,
  CreateProductBody,
  Product,
} from "@/types/products";

type ProductRow = Product & RowDataPacket;

// GET /api/products : ดึงข้อมูลสินค้าทั้งหมด
export async function GET(): Promise<NextResponse<Product[]>> {
  const products = await query<ProductRow[]>({
    query: "SELECT * FROM products",
  });
  return NextResponse.json(products, { status: 200 });
}

// POST /api/products : เพิ่มข้อมูลสินค้าใหม่
export async function POST(
  request: Request
): Promise<NextResponse<ProductApiResponse>> {
  const { product_name, category, price, stock }: CreateProductBody =
    await request.json();

  const result = await query<ResultSetHeader>({
    query:
      "INSERT INTO products (product_name, category, price, stock) VALUES (?, ?, ?, ?)",
    values: [product_name, category, price, stock],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 201 : 400,
      product: { id: result.insertId, product_name, category, price, stock },
    },
    { status: success ? 201 : 400 }
  );
}
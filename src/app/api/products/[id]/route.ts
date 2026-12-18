import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type {
  ProductApiResponse,
  UpdateProductBody,
  Product,
} from "@/types/products";

type ProductRow = Product & RowDataPacket;

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/products/[id] : ดึงข้อมูลสินค้าตาม id
export async function GET(
  request: Request,
  { params }: RouteParams
): Promise<NextResponse<Product[]>> {
  const { id } = await params;
  const products = await query<ProductRow[]>({
    query: "SELECT * FROM products WHERE id = ?",
    values: [id],
  });
  return NextResponse.json(products, { status: 200 });
}

// PUT /api/products/[id] : แก้ไขข้อมูลสินค้าตาม id
export async function PUT(
  request: Request,
  { params }: RouteParams
): Promise<NextResponse<ProductApiResponse>> {
  const { id } = await params;
  const { product_name, category, price, stock }: UpdateProductBody =
    await request.json();

  const result = await query<ResultSetHeader>({
    query:
      "UPDATE products SET product_name = ?, category = ?, price = ?, stock = ? WHERE id = ?",
    values: [product_name, category, price, stock, id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      product: { id: Number(id), product_name, category, price, stock },
    },
    { status: success ? 200 : 404 }
  );
}

// DELETE /api/products/[id] : ลบข้อมูลสินค้าตาม id
export async function DELETE(
  request: Request,
  { params }: RouteParams
): Promise<NextResponse<ProductApiResponse>> {
  const { id } = await params;

  const result = await query<ResultSetHeader>({
    query: "DELETE FROM products WHERE id = ?",
    values: [id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      product: { id: Number(id) },
    },
    { status: success ? 200 : 404 }
  );
}
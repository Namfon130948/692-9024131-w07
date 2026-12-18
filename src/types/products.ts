export interface Product {
  id: number;
  product_name: string;
  category: string;
  price: number;
  stock: number;
}

export type CreateProductBody = Omit<Product, "id">;

export type UpdateProductBody = Omit<Product, "id">;

export interface ProductApiResponse {
  message: "success" | "error";
  status: number;
  product?: Partial<Product>;
}
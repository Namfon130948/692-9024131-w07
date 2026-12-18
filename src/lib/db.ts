import mysql, {
  type ResultSetHeader,
  type RowDataPacket,
} from "mysql2/promise";

type QueryValue = string | number | boolean | null;

interface QueryParams {
  query: string;
  values?: QueryValue[];
}

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",
  port: Number(process.env.MYSQL_PORT) || 3306,
  database: process.env.MYSQL_DATABASE || "ws_db",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  waitForConnections: true,
  connectionLimit: 10,
});

export async function query<T extends RowDataPacket[] | ResultSetHeader>({
  query,
  values = [],
}: QueryParams): Promise<T> {
  const [results] = await pool.execute<T>(query, values);
  return results;
}

import { db } from "../db";
import { inArray, getTableName } from "drizzle-orm";
import { SeedUniqueRecordsArgs } from "../types/interface";

export async function seedUniqueRecords<T extends Record<string, any>>({
  table,
  uniqueColumn,
  records,
}: SeedUniqueRecordsArgs<T>): Promise<void> {
  const tableName = getTableName(table);
  const uniqueValues = records.map((r) => r[uniqueColumn.name]);
  const existingRows = await db
    .select({ value: uniqueColumn })
    .from(table)
    .where(inArray(uniqueColumn, uniqueValues));

  const existingValues = new Set(existingRows.map((r) => r.value));
  const newRecords = records.filter(
    (r) => !existingValues.has(r[uniqueColumn.name])
  );

  if (newRecords.length > 0) {
    await db.insert(table).values(newRecords);
    console.log(`✅ Inserted ${newRecords.length} into ${tableName}`);
  } else {
    console.log(`ℹ️ Nothing to insert into ${tableName}`);
  }
}

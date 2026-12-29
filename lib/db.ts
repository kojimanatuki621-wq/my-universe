import Dexie, { type EntityTable } from "dexie";

export interface StoredRecord {
  id: string;
  type: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  data: Record<string, unknown>;
}

/**
 * Local-first database foundation.
 * Sensitive data must not be written here until the encryption and
 * authentication model has been designed and reviewed.
 */
class MyUniverseDatabase extends Dexie {
  records!: EntityTable<StoredRecord, "id">;

  constructor() {
    super("my-universe");
    this.version(1).stores({
      records: "id, type, title, createdAt, updatedAt",
    });
  }
}

export const db = new MyUniverseDatabase();

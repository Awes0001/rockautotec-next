import "server-only";
import type postgres from "postgres";
import { db } from "@/lib/server/db";

export interface AuditEntry {
  actorType: "staff" | "customer" | "system";
  actorId?: string | null;
  actorLabel?: string | null;
  action: string;
  entityType?: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ip?: string;
}

/** Appends to the audit log. Pass a transaction to keep the entry atomic with the change it records. */
export async function audit(entry: AuditEntry, tx?: postgres.TransactionSql): Promise<void> {
  const sql = tx ?? db();
  await sql`
    insert into audit_logs (actor_type, actor_id, actor_label, action, entity_type, entity_id, details, ip)
    values (${entry.actorType}, ${entry.actorId ?? null}, ${entry.actorLabel ?? null}, ${entry.action},
            ${entry.entityType ?? null}, ${entry.entityId ?? null},
            ${entry.details ? sql.json(entry.details as postgres.JSONValue) : null}, ${entry.ip ?? null})`;
}

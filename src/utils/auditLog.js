import { supabase } from "./supabaseClient";

export async function logAudit(action, metadata = {}) {
  try {
    await supabase.from("audit_logs").insert([
      {
        action,
        metadata,
        created_at: new Date().toISOString(),
      },
    ]);
  } catch (err) {
    console.error("Audit log error:", err);
  }
}

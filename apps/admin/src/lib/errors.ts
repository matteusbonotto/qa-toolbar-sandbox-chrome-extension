// Supabase's PostgrestError/AuthError/FunctionsHttpError are plain objects with a `.message`
// (not always `instanceof Error`), so `err instanceof Error ? err.message : String(err)` - used
// all over this app's catch blocks - silently degraded to the literal string "[object Object]"
// for every Supabase-thrown error instead of the actual message.
// Postgres codes the founder can act on get a readable message instead of the raw
// "duplicate key value violates unique constraint ..." / "new row violates row-level security".
const POSTGRES_MESSAGES: Record<string, string> = {
  "23505": "Já existe um registro com esse código. Gere ou digite outro.",
  "42501": "Sem permissão para salvar. A sessão de administrador pode ter expirado: saia e entre de novo.",
};

export function errorMessage(err: unknown): string {
  const code = err && typeof err === "object" && "code" in err ? String((err as { code: unknown }).code) : "";
  if (POSTGRES_MESSAGES[code]) return POSTGRES_MESSAGES[code];
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object" && "message" in err && typeof (err as { message: unknown }).message === "string") {
    return (err as { message: string }).message;
  }
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}

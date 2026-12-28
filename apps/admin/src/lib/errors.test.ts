import { describe, expect, it } from "vitest";
import { errorMessage } from "./errors";

describe("errorMessage", () => {
  it("preserves Error and Supabase-style object messages", () => {
    expect(errorMessage(new Error("falha real"))).toBe("falha real");
    expect(errorMessage({ message: "falha do backend", code: "PGRST" })).toBe("falha do backend");
  });

  it("explains duplicate codes and expired admin sessions instead of the raw Postgres text", () => {
    expect(errorMessage({ message: "duplicate key value violates unique constraint \"vouchers_code_hash_key\"", code: "23505" }))
      .toMatch(/Já existe um registro com esse código/);
    expect(errorMessage({ message: "new row violates row-level security policy", code: "42501" }))
      .toMatch(/sessão de administrador pode ter expirado/);
  });

  it("serializes other safe values instead of returning [object Object]", () => {
    expect(errorMessage({ status: 403 })).toBe('{"status":403}');
    expect(errorMessage("texto")).toBe("texto");
  });
});

/**
 * Database type stub — run `supabase gen types typescript` to replace this
 * with the full generated schema once migrations are in place.
 */
export interface Database {
  public: {
    Tables: Record<string, unknown>;
    Views: Record<string, unknown>;
    Functions: Record<string, unknown>;
    Enums: Record<string, unknown>;
  };
}

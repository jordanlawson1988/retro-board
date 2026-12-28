/**
 * Reduce an unknown thrown value to a loggable string without leaking secrets.
 * Never log raw error objects from the DB layer: pg errors can carry the client/pool,
 * including `config.connectionString` (which holds the DB password).
 */
export function safeErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    const code = (err as { code?: unknown }).code;
    return typeof code === 'string' ? `${err.message} (code: ${code})` : err.message;
  }
  return typeof err === 'string' ? err : 'Unknown error';
}

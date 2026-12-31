const SECRET_PATTERN = /Bearer\s+\S+|\b(?:sk-or-|sbp_|sb_secret_|re_)[\w-]+/gi;
const MAX_MESSAGE_LENGTH = 300;

function isRecord(value: unknown): value is Record<string, unknown> {
   return typeof value === "object" && value !== null;
}

/**
 * Resume un error para el registro. Los errores del AI SDK llevan dentro la
 * petición completa (la conversación del visitante), así que nunca se registra
 * el objeto entero.
 */
export function describeError(error: unknown) {
   // Tras agotar los reintentos, el AI SDK guarda la causa real en lastError
   const cause = isRecord(error) && error.lastError ? error.lastError : error;
   const details = isRecord(cause) ? cause : {};
   const message = String(details.message ?? cause);

   return {
      name: String(details.name ?? "Error"),
      statusCode: details.statusCode ?? details.code,
      message: message
         .replace(SECRET_PATTERN, "[redacted]")
         .slice(0, MAX_MESSAGE_LENGTH),
   };
}

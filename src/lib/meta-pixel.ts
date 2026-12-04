/**
 * Server-side Meta Conversions API (CAPI) helper.
 *
 * Mirrors a CompleteRegistration conversion server-side using a shared
 * `event_id` so Meta can deduplicate it against the browser pixel event that
 * GTM fires from the dataLayer.
 */

export async function sendCompleteRegistrationCapi(
  email: string,
  eventId: string
): Promise<void> {
  try {
    await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, event_id: eventId }),
    });
  } catch (error) {
    console.error("Meta CAPI request failed", error);
  }
}

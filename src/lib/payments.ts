// Payment architecture: gateway interface for future official integration.
// Cash settles on job completion. Online methods are NEVER simulated as paid:
// they stay "gateway_pending" until a real server-side gateway callback verifies them.
// Never store card details anywhere in this codebase.
/** The only payment methods the UI offers. */
export const GATEWAY_METHODS = ["bkash", "nagad", "rocket", "card"] as const;
export type GatewayMethod = (typeof GATEWAY_METHODS)[number];
export interface GatewayInitResult { gatewayRef: string; redirectUrl?: string; status: "gateway_pending"; }
/** Placeholder for the official gateway SDK call. Replace with the real
 *  bKash / Nagad / Rocket / SSLCommerz create-payment call. It must NOT
 *  mark anything paid — it only returns a gateway reference. */
export async function initGatewayPayment(_method: GatewayMethod, _amount: number, _bookingId: string): Promise<GatewayInitResult> {
  return { gatewayRef: `GW-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, status: "gateway_pending" };
}
/** Called ONLY from the gateway's server-side callback/webhook after it
 *  verifies the transaction with the gateway. Until this runs, status stays pending. */
export async function verifyGatewayCallback(_gatewayRef: string, _signature: string): Promise<boolean> {
  // TODO: verify signature + query gateway API for the transaction status.
  return false; // fail closed: unverified callbacks never mark a payment paid.
}

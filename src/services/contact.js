import { contactContent } from "@/data/contact";
import { validateContactMessage } from "@/lib/contactValidation";

export function getContactContent() {
  const { title, description } = contactContent;
  return { title, description };
}

/**
 * Contact submission boundary (PRD Phase 10.6).
 *
 * The form calls only this function. Delivery, storage, and spam protection
 * are not connected yet: the email provider, storage, and spam protection
 * method are decided in Round 4 and implemented in Phase 18, which replaces
 * the body of this function (for example with a Server Action) without
 * changing the form.
 *
 * Resolves to one of:
 * - `{ status: "invalid", errors }`: validation failed.
 * - `{ status: "success" }`: the message was delivered.
 * - `{ status: "error" }`: delivery failed; the visitor can try again.
 * - `{ status: "unavailable" }`: no delivery backend is connected yet.
 */
export async function submitContactMessage(values) {
  const errors = validateContactMessage(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  return { status: "unavailable" };
}

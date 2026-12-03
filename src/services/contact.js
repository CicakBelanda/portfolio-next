import { contactContent } from "@/data/contact";
import { socialLinks } from "@/data/social";
import { validateContactMessage } from "@/lib/contactValidation";

export function getContactContent() {
  const { title, description } = contactContent;
  return { title, description };
}

/** The verified contact address from src/data/social.js, or null. */
export function getContactEmail() {
  const email = socialLinks.find((link) => link.id === "email" && !link.isPlaceholder);
  return email?.href?.startsWith("mailto:") ? email.href.slice("mailto:".length) : null;
}

/**
 * Contact submission boundary (static site, no backend).
 *
 * The site has no server-side message delivery. A valid message opens the
 * visitor's email app with a pre-filled `mailto:` draft addressed to the
 * verified contact email; nothing is stored or sent by the site itself.
 *
 * Resolves to one of:
 * - `{ status: "invalid", errors }`: validation failed.
 * - `{ status: "opened" }`: the email draft was handed to the email app.
 * - `{ status: "unavailable" }`: no verified contact email is configured.
 */
export async function submitContactMessage(values) {
  const errors = validateContactMessage(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const email = getContactEmail();
  if (!email) return { status: "unavailable" };

  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  return { status: "opened" };
}

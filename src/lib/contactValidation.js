// Contact form rules (PRD Section 4.10), shared by the form and the
// submission service so the future server-side check can reuse them.

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  messageMin: 10,
  message: 5000,
};

export const CONTACT_FIELDS = ["name", "email", "subject", "message"];

// Deliberately simple: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns `{ field: message }` for each invalid field; empty when valid. */
export function validateContactMessage(values) {
  const errors = {};
  const name = values.name?.trim() ?? "";
  const email = values.email?.trim() ?? "";
  const subject = values.subject?.trim() ?? "";
  const message = values.message?.trim() ?? "";

  if (!name) errors.name = "Enter your name.";
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Keep your name under ${CONTACT_LIMITS.name} characters.`;

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!subject) errors.subject = "Enter a subject.";
  else if (subject.length > CONTACT_LIMITS.subject)
    errors.subject = `Keep the subject under ${CONTACT_LIMITS.subject} characters.`;

  if (!message) errors.message = "Enter a message.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Write at least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Keep your message under ${CONTACT_LIMITS.message} characters.`;

  return errors;
}

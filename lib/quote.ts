/** Quote form options and validation. The form posts to site.formEndpoint (Formspree). */
export const projectTypes = ["Kitchen", "Bathroom", "Whole home", "Other"] as const;
export const budgets = ["Under $25,000", "$25,000–$50,000", "$50,000–$75,000", "$75,000–$100,000", "$100,000+", "Not sure yet"] as const;
export const timelines = ["As soon as possible", "Within 3 months", "3–6 months", "6+ months", "Just researching"] as const;

export const MAX_PHOTOS = 8;
/** Total photo size per submission. Photos are compressed in the browser (~1600px JPEG), so 8 photos fit easily. */
export const MAX_UPLOAD_BYTES = 4_000_000;

export type QuoteFields = {
  name: string;
  phone: string;
  email: string;
  community: string;
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
};

export function validateQuote(f: QuoteFields) {
  const errors: Partial<Record<keyof QuoteFields, string>> = {};
  if (f.name.trim().length < 2) errors.name = "Please tell us your name.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) errors.phone = "Please enter a 10-digit phone number so we can call you back.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errors.email = "That email doesn't look right. Please check it.";
  if (!f.projectType) errors.projectType = "Please choose a project type.";
  return errors;
}

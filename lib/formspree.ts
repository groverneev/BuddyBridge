const FORMSPREE_URL = "https://formspree.io/f/xnnvbrzq";

/**
 * Sends a form's fields to Formspree, which emails them to the admin.
 * Returns an error message to show, or null on success.
 */
export async function submitToFormspree(formData: FormData, subject: string): Promise<string | null> {
  formData.set("_subject", subject);
  try {
    const res = await fetch(FORMSPREE_URL, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });
    if (res.ok) return null;
    const data = (await res.json().catch(() => null)) as { errors?: { message: string }[] } | null;
    return data?.errors?.[0]?.message ?? "We couldn't send that. Please try again in a moment.";
  } catch {
    return "We couldn't send that. Please check your connection and try again.";
  }
}

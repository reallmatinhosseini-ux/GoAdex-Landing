const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export type WaitlistPayload = {
  email: string;
  role?: string;
  source?: string;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; message: string };

export async function submitWaitlist(
  payload: WaitlistPayload,
): Promise<SubmitResult> {
  // No form ID configured → simulate success locally.
  if (!FORM_ID) {
    await new Promise((r) => setTimeout(r, 700));
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[waitlist] simulated submission (set NEXT_PUBLIC_FORMSPREE_ID to enable):", payload);
    }
    return { ok: true };
  }

  try {
    const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: payload.email,
        role: payload.role || "",
        source: payload.source || "adex.landing",
        _subject: "ADEX — access request",
      }),
    });

    if (res.ok) return { ok: true };

    const data = await res.json().catch(() => null);
    const message =
      data?.errors?.[0]?.message ||
      data?.error ||
      "Something went wrong. Please try again.";
    return { ok: false, message };
  } catch {
    return { ok: false, message: "Network error. Please try again." };
  }
}

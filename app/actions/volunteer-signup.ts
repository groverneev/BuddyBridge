"use server";

import { getResend, ADMIN_FROM } from "@/lib/resend";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  ALLOWED_PHOTO_TYPES,
  MAX_PHOTO_BYTES,
  firstError,
  formFields,
  volunteerSignupSchema,
  type FormState,
} from "@/lib/validation";
import VolunteerSignupEmail from "@/emails/VolunteerSignupEmail";
import { redirect } from "next/navigation";

export async function volunteerSignup(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: "We couldn't verify you're not a robot. Please try again." };
  }

  const parsed = volunteerSignupSchema.safeParse(formFields(formData, ["name", "email", "phone", "bio"]));
  if (!parsed.success) return { error: firstError(parsed.error) };
  const input = parsed.data;

  const photoEntry = formData.get("photo");
  const photo = photoEntry instanceof File && photoEntry.size > 0 ? photoEntry : null;
  if (photo) {
    if (!(photo.type in ALLOWED_PHOTO_TYPES)) return { error: "Please upload a JPEG, PNG or WebP photo." };
    if (photo.size > MAX_PHOTO_BYTES) return { error: "That photo is too large. Please use one under 5 MB." };
  }

  const attachments = photo
    ? [
        {
          filename: `${input.name.replace(/[^\w-]+/g, "-").toLowerCase()}.${
            ALLOWED_PHOTO_TYPES[photo.type as keyof typeof ALLOWED_PHOTO_TYPES]
          }`,
          content: Buffer.from(await photo.arrayBuffer()),
        },
      ]
    : undefined;

  const { error } = await getResend().emails.send({
    from: ADMIN_FROM,
    to: process.env.ADMIN_EMAIL!,
    replyTo: input.email,
    subject: `New Volunteer Signup — ${input.name}`,
    react: VolunteerSignupEmail({ ...input, hasPhoto: photo !== null }),
    attachments,
  });

  if (error) {
    console.error("Resend email error:", error);
    return { error: "We couldn't send your signup. Please try again in a moment." };
  }

  redirect("/volunteer/signup?success=true");
}

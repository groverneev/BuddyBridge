"use server";

import { getResend, ADMIN_FROM } from "@/lib/resend";
import { verifyTurnstile } from "@/lib/turnstile";
import { firstError, formFields, helpRequestSchema, type FormState } from "@/lib/validation";
import { getVolunteer } from "@/lib/volunteers";
import HelpRequestEmail from "@/emails/HelpRequestEmail";
import { redirect } from "next/navigation";

const FIELDS = [
  "volunteer_id",
  "senior_name",
  "senior_phone",
  "senior_email",
  "senior_address",
  "description",
  "preferred_date",
] as const;

export async function requestHelp(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: "We couldn't verify you're not a robot. Please try again." };
  }

  const parsed = helpRequestSchema.safeParse(formFields(formData, FIELDS));
  if (!parsed.success) return { error: firstError(parsed.error) };
  const input = parsed.data;

  const volunteer = getVolunteer(input.volunteer_id);
  if (!volunteer) return { error: "That volunteer could not be found. Please refresh and try again." };

  const { error } = await getResend().emails.send({
    from: ADMIN_FROM,
    to: process.env.ADMIN_EMAIL!,
    replyTo: input.senior_email ?? undefined,
    subject: `New Help Request - ${input.senior_name} needs ${volunteer.name}`,
    react: HelpRequestEmail({
      seniorName: input.senior_name,
      seniorPhone: input.senior_phone,
      seniorEmail: input.senior_email,
      seniorAddress: input.senior_address,
      volunteerName: volunteer.name,
      description: input.description,
      preferredDate: input.preferred_date,
    }),
  });

  if (error) {
    console.error("Resend email error:", error);
    return { error: "We couldn't send your request. Please try again in a moment." };
  }

  redirect("/request/success");
}
